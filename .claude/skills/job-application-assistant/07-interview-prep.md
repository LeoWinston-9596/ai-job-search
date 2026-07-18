---
framework_version: 1.0.0
---

# Interview Preparation Guide

<!-- SETUP: STAR examples are personalized by running /setup based on your actual experience -->

## STAR Format

Structure answers as: **Situation** (context), **Task** (your responsibility), **Action** (what you did), **Result** (outcome).

Keep answers to 1-2 minutes. Be specific. End with what you learned or would do differently.

## Ready-Made STAR Examples

**Ping An OCR** and **GAN defect-sample generation** are complete (below), written from Zhijia's own account. The remaining stubs were extracted by `/setup` from the source CV and LinkedIn and still **need your details before use** — the documents give the situation and the result, but not the action, and the action is what interviewers actually probe.

## STAR Candidates (Complete Manually)

### Ping An OCR system at scale
**Source:** CV + LinkedIn — Python Engineer, Farben (on-site at Ping An Technology), Sep 2023 – Dec 2024
**What happened:** Built and maintained an OCR document-parsing pipeline extracting structured data from medical examination and lab-test reports, deployed to 2,000+ health-screening institutions at 98%+ accuracy and recall across 99% of reports.
**Why it matters:** The strongest story in the profile — scale, a recognisable client, a hard reliability bar, and a clear before/after (manual data entry replaced). Answers "biggest impact", "tell me about yourself", "high-stakes reliability", "work you're proudest of".
**S/T/A/R stub:**
- Situation: Before the system existed, each screening institution used a different report format, making the data hard to consolidate. To feed these reports into large-scale analysis, staff had to manually key each item into electronic records. Manual entry was slow, error-prone, and didn't scale — this was exactly the bottleneck the OCR system was meant to replace.

- Task: I owned two modules. The first was column-splitting extraction: segmenting the report data by column so that each value lands in its correct position, allowing every test result to be accurately matched to its corresponding test item. The second was template configuration: building parsing templates for the differing report layouts across institutions, to improve the system's generalization across formats. I was also responsible for post-processing the recognized output.

- Action: For model selection, the team benchmarked several OCR models and chose PaddleOCR — it handled Chinese text best (developed by Baidu) and was among the strongest models available at the time in both speed and accuracy. The core difficulty with medical reports was layout parsing: once the text is recognized, you have to reconstruct its row-column structure to reliably pair each test item with its result.

  In the column-splitting module I owned, the first problem to surface was text overlap. We started with electronic (PDF) reports: for non-overlapping text we could read exact coordinates directly from the PDF, but overlapping text needed a different approach. I designed a method based on segmentation lines — I pre-placed a set of vertical lines dividing the layout into regions; when a line of text ran long and crossed a cell boundary, I used the two adjacent vertical lines to bound the candidate region, computed the overlap between the text's coordinates and each candidate region, and assigned the text to the region with the highest overlap.

  On how we reached 98% on both precision and recall: OCR recognition plus our row-column reconstruction alone gave a baseline of roughly 90% on both metrics. The remaining gap came mainly from recognition errors — for example, "I" being misread as "l" with certain handwritten or printed fonts. Rather than trading the two metrics off against each other by tuning a threshold, we applied rule-based correction in post-processing, which lifted overall performance to 98% and improved precision and recall together.

- Result: The system achieved 98%+ precision and recall across 99% of reports, deployed to 2,000+ screening institutions. On throughput, non-image reports averaged 20 seconds each and image-based reports about 2 minutes each — a substantial gain over manual entry.

### GAN-generated defect samples for class imbalance
**Source:** CV — Algorithm Engineer, DeepBlue Technology, gear defect detection for Changjiang Gear Factory. **This is the data-strategy work, which is genuinely his** (unlike the architecture decision on the same project — see the removed stub below).
**What happened:** Factory-collected defect data was severely class-imbalanced. Generated synthetic defect samples with GAN and OpenCV, plus augmentation, to correct it.
**Why it matters:** Your best "creative problem solving" story, and it survives scrutiny because you owned this part. The obstacle was the data, not the model, and you built your way around it. Answers "creative problem solving", "how do you handle insufficient or bad data", "a technical obstacle you overcame".
**S/T/A/R (completed):**
- Situation: On the gear line at Changjiang Gear Factory, defective parts were only about 4% of output — a severe class imbalance. A detector trained on that raw distribution sees almost no defects and learns to call everything good. This was the DeepBlue gear surface defect detection project, and I was pivoting out of mechanical engineering at the time — roughly half learning ML, half working. The data strategy was the part I owned.

- Task: Rebalance the training set so the segmentation model could actually learn the defect classes, without hand-collecting years of rare defects off the line.

- Action: I proposed generating synthetic defect samples rather than waiting for real ones to accumulate. I used CycleGAN to translate normal gear-face images into defective ones, alongside OpenCV-based augmentation and morphological pre-labelling. The part I want an interviewer to hear is how I checked the synthetic defects were good enough to train on rather than teaching the model artefacts — because synthetic data that looks fine can still poison a model. I validated it two ways: (1) a **blind test** — I mixed generated and real defect images together and had the factory's gear QC engineers try to tell them apart, and asked what they keyed on when they could; and (2) a **downstream check** — I trained the detector with and without the synthetic samples and compared on a held-out set of *real* images, to confirm the synthetic data actually improved real-world performance rather than just fitting its own distribution.

- Result: The synthetic samples brought the training set to a usable balance and the downstream comparison confirmed they helped on real data. The deployed HRNet-based system reached MIoU 0.94 and a 99% detection rate — **that headline is the system's and the team's, not mine alone; I contributed the data strategy.** Honest gap: I don't have the specific before/after delta from the rebalancing to hand, so I won't quote a number I can't stand behind — I'll describe the downstream check that told me it worked.

**If asked "how would you validate synthetic data rigorously today?"** — this is a strong follow-up answer, but keep it clearly framed as *current understanding*, not as steps you ran on this project. CycleGAN has two failure modes worth naming: (1) the **self-adversarial / steganography effect** (cycle-consistency lets the generator hide imperceptible high-frequency information to reconstruct the input, so the "defect" is encrypted noise over normal texture, not a real defect); and (2) learning **colour/geometry shortcuts** — an overall yellow/dark cast the model treats as the "defect" instead of the local pitting/crack texture, because there's no pixel-level pairing constraint. Rigorous checks: FFT azimuthal power-spectrum comparison of real vs generated (transposed-conv upsampling artefacts show up on the plain gear-face background); an adversarial real-vs-synthetic classifier with Grad-CAM to see whether it discriminates on the defect region or on background/edge fingerprints; and a three-way ablation (real only / real+synthetic / synthetic only) on the same real test set — if the synthetic-only model does well on generated data but collapses on real data, the detector learned the GAN's distribution, not the defect. Fixes if so: lower the synthetic fraction, add a frequency-domain loss, or move to mask-supervised Pix2Pix for pixel-level control. **Do not present any of this as project history — say "that's how I'd approach it now."**

**Context to have ready:** this period was roughly half learning and half working — you were pivoting out of mechanical engineering. That is not a weakness to hide. "I was learning ML on the job and this is what I owned" is a confident answer; being vague about it is what looks bad.

### ~~Choosing HRNet by comparative evaluation~~ — REMOVED
**Do not use this as a STAR example.** The source CV claimed he selected HRNet through comparative evaluation; he confirmed during `/setup` that the architecture decision was not his. If an interviewer asks why HRNet, the honest answer is that it was the team's choice and he can explain the reasoning behind it — not that he made it. Volunteering ownership here is the fastest way to lose credibility in a technical interview, because the follow-up questions go deep immediately.

### Joining an in-flight project at Hongtu
**Source:** CV — Algorithm Engineer, Nanjing Hongtu, Jul–Aug 2023
**What happened:** Joined a running skin-imaging diagnostic project for two months and contributed to syphilis classification/titre work and freckle/pigment/oil detection.
**Why it matters:** Answers "ramping up quickly", "working with ambiguity", "joining an unfamiliar codebase". **Also a defensive story** — two months is short and an interviewer may ask why. Better to have the honest version ready.
**S/T/A/R (completed):**
- Situation: I joined an already-running skin-imaging diagnostic project at Hongtu. The classification models were already in production when I arrived; I wasn't building from scratch, I was slotting into a live codebase for a short placement.

- Task: Two things. First, improve the **efficiency** of the existing syphilis titre detection — cut its response time. Second, develop **freckle / pigment / oil detection** from a baseline.

- Action: On the titre work, I started by reading through the existing detection code to understand its logic before touching anything, since it wasn't mine. My brief was speed, so I focused there: I converted the model to **ONNX** for faster inference, tested feeding **lower-resolution inputs**, and swapped in **different YOLO variants** to compare. On the skin-feature detection, I began building a baseline classifier with **OpenCV**.

- Result: I cut the titre detection response time by **~30%** — that number is mine, from the speed-up work I owned. The freckle/pigment/oil classifier was **still in development when I left**, so I don't claim it as shipped. **I do not claim the project's 96%/93% headline metrics — those are the project's, and the classification models that produced them were running before I arrived.**

**The speed/accuracy probe — answer ready:** lowering input resolution and swapping the model trade accuracy for speed, so expect "did titre accuracy hold?" It did — accuracy dropped only about **2 points**, and that was acceptable because the system is a **medical assist tool with a human in the loop**, not an autonomous decision. Confidence was bucketed into three tiers: **≥90% = confirmed, 70–90% = flagged for doctor review, <70% = not confirmed.** A small accuracy cost in exchange for a meaningful speed-up is the right trade when a clinician confirms the borderline cases anyway — that framing is the strong answer here: you understood the deployment context, not just the metric.

**Why only two months — answer ready:** frame it as a **compensation/intensity mismatch**, not a complaint: "The workload intensity didn't match the pay — given the hours, I expected commensurate compensation, and when that wasn't there I moved on." It's factual, professional, and forward-looking. Deliver it in one or two lines and move to what came next (Farben). Australian interviewers react badly to venting about past employers, so keep it brief and neutral.

### Mechanical engineer to ML engineer
**Source:** CV — Kangni (2018-2021) to DeepBlue (2021)
**What happened:** Pivoted from three years of mechanical engineering into an algorithm engineer role.
**Why it matters:** You will be asked. Answers "why the career change", "how do you learn", "tell me about yourself". The pivot is also an asset in industrial or manufacturing ML roles, where domain understanding is rare.
**S/T/A/R (completed):**
- Situation: After my mechanical engineering degree I spent about three years at Kangni as an **overseas after-sales engineer**. Two things pushed me toward a change: I'd become genuinely drawn to algorithms and AI — classmates of mine had retrained into software and I could see a concrete path in — and the overseas posting also kept me far from home, which made it the right moment to move. *(Lead with the professional pull; keep the personal reason to one light line only if pressed.)*

- Task: To be hireable as an algorithm engineer, I judged I needed four things I didn't have from a mechanical job: the **matrix / linear-algebra maths** underneath ML, **Python**, a **deep-learning framework (PyTorch)**, and **OpenCV** — plus real hands-on project experience.

- Action: I studied online while working full-time — **2–3 hours a day, seven days a week** — working through the maths, Python, PyTorch and OpenCV. My day job gave me none of that hands-on practice, so I then did small guided projects over about **8 weekends (~16 days)** through a training program to build the practical experience employers would look for.

- Result: I was hired as an algorithm engineer at **DeepBlue in June 2021**. And the mechanical background paid off concretely rather than being left behind: I understood industrial settings, and the **gear-factory defect project was assigned to me specifically because of that industrial background**. That's the strong version of this answer — the pivot didn't discard my first career, it's what made me the right fit for industrial ML.

**How to deliver it:** the compelling part isn't the reason for leaving, it's the **self-study discipline** (full-time job + daily study + weekend projects) as live proof of how you learn, landing on the **industrial-domain differentiator**. Don't open on the personal/long-distance reason.

## Common Tough Questions

These need your answers. The notes are what `/setup` could infer about what each question is really probing.

### "Why did you leave [previous company]?"
> **Prepare.** Note: your history shows Kangni (3y) → DeepBlue (2y1m) → Hongtu (2m) → Farben (1y4m) → study. The two-month Hongtu stint is the one that draws a question. Be honest, forward-looking, no negativity.

### "You don't have [specific skill/experience]."
> **Prepare.** Note: the gaps most likely to be named are **cloud (AWS/GCP/Azure)**, **MLOps**, and **Australian local experience**. The first two are real and absent from your record — do not bluff them; acknowledge and bridge to what you have deployed (ONNX, TensorRT, Docker). Local experience is the one you cannot argue away; counter with the fact that your production work met a healthcare reliability bar, which travels.

### "Where do you see yourself in 5 years?"
> **Prepare.** Note: your stated direction is general ML engineer, broadening beyond vision. That is a good answer where the role offers breadth. Do not give it verbatim to a pure-vision team.

### "What's your biggest weakness?"
> **Prepare.** Note: no genuine weakness is on record and one must not be invented here. Pick a real one with a concrete mitigation.

### "Walk me through your experience." / "Tell me about yourself."
> **Prepare.** Note: lead with Ping An OCR, not chronology. Your history starts in mechanical engineering, and opening there buries the best material. Suggested shape: the OCR system and its scale → the vision work at DeepBlue that preceded it → the Master's as deliberate broadening → what you want next.

### "Your experience is all in China. How does it transfer?"
> **Prepare.** Note: you will get some version of this in most Australian interviews. Do not treat it as hostile. The strong answer leans on the fact that a 98% accuracy-and-recall bar on health data is the same engineering problem in any country, and that Ping An Group is a name the interviewer may actually recognise.

### "Why this company specifically?"
> Customize per company. Must reference: specific projects, company values, market position, or team structure. Never give a generic answer.

## Questions You Should Ask Interviewers

### About the Role
- "What does a typical week look like in this role?"
- "What would success look like in the first 6 months?"
- "What's the biggest challenge the team is facing right now?"

### About the Team
- "How big is the team, and how do you divide work?"
- "What does the development/project lifecycle look like, from idea to production?"
- "How do you onboard new team members?"

### About Tech & Growth
- "What's your current tech stack for [relevant area]?"
- "Is there room to grow into more architectural or strategic decisions?"
- "How does the team stay current with new tools and methods?"

### About Culture (use these to prevent disappointment)
- "How would you describe the team culture?"
- "What does professional development look like here?"
- "Is there flexibility for remote/hybrid work?"
- "What's the balance between development/new projects and maintenance work?"
- "How would you describe the leadership style in this team?"
- "What do people who thrive here have in common?"

## Phone/Video Interview Tips
- Have STAR examples written out (use this file)
- Keep a glass of water nearby
- Smile when speaking (it changes your tone)
- Ask for clarification if a question is vague
- It's OK to take 5 seconds to think before answering
- End with: "Is there anything else you'd like to know about my background?"

## After the Application (Best Practice)

### Follow-Up Etiquette
- **Don't call to "stand out"** or to learn more about the role post-submission - this risks a negative impression
- If the employer specified a timeline, respect it and wait
- If no timeline was given and significant time has passed (2+ weeks), a brief call to ask about status is acceptable
- If you have genuinely new, relevant information to share, a short follow-up is fine

### Thank-You Notes
- When you receive any update (interview invitation, rejection, or status update), send a brief thank-you message
- Express appreciation for their time and the process
- Keep it short (2-3 sentences)

## Roleplay Guidelines
When the user asks for interview practice:
1. Ask which role/company to simulate
2. Start with easy warm-up questions ("Tell me about yourself")
3. Progress to role-specific technical questions
4. Include 1-2 behavioral questions using the competencies from the job posting
5. End with a tough question or curveball
6. After each answer, give brief feedback: what worked, what to sharpen
7. Suggest which STAR example would work best for each question
