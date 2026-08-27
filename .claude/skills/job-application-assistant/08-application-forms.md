---
framework_version: 1.0.0
---

# Application Form Fields

`/apply` produces two artifacts: a CV and a cover letter. Many applications need a **third** — free-text fields typed directly into an application portal. Graduate programs, large-employer ATS systems and startup forms routinely ask for things neither document covers, under a character or word limit, in a box with no formatting.

This file governs that third artifact. It is not a document you compile; it is text the candidate pastes.

## When this applies

Trigger it whenever a posting or portal asks for any of:

- A self-introduction / personal statement / "tell us about yourself" paragraph
- Structured project entries (project name, role/title, start and end date, description)
- A short pitch under a hard character limit ("stand out in 140 characters", "why you, in one sentence")
- Motivation questions ("why this company", "why this program")
- Competency questions with a word cap ("describe a time you…", 200 words)

## The rule that governs everything here

**Every claim in a form field must already be defensible from the CV and the candidate profile.** The interviewer reads the form alongside the CV. A form field is not a place to introduce new claims, inflate scope, or fill space — it is a place to *select* from what is already true and arrange it for the question asked.

All accuracy rules from `05-cv-templates.md` and `03-writing-style.md` apply unchanged: no aggregate-experience figures where the profile forbids them, no claiming work the candidate contributed to but did not own, no invented metrics.

## Field type: self-introduction paragraph

Usually 100–200 words, one paragraph, no formatting.

**Structure that works:**
1. Current status and what they are completing or doing now
2. The single strongest piece of evidence, with its number and scale
3. One line of trajectory: how they got here (a pivot, a specialisation) if it is genuinely interesting
4. What they want next, connected to this employer's actual work

**Rules:**
- **Lead with the strongest evidence, not chronology.** Career histories that start with an earlier field bury the best material if told in order.
- **Write one version per role type, not one for all applications.** A backend role and an ML role want different framings of the same history. Produce both, label them clearly, and tell the user which to use where.
- **Name the tie to this employer in the last sentence.** Generic self-introductions are the default and read as such.
- **Count the words and say the count.** Forms silently truncate. Give the user a trimmed variant and name which sentence to cut first if the limit is tighter than expected.

## Field type: structured project entries

Typically **project name, title/role, start date, end date, description.**

**Project name.** Give the project a real descriptive name, not the employer's name. "Medical Report OCR Data Extraction Platform" is a project; "Farben" is an employer. Where the client is more recognisable than the employer, name the client in parentheses if the relationship is truthful (placed on-site with, delivered to).

**Title.** The candidate's role *on that project*, which may be narrower than their job title. Do not upgrade it.

**Dates.** The dates they worked on **that project**, which are not automatically the employment dates. If a role spanned two years but the named project occupied the later part, saying so is more accurate *and* avoids the low-output reading described in `05-cv-templates.md` ("Check tenure against visible output"). Only narrow the dates if the candidate can say when the project actually started — never invent a boundary to make the ratio look better.

**Description.** 100–150 words. Lead with what the system did and who used it, then the hardest technical problem and how it was solved, then the outcome with its number. Include a **~60-word short version** for character-limited forms; forms vary and the user should not have to improvise a cut.

**Scope discipline is stricter here than on a CV.** A CV bullet can be terse enough to be ambiguous about ownership; a project description with the candidate's name and title attached reads as ownership of the whole thing. Where the candidate contributed rather than owned, say so inside the description, not in a footnote.

## Field type: hard character limits (140 chars and similar)

These reward **a specific situation over an adjective**. Most applicants submit adjectives ("passionate", "fast learner", "team player"), so a concrete technical situation stands out by contrast.

**Method:**
1. Pick the single most distinctive true thing — usually a number, an unusual combination of backgrounds, or a problem shape that maps onto the employer's actual work.
2. Write 4–6 candidates aiming at different angles.
3. **Count characters programmatically, do not estimate.** Over-limit text gets silently truncated mid-word.
4. Present all of them with counts, recommend one, and say why.

**Recommend the version that maps the candidate's problem onto the employer's problem**, where a truthful mapping exists. That is what "stand out" is actually asking for.

## Output format

Save to a plain `.txt` file the candidate can copy from, in the same place as their interview material. One file per employer, containing every field that employer asked for.

Include in the file:
- A header naming the employer and roles it covers
- Each field, labelled, with word or character counts stated
- Short variants where limits may be tighter than expected
- **`NOTE TO SELF` blocks** for scope-discipline reminders and prepared answers to questions the content invites — clearly marked as *not for pasting into the form*
- A dates quick-reference, so the candidate can fill date fields consistently without re-deriving them

## Verification before handing it over

- [ ] Every factual claim traces to `01-candidate-profile.md`
- [ ] No claim contradicts the submitted CV or cover letter for the same role
- [ ] Ownership scoped correctly on any contributory work
- [ ] Word and character counts stated and actually measured
- [ ] In-progress qualifications described as in progress
- [ ] `NOTE TO SELF` blocks clearly marked as internal
