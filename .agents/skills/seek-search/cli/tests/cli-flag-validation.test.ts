import { test, expect } from "bun:test"
import { runCLI } from "./helpers.ts"

test("search without --query exits 1 with NO_QUERY on stderr", async () => {
  const r = await runCLI(["search", "--format", "json"])
  expect(r.exitCode).toBe(1)
  expect(r.stdout).toBe("")
  const err = JSON.parse(r.stderr)
  expect(err.code).toBe("NO_QUERY")
})

test("search --page 2 exits 1 with PAGE_UNSUPPORTED", async () => {
  const r = await runCLI(["search", "-q", "test", "--page", "2"])
  expect(r.exitCode).toBe(1)
  const err = JSON.parse(r.stderr)
  expect(err.code).toBe("PAGE_UNSUPPORTED")
})

test("bad --jobage exits 1 with BAD_ARG", async () => {
  const r = await runCLI(["search", "-q", "test", "--jobage", "soon"])
  expect(r.exitCode).toBe(1)
  const err = JSON.parse(r.stderr)
  expect(err.code).toBe("BAD_ARG")
})

test("detail without id exits 1 with NO_ID", async () => {
  const r = await runCLI(["detail"])
  expect(r.exitCode).toBe(1)
  const err = JSON.parse(r.stderr)
  expect(err.code).toBe("NO_ID")
})

test("detail resolves a URL without fetching /job/", async () => {
  const r = await runCLI(["detail", "93302836", "--format", "json"])
  expect(r.exitCode).toBe(0)
  const out = JSON.parse(r.stdout)
  expect(out.id).toBe("93302836")
  expect(out.url).toBe("https://au.seek.com/job/93302836")
  expect(typeof out.note).toBe("string")
})

test("unknown command exits 1 with BAD_CMD", async () => {
  const r = await runCLI(["frobnicate"])
  expect(r.exitCode).toBe(1)
  const err = JSON.parse(r.stderr)
  expect(err.code).toBe("BAD_CMD")
})
