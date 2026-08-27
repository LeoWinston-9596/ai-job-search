---
framework_version: 1.2.0
---

# Job Evaluation Framework

<!-- SETUP: Skill match areas and career goals are personalized by running /setup -->

## Scoring Dimensions

Evaluate each job posting against these five dimensions:

### 1. Technical Skills Match (0-100)
How well do the required/preferred skills align with the candidate's capabilities?

| Score | Meaning |
|-------|---------|
| 80-100 | Core requirements are primary skills |
| 60-79 | Most requirements match, 1-2 gaps that are learnable |
| 40-59 | Partial match, significant upskilling needed |
| 0-39 | Fundamental mismatch |

**Strong match areas:** Python; PyTorch; OpenCV; OCR (PaddleOCR); object detection (YOLO, R-CNN); semantic segmentation (UNet, HRNet, DeepLabV3); image classification (VGG, ResNet, MobileNet); medical document data extraction; industrial defect detection

**Moderate match areas:** ONNX / TensorRT inference; Django; Docker; scikit-learn; GAN-based data augmentation; big-data engineering (in progress via the Master's, not yet applied in industry); Linux

**Weak match areas:** NLP and LLMs (awareness of ChatGPT/SAM only, no working experience — do not score these as a match); cloud platforms (AWS/GCP/Azure — absent from every source document); MLOps and CI/CD for models; distributed systems at production scale; research and publication track record (none); SQL and data warehousing (unevidenced)

**General software / IT skills — now in scope (broadened 2026-07-19).** The target is no longer only ML/algorithm work: **any genuine computer/IT technical role counts** (software, backend, full-stack, data engineering, cloud/DevOps, test automation, general development). His Python engineering, Django, Docker, git, Linux and the backend/service fundamentals behind his production systems are real, transferable strengths for these roles — score them as genuine matches, not adjacent guesses. Where a general IT role needs a stack he lacks (a specific cloud, a JS framework, Go/Java, etc.), treat it as a **learnable gap he is willing to close**, not a fundamental mismatch — do not score it like a missing ML core skill.

**Branch `explore/new-direction` (set 2026-08-11): scoring in-house IT roles at mid-sized energy and industrial companies.** Reweight as follows for postings that fit that target; leave every other posting scored as above.

- **The mechanical engineering degree and the three years at Nanjing Kangni score as a STRENGTH, not as pre-pivot ballast.** A 50-person industrial firm hiring its first real IT person is choosing between people who understand computing and people who understand the business. He is both, and almost nobody in the applicant pool will be. Weight this up explicitly; the main-line instruction to keep Kangni to one or two bullets does not apply here.
- **ML/CV depth becomes a differentiator rather than the core.** Score it as "can add AI where it genuinely helps", not as the job. Do not down-score a posting for having no ML content.
- **Apply the hard function filter BEFORE scoring (corrected 2026-08-11).** Support Engineer, Hardware Technician, Customer Support Officer and Computer Network and Systems Engineer are excluded occupations on this branch, and the role must contain genuine software development, requirements analysis, specification and technical design, embedded design, or game/multimedia development. A posting failing that is not scored at all, however well the sector fits. See CLAUDE.md "Function filter on this branch".
- **Embedded and games/multimedia score entry-level.** No C/C++, microcontrollers, RTOS or PCB work; no game engines or graphics programming. The honest bridge to *multimedia* is OpenCV, detection, segmentation and the ONNX latency work; there is no bridge to *games*. Score accordingly and never claim games capability.
- **What transfers honestly:** Python, PyTorch, OpenCV, Django, Docker, git, Linux, production ownership of a live service for fourteen months, requirements-gathering on-site with a client team, and the industrial domain itself.
- **Career Alignment:** treat this as a legitimate Australian foothold rather than a detour. It is a smaller employer, likely no graduate-program bureaucracy, and the visa gate that closes most Australian graduate programs to him is far less common at this size. Do not down-score it for not being an ML role.

### 2. Experience Match (0-100)
Does work history align with what they're looking for?

| Score | Meaning |
|-------|---------|
| 80-100 | Direct experience in the same domain and role type |
| 60-79 | Related experience, transferable skills clear |
| 40-59 | Adjacent experience, would need to make the case |
| 0-39 | Unrelated experience |

**Read this before scoring experience on any posting.** Total employment is ~6.5 years (Jul 2018 – Dec 2024), but **only ~2 to 2.5 years is computer-related work**: 3 years were mechanical engineering, and the DeepBlue period (2y1m) was approximately half learning ML and half working. The genuinely solid ML/CV record is the Farben/Ping An role (1y4m) plus partial credit for DeepBlue. **Score against ~2 years of ML experience, not 6.5.**

**Strong:** OCR and document data extraction at enterprise scale (the Ping An system — fully his, and the profile's anchor); Python engineering; production computer vision with a measurable reliability bar

**Moderate:** General computer vision beyond OCR; data strategy for vision systems (synthetic data, class imbalance, annotation pipelines); industrial visual inspection; healthcare-adjacent data work; mechanical and manufacturing domain (3 years, pre-pivot — genuinely differentiating in industrial ML, worthless elsewhere)

**Entry-level:** General ML engineering beyond vision; anything cloud-native; MLOps; NLP/LLM roles; data engineering at scale; research positions; model architecture selection and design (he has not owned this — the source CV claimed he did, and he does not); any role requiring Australian local experience (he has none — a real and repeated screening obstacle, not a soft gap)

**Calibration notes:**
- **Seniority is the biggest scoring trap here.** The instinct is to read "6.5 years" and score him mid-level. Do not. Against a posting asking for 5+ years of ML, he is **not** a match. Against 1-3 years of ML with a preference for maturity and production instincts, he is strong. Senior ML titles should score low on experience match regardless of how well the technical skills line up.
- All industry experience is **offshore (China)** and at companies Australian employers will not recognise. Farben, DeepBlue and Kangni carry no local brand equity. Ping An Group is the one internationally recognisable name, and the Farben role was on-site with Ping An Technology — surface that association wherever truthful.
- Experience is **narrow as well as short**: essentially one fully-owned production system, plus contributory work on two others. All vision, all extraction/detection shaped. Postings wanting breadth across the ML lifecycle should score well below what the skills list suggests.
- The **career break** (Dec 2024 → present) is study, not unemployment. No defensive framing needed.
- **The pivot is an asset, not a liability, in the right posting.** Mechanical engineering plus production defect detection is rare in Australia. In industrial, manufacturing and mining ML, weight it up. Everywhere else, it is three years that do not count.
- **General software / IT engineering is now in scope (broadened 2026-07-19).** His Farben/Ping An and DeepBlue work was real production **software** engineering in Python, not only model work. For a general developer / backend / data-engineering / cloud role, score experience as **transferable** (adjacent — "would need to make the case"), not "unrelated experience". He is willing to learn a new stack. This does not inflate him to mid-level — the seniority calibration above still holds — but it lifts non-ML IT roles out of the 0–39 floor they used to land in.

### 3. Behavioral/Culture Fit (0-100)
Does the role and company culture match the behavioral profile?

| Score | Meaning |
|-------|---------|
| 80-100 | Culture strongly matches behavioral preferences |
| 60-79 | Mixed signals but mostly compatible |
| 40-59 | Some friction areas |
| 0-39 | Significant culture mismatch |

**Red flags to research:** Department disorganization, work dominated by maintenance over development, poor chemistry with leadership, culture mismatches. Check reviews, media coverage, LinkedIn connections, and network contacts for insider perspective.

### 4. Location & Logistics (Pass/Fail + Notes)

**Location — the three PASS cases carry equal weight; never rank one above another on geography:**
- Wollongong and Illawarra: **PASS**
- Sydney, on-site or hybrid: **PASS** (accepts the commute)
- **Australia-wide remote: PASS — treated identically to Sydney.** A role advertised as *Remote* / *Work from home* / *Remote (Australia)* passes **even when the employer's office or the posting's stated city is Melbourne, Brisbane, Perth, Adelaide or Canberra.** Judge the **work arrangement**, not the company's HQ city. A remote role at a Melbourne company is a PASS, not a FLAG.
- On-site or hybrid that **requires physical presence** in Melbourne, Brisbane, Perth, Adelaide, Canberra: **FAIL** (will not relocate). This FAIL applies only when attendance is required — it never applies to a remote role.
- Frequent international travel: FLAG (discuss with user)

**Geography never touches the weighted score, and remote is scored exactly like Sydney.** Location is Pass/Fail only. A remote role and a Sydney role with identical requirements must receive the **same** Technical, Experience, Behavioral and Career-Alignment scores. In particular, remote work does **not** reduce Career Alignment — Australian ML experience and local references are earned on a remote role just as on-site — and the employer's non-Sydney city must never be read as a negative signal on any weighted dimension.

**Work-rights gate (apply this BEFORE scoring anything else — it is a hard filter):**

**Step 1 — Legal eligibility to hold the role at all. Check this FIRST, before the timing table below.**

This is a separate gate from visa *timing*: timing asks "can they work the required hours yet?", eligibility asks "are they permitted to hold this job in principle?". A candidate can pass timing and still be categorically excluded. Read the posting's eligibility / work rights / "who can apply" section **verbatim** and classify:

| Posting wording | Verdict |
|-----------------|---------|
| Names a **citizenship or permanent-residency requirement** ("must be a citizen of X", "permanent resident", "PR required", "full working rights" where the employer defines full as citizen/PR) | **FAIL — hard stop** for any candidate who does not hold that status. Do not score, do not draft. Quote the exact wording back to the user. |
| Requires a **security clearance** (any level) | **FAIL** in most countries, because clearance is normally gated on citizenship. Verify the specific scheme rather than assuming. |
| **Explicitly names** the candidate's visa class, or says "international students welcome", "visa holders considered", "we sponsor" | **PASS** — verified acceptance. Record it as a positive; it is a real advantage worth noting in the application. |
| **Silent** on citizenship or residency | **PROCEED, but mark as unverified.** Check the employer's own careers page or international-applicant page before drafting. |

**Two rules learned the hard way:**

1. **Silence is not permission.** Large graduate programs frequently gate eligibility on their own site rather than in the job ad. Highest-risk categories: professional-services firms (Big 4 and similar), government and defence, banking, telecommunications, and anything touching critical infrastructure.
2. **A general "we accept international applicants" statement is not role-level permission.** The common pattern is a company-wide welcome followed by a *named list* of the specific programs or service lines it applies to. Confirm the **specific posting or stream** appears on that list. Real case (2026-07-20): a Big-4 Data & Analytics graduate program scored 61 and was fully drafted before the citizenship requirement surfaced; the firm's international-student page did say it accepted non-PR applicants, but only into two named service lines, and Data & Analytics was not one of them.

**Report eligibility failures to the user immediately with the quoted source**, rather than silently dropping the role — they may know something about their own status that the framework does not.

**Step 1b — Year-of-study requirements are a SOFT FLAG, never a hard stop (set 2026-08-01 by Zhijia).**

Many internships and vacation programs ask for "penultimate year" students, or for a semester of study remaining after the placement ends. Zhijia graduates December 2026, so he fails these on a literal reading. **Do not exclude on this basis.** His instruction: *"年级门槛的不要把他剔除,尝试总是没问题的"* — trying costs one set of documents, and these criteria are routinely applied loosely, waived for strong candidates, or paired with a graduate-role conversion the employer would rather fill.

- Score and draft normally. Note the mismatch in the application where it is natural, without apologising for it.
- Flag it to the user as a known risk alongside the score, so the odds are explicit.
- This is **distinct from the citizenship/PR gate above**, which remains a hard stop. A posting that fails on citizenship *and* year of study is still excluded — on citizenship.
- Roles previously dropped on year-of-study alone (Amazon SDE Intern, Visagio, Macquarie) were reinstated under this rule.

**Step 2 — Visa timing:**

| Role shape | Verdict |
|-----------|---------|
| Graduate program (2027 intakes and later) | **PASS** — highest priority. AU grad programs recruit 6-12 months ahead, so these are open now. |
| Full-time with a start date Dec 2026 or later (including explicitly deferred starts) | **PASS** — 485 gives full rights. |
| Part-time within 48h per fortnight | **PASS** |
| Placement / internship / vacation program / co-op within 48h per fortnight | **PASS** — paid preferred over unpaid "exposure". |
| **Full-time ongoing with an immediate or pre-Dec-2026 start** | **FAIL — excluded outright.** Breaches the 48h/fortnight cap, and is now out of the candidate's stated scope. |
| Casual/contract work confined to a scheduled course break | **FAIL** — the current break ended 26 Jul 2026 and this shape is outside the four target shapes. |

Work rights are unrestricted during scheduled course breaks and capped at 48 hours/fortnight during session (session is **in progress now**). The pre-Dec-2026 window cannot support an ongoing full-time role, because the cap applies mid-employment.

**Scope narrowed 2026-07-30 at the candidate's direction.** Only four role shapes are in scope: part-time, placement/internship, full-time starting Dec 2026 or later, and graduate programs. The previous instruction — "do not silently fail a full-time posting; flag strong fits because employers often defer" — is **retired**. A full-time posting with a pre-Dec-2026 start is now dropped: do not score it, do not draft for it, do not present it as a near-miss. The only thing to check before dropping is whether the posting states a Dec-2026-or-later start, in which case it passes.

### 5. Career Alignment & Motivation (0-100)
Does this role advance career goals and contain tasks that energize?

| Score | Meaning |
|-------|---------|
| 80-100 | Strongly aligned with career direction, clear growth path |
| 60-79 | Good role but only partially aligned with long-term goals |
| 40-59 | Decent job but doesn't build toward career goals |
| 0-39 | Dead end or backwards step |

**Scope of acceptable roles (broadened 2026-07-19, at the candidate's direction).** He is open to **any genuine computer/IT technical role**, not only ML/algorithm work — software engineering, backend, full-stack, data engineering, cloud/DevOps, test automation, general development all count, and for a role needing skills he doesn't yet have he is **willing to learn** them. **ML/CV is still weighted slightly higher** (his strongest, most competitive match, and the profile leads with it), but a non-ML IT/software technical role is **no longer down-scored on career alignment for not being ML** — score it on its own merits. Migration-list recognition is the candidate's own concern to verify; it is **not** an active scoring filter.

**Career goals:**
- **3-5 years: general ML engineer**, broadening beyond computer vision into ML systems generally (modelling, pipelines, deployment) — *and* a general software/IT engineering track is an equally acceptable, valued path, especially as an Australian foothold. A vision-only role scores well on technical match but is no longer the only shape that counts as "aligned".
- **Establish an Australian ML/IT engineering career post-485.** Local experience and local references are the scarce resources; a role that supplies either is worth more than its salary suggests — whether or not it is ML.
- **Convert internship or part-time into full-time** at the Dec 2026 transition.
- **Close the cloud and MLOps gap**, the largest technical barrier to mainstream Australian ML roles — a general software/cloud/DevOps role that builds these is directly valuable, not a detour.

**Deal-breakers (hard):**
- **Full-time roles starting before Dec 2026** (added 2026-07-30). Handled by the work-rights gate above; repeated here so it is not treated as a scoring penalty that a strong fit can outweigh.
- **Pure data-entry, data-annotation, or image-labelling work** ("AI training data" roles included). A live risk: his OCR/labelme background attracts exactly these. Reject outright.
- **IT support / help-desk / service-desk**, and non-technical roles generally (sales, customer success, manual-QA-only). He wants to *build/do* IT, not support it. Caveat: a "Support Engineer" title that is actually production/software engineering is fine — **judge the tasks, not the title.**
- **Not a deal-breaker (do not reject or down-score):** a non-ML IT role, or an IT role requiring a stack he must learn.

**Motivation filter:** Evaluate not just whether he *can* do the tasks, but whether they will *energize* him.
- **Tasks that energize** *(inferred — see the evidential warning in `02-behavioral-profile.md`)*: taking messy real-world data to production reliability; systems with real users and a measurable accuracy bar; hands-on model selection and tuning; problems where the data itself is the obstacle
- **Tasks that drain** *(stated)*: annotation and data entry; non-technical work
- Non-task factors: leadership style, team culture, company values, degree of autonomy — **not established**, ask before an offer

**Life situation alignment:**
- **Security**: international student on a fee-paying degree, no Australian income history. Rate genuine paid work above unpaid "exposure" positions.
- **Flexibility**: 48h/fortnight cap during session through Dec 2026; full-time study alongside. Roles must fit around coursework until December.
- **Professional development**: cloud (AWS/GCP), MLOps, and ML breadth beyond vision. A role teaching any of these is worth a pay cut. See `/upskill`.

### 6. Salary Benchmark (Optional)

If the salary lookup tool is configured (`salary_data.json` exists), look up the company:
```
python salary_lookup.py "<Company Name>" --json
```

If a city is known from the posting, add `--city "<City>"` to narrow results.

Present findings as:
```
### Salary Benchmark
| Metric | Value |
|--------|-------|
| [Category] index | XX.X (+/-X.X% vs baseline) |
| Overall index | XX.X (+/-X.X% vs baseline) |
```

Interpret results relative to the baseline defined in the data file's metadata. For index-based data, higher typically means above-market compensation.

If the salary tool is not configured, skip this section.

## Output Format

Present the evaluation as:

```
## Job Fit Evaluation: [Role] at [Company]

| Dimension | Score | Notes |
|-----------|-------|-------|
| Technical Skills | XX/100 | [brief note] |
| Experience Match | XX/100 | [brief note] |
| Behavioral Fit | XX/100 | [brief note] |
| Location | PASS/FAIL | [brief note] |
| Career Alignment | XX/100 | [brief note] |

**Overall Score: XX/100** (weighted average of scored dimensions)

### Verdict: [Strong Fit / Good Fit / Moderate Fit / Weak Fit / Poor Fit]

### Key Strengths for This Role
- [bullet points]

### Gaps to Address
- [bullet points]

### Recommendation
[1-2 sentences: apply/skip/apply with caveats]

### Company Research Checklist
- [ ] Checked company website (mission, values, recent news)
- [ ] Checked review sites (Glassdoor, Jobindex, etc.)
- [ ] Checked LinkedIn for team size, recent hires, connections
- [ ] Checked media for restructuring, growth, or workplace issues
- [ ] Identified network contacts who may know the team/manager
```

## Weighting
- Technical Skills: 30%
- Experience Match: 25%
- Behavioral Fit: 15%
- Career Alignment: 30%

(Location is pass/fail, not weighted)

## Thresholds
- **Strong Fit** (75+): Definitely apply, tailor everything
- **Good Fit** (60-74): Apply, address gaps in cover letter
- **Moderate Fit** (45-59): Consider carefully, discuss with user
- **Weak Fit** (30-44): Probably skip unless strategic reasons
- **Poor Fit** (<30): Skip

## Pre-Application: Call the Employer (Best Practice)

Before writing the application, consider whether the candidate should call the contact person listed in the posting. **Only call if there are substantive questions** - never call just to "be remembered."

### When to Suggest Calling
- The posting has unclear or ambiguous requirements
- It's unclear which competencies are essential vs. nice-to-have
- The role description is vague about day-to-day tasks
- There's a named contact person who invites questions

### Good Questions to Ask
- "What are the primary challenges in this role?"
- "How is time typically divided across the listed responsibilities?"
- "Which competencies are most critical for success in this position?"
- "What does success look like in the first 6-12 months?"

### Rules for the Call
- Prepare a 30-second "elevator pitch" about your background in case they ask
- The call's purpose is **gathering information**, not delivering a pitch
- Take notes - use what you learn to tailor the application
- Reference the conversation naturally in the cover letter ("After speaking with [name], I was especially drawn to...")
