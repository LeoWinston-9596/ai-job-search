import { test, expect } from "bun:test"
import { runCLI } from "./helpers.js"

test("no command prints help and exits 1", async () => {
  const r = await runCLI([])
  expect(r.exitCode).toBe(1)
  expect(r.stdout).toContain("gradconnection-cli")
})

test("bare --help prints help (help-on-no-command convention, exit 1)", async () => {
  const r = await runCLI(["--help"])
  expect(r.exitCode).toBe(1)
  expect(r.stdout).toContain("USAGE")
})

test("<command> --help prints help and exits 0", async () => {
  const r = await runCLI(["search", "--help"])
  expect(r.exitCode).toBe(0)
  expect(r.stdout).toContain("USAGE")
})

test("unknown command errors on stderr with JSON, exit 1", async () => {
  const r = await runCLI(["frobnicate"])
  expect(r.exitCode).toBe(1)
  const err = JSON.parse(r.stderr)
  expect(err.code).toBe("BAD_CMD")
})

test("search --page non-numeric errors on stderr, exit 1", async () => {
  const r = await runCLI(["search", "-q", "test", "--page", "abc"])
  expect(r.exitCode).toBe(1)
  const err = JSON.parse(r.stderr)
  expect(err.code).toBe("BAD_ARG")
})

test("detail with a bare slug (no employer path) is rejected", async () => {
  const r = await runCLI(["detail", "some-random-slug-4"])
  expect(r.exitCode).toBe(1)
  const err = JSON.parse(r.stderr)
  expect(err.code).toBe("BAD_URL")
})

test("detail with no argument errors, exit 1", async () => {
  const r = await runCLI(["detail"])
  expect(r.exitCode).toBe(1)
  const err = JSON.parse(r.stderr)
  expect(err.code).toBe("NO_ID")
})
