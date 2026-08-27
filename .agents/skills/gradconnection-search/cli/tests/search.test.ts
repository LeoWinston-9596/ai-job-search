import { test, expect } from "bun:test"
import { runCLI, parseJSON } from "./helpers.js"

interface SearchResult {
  meta: { count: number; page: number }
  results: Array<{
    id: string
    title: string
    company: string | null
    location: string | null
    closing: string | null
    url: string
  }>
}

// Live smoke tests — hit GradConnection's public pages. Keep volume low.

test("search returns real results with populated id/title/url", async () => {
  const r = await runCLI(["search", "-q", "software engineer", "--limit", "5", "--format", "json"])
  const data = parseJSON<SearchResult>(r)
  expect(data.results.length).toBeGreaterThan(0)
  for (const job of data.results) {
    expect(job.id.length).toBeGreaterThan(0)
    expect(job.title.length).toBeGreaterThan(0)
    expect(job.url).toContain("gradconnection.com")
    expect(job.url).toContain("/jobs/")
  }
}, 30000)

test("detail on a live posting returns a readable description", async () => {
  const search = await runCLI(["search", "-q", "engineer", "--limit", "1", "--format", "json"])
  const data = parseJSON<SearchResult>(search)
  expect(data.results.length).toBeGreaterThan(0)
  const url = data.results[0].url

  const r = await runCLI(["detail", url, "--format", "plain"])
  expect(r.exitCode).toBe(0)
  // Description should be substantial readable text, not an HTML fragment.
  expect(r.stdout.length).toBeGreaterThan(80)
  expect(r.stdout).not.toContain("<div")
  expect(r.stdout).toContain("URL:")
}, 30000)
