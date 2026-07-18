import { test, expect } from "bun:test"
import { runCLI, parseJSON } from "./helpers.ts"

// Live smoke test — hits au.seek.com. Kept to a single low-volume request.
interface SearchResult {
  meta: { count: number; page: number }
  results: Array<{ id: string; title: string; url: string }>
}

test("live: search returns real results with id/title/url", async () => {
  const r = await runCLI(["search", "-q", "machine learning engineer", "-l", "All Australia", "--limit", "5"])
  const out = parseJSON<SearchResult>(r)
  expect(out.results.length).toBeGreaterThan(0)
  for (const job of out.results) {
    expect(typeof job.id).toBe("string")
    expect(job.id.length).toBeGreaterThan(0)
    expect(typeof job.title).toBe("string")
    expect(job.title.length).toBeGreaterThan(0)
    expect(job.url).toContain("au.seek.com/job/")
  }
}, 30000)
