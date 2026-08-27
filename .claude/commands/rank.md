# /rank - Triage Scraped Jobs into a Ranked Shortlist

You are batch-scoring the jobs that `/scrape` has collected, so the user can decide where to spend `/apply` effort. `/scrape` finds and dedupes postings; `/apply` evaluates one at a time in depth. `/rank` is the bridge: it scores every new posting against the fit framework and returns a ranked shortlist.

`/rank` produces **triage scores**, not final evaluations. It scores from the posting text and the candidate profile only - no company research, no reviewer agent. `/apply`'s Step 1 evaluation (which adds company research) remains authoritative and always re-runs when the user applies.

Follow these steps **in order**.

---

## Step 0: Parse Input

`$ARGUMENTS` may contain:

- Nothing → rank all jobs with status `new` in `job_scraper/seen_jobs.json`
- A focus area (e.g. `/rank data science`) → rank only jobs whose title or stored fit-notes match the focus
- `--all` → re-rank every job that has not been applied to, including previously ranked ones (useful after the profile changes)
- `--top <N>` → shortlist size (default 5)
- `--compare-top <N>` → how many previously-ranked jobs to fold into the comparison pool (default 10; see Step 3)
- `--new-only` → skip the comparison pool and present only this run's freshly-scored jobs (opt-out of the merge added 2026-07-21; the original, pre-merge behavior)

By default (no flags), `/rank` always merges this run's fresh scores with the best of what's already ranked - see Step 3. A `/rank` run on its own, in isolation, only ever answers "how good are today's new postings," which is not the question that matters: the real question is whether today's new postings beat what's already sitting in the pipeline. Merging answers that directly instead of leaving the user to hold two separate tables in their head.

---

## Step 1: Load State

1. Read `job_scraper/seen_jobs.json`. If the file is missing or has no entries, tell the user to run `/scrape` first and stop.
2. Read `job_search_tracker.csv`. Build the exclusion set: any company+role already in the tracker is out of scope regardless of flags - it has been applied to or consciously tracked.
3. Select candidates: entries with status `new` (or all non-applied entries with `--all`), minus the exclusion set, filtered by the focus area if one was given.
4. If no candidates remain, say so ("Nothing new to rank - run /scrape to find fresh postings") and stop.
5. Read the scoring framework and profile **once**:
   - `.claude/skills/job-application-assistant/04-job-evaluation.md`
   - `.claude/skills/job-application-assistant/01-candidate-profile.md`

State how many jobs will be ranked before proceeding.

---

## Step 2: Batch-Fetch and Score

Dispatch parallel `general-purpose` agents via the **Agent tool**, ~5 jobs per agent (a single agent is fine for ≤5 jobs). Token-efficiency rules, consistent with `/apply`:

- Pass each agent everything it needs **inline in the prompt** - the job list (title, company, URL) and a compact scoring rubric extracted from the files you read in Step 1: the strong/moderate/weak skill match areas, direct/adjacent experience domains, behavioral thrive/drain factors, career goals, deal-breakers, and the location constraints. Do **not** make agents re-read the profile files.
- Agents fetch each posting URL with WebFetch and score **only from actually fetched content**. If a URL is dead, redirects to a listing page, or the posting has expired, the agent marks that job `expired` - it never scores from the title alone and never fabricates posting content.
- **A portal that blocks WebFetch is not an expired posting.** Some portals return HTTP 403 to WebFetch while their postings are perfectly live. Marking those `expired` silently deletes a whole portal's worth of jobs from the ranking, and because the failure is per-portal rather than per-job, it removes an entire *category* rather than a random sample. Before dispatching, check each portal's `.agents/skills/*/SKILL.md` for a `detail` command and tell the agents to use it for that portal's URLs instead of WebFetch. Known cases:
  - **`au.gradconnection.com` returns HTTP 403 to WebFetch.** Use `bun run .agents/skills/gradconnection-search/cli/src/cli.ts detail "<url>" --format json`. This portal carries the graduate programs and 2027 intakes - the highest-value shape for a candidate whose work rights open on graduation - so losing it is the most expensive silent failure in this command.
  - **`au.seek.com` job pages are disallowed to the `seek-search` CLI** (SEEK's robots.txt blocks `/job/`), but WebFetch retrieves them. The CLI's `detail` only returns the canonical URL. Use WebFetch here - the opposite of the GradConnection case.
  - Instruct agents to only mark a job `expired` when the posting itself shows as closed, or when **both** routes have failed. An agent that reports 403s should trigger a re-fetch pass through the portal's CLI, not acceptance of the result.
- Scope is triage: posting text vs. rubric. **No company research, no salary lookup, no web searches** - that depth belongs to `/apply`.

Each agent returns a JSON array, one object per job:

```json
{
  "key": "<the job's key in seen_jobs.json>",
  "status": "scored" | "expired",
  "scores": { "technical": 0-100, "experience": 0-100, "behavioral": 0-100, "career": 0-100 },
  "location": "PASS" | "FAIL" | "FLAG",
  "deadline": "YYYY-MM-DD" | null,
  "strengths": ["1-3 bullets, grounded in the posting text"],
  "gaps": ["1-3 bullets, honest"],
  "language": "<posting language>"
}
```

Scoring uses the dimension definitions from `04-job-evaluation.md` verbatim. The honesty rule applies to triage too: gaps are stated, never smoothed over, and a posting that is a poor fit gets a low score even if it looks prestigious.

---

## Step 3: Aggregate and Rank

Back in the main context, for each newly scored job:

1. Compute the overall score with the weighting from `04-job-evaluation.md` (Technical 30%, Experience 25%, Behavioral 15%, Career Alignment 30%; location is unweighted).
2. Map to the framework's verdict bands (Strong Fit 75+, Good Fit 60-74, Moderate Fit 45-59, Weak Fit 30-44, Poor Fit <30).
3. **Location veto:** `FAIL` (e.g. requires relocation) excludes the job from the shortlist no matter the score - list it separately with the reason. `FLAG` (e.g. heavy travel) stays in the ranking but carries a visible ⚠ marker for the user to judge.
4. **Deadline urgency:** a deadline within 7 days gets a 🔥 marker and wins ties. A deadline that has already passed moves the job to `expired`.

Sort this run's newly scored jobs by overall score (descending), urgency as tiebreaker.

### Merge with the existing top tier (default; skip if `--new-only`)

A freshly-scored batch answers "how good are today's postings" in isolation, which is the wrong question - the user needs to know whether today's postings beat what's already in the pipeline, not just how they rank against each other. Build a single **comparison pool** and rank everything together:

1. From `job_scraper/seen_jobs.json`, collect every entry with `status: "ranked"` that is **not** in this run's newly-scored set, has not been vetoed (`location_gate` / location is not `FAIL`, eligibility is not `FAIL` if the field is present), and does not appear in `job_search_tracker.csv` (already applied, rejected, or otherwise tracked - `/rank` only compares live options). Sort these by their existing `rank_score` (do not re-score them; re-scoring is `--all`'s job, not the default merge) and take the top `<N>` (default 10, or `--compare-top`'s value).
2. Combine that carried-forward top tier with this run's newly-scored, non-vetoed jobs into one pool.
3. Sort the combined pool by overall score (descending), urgency as tiebreaker - the same rule used to sort this run's own jobs just above.
4. Tag each row with its origin - 🆕 for a job scored in this run, nothing for a carried-forward job - so the user can see at a glance whether the top of the list is new or already-known. This tag is presentational only; it does not affect sort order.

If fewer than `<N>` previously-ranked, non-vetoed jobs exist (including zero, e.g. the very first `/rank` run), just use however many there are - do not pad the pool or treat a short list as an error.

---

## Step 4: Update State

Update `job_scraper/seen_jobs.json` in place for **this run's newly scored jobs only** - these fields are additive to the scraper's schema:

- Ranked jobs: set `"status": "ranked"` and add `"rank_score": <overall>`, `"rank_verdict": "<band>"`, `"rank_date": "YYYY-MM-DD"`
- Dead or past-deadline jobs: set `"status": "expired"`

The carried-forward top tier from the merge step is read-only here - it already has these fields from its own `/rank` run and is not rewritten just because it appeared in this run's comparison pool. Do not modify `job_search_tracker.csv` - that file records applications, and `/rank` never applies. Re-running `/rank` is idempotent: already-`ranked` jobs are skipped unless `--all` re-scores them.

---

## Step 5: Present the Shortlist

```
## Job Ranking - YYYY-MM-DD

Scored <N> new postings this run. Merged with the top <M> already-ranked jobs still in play
(<X> shortlisted from the combined pool, <Y> below threshold, <Z> expired/vetoed this run).

### Shortlist (new + top-ranked combined)

| # | | Score | Verdict | Title | Company | Location | Deadline | |
|---|---|-------|---------|-------|---------|----------|----------|---|
| 1 | 🆕 | 78 | Strong Fit | ... | ... | ... | ... | 🔥 |
| 2 |   | 74 | Good Fit | ... | ... | ... | ... | |

(🆕 = scored in this run; no marker = carried forward from an earlier /rank still in the top tier)

### Why these ranked highest
**1. <Title> at <Company> (78)** - [2-3 strength bullets and the honest gap, from the agent's findings, or from the job's stored notes if carried forward]
[repeat for each shortlisted job]

### Below threshold
| | Score | Verdict | Title | Company | One-line reason |

### Excluded
- <Title> at <Company> - location FAIL: requires relocation
- <Title> at <Company> - expired <date>
```

Rules for the presentation:

- Every claim traces to fetched posting text or the profile - no invented details. For a carried-forward job, reuse its stored strengths/gaps from its original `/rank` run rather than re-deriving or guessing at them.
- State plainly whether the top of the list is new or already-known - that is the entire point of merging, so do not bury the 🆕 tag or describe the list as if every row were freshly scored.
- Say explicitly that these are **triage scores from the posting text only**, and that `/apply` will re-evaluate with company research before anything is drafted.
- Then ask: "Want to apply to any of these? Give me the number(s) and I'll start with the full `/apply` workflow."
- If the user picks one, run the `/apply` workflow on that job's URL, passing the triage verdict as prior context but **re-running the full Step 1 evaluation** - triage never substitutes for it.

---

## Important Rules

1. **Never rank unfetched postings.** A job whose posting cannot be retrieved is marked expired, not guessed at. But confirm *why* it could not be retrieved first - a portal-wide fetch block is a tooling failure, not an expired job, and it silently removes a whole category from the ranking. See the fetch-route rules in Step 2.
2. **Triage depth only.** No company research, no salary lookups, no reviewer agents - `/rank` exists to be cheap enough to run on every scrape batch.
3. **Deal-breakers veto scores.** A 90-point job that fails a location deal-breaker is excluded, not ranked first.
3a. **Role shape is a gate, not a score (set 2026-07-30).** Only four shapes are in scope: part-time, placement/internship, full-time starting Dec 2026 or later, and graduate programs. A full-time role with an immediate or pre-Dec-2026 start is **excluded before scoring** — not ranked, not listed as a near-miss. Check the posting for a stated Dec-2026-or-later or deferred start before excluding. Pass this gate to the triage agents inline alongside the deal-breakers.
4. **Honest scoring.** Gaps are reported per job; a low-scoring posting is presented as such. The score bands and weights come from `04-job-evaluation.md` - if the user disagrees with a ranking, the fix is updating their profile or the framework, not bending scores.
5. **State stays consistent.** `seen_jobs.json` fields are only added, never restructured, so `/scrape`'s dedup keeps working; the tracker is read-only for this command.
6. **Rank against the field, not in isolation (default behavior).** Every `/rank` run merges its fresh scores with the top already-ranked jobs (`--compare-top`, default 10) unless `--new-only` is passed. A new posting that scores 60 is not "good" in the abstract - it is only worth `/apply` effort if it beats what is already sitting at the top of the pipeline, and the merged view is what answers that. Never silently drop back to showing only this run's jobs; that is an explicit opt-out (`--new-only`), not the default.
