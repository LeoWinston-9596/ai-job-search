// Data source: GradConnection Australia (au.gradconnection.com, now "SEEK Grad").
// Public, server-rendered search + detail pages — no authentication.
// Search returns an HTML list of `box_container` job cards; detail returns a
// single posting page with a server-rendered `campaign-content` description.
// robots.txt allows these paths (only /*track-link, /*calendar, /universities/*
// are disallowed). Parsed with regex: the card markup is shallow and stable.

export const BASE = "https://au.gradconnection.com"
export const SEARCH_PATH = "/jobs/"

export function writeError(error: string, code: string): void {
  process.stderr.write(JSON.stringify({ error, code }) + "\n")
}

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36"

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

export interface JobCard {
  id: string // the posting slug (last path segment)
  title: string
  company: string | null
  companySlug: string | null
  location: string | null
  closing: string | null // e.g. "Closing in 11 days"
  date: string | null // GradConnection cards do not expose a posting date
  url: string
}

export interface JobDetail extends JobCard {
  description: string | null
  applyUrl: string | null
}

function numericEntity(cp: number): string {
  return cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : ""
}

export function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, dec) => numericEntity(parseInt(dec, 10)))
    .replace(/&#[xX]([0-9a-fA-F]+);/g, (_, hex) => numericEntity(parseInt(hex, 16)))
    .replace(/&nbsp;/g, " ")
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
}

export function clean(html: string): string {
  return decodeHtmlEntities(stripTags(html))
}

/** Absolutise a GradConnection href and derive the posting slug from it. */
function slugFromHref(href: string): string {
  const path = href.replace(/[?#].*$/, "").replace(/\/+$/, "")
  const parts = path.split("/").filter(Boolean)
  return parts[parts.length - 1] || path
}

/**
 * Parse the search results: a list of `<section class="box_container">` cards.
 * Split on the container class and parse each chunk independently so one
 * malformed card cannot break the rest.
 */
export function parseJobCards(html: string): JobCard[] {
  const results: JobCard[] = []
  const chunks = html.split(/class="box_container"/).slice(1)

  for (const chunk of chunks) {
    // Title + posting URL live in the header anchor.
    const link = chunk.match(
      /class="box-header-title"[^>]*href="([^"]+)"/i,
    )
    if (!link) continue
    const href = decodeHtmlEntities(link[1])
    const url = href.startsWith("http") ? href : BASE + href
    const id = slugFromHref(href)

    // Prefer the anchor's title attribute ("View <Title>"); fall back to <h3>.
    let title: string | null = null
    const titleAttr = chunk.match(/class="box-header-title"[^>]*\stitle="([^"]*)"/i)
    if (titleAttr) title = decodeHtmlEntities(titleAttr[1]).replace(/^View\s+/i, "").trim()
    if (!title) {
      const h3 = chunk.match(/class="box-header-title"[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>/i)
      if (h3) title = clean(h3[1])
    }
    if (!title) continue

    // Company name + employer slug.
    let company: string | null = null
    let companySlug: string | null = null
    const emp = chunk.match(/class="box-employer-name"[\s\S]*?<\/div>/i)
    if (emp) {
      const empSlug = emp[0].match(/href="\/employers\/([^/"]+)\//i)
      if (empSlug) companySlug = empSlug[1]
      const para = emp[0].match(/class="box-header-para"[^>]*>([\s\S]*?)<\/p>/i)
      if (para) company = clean(para[1]) || null
    }

    // Location (often empty for national graduate programs).
    let location: string | null = null
    const demo = chunk.match(/class="box-demographics"[^>]*>([\s\S]*?)<\/div>/i)
    if (demo) location = clean(demo[1]) || null

    // Closing interval, e.g. "Closing in 11 days".
    let closing: string | null = null
    const close = chunk.match(/class="closing-in[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
    if (close) closing = clean(close[1]) || null

    results.push({ id, title, company, companySlug, location, closing, date: null, url })
  }

  return results
}

/** Parse a single posting page. */
export function parseJobDetail(html: string, url: string): JobDetail {
  // og:title is "<Company> - <Title> | SEEK Grad (formerly GradConnection)".
  const og = html.match(/property="og:title"\s+content="([^"]+)"/i)
  let company: string | null = null
  let title = "(untitled)"
  if (og) {
    let t = decodeHtmlEntities(og[1]).replace(/\s*\|\s*SEEK Grad.*$/i, "").trim()
    const dash = t.indexOf(" - ")
    if (dash > 0) {
      company = t.slice(0, dash).trim()
      title = t.slice(dash + 3).trim()
    } else {
      title = t
    }
  }

  // Employer slug from the first /employers/<slug>/ link on the page.
  let companySlug: string | null = null
  const empSlug = html.match(/href="\/employers\/([^/"]+)\//i)
  if (empSlug) companySlug = empSlug[1]

  // Description: the server-rendered `campaign-content` block. Slice from *after*
  // the opening tag's `>` (not mid-tag) so the tag's own attributes don't leak in.
  let description: string | null = null
  let fullText = ""
  const open = html.match(/class="[^"]*campaign-content[^"]*"[^>]*>/i)
  if (open) {
    const startIdx = (open.index ?? 0) + open[0].length
    const rest = html.slice(startIdx)
    const end = rest.search(/<\/section>/i)
    const body = end >= 0 ? rest.slice(0, end) : rest.slice(0, 20000)
    const withBreaks = body
      .replace(/<\s*br\s*\/?>/gi, "\n")
      .replace(/<\/(p|li|ul|ol|div|h\d|section)>/gi, "\n")
    fullText = decodeHtmlEntities(stripTags(withBreaks)).replace(/\n{3,}/g, "\n\n").trim()
    // Trim the trailing login-modal boilerplate that shares the section.
    let text = fullText
    const cut = text.search(/(?:×\s*)?Sign up or login to apply/i)
    if (cut >= 0) text = text.slice(0, cut).trim()
    description = text || null
  }

  // Location: cards lack it, but the detail body carries a "Locations:" label.
  let location: string | null = null
  const locM = fullText.match(/Locations?:\s*(.+?)\s+(?:ACCEPTS|Closing Date|Work rights|Job type|Disciplines|$)/i)
  if (locM) location = decodeHtmlEntities(locM[1]).replace(/\s*(?:,\s*)?\.\.\. show more.*$/i, "").trim() || null

  // Closing interval / date, if the page shows one.
  let closing: string | null = null
  const close = html.match(/class="closing-in[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
  if (close) closing = clean(close[1]) || null
  if (!closing) {
    const cd = fullText.match(/Closing Date:\s*([^×\n]+?)(?:\s*×|\s*Apply|\s*Sign up|$)/i)
    if (cd) closing = cd[1].trim() || null
  }

  const id = slugFromHref(url)
  return {
    id,
    title,
    company,
    companySlug,
    location,
    closing,
    date: null,
    url,
    description,
    applyUrl: url,
  }
}

/**
 * Coarse location slug for the `locations=` query param. GradConnection's
 * location filter is unreliable for national graduate programs (many are
 * listed for every city), so this is best-effort — the keyword `--query`
 * (`title=`) is the primary filter. e.g. "Sydney NSW" -> "sydney".
 */
export function locationSlug(loc: string): string {
  return loc
    .toLowerCase()
    .split(",")[0]
    .replace(/\b(nsw|vic|qld|wa|sa|act|nt|tas)\b/g, "")
    .trim()
    .replace(/\s+/g, "-")
}
