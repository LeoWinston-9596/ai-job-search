# seek-cli

Self-contained CLI for searching jobs on **SEEK Australia** (`au.seek.com`) from its
public, server-rendered search pages. Zero runtime dependencies — runs on `bun` alone.

## Install (dev types only)

```bash
cd .agents/skills/seek-search/cli && bun install && cd ../../../..
```

The `bun install` only pulls dev types (`typescript`, `@types/bun`); there are no
runtime dependencies.

## Usage

```bash
# Search (query is required)
bun run src/cli.ts search -q "machine learning engineer" -l "All Australia" --format table

# Recency filter (client-side, on the listing date)
bun run src/cli.ts search -q "computer vision" -l "Sydney NSW" --jobage 14 --format table

# Resolve a posting URL to open in a browser (detail does NOT scrape /job/)
bun run src/cli.ts detail 93302836 --format plain
```

## robots.txt compliance

This CLI is deliberately shaped by `au.seek.com/robots.txt`:

- **Search** fetches only the query-less canonical **path** URL
  (e.g. `/machine-learning-engineer-jobs/in-All-Australia`), which matches no
  `Disallow` rule. `--query` is required because SEEK's `robots.txt` only allows
  keyword-led search URLs.
- **Pagination** is unavailable: SEEK paginates via `?page=N`, a disallowed query
  URL, so the CLI serves **page 1 only** and errors on `--page > 1`.
- **Detail** never fetches `/job/` pages (disallowed for all user-agents, and AI
  crawlers are named explicitly). `detail` returns the posting URL for you to open
  in a browser instead.

Personal use only — keep volume low.

## Test

```bash
bun run typecheck
bun run test          # includes one live smoke test against au.seek.com
```

If the portal changes its markup, `../url-reference.md` records the parsing anchors.
