#!/usr/bin/env bun
// Self-contained CLI for searching jobs on SEEK Australia (au.seek.com), using
// the public, server-rendered search-results page. No external CLI framework,
// so it runs anywhere `bun` is available with zero install beyond the repo clone.
//
// Personal use only. This reads SEEK's public search pages within what its
// robots.txt allows (query-less path URLs; no /job/ detail scraping, no search
// API). Keep volume low and do not use it commercially or for bulk collection.

import { runSearch, type SearchOpts } from "./commands/search.js"
import { runDetail, type DetailOpts } from "./commands/detail.js"

interface Flags {
  _: string[]
  [k: string]: string | boolean | string[]
}

function parseFlags(argv: string[]): Flags {
  const flags: Flags = { _: [] }
  const alias: Record<string, string> = { q: "query", l: "location", n: "limit" }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith("--") || a.startsWith("-")) {
      const key = alias[a.replace(/^-+/, "")] ?? a.replace(/^-+/, "")
      const next = argv[i + 1]
      if (next === undefined || next.startsWith("-")) {
        flags[key] = true
      } else {
        flags[key] = next
        i++
      }
    } else {
      ;(flags._ as string[]).push(a)
    }
  }
  return flags
}

const HELP = `seek-cli — search jobs on SEEK Australia (au.seek.com)

USAGE
  bun run src/cli.ts search --query "<keywords>" [flags]
  bun run src/cli.ts detail <id|url> [--format json|plain]

SEARCH FLAGS
  --query, -q <text>      Keywords (job title, skill, role). REQUIRED.
  --location, -l <text>   Location, e.g. "All Australia", "Sydney NSW",
                          "Wollongong NSW", "Melbourne VIC". Optional.
  --jobage <days>         Keep only jobs posted within N days (client-side
                          filter on the listing date). Default: all.
  --page <n>              Page number. SEEK only serves page 1 here (see notes).
  --limit, -n <n>         Cap results emitted (client-side).
  --format <fmt>          json (default) | table | plain.

DETAIL
  detail <id|url>         Resolves the posting URL from a job ID for you to open
                          in a browser. SEEK's robots.txt disallows automated
                          fetching of /job/ pages, so the description is not scraped.

EXAMPLES
  bun run src/cli.ts search -q "machine learning engineer" -l "All Australia" --format table
  bun run src/cli.ts search -q "computer vision" -l "Sydney NSW" --jobage 14 --format table
  bun run src/cli.ts search -q "data scientist" -l "Wollongong NSW" --limit 10
  bun run src/cli.ts detail 93302836 --format plain

Personal use only — reads SEEK's public pages within robots.txt; keep volume low.
`

async function main(): Promise<number> {
  const argv = process.argv.slice(2)
  const flags = parseFlags(argv)
  const cmd = (flags._ as string[])[0]

  if (!cmd || flags.help || flags.h) {
    process.stdout.write(HELP)
    return cmd ? 0 : 1
  }

  if (cmd === "search") {
    const query = typeof flags.query === "string" ? flags.query : undefined
    if (!query) {
      process.stderr.write(
        JSON.stringify({
          error:
            'the --query/-q flag is required (SEEK\'s robots.txt only allows keyword-led search URLs), e.g. -q "machine learning engineer"',
          code: "NO_QUERY",
        }) + "\n",
      )
      return 1
    }

    const parseIntFlag = (name: string, raw: string | boolean | string[]): number | null => {
      const val = parseInt(raw as string, 10)
      if (isNaN(val)) {
        process.stderr.write(
          JSON.stringify({ error: `--${name} must be a number, got "${raw}"`, code: "BAD_ARG" }) + "\n",
        )
        return null
      }
      return val
    }

    if (flags.jobage !== undefined) {
      const v = parseIntFlag("jobage", flags.jobage)
      if (v === null) return 1
      flags.jobage = String(v)
    }
    if (flags.page !== undefined) {
      const v = parseIntFlag("page", flags.page)
      if (v === null) return 1
      flags.page = String(v)
    }
    if (flags.limit !== undefined) {
      const v = parseIntFlag("limit", flags.limit)
      if (v === null) return 1
      flags.limit = String(v)
    }

    const opts: SearchOpts = {
      query,
      location: typeof flags.location === "string" ? flags.location : undefined,
      jobage: flags.jobage ? parseInt(flags.jobage as string, 10) : 9999,
      page: flags.page ? Math.max(1, parseInt(flags.page as string, 10)) : 1,
      limit: flags.limit ? parseInt(flags.limit as string, 10) : undefined,
      format: (["json", "table", "plain"].includes(flags.format as string)
        ? (flags.format as string)
        : "json") as SearchOpts["format"],
    }
    return runSearch(opts)
  }

  if (cmd === "detail") {
    const id = (flags._ as string[])[1]
    if (!id) {
      process.stderr.write(JSON.stringify({ error: "detail requires an <id|url>", code: "NO_ID" }) + "\n")
      return 1
    }
    const fmt = (flags.format as string) || "json"
    const opts: DetailOpts = {
      id,
      format: (fmt === "plain" ? "plain" : "json") as DetailOpts["format"],
    }
    return runDetail(opts)
  }

  process.stderr.write(JSON.stringify({ error: `Unknown command "${cmd}"`, code: "BAD_CMD" }) + "\n")
  return 1
}

main().then((code) => process.exit(code))
