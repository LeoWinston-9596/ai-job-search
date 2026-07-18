// Data source: SEEK Australia (au.seek.com) public search-results pages.
// SEEK server-renders search results into a `window.SEEK_REDUX_DATA` JSON blob
// embedded in the page HTML; we extract that blob and read the jobs array from
// it, which is far more stable than scraping the rendered card markup.
//
// robots.txt compliance (au.seek.com/robots.txt) shapes what this CLI does:
//   Disallow: */job/          -> job DETAIL pages are off-limits (detail degrades
//                                to returning the URL; it never fetches /job/).
//   Disallow: *?              -> query-string URLs are disallowed in general...
//   Allow:    *?keywords      -> ...except those led by ?keywords.
//   Disallow: /graphql, /api/jobsearch/  -> the search APIs are off-limits.
// We therefore fetch the query-less canonical PATH form of the search page
// (e.g. /machine-learning-engineer-jobs/in-All-Australia), which matches no
// Disallow rule. Pagination is only available via ?page=N (a disallowed
// query URL), so this CLI serves page 1 only — see runSearch.

export const SEEK_BASE = "https://au.seek.com"

export function writeError(error: string, code: string): void {
  process.stderr.write(JSON.stringify({ error, code }) + "\n")
}

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"

/** Fetch HTML with exponential backoff on 429/5xx. Returns "" on a 404. */
export async function htmlFetch(url: string): Promise<string> {
  const maxRetries = 6
  let delay = 500
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const response = await fetch(url, {
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-AU,en;q=0.9",
      },
      redirect: "follow",
    })
    if (response.status === 429 || response.status >= 500) {
      if (attempt === maxRetries) {
        throw new Error(`Request failed: ${response.status} ${response.statusText}`)
      }
      const jitter = Math.floor(Math.random() * 500)
      await new Promise((r) => setTimeout(r, delay + jitter))
      delay = Math.min(delay * 2, 8000)
      continue
    }
    if (response.status === 404) return ""
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status} ${response.statusText}`)
    }
    return response.text()
  }
  throw new Error("Request failed after max retries")
}

/**
 * Turn a keyword query into SEEK's search path slug, e.g.
 * "Machine Learning Engineer" -> "machine-learning-engineer-jobs".
 * SEEK canonicalises loose slugs itself (redirecting query-less -> query-less),
 * so an approximate slug still resolves.
 */
export function querySlug(query: string): string {
  const slug = query
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
  return `${slug || "all"}-jobs`
}

/**
 * Turn a location into SEEK's "/in-<Location>" path segment, e.g.
 * "All Australia" -> "/in-All-Australia", "Sydney NSW" -> "/in-Sydney-NSW".
 * Returns "" when no location is given (a keyword-only search).
 */
export function locationSlug(location: string | undefined): string {
  if (!location || !location.trim()) return ""
  const slug = location
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
  return slug ? `/in-${slug}` : ""
}

/** Build the query-less, robots-allowed page-1 search URL. */
export function buildSearchUrl(query: string, location: string | undefined): string {
  return `${SEEK_BASE}/${querySlug(query)}${locationSlug(location)}`
}

/**
 * Extract the `window.SEEK_REDUX_DATA = {...}` object from a search page.
 * Uses a string-aware balanced-brace scan rather than a regex, because the
 * JSON contains braces and `};` sequences inside string values that a
 * non-greedy regex would truncate on. Returns null if not found/parseable.
 */
export function extractReduxData(html: string): unknown | null {
  const marker = "SEEK_REDUX_DATA"
  const at = html.indexOf(marker)
  if (at === -1) return null
  const start = html.indexOf("{", at)
  if (start === -1) return null

  let depth = 0
  let inStr = false
  let esc = false
  let end = -1
  for (let k = start; k < html.length; k++) {
    const c = html[k]
    if (esc) {
      esc = false
      continue
    }
    if (c === "\\") {
      esc = true
      continue
    }
    if (c === '"') {
      inStr = !inStr
      continue
    }
    if (inStr) continue
    if (c === "{") depth++
    else if (c === "}") {
      depth--
      if (depth === 0) {
        end = k + 1
        break
      }
    }
  }
  if (end === -1) return null
  try {
    return JSON.parse(html.slice(start, end))
  } catch {
    return null
  }
}

export interface JobCard {
  id: string
  title: string
  company: string | null
  location: string | null
  date: string | null // ISO 8601 listing date
  dateDisplay: string | null // e.g. "3d ago"
  salary: string | null
  workType: string | null
  workArrangement: string | null // Remote / Hybrid / On-site
  teaser: string | null
  url: string
}

interface RawJob {
  id?: unknown
  title?: unknown
  companyName?: unknown
  advertiser?: { description?: unknown }
  locations?: Array<{ label?: unknown }>
  listingDate?: unknown
  listingDateDisplay?: unknown
  salaryLabel?: unknown
  workTypes?: unknown
  workArrangements?: { displayText?: unknown }
  teaser?: unknown
}

function str(v: unknown): string | null {
  return typeof v === "string" && v.trim() !== "" ? v : null
}

/** Navigate the redux blob to results.results.jobs and map each entry. */
export function parseJobs(html: string): JobCard[] {
  const data = extractReduxData(html)
  const jobs = (data as any)?.results?.results?.jobs
  if (!Array.isArray(jobs)) return []

  const cards: JobCard[] = []
  const seen = new Set<string>()
  for (const raw of jobs as RawJob[]) {
    const id = str(raw.id) ?? (typeof raw.id === "number" ? String(raw.id) : null)
    const title = str(raw.title)
    if (!id || !title) continue // skip malformed entries, keep the rest
    if (seen.has(id)) continue // SEEK repeats promoted jobs as organic entries
    seen.add(id)

    const location =
      Array.isArray(raw.locations) && raw.locations.length > 0
        ? raw.locations
            .map((l) => str(l?.label))
            .filter((x): x is string => x !== null)
            .join("; ") || null
        : null

    const workType = Array.isArray(raw.workTypes)
      ? (raw.workTypes as unknown[]).map((w) => str(w)).filter((x): x is string => x !== null).join(", ") || null
      : null

    cards.push({
      id,
      title,
      company: str(raw.companyName) ?? str(raw.advertiser?.description),
      location,
      date: str(raw.listingDate),
      dateDisplay: str(raw.listingDateDisplay),
      salary: str(raw.salaryLabel),
      workType,
      workArrangement: str(raw.workArrangements?.displayText),
      teaser: str(raw.teaser),
      url: `${SEEK_BASE}/job/${id}`,
    })
  }
  return cards
}

/**
 * Client-side recency filter. SEEK's date-range parameter is a disallowed
 * query URL, so --jobage is applied here against each job's ISO listingDate
 * rather than pushed to the server. Jobs with no parseable date are kept.
 */
export function filterByJobAge(cards: JobCard[], days: number): JobCard[] {
  if (!days || days <= 0 || days >= 9999) return cards
  const cutoff = Date.now() - days * 86400_000
  return cards.filter((c) => {
    if (!c.date) return true
    const t = Date.parse(c.date)
    return isNaN(t) ? true : t >= cutoff
  })
}

/** Extract a SEEK job ID from a bare ID or a /job/<id> URL. */
export function normalizeId(input: string): string | null {
  const bare = input.match(/^\d{5,}$/)
  if (bare) return input
  const url = input.match(/\/job\/(\d{5,})/) || input.match(/(\d{5,})/)
  return url ? url[1] : null
}
