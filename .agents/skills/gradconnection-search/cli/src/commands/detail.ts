import { BASE, htmlFetch, parseJobDetail, writeError } from "../helpers.js"

export interface DetailOpts {
  id: string // a full posting URL or a /employers/.../jobs/... path
  format: "json" | "plain"
}

/**
 * GradConnection posting IDs are slugs, not numbers, and a slug alone does not
 * encode the employer path, so `detail` needs the full posting URL (or path) —
 * exactly what `search` emits in each result's `url`. A bare slug is rejected
 * with a clear message.
 */
function normalizeUrl(input: string): string | null {
  let s = input.trim()
  if (/^https?:\/\//i.test(s)) {
    if (!/gradconnection\.com/i.test(s)) return null
    return s
  }
  if (s.startsWith("/employers/") && s.includes("/jobs/")) return BASE + s
  return null
}

export async function runDetail(opts: DetailOpts): Promise<number> {
  const url = normalizeUrl(opts.id)
  if (!url) {
    writeError(
      `detail needs a full posting URL (e.g. https://au.gradconnection.com/employers/<company>/jobs/<slug>/), not a bare id — copy the "url" field from a search result. Got "${opts.id}"`,
      "BAD_URL",
    )
    return 1
  }
  try {
    const html = await htmlFetch(url)
    if (!html) {
      writeError("Job not found", "NOT_FOUND")
      return 1
    }
    const job = parseJobDetail(html, url)

    if (opts.format === "plain") {
      const lines = [
        job.title,
        `${job.company || "—"} · ${job.location || "—"}`,
        job.closing ? job.closing : "",
        "",
        job.description || "(no description)",
        "",
        `URL: ${job.url}`,
      ].filter((l) => l !== "")
      process.stdout.write(lines.join("\n") + "\n")
    } else {
      process.stdout.write(JSON.stringify(job, null, 2) + "\n")
    }
    return 0
  } catch (e) {
    writeError(e instanceof Error ? e.message : String(e), "DETAIL_FAILED")
    return 1
  }
}
