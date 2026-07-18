import { SEEK_BASE, normalizeId, writeError } from "../helpers.js"

export interface DetailOpts {
  id: string
  format: "json" | "plain"
}

// SEEK's robots.txt disallows */job/ for every user-agent (and names AI crawlers
// explicitly), so this CLI does NOT fetch job detail pages. `detail` resolves the
// canonical posting URL from the ID and returns it for the user to open in a
// browser — it never scrapes the description. This keeps the skill robots-clean
// while still honouring the search+detail command contract.
export async function runDetail(opts: DetailOpts): Promise<number> {
  const id = normalizeId(opts.id)
  if (!id) {
    writeError(`Could not parse a SEEK job ID from "${opts.id}"`, "BAD_ID")
    return 1
  }

  const url = `${SEEK_BASE}/job/${id}`
  const note =
    "SEEK's robots.txt disallows automated fetching of /job/ detail pages, so open this URL in a browser to read the full posting."

  if (opts.format === "plain") {
    process.stdout.write(`id: ${id}\n${url}\n\n${note}\n`)
  } else {
    process.stdout.write(JSON.stringify({ id, url, note }, null, 2) + "\n")
  }
  return 0
}
