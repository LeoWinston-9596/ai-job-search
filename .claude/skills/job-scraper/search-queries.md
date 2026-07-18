# Search Queries for Job Scraper

Configured for Zhijia Zhang — ML / computer vision, Wollongong + Sydney + Australia-wide remote.

## Work-rights gate (apply before anything else)

This is a **hard filter**, not a ranking signal. See `CLAUDE.md` for the full table.

| Role shape | Verdict |
|-----------|---------|
| Start date **Dec 2026 or later** (grad programs, deferred starts) | **PASS** — highest priority, and recruiting now |
| Part-time / internship within **48h per fortnight**, starting before Dec 2026 | **PASS** |
| **Full-time ongoing, starting before Dec 2026** | **FAIL** — but surface it anyway if the fit is strong; employers often defer a start date |

Unrestricted work rights during scheduled course breaks; 48h/fortnight during session. Current break ends 26 Jul 2026.

## Installed portal CLIs (primary for `/scrape`)

`/scrape` discovers every portal skill under `.agents/skills/*/SKILL.md` and runs its CLI first. Shipped country-agnostic CLIs include `linkedin-search` and `freehire-search`; the Danish demos (Jobindex, Jobbank, Jobdanmark, Jobnet) ship too but are **not relevant to this profile** — ignore their results.

The `site:` query templates below are the **WebSearch fallback** — for portals without a CLI, company career pages, or when a CLI fails.

**seek.com.au** — the dominant Australian job board — is now covered by the `seek-search` CLI (`.agents/skills/seek-search/`), which `/scrape` picks up automatically. The `site:seek.com.au` queries below remain as a WebSearch fallback for when the CLI is unavailable or for detail pages the CLI cannot fetch (SEEK's robots.txt disallows `/job/` scraping, so use the fallback or a browser to read a full posting).

## Search Sites

Primary:
- **seek.com.au** — Australia's largest general job board. Covered by the `seek-search` CLI (page-1 search; `site:` fallback below for detail/deeper paging).
- **linkedin.com/jobs** — filter: Wollongong / Sydney / New South Wales / Australia (Remote); also covered by the `linkedin-search` CLI
- **au.indeed.com** — second general board, decent ML coverage
- **grad-programs**: `gradconnection.com.au`, `prosple.com/au` — Australian graduate program aggregators. **High priority given the Dec 2026 transition.**

Secondary (company career pages via Google):
- Direct `site:` searches against target employers

## Query Categories

Combine with location terms: `Wollongong`, `Sydney`, `NSW`, `Remote Australia`.

### Priority 1: Machine Learning / Computer Vision (core direction)

```
site:seek.com.au "machine learning engineer" Sydney
site:seek.com.au "computer vision" engineer Sydney OR Wollongong
site:seek.com.au "machine learning" intern OR internship Sydney
site:linkedin.com/jobs "machine learning engineer" "New South Wales"
site:linkedin.com/jobs "computer vision engineer" Australia
site:au.indeed.com "computer vision" PyTorch Sydney
site:seek.com.au "deep learning" engineer Sydney
site:linkedin.com/jobs "ML engineer" Sydney part-time OR internship
```

### Priority 2: OCR / Document AI / Medical Imaging (domain expertise — where he is strongest)

```
site:seek.com.au OCR "document" extraction Australia
site:seek.com.au "document AI" OR "intelligent document processing" Australia
site:linkedin.com/jobs OCR engineer Australia
site:seek.com.au "medical imaging" machine learning Sydney
site:seek.com.au "healthtech" OR "medtech" "machine learning" Sydney
site:linkedin.com/jobs "computer vision" healthcare Australia
```

### Priority 3: Industrial / Manufacturing Vision (his rare combination — mechanical background + defect detection)

```
site:seek.com.au "defect detection" OR "visual inspection" machine learning Australia
site:seek.com.au "machine vision" engineer NSW
site:seek.com.au "computer vision" manufacturing OR mining Australia
site:linkedin.com/jobs "quality inspection" "deep learning" Australia
```

This category is under-served and worth more attention than its volume suggests. Australian mining and manufacturing tech firms need vision engineers who understand the physical domain, and very few candidates have both.

### Priority 4: Graduate Programs (Dec 2026 / 2027 starts — pursue now)

```
site:gradconnection.com.au "machine learning" OR "data science" 2027
site:gradconnection.com.au software engineer graduate program 2027 Sydney
site:prosple.com/au graduate program engineering 2027 Sydney
site:seek.com.au "graduate program" "machine learning" OR "data" 2027
site:linkedin.com/jobs "graduate software engineer" Sydney 2027
```

Australian grad programs recruit **6-12 months ahead**, so 2027 intakes are opening now. These sidestep the visa cap entirely because the start date lands after the 485 begins. Do not deprioritise these because the start date feels distant.

### Priority 5: Broader Python / Data (wider net, part-time viable)

```
site:seek.com.au python developer part-time Sydney OR Wollongong
site:seek.com.au "data engineer" OR "data scientist" Wollongong
site:linkedin.com/jobs python engineer remote Australia part-time
site:seek.com.au "python" "machine learning" contract Australia
site:seek.com.au "AI engineer" Sydney
```

### Priority 6: Local / University-adjacent (Wollongong)

```
site:seek.com.au Wollongong "machine learning" OR "data" OR python
uow.edu.au careers research assistant machine learning
site:linkedin.com/jobs Wollongong engineer
```

Small volume, but no commute and a UOW connection already exists. Research-assistant roles at UOW are also one of the few realistic routes to fixing the empty publications and references sections.

## Location Filter

- **Wollongong / Illawarra** — ideal, no commute
- **Sydney** — acceptable, on-site or hybrid (~1.5h by train from Wollongong; verify he is willing to do this daily for any 5-day on-site role)
- **Remote (Australia-wide)** — acceptable
- **Sydney South / Sutherland Shire / Campbelltown** — good middle ground, meaningfully shorter commute than the CBD
- **Melbourne, Brisbane, Perth, Adelaide, Canberra (on-site)** — **FAIL**, will not relocate
- **Offshore / overseas on-site** — FAIL

## Exclusion Filter

Reject outright (stated deal-breakers):
- Data entry, data annotation, image labelling, "AI training data" roles. **Screen for these actively** — an OCR and labelme background attracts them, and they are often dressed up with ML-adjacent language.
- Non-technical roles: support, QA-only, sales engineering, customer success
- Roles requiring security clearance (Australian citizenship — he is not eligible)

Flag but do not auto-reject:
- Roles requiring cloud (AWS/GCP/Azure) or MLOps as a hard requirement — a genuine gap, but often listed as nice-to-have. Score honestly; do not filter blind.
- Roles requiring "Australian experience" — near-universal soft preference, rarely a real gate.

## Date Filter

Only include jobs posted within the last 14 days, or with an application deadline that has not yet passed. If a posting date cannot be determined, include it but flag as "date unknown".

**Exception:** graduate programs frequently post 6-12 months ahead of the intake. Do not apply the 14-day filter to Priority 4 — judge those on the application closing date instead.

## Adapting Queries

If the user specifies a focus area, select queries from the matching category and also generate 2-3 custom queries for that focus. For example:
- `/scrape internship` -> Priority 1 and 5 internship queries + custom part-time-viable searches
- `/scrape graduate` -> Priority 4, ignoring the 14-day date filter
- `/scrape vision` -> Priority 1, 2 and 3
