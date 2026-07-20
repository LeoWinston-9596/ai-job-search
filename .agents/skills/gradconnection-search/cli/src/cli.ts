#!/usr/bin/env bun
// Self-contained CLI for searching graduate & entry-level jobs on GradConnection
// Australia (au.gradconnection.com, now "SEEK Grad"). No external CLI framework,
// so it runs anywhere `bun` is available with zero install beyond the repo clone.
//
// Personal use only. This reads GradConnection's public pages within what its
// robots.txt allows. Keep volume low and do not use it commercially or for bulk
// data collection. Run it on your own responsibility.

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

const HELP = `gradconnection-cli — search graduate & entry-level jobs on GradConnection Australia (SEEK Grad)

USAGE
  bun run src/cli.ts search --query "<keywords>" [flags]
  bun run src/cli.ts detail <url> [--format json|plain]

SEARCH FLAGS
  --query, -q <text>      Keywords (title, discipline, or role). Recommended — the primary filter.
  --location, -l <text>   Australian place, e.g. "Sydney NSW", "Melbourne VIC". Optional and
                          COARSE — GradConnection lists most graduate programs nationally, so the
                          location filter is unreliable. Prefer filtering by --query.
  --page <n>              1-indexed page (~20 results/page). Default 1.
  --limit, -n <n>         Cap results emitted (client-side).
  --format <fmt>          json (default) | table | plain.

  Note: --jobage is NOT supported — GradConnection cards expose no posting date, only a
  "Closing in N days" deadline (returned as each result's "closing" field). Graduate
  programs post 6-12 months ahead, so a posting-age filter would not be meaningful anyway.

DETAIL
  detail <url>            Full posting. Pass the full posting URL from a search result's "url"
                          field (a bare slug id is rejected — it does not encode the employer path).

EXAMPLES
  bun run src/cli.ts search -q "machine learning" --format table
  bun run src/cli.ts search -q "software engineer" -l "Sydney NSW" --limit 10 --format table
  bun run src/cli.ts search -q "data" --page 2 --format json
  bun run src/cli.ts detail "https://au.gradconnection.com/employers/tiktok/jobs/tiktok-backend-software-engineer-graduate-trust-and-safety-engineering-2027-start-2/" --format plain

Personal use only — uses GradConnection's public pages; keep volume low.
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
    const fmt = (flags.format as string) || "json"

    const parseIntFlag = (name: string, raw: string | boolean | string[]): number | null => {
      const val = parseInt(raw as string, 10)
      if (isNaN(val)) {
        process.stderr.write(JSON.stringify({ error: `--${name} must be a number, got "${raw}"`, code: "BAD_ARG" }) + "\n")
        return null
      }
      return val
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
      query: typeof flags.query === "string" ? flags.query : undefined,
      location: typeof flags.location === "string" ? flags.location : undefined,
      page: flags.page ? Math.max(1, parseInt(flags.page as string, 10)) : 1,
      limit: flags.limit ? parseInt(flags.limit as string, 10) : undefined,
      format: (["json", "table", "plain"].includes(fmt) ? fmt : "json") as SearchOpts["format"],
    }
    return runSearch(opts)
  }

  if (cmd === "detail") {
    const id = (flags._ as string[])[1]
    if (!id) {
      process.stderr.write(JSON.stringify({ error: "detail requires a <url>", code: "NO_ID" }) + "\n")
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
