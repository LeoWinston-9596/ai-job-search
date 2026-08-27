---
name: gradconnection-search
version: 1.0.0
description: >
  Search live graduate, internship and entry-level job listings on GradConnection
  Australia (au.gradconnection.com, now "SEEK Grad") — the dominant Australian
  student/graduate job board. Use whenever the user wants Australian graduate
  programs, internships, vacation programs, or entry-level roles: machine learning,
  data, software, engineering, and any other discipline, for 2026/2027 intakes.
  Trigger phrases: graduate jobs, grad program, GradConnection, SEEK Grad,
  internship, vacationer program, entry-level jobs Australia, 2027 graduate program.
context: fork
allowed-tools: Bash(bun run .agents/skills/gradconnection-search/cli/src/cli.ts *)
---

# GradConnection Australia Search Skill

Search live graduate & entry-level job listings from **GradConnection Australia**
(`au.gradconnection.com`, rebranded **SEEK Grad**), Australia's largest student and
graduate job board. Reads GradConnection's public, server-rendered pages — no
authentication, no API key, and **zero runtime dependencies** (runs with just `bun`).

> Market-specific skill (Australia / English). Per repo policy it lives in the fork,
> not upstream. The country-agnostic generator (`/add-portal`) is the upstream feature.

This board is graduate-focused, which fills a gap the general boards (SEEK, LinkedIn)
cover only patchily: **2027 graduate programs and internships that recruit 6-12 months
ahead** — directly relevant to a Dec-2026 course completion. Note GradConnection is now
part of SEEK Grad, so some listings overlap with `seek-search` results tagged "SEEK Grad";
GradConnection's own site has richer discipline/keyword search for graduate roles.

## ⚠️ Personal use only

This reads GradConnection's public pages **within what its `robots.txt` allows** (only
`/*track-link`, `/*calendar` and `/universities/*` are disallowed; job search and posting
pages are permitted). Keep volume low, do not use it commercially or for bulk data
collection, and run it on your own responsibility.

## When to use this skill

- Find Australian graduate programs, internships, or entry-level roles for a keyword/discipline
- Read the full description and closing date of a specific graduate posting
- Surface 2027 intakes that general boards list inconsistently

## Commands

### Search job listings

```bash
bun run .agents/skills/gradconnection-search/cli/src/cli.ts search --query "<keywords>" [flags]
```

Key flags:
- `--query <text>` / `-q <text>` — keywords (title, discipline, role). **The primary filter.**
- `--location <text>` / `-l <text>` — an Australian place, e.g. `"Sydney NSW"`, `"Melbourne VIC"`.
  Optional and **coarse**: GradConnection lists most graduate programs nationally, so its
  location filter is unreliable — prefer filtering by `--query` and reading the posting.
- `--page <n>` — 1-indexed page (~20 results/page).
- `--limit <n>` / `-n <n>` — cap total results emitted (client-side).
- `--format json|table|plain` — default `json`.

**`--jobage` is not supported.** GradConnection cards expose no posting date, only a
"Closing in N days" deadline (returned as each result's `closing` field). Graduate programs
post 6-12 months ahead, so a posting-age filter would not be meaningful — judge these on the
closing date instead.

### Read a posting

```bash
bun run .agents/skills/gradconnection-search/cli/src/cli.ts detail <url> [--format json|plain]
```

Pass the **full posting URL** from a search result's `url` field. A bare slug id is rejected —
the slug does not encode the employer path needed to fetch the page.

## Usage examples

```bash
# Machine-learning graduate roles & internships, human-readable table
bun run .agents/skills/gradconnection-search/cli/src/cli.ts search -q "machine learning" --format table

# Software-engineering grad roles, first 10
bun run .agents/skills/gradconnection-search/cli/src/cli.ts search -q "software engineer" --limit 10 --format table

# Data roles, page 2, JSON for piping
bun run .agents/skills/gradconnection-search/cli/src/cli.ts search -q "data" --page 2 --format json

# Read a specific posting
bun run .agents/skills/gradconnection-search/cli/src/cli.ts detail "https://au.gradconnection.com/employers/tiktok/jobs/tiktok-backend-software-engineer-graduate-trust-and-safety-engineering-2027-start-2/" --format plain
```

## Output formats

| Format | Best for |
|--------|----------|
| `json` | Default — programmatic use, passing the `url` to `detail` |
| `table` | Quick human-readable scanning |
| `plain` | Line-per-job reading; single-posting `detail` output |

JSON shape: `{ "meta": { "count", "page" }, "results": [ { id, title, company, companySlug, location, closing, date, url } ] }`.
`id` is the posting slug; `date` is always `null` (no posting date is exposed); `closing`
carries the "Closing in N days" text. Missing values are `null`, never omitted. Errors are
written to **stderr** as `{ "error": "...", "code": "..." }` with exit code `1`.

## Notes

- Data comes from the server-rendered `box_container` job cards on the `/jobs/` search page
  and the `campaign-content` block on posting pages. See `url-reference.md` for the parsing
  anchors to update if GradConnection changes its markup.
- Page size is ~20 results; use `--page` to go deeper.
- Location filtering (`locations=`) is unreliable for national graduate programs — the CLI
  passes it through but the keyword `--query` (`title=`) is the dependable filter.
- GradConnection is now SEEK Grad; posting descriptions are public and server-rendered even
  though the "Apply" button is gated behind a login.
