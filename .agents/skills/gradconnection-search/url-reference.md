# GradConnection Australia — endpoint & parsing reference

Maintenance notes for `gradconnection-search`. Update these anchors if the site changes.

## Host

- `https://au.gradconnection.com` (rebranded **SEEK Grad**; `au.gradconnection.com` still serves).
- `robots.txt`: `User-agent: *  Allow: /` with only `/*track-link`, `/*calendar`, `/universities/*`
  disallowed. Job search (`/jobs/`) and posting (`/employers/.../jobs/...`) pages are permitted.

## Search

- **Endpoint:** `GET /jobs/`
- **Query params:**
  | Param | Meaning | Notes |
  |-------|---------|-------|
  | `title` | keyword search | The reliable filter. Space-separated terms, URL-encoded. |
  | `locations` | location slug | e.g. `sydney`, `melbourne`. **Unreliable** — national grad programs appear for every location. Best-effort only. |
  | `page` | 1-indexed page | ~20 cards/page. Omit for page 1. |
- **No posting-date param / field** exists on cards — hence `--jobage` is unsupported.
- Discipline can alternatively be encoded in the path, e.g. `/graduate-jobs/computer-science/`,
  but the CLI uses the flat `/jobs/?title=` search for generality.

### Result cards

Each result is a `<section class="box_container">`. Split the HTML on `class="box_container"`
and parse each chunk independently. Field anchors:

| Field | Anchor |
|-------|--------|
| url + slug | `class="box-header-title" ... href="([^"]+)"` — absolutise against host; slug = last path segment |
| title | the anchor's `title="View <Title>"` attribute (strip `View `); fallback `<h3>…</h3>` inside the anchor |
| company | inside `class="box-employer-name"`: `class="box-header-para">…</p>` |
| companySlug | inside `box-employer-name`: `href="/employers/([^/"]+)/"` |
| location | `class="box-demographics">…</div>` — often empty (national programs) → `null` |
| closing | `class="closing-in…">…</span>` — e.g. "Closing in 11 days" |
| date | not exposed → always `null` |

Posting URL shape: `/employers/<company-slug>/jobs/<posting-slug>/`.

## Detail

- **Endpoint:** `GET /employers/<company>/jobs/<slug>/` (the full URL from a search result).
- A bare posting slug is **not** enough to fetch — it omits the `/employers/<company>/` segment.
- Field anchors:
  | Field | Anchor |
  |-------|--------|
  | title + company | `property="og:title" content="<Company> - <Title> \| SEEK Grad (formerly GradConnection)"` — split on ` - ` for company/title, strip the ` \| SEEK Grad…` suffix |
  | companySlug | first `href="/employers/([^/"]+)/"` on the page |
  | description | server-rendered block at `class="…campaign-content…"` up to the next `</section>`; convert `<br>`/block-close tags to newlines, strip tags |
  | closing | `class="closing-in…">…</span>` if still present |
- The `<h1>` is the SEEK-Grad rebrand banner, **not** the job title — use `og:title`.
- No JSON-LD `JobPosting` is emitted, so there is no structured `datePosted`/`jobLocation`.
- The "Apply" button opens a login modal, but the **description text is public** in the page HTML.

## Fetching

- Browser User-Agent, `Accept: text/html…`, `Accept-Language: en-AU`.
- Exponential backoff with jitter on 429/5xx (max 6 retries); `""` on 404.
