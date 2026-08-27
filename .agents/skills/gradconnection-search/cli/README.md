# gradconnection-cli

Zero-dependency `bun` CLI for searching graduate & entry-level jobs on GradConnection
Australia (au.gradconnection.com, now SEEK Grad). See `../SKILL.md` for full docs.

## Install (dev types only)

```bash
cd .agents/skills/gradconnection-search/cli && bun install
```

The CLI itself needs no runtime dependencies — `bun install` only pulls TypeScript and
`@types/bun` so `bun run typecheck` works.

## Run

```bash
bun run src/cli.ts search -q "machine learning" --format table
bun run src/cli.ts detail "<posting-url>" --format plain
```

## Test / typecheck

```bash
bun run test        # bun test (includes live smoke tests — keep volume low)
bun run typecheck   # tsc --noEmit
```

## Structure

- `src/cli.ts` — arg parsing, help, command dispatch
- `src/helpers.ts` — fetch-with-backoff, HTML parsers, error writer
- `src/commands/search.ts` — `/jobs/?title=` search + card parsing
- `src/commands/detail.ts` — single posting fetch + description parsing
- `tests/` — flag-validation + live smoke tests

If GradConnection changes its markup, the parsing anchors are documented in
`../url-reference.md`.
