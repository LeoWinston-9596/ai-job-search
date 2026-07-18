---
name: seek-search
version: 1.0.0
description: >
  Search live job listings on SEEK Australia (au.seek.com) — the dominant
  Australian job board. Use whenever the user wants Australian job postings,
  vacancies, or openings: machine learning, data, software, engineering, and
  any other sector, in any Australian location (Sydney, Wollongong, Melbourne,
  Brisbane, Perth, Adelaide, Canberra, "All Australia") or remote within
  Australia. Trigger phrases: SEEK jobs, jobs on seek, Australian jobs, jobs in
  Sydney/Wollongong/NSW, "are there any X jobs in Australia", seek.com.au search.
context: fork
allowed-tools: Bash(bun run .agents/skills/seek-search/cli/src/cli.ts *)
---

# SEEK Australia Search Skill

Search live job listings from **SEEK Australia** (`au.seek.com`), the largest
Australian job board. Reads SEEK's public, server-rendered search pages — no
authentication, no API key, and **zero runtime dependencies** (runs with just `bun`).

> Market-specific skill (Australia / English). Per repo policy it lives in the
> fork, not upstream. The country-agnostic generator is the upstream feature.

## ⚠️ Personal use only

This reads SEEK's public search pages **within what its `robots.txt` allows**, and no
further. Keep volume low, do not use it commercially or for bulk data collection, and
run it on your own responsibility. Specifically, this skill:

- fetches only query-less search **path** URLs (never the disallowed search APIs);
- **does not scrape job detail (`/job/`) pages** — SEEK disallows them for every
  user-agent and names AI crawlers explicitly, so `detail` returns the posting URL
  for you to open in a browser instead;
- serves **page 1 only**, because SEEK paginates via a `robots`-disallowed `?page=` URL.

## When to use this skill

- Find Australian job openings for a keyword/role, optionally in a given location
- Filter to recent postings (last N days) by listing date
- Get the URL of a specific posting to open in a browser

## Commands

### Search job listings

```bash
bun run .agents/skills/seek-search/cli/src/cli.ts search --query "<keywords>" [flags]
```

Key flags:
- `--query <text>` / `-q <text>` — **required.** Keywords: title, skill, or role.
  (Required because SEEK's `robots.txt` only allows keyword-led search URLs.)
- `--location <text>` / `-l <text>` — an Australian place, e.g. `"All Australia"`,
  `"Sydney NSW"`, `"Wollongong NSW"`, `"Melbourne VIC"`. Optional.
- `--jobage <days>` — keep only jobs posted within N days (client-side filter on the
  listing date). Omit for all postings.
- `--page <n>` — SEEK serves **page 1 only** here; `--page 2+` returns an error.
- `--limit <n>` / `-n <n>` — cap total results emitted (client-side).
- `--format json|table|plain` — default `json`.

### Resolve a posting URL

```bash
bun run .agents/skills/seek-search/cli/src/cli.ts detail <id|url> [--format json|plain]
```

`id` is the job ID from `search` results (e.g. `93302836`); a full `au.seek.com/job/…`
URL is also accepted. **This does not fetch the posting** (SEEK disallows `/job/`); it
returns the canonical URL for you to open in a browser.

## Usage examples

```bash
# ML engineer roles Australia-wide, human-readable table
bun run .agents/skills/seek-search/cli/src/cli.ts search -q "machine learning engineer" -l "All Australia" --format table

# Computer vision roles in Sydney, posted in the last 14 days
bun run .agents/skills/seek-search/cli/src/cli.ts search -q "computer vision" -l "Sydney NSW" --jobage 14 --format table

# Data scientist roles near Wollongong, first 10
bun run .agents/skills/seek-search/cli/src/cli.ts search -q "data scientist" -l "Wollongong NSW" --limit 10 --format table

# OCR / document-extraction roles, remote-friendly, JSON for piping to detail
bun run .agents/skills/seek-search/cli/src/cli.ts search -q "OCR computer vision" -l "All Australia" --format json

# Resolve a posting URL to open in a browser
bun run .agents/skills/seek-search/cli/src/cli.ts detail 93302836 --format plain
```

## Output formats

| Format | Best for |
|--------|----------|
| `json` | Default — programmatic use, passing IDs to `detail` |
| `table` | Quick human-readable scanning |
| `plain` | Line-per-job reading; single-posting `detail` output |

JSON shape: `{ "meta": { "count", "page" }, "results": [ { id, title, company, location, date, dateDisplay, salary, workType, workArrangement, teaser, url } ] }`.
Missing values are `null`, never omitted. All errors are written to **stderr** as
`{ "error": "...", "code": "..." }` with exit code `1`.

## Notes

- Data comes from the `window.SEEK_REDUX_DATA` blob embedded in SEEK's search page
  (`results.results.jobs`) — more stable than card markup. See `url-reference.md`.
- Page size is fixed by SEEK at ~32 results; there is no page 2 here (robots).
- `--jobage` filters client-side on the ISO `listingDate`, since SEEK's date-range
  parameter is a disallowed query URL.
- SEEK may rate-limit; the CLI retries 429/5xx with exponential backoff. Keep volume low.
- `www.seek.com.au` redirects to `au.seek.com`; the CLI targets `au.seek.com` directly.
