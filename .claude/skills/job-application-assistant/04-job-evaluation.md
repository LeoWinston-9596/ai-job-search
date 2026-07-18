---
framework_version: 1.0.0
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

**Location:**
- Wollongong and Illawarra: PASS
- Sydney, on-site or hybrid: PASS (accepts the commute)
- Australia-wide remote: PASS
- On-site in Melbourne, Brisbane, Perth, Adelaide, Canberra: **FAIL** (will not relocate)
- Frequent international travel: FLAG (discuss with user)

**Work-rights gate (apply this BEFORE scoring anything else — it is a hard filter):**

| Role shape | Verdict |
|-----------|---------|
| Start date Dec 2026 or later (grad programs, deferred starts) | **PASS** — 485 gives full rights. Actively pursue; AU grad programs recruit 6-12 months ahead, so these are open now. |
| Part-time / internship within 48h per fortnight, starting before Dec 2026 | **PASS** |
| Full-time ongoing, starting before Dec 2026 | **FAIL** — breaches the 48h/fortnight cap once session resumes 26 Jul 2026 |
| Casual/contract work confined to a scheduled course break | PASS in principle, but the current break ends 26 Jul 2026, so this window is effectively closed |

Work rights are unrestricted during scheduled course breaks and capped at 48 hours/fortnight during session. The pre-26-Jul-2026 window cannot support an ongoing full-time role, because the cap resumes mid-employment.

**Do not silently fail a full-time posting on visa grounds.** If it is otherwise a strong fit, flag it: many employers will defer a start date or convert to part-time for a candidate they want. Surface it and let the user decide.

### 5. Career Alignment & Motivation (0-100)
Does this role advance career goals and contain tasks that energize?

| Score | Meaning |
|-------|---------|
| 80-100 | Strongly aligned with career direction, clear growth path |
| 60-79 | Good role but only partially aligned with long-term goals |
| 40-59 | Decent job but doesn't build toward career goals |
| 0-39 | Dead end or backwards step |

**Career goals:**
- **3-5 years: general ML engineer.** Broaden beyond computer vision into ML systems generally (modelling, pipelines, deployment). Score vision-only roles that offer no path outward *lower* on alignment than their technical match implies, since they deepen an already-deep specialism.
- **Establish an Australian ML engineering career post-485.** Local experience and local references are the scarce resources; a role that supplies either is worth more than its salary suggests.
- **Convert internship or part-time into full-time** at the Dec 2026 transition.
- **Close the cloud and MLOps gap**, which is the largest technical barrier between his current profile and mainstream Australian ML roles.

**Deal-breakers (hard):**
- Pure data-entry or annotation work. A live risk: his OCR background attracts exactly these, and they must be rejected outright.
- Non-technical or support roles.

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
