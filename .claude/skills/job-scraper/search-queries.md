# Search Queries for Job Scraper

Configured for Zhijia Zhang — ML / computer vision, Wollongong + Sydney + Australia-wide remote.

## Work-rights gate (apply before anything else)

This is a **hard filter**, not a ranking signal. See `CLAUDE.md` for the full table.

| Role shape | Verdict |
|-----------|---------|
Only four role shapes are in scope (**narrowed 2026-07-30 at the candidate's direction**):

| Role shape | Verdict |
|-----------|---------|
| **Graduate program** (2027 intakes and later) | **PASS** — highest priority, and recruiting now |
| **Full-time starting Dec 2026 or later** (including deferred starts) | **PASS** |
| **Part-time** within **48h per fortnight** | **PASS** |
| **Placement / internship / vacation program / co-op** within **48h per fortnight** | **PASS** |
| **Full-time ongoing with an immediate or pre-Dec-2026 start** | **FAIL — drop it.** Do not surface as a near-miss; the old "surface strong fits anyway" rule is retired. |

Unrestricted work rights during scheduled course breaks; 48h/fortnight during session, and **session is in progress now** (the break ended 26 Jul 2026).

## Installed portal CLIs (primary for `/scrape`)

`/scrape` discovers every portal skill under `.agents/skills/*/SKILL.md` and runs its CLI first. Shipped country-agnostic CLIs include `linkedin-search` and `freehire-search`; the Danish demos (Jobindex, Jobbank, Jobdanmark, Jobnet) ship too but are **not relevant to this profile** — ignore their results.

The `site:` query templates below are the **WebSearch fallback** — for portals without a CLI, company career pages, or when a CLI fails.

**seek.com.au** — the dominant Australian job board — is now covered by the `seek-search` CLI (`.agents/skills/seek-search/`), which `/scrape` picks up automatically. The `site:seek.com.au` queries below remain as a WebSearch fallback for when the CLI is unavailable or for detail pages the CLI cannot fetch (SEEK's robots.txt disallows `/job/` scraping, so use the fallback or a browser to read a full posting).

**gradconnection.com.au** (now **SEEK Grad**) — the main Australian graduate/internship/entry-level board — is covered by the `gradconnection-search` CLI (`.agents/skills/gradconnection-search/`), auto-discovered by `/scrape`. It exposes **no posting date** (grad programs post far ahead), so it **ignores `--jobage`** — filter by `--query` and judge on the closing date. `detail` needs the full posting URL. The `site:gradconnection.com.au` queries below remain a WebSearch fallback.

**prosple.com/au** — **no CLI (not feasible).** Prosple sits behind a Cloudflare JavaScript challenge: every URL returns an HTTP 202 JS-gate page to any plain HTTP client (including `bun`'s `fetch`), which a zero-dependency CLI cannot pass. Use the `site:au.prosple.com` WebSearch fallback queries only.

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

**Role-shape modifiers (apply to every category — narrowed 2026-07-30).** The topic queries below find the right *kind* of work; these terms find the right *shape*. Add at least one to each topic query, or run the topic query and then filter results by shape:

```
part-time OR "part time" OR casual
placement OR "industry placement" OR internship OR intern OR "vacation program" OR "vacationer" OR co-op
"graduate program" OR "graduate engineer" OR 2027 OR "2027 intake"
"start date" 2027 OR "commencing 2027" OR "deferred start"
```

A topic query run without a shape modifier will return mostly immediate-start full-time roles, all of which are now out of scope — do not spend result budget on them.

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
site:au.prosple.com graduate program engineering OR software OR "data" 2027 Sydney
site:au.prosple.com "machine learning" OR "software engineer" internship OR graduate
site:seek.com.au "graduate program" "machine learning" OR "data" 2027
site:linkedin.com/jobs "graduate software engineer" Sydney 2027
```

Australian grad programs recruit **6-12 months ahead**, so 2027 intakes are opening now. These sidestep the visa cap entirely because the start date lands after the 485 begins. Do not deprioritise these because the start date feels distant.

### Priority 4b: Placements, Internships & Part-time (in-scope now, during session)

```
site:gradconnection.com.au internship OR "vacation program" software OR "data" OR "machine learning" Sydney
site:au.prosple.com internship OR "vacationer program" engineering OR software OR data Sydney
site:seek.com.au "part time" python OR "software engineer" OR "data" Sydney OR Wollongong OR "Remote Australia"
site:seek.com.au internship OR "industry placement" software OR "machine learning" OR data Sydney
site:linkedin.com/jobs "part-time" software engineer OR "data" Sydney OR "Remote Australia"
site:linkedin.com/jobs internship OR intern "machine learning" OR "software engineer" "New South Wales"
site:au.indeed.com "part time" OR internship python OR "software developer" Sydney OR Wollongong
uow.edu.au industry placement OR internship computer science
```

These are the only shapes that can start *now* under the 48h/fortnight cap, so they carry the whole near-term pipeline — treat them as equal in priority to the graduate programs above, not as a consolation category. Screen unpaid "exposure" placements down but not out; genuine paid work ranks above them.

### Priority 5: General Software & IT Engineering (broadened scope — any genuine IT technical role)

Scope broadened 2026-07-19: he is open to **any computer/IT technical role**, not only ML — software/backend/full-stack development, data engineering, cloud/DevOps, test automation — and is willing to learn a new stack. ML/CV stays Priority 1 (his strongest, most competitive match), but these are now **first-class targets**, not just a "wider net". **Exclude IT support / help-desk and data-annotation roles only** (see Exclusion Filter).

```
site:seek.com.au "software engineer" Python Sydney OR Wollongong
site:seek.com.au "backend developer" OR "back end engineer" Python Sydney
site:seek.com.au "full stack developer" Sydney OR "Remote Australia"
site:seek.com.au "data engineer" Sydney OR Wollongong OR "Remote Australia"
site:seek.com.au "python developer" Sydney OR Wollongong OR "Remote Australia"
site:seek.com.au "graduate software engineer" OR "junior software engineer" Sydney
site:seek.com.au "DevOps engineer" OR "cloud engineer" graduate OR junior Sydney
site:linkedin.com/jobs "software engineer" Python "New South Wales"
site:linkedin.com/jobs "backend engineer" remote Australia
site:linkedin.com/jobs "data engineer" OR "test automation" Australia
```

### Priority 0 (branch `explore/new-direction`, set 2026-08-11): In-house IT at mid-sized energy and industrial companies

**On this branch, run these FIRST.** The target is a 50+ person energy, utilities, mining, manufacturing or industrial-services company that needs someone to own IT internally: building systems, integrating tools, designing permissions, automating manual work, adding AI where it helps. See CLAUDE.md "Branch direction" and the redrawn deal-breaker boundary before excluding anything support-flavoured.

**Corrected 2026-08-11.** An earlier version of this section searched for IT Coordinator, Systems Administrator, IT Officer and identity/access titles. **Those are now excluded occupations — do not search them.** The sector is industrial; the role must be software development.

**Part-time first (set 2026-08-18).** The immediate-start exception is retired on this branch: full-time roles starting before Dec 2026 are excluded again, and part-time is now actively searched rather than passively accepted. Run these before the title queries below.

```
site:seek.com.au "part time" OR "part-time" developer OR programmer OR "software engineer" Sydney OR Wollongong
site:seek.com.au "part time" python OR automation manufacturing OR energy OR industrial NSW
site:seek.com.au casual OR "flexible hours" software developer NSW
site:linkedin.com/jobs "part-time" software engineer OR developer "New South Wales"
site:linkedin.com/jobs "part time" python OR automation OR "data" Sydney OR Wollongong
site:au.indeed.com "part time" software developer OR programmer NSW
```

Two things to watch when screening these. Most "part time" hits on a developer query are unrelated retail or admin roles that merely contain the phrase — discard fast. And a part-time or casual industrial software role is **worth more** than an equivalent full-time one here, because he can start it now rather than negotiating a deferral.

**Search by development title inside industrial employers:**

```
site:seek.com.au "software engineer" OR "software developer" mining OR energy OR utilities NSW
site:seek.com.au "applications developer" OR "systems analyst" manufacturing OR industrial NSW
site:seek.com.au "embedded software" OR "firmware engineer" NSW Sydney OR Wollongong
site:seek.com.au "control systems" software OR SCADA developer NSW
site:seek.com.au "automation engineer" python OR software energy OR manufacturing NSW
site:seek.com.au "AI engineer" OR "machine learning" mining OR energy OR utilities NSW
site:seek.com.au "solution designer" OR "technical designer" software energy OR industrial Sydney
site:linkedin.com/jobs "software engineer" energy OR mining OR manufacturing "New South Wales"
site:linkedin.com/jobs "embedded software engineer" graduate OR junior Sydney OR Wollongong
site:linkedin.com/jobs "developer" industrial OR process OR plant software Australia
site:au.indeed.com "software developer" manufacturing OR energy OR utilities NSW
```

**Games and multimedia (weakest of the five function areas — search, but score honestly):**

```
site:seek.com.au "game developer" OR "gameplay programmer" graduate OR junior Sydney
site:seek.com.au "multimedia developer" OR "graphics programmer" Sydney
site:linkedin.com/jobs "computer vision" OR "image processing" engineer Sydney OR "Remote Australia"
```

**Employer-led search is more productive than title-led search on this branch.** Mid-sized industrial firms post infrequently and often only on their own site. Worth sweeping directly: Illawarra and Southern Highlands manufacturers, Port Kembla industrial tenants, NSW energy and water utilities and their contractors, mining-services and industrial-automation firms with Wollongong or Sydney offices, and SCADA/control-system integrators.

**Screening rule specific to this branch — read the duty list, then apply in this order:**
1. **Excluded occupation?** Support Engineer, Hardware Technician, Customer Support Officer, Computer Network and Systems Engineer, or a support-shaped systems/network role. If yes, drop it regardless of sector fit or how interesting the duties sound.
2. **Does it contain real software development?** Writing and shipping code, analysing requirements, interpreting specifications, technical design, embedded design, or game/multimedia development. If none of those is genuine content, drop it.
3. Only then score sector, seniority and the rest.

A posting that is 70% endpoint and network administration with 30% "some scripting" fails step 2. Say so explicitly rather than surfacing it as a near-miss.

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
- **Remote (Australia-wide)** — acceptable, and **ranked identically to Sydney** (equal PASS). A role advertised as *Remote* / *Work from home* passes even when the employer is based in Melbourne, Brisbane, Perth, Adelaide or Canberra — **judge the work arrangement, not the company's HQ city.** Do not FLAG or down-rank a remote role because the company sits in a non-relocatable city.
- **Sydney South / Sutherland Shire / Campbelltown** — good middle ground, meaningfully shorter commute than the CBD
- **Melbourne, Brisbane, Perth, Adelaide, Canberra — on-site or hybrid requiring attendance** — **FAIL**, will not relocate. This applies only when physical presence is required; it never applies to a remote role at a company in those cities.
- **Offshore / overseas on-site** — FAIL

## Exclusion Filter

Reject outright (stated deal-breakers):
- **Full-time roles with an immediate or pre-Dec-2026 start** (added 2026-07-30). Out of scope regardless of fit — drop them rather than reporting them as near-misses. Check for a stated Dec-2026-or-later or deferred start before dropping; that shape is in scope.
- Data entry, data annotation, image labelling, "AI training data" roles. **Screen for these actively** — an OCR and labelme background attracts them, and they are often dressed up with ML-adjacent language.
- **IT support / help-desk / service-desk**, and non-technical roles: sales, customer success, manual-QA-only. He wants to build/do IT, not support it. (A "Support Engineer" title that is actually software/production engineering is fine — judge the tasks, not the title.)
- Roles requiring security clearance (Australian citizenship — he is not eligible)

**In scope (do NOT reject):** general (non-ML) software, backend, full-stack, data, cloud/DevOps and test-automation engineering roles are now first-class targets — see Priority 5. An IT role needing a stack he must learn is fine. Migration-list recognition is the candidate's own concern, not a filter applied here.

Flag but do not auto-reject:
- **Year-of-study requirements** ("penultimate year", "a semester remaining after the placement", "graduating after <date>"). He graduates Dec 2026 and fails these literally. **Never exclude on this alone** (set 2026-08-01) — these criteria are applied loosely and waived for strong candidates. Score, draft, and flag the mismatch as a stated risk. Note this does *not* rescue a posting that also fails the citizenship/PR gate.
- Roles requiring cloud (AWS/GCP/Azure) or MLOps as a hard requirement — a genuine gap, but often listed as nice-to-have. Score honestly; do not filter blind.
- Roles requiring "Australian experience" — near-universal soft preference, rarely a real gate.

## Date Filter

Only include jobs posted within the last 14 days, or with an application deadline that has not yet passed. If a posting date cannot be determined, include it but flag as "date unknown".

**Exception:** graduate programs frequently post 6-12 months ahead of the intake. Do not apply the 14-day filter to Priority 4 — judge those on the application closing date instead.

## Adapting Queries

If the user specifies a focus area, select queries from the matching category and also generate 2-3 custom queries for that focus. For example:
- `/scrape internship` -> Priority 4b + Priority 1 and 5 topic queries carrying the placement/internship shape modifier
- `/scrape parttime` -> Priority 4b part-time queries + Priority 1 and 5 topic queries carrying the part-time shape modifier
- `/scrape graduate` -> Priority 4, ignoring the 14-day date filter
- `/scrape vision` -> Priority 1, 2 and 3
