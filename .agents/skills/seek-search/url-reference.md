# SEEK Australia — endpoint & parsing reference

Data source for `seek-search`. Update this file if SEEK changes its markup or robots rules.

## Host

- `https://www.seek.com.au` **308-redirects** to `https://au.seek.com`. Use `au.seek.com` directly.

## robots.txt (au.seek.com/robots.txt) — the binding constraint

For `User-agent: *`:

```
Disallow: */job/            # job detail pages — off-limits to everyone
Disallow: *?                # any query-string URL...
Allow:    *?keywords        # ...except those whose query starts with ?keywords
Allow:    *?advertiserid
Disallow: /graphql          # GraphQL search API — off-limits
Disallow: /api/jobsearch/   # REST search API — off-limits
```

There is also an explicit exceptions block naming AI crawlers
(`anthropic-ai`, `GPTBot`, `CCBot`, `Google-Extended`, `Diffbot`, `Bytespider`,
`omgili`) and disallowing them from `/companies` and `*/job/`.

**Consequences for this CLI:**
- No detail-page scraping (`*/job/`). `detail` returns the URL only.
- No search API (`/graphql`, `/api/jobsearch/`). The `chalice-search` API now
  returns an SPA shell to non-browser clients anyway.
- Search must use a **query-less path URL** (no `?`), or a `?keywords`-led URL.
  We use the path form. Pagination needs `?page=N` (disallowed) → page 1 only.

## Search — request

Query-less canonical path form (what the CLI fetches):

```
GET https://au.seek.com/<query-slug>-jobs[/in-<Location>]
```

- `<query-slug>` — keywords lowercased, non-alphanumerics collapsed to `-`
  (e.g. `machine learning engineer` → `machine-learning-engineer-jobs`).
- `/in-<Location>` — optional; spaces/punctuation → `-`
  (e.g. `All Australia` → `/in-All-Australia`, `Sydney NSW` → `/in-Sydney-NSW`).

SEEK canonicalises loose slugs itself: the `?keywords=…&where=…` (no `page`) query
form **302-redirects to the same query-less path URL**, so either resolves to a
robots-allowed target. Adding `&page=2` makes the final URL `…?page=2` (disallowed),
which is why pagination is not supported.

Page size is fixed by SEEK at ~32 results on page 1.

## Search — response parsing

The results page server-renders a JSON blob:

```
window.SEEK_REDUX_DATA = { ... };
```

Extract it with a **string-aware balanced-brace scan** (not a regex — the JSON
contains `};` inside string values). Jobs live at:

```
results.results.jobs   // array
```

Per-job fields used (all under each element of that array):

| Field on JobCard | Source path | Notes |
|------------------|-------------|-------|
| `id` | `id` | string, e.g. `"93302836"` |
| `title` | `title` | |
| `company` | `companyName` → fallback `advertiser.description` | `companyName` can be `""` |
| `location` | `locations[].label` joined `; ` | e.g. `"Melbourne VIC"` |
| `date` | `listingDate` | ISO 8601, e.g. `2026-07-14T02:32:51.000Z` |
| `dateDisplay` | `listingDateDisplay` | e.g. `"3d ago"` |
| `salary` | `salaryLabel` | often `""` → normalised to `null` |
| `workType` | `workTypes[]` joined `, ` | e.g. `["Full time"]` |
| `workArrangement` | `workArrangements.displayText` | Remote / Hybrid / On-site |
| `teaser` | `teaser` | short blurb |
| `url` | constructed | `https://au.seek.com/job/<id>` (returned only; never fetched) |

Entries missing `id` or `title` are skipped so one malformed record can't break the batch.

## Detail

Not scraped (robots `Disallow: */job/`). Canonical posting URL is
`https://au.seek.com/job/<id>`; `detail` returns it for a browser.

## Client-side filters

- `--jobage <days>` — filters parsed results by `listingDate` (SEEK's own date-range
  parameter is a disallowed query URL). Undated jobs are kept.
- `--limit <n>` — client-side slice.
