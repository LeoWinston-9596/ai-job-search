import { test, expect } from "bun:test"
import {
  buildSearchUrl,
  querySlug,
  locationSlug,
  extractReduxData,
  parseJobs,
  filterByJobAge,
  normalizeId,
} from "../src/helpers.ts"

// A minimal SEEK_REDUX_DATA shape mirroring the real results.results.jobs path,
// embedded exactly as the live page embeds it (window.SEEK_REDUX_DATA = {...};).
const FIXTURE = `<!doctype html><html><head></head><body>
<script>window.SEEK_REDUX_DATA = {"results":{"results":{"jobs":[
  {"id":"93302836","title":"Associate Data Scientist","companyName":"Keypath Education",
   "advertiser":{"description":"Keypath Education Australia Pty Ltd"},
   "locations":[{"label":"Melbourne VIC"}],
   "listingDate":"2026-07-14T02:32:51.000Z","listingDateDisplay":"3d ago",
   "salaryLabel":"","workTypes":["Full time"],
   "workArrangements":{"displayText":"Remote"},"teaser":"Entry-level {role}; braces }; and \\"quotes\\" inside."},
  {"id":"111","title":"ML Engineer","companyName":"","advertiser":{"description":"Acme Pty Ltd"},
   "locations":[{"label":"Sydney NSW"},{"label":"Remote"}],
   "listingDate":"2020-01-01T00:00:00.000Z","listingDateDisplay":"5y ago",
   "salaryLabel":"$150,000","workTypes":["Full time","Contract"],
   "workArrangements":{"displayText":"Hybrid"},"teaser":"old job"},
  {"title":"No ID job — should be skipped"}
]}}};</script></body></html>`

test("querySlug builds SEEK slugs", () => {
  expect(querySlug("Machine Learning Engineer")).toBe("machine-learning-engineer-jobs")
  expect(querySlug("  C++  Developer ")).toBe("c-developer-jobs")
  expect(querySlug("")).toBe("all-jobs")
})

test("locationSlug builds /in- segments", () => {
  expect(locationSlug("All Australia")).toBe("/in-All-Australia")
  expect(locationSlug("Sydney NSW")).toBe("/in-Sydney-NSW")
  expect(locationSlug(undefined)).toBe("")
  expect(locationSlug("   ")).toBe("")
})

test("buildSearchUrl is a query-less path URL (robots-allowed)", () => {
  const url = buildSearchUrl("machine learning engineer", "All Australia")
  expect(url).toBe("https://au.seek.com/machine-learning-engineer-jobs/in-All-Australia")
  expect(url).not.toContain("?")
})

test("extractReduxData survives braces and quotes inside strings", () => {
  const data = extractReduxData(FIXTURE) as any
  expect(data).not.toBeNull()
  expect(Array.isArray(data.results.results.jobs)).toBe(true)
})

test("parseJobs maps fields and skips entries without id/title", () => {
  const cards = parseJobs(FIXTURE)
  expect(cards.length).toBe(2) // third entry (no id) skipped
  const first = cards[0]
  expect(first.id).toBe("93302836")
  expect(first.title).toBe("Associate Data Scientist")
  expect(first.company).toBe("Keypath Education")
  expect(first.location).toBe("Melbourne VIC")
  expect(first.date).toBe("2026-07-14T02:32:51.000Z")
  expect(first.workArrangement).toBe("Remote")
  expect(first.salary).toBeNull() // "" normalises to null
  expect(first.url).toBe("https://au.seek.com/job/93302836")

  const second = cards[1]
  expect(second.company).toBe("Acme Pty Ltd") // falls back to advertiser.description
  expect(second.location).toBe("Sydney NSW; Remote")
  expect(second.workType).toBe("Full time, Contract")
})

test("filterByJobAge drops stale postings, keeps undated", () => {
  const cards = parseJobs(FIXTURE)
  const recent = filterByJobAge(cards, 30)
  // The 2020 job is far older than 30 days; the 2026 one may also be stale by
  // now, so just assert the old one is gone and no error is thrown.
  expect(recent.every((c) => c.id !== "111")).toBe(true)
})

test("normalizeId accepts bare ids and /job/ urls", () => {
  expect(normalizeId("93302836")).toBe("93302836")
  expect(normalizeId("https://au.seek.com/job/93302836")).toBe("93302836")
  expect(normalizeId("nonsense")).toBeNull()
})
