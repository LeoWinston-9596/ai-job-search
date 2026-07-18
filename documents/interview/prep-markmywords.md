# Interview Prep — Mark My Words (Machine Learning Engineer)

**Role:** OCR & handwriting recognition for **noisy, real-world student work** across ages and writing styles; vision-language models for document understanding; supervised fine-tuning + RL; steady experiment cadence for accuracy gains; model efficiency (quantization/distillation/pruning); build robust eval sets; **manage/lead the annotation team**; monitor production models. **Remote (AU)**, $125k, full time. Stack: Hugging Face TRL, PyTorch/Transformers, vLLM.

**Honest read:** this is your **single best technical match** — OCR + document AI + messy real-world data + evaluation discipline + inference optimisation are all your genuine strengths, and it's remote so Melbourne location is a non-issue. **Two real gaps to own cleanly: (1) VLMs + RL/SFT fine-tuning — you have awareness, not production hours; (2) leading an annotation team — you designed annotation *pipelines*, you did not manage *people*. Do NOT inflate either.**

---

## A. 定位 / 经历题 Positioning & Experience

### Q1. "Your OCR is printed medical documents. This is handwriting from kids. How does that transfer?"
**Model answer (EN):** *"The recognition target is different — handwriting is harder and more variable — but the hard part of my Ping An work wasn't the printed text, it was making inconsistent, messy real-world documents produce reliable structured output at an accuracy bar. That transfers directly. For handwriting specifically I'd expect to lean less on classical OCR-plus-rules and more on models built for it: handwriting-tuned recognisers and vision-language models that read the image with layout context, then fine-tune on our own diverse student data. The discipline — build an eval set that reflects the real diversity, measure honestly, iterate — is exactly what I already do."*
**指导：** 承认识别目标更难，但把"难点是杂乱真实数据→可靠输出"这条主线拎出来——这是你和岗位的真正交集。别假装做过手写识别。

### Q2. "Tell me about shipping ML to production with a steady cadence of experiments."
**Model answer (EN):** Use Ping An. *"My OCR pipeline was in production for 2,000+ institutions. The accuracy bar was hard — health data. A rule-based-plus-OCR baseline gave about 90% on precision and recall; I didn't accept a threshold trade-off, I ran a cadence of targeted fixes — the biggest error class was recognition confusions like 'I' versus 'l' — and post-processing rules that lifted both to 98% together. That's the loop this role describes: measure, find the failure class, ship an incremental gain, re-measure."*
**指导：** 90→98 的"逐次改进"故事天然贴合他们要的 "steady cadence of experiments, ship incremental gains"。讲成一个迭代循环，不是一次性成果。

---

## B. 技术题 Technical

### Q3. "How would you build and evaluate a handwriting OCR system for diverse student work — today?"

**① 当年做法 (what you built):**
> *"On Ping An I used PaddleOCR for recognition, reconstructed row-and-column structure, and applied rule-based post-processing to hit the bar. Right tool for structured printed forms."*

**② 现在做法 (modern):**
> *"For handwriting I'd move up the stack: a handwriting-capable recogniser or a vision-language document model (Donut, or a multimodal LLM) that reads the image directly with layout context, fine-tuned with supervised fine-tuning on our labelled student data, and where I have a reward signal — e.g. exact-match on the transcribed answer — I'd look at RL-style fine-tuning to push the last mile. For efficiency in production I'd quantize and, if needed, distill to a smaller student model, and serve with something like vLLM. I'll be honest that VLM fine-tuning and RL are areas I'm growing into rather than where I have production hours."*

**③ evaluation (they care a lot):**
> *"The eval set is the product. I'd build it to reflect real diversity — ages, neatness, scripts, edge cases — not just an easy average, report per-slice accuracy so we see where it fails, and hold it out strictly. That's the same instinct as my precision/recall discipline on medical data, just widened to slices."*

**指导：** ①真做的（PaddleOCR+规则）；②现代栈（VLM/Donut + SFT + RL + 量化/蒸馏 + vLLM），**明确把 VLM/RL 标成成长项**；③评估分片，是他们最看重的点，讲深。

### Q4. "You haven't done RL fine-tuning or SFT in production. Walk me through how they work."
**Model answer (EN):** *"Supervised fine-tuning is continuing training on labelled input-output pairs so the model specialises to your task and distribution — here, our transcribed student handwriting. RL fine-tuning optimises against a reward rather than fixed labels: you define a reward — for transcription, something like exact or fuzzy match to ground truth — and the model is updated to maximise it, which helps when there are many acceptable outputs or you care about a metric that isn't a simple next-token loss. Hugging Face TRL is the standard toolkit. I understand the shapes and failure modes — reward hacking, distribution shift — and I'd ramp on the tooling fast; I just won't claim production hours I don't have."*
**指导：** 会讲原理 + 工具（TRL）+ 失败点（reward hacking），但如实说没生产经验。这正是 [[zhijia-corrects-own-inflated-claims]] 该守的边界。

### Q5. "Model efficiency — quantization, distillation, pruning. What have you actually done?"
**Model answer (EN):** *"Real experience on the deployment side: I optimised inference with ONNX and TensorRT, and on the Hongtu project I cut a detection model's response time about 30% via ONNX conversion, lower-resolution inputs and comparing model variants, holding accuracy within about two points. Quantization to INT8 is the natural next step I'd apply here; distillation to a smaller student and structured pruning I understand conceptually and would validate the same way — measure the accuracy cost against the latency win on a held-out set."*
**指导：** ONNX/TensorRT + Hongtu 30% 是真货，讲实。量化/蒸馏/剪枝里，量化最接近你做过的，蒸馏/剪枝如实说是"会做、会验证"，别谎称。

### Q6. "This role manages the annotation/labelling team. What's your experience there?"
**Model answer (EN):** *"I want to be precise: I've designed and run annotation *pipelines*, not managed a standing team. On the gear project I built the labelling workflow — morphological pre-labelling to cut manual effort, then labelme correction — and on the OCR work I set the annotation and validation process. So I know what makes annotation reliable: clear guidelines, pre-labelling to reduce load, QC on inter-annotator consistency, and active-learning-style prioritisation of the hardest examples. Formally leading people would be a step up for me, and one I'd welcome, but I won't overstate it — what I bring is the design and quality side."*
**指导：** **红线题。** 你没带过团队——如实说"我设计并运行标注流水线，没正式管人"，然后把你真会的（预标注、QC、主动学习）讲清楚。CLAUDE.md 明令：无真实例子不得声称领导力。

---

## C. 你要问的问题 Ask them
- "What accuracy bar does the handwriting recogniser have to hit to be shippable, and how do you measure it today?"
- "How big and diverse is the current labelled student dataset, and where are the worst failure slices?"
- "How large is the annotation team, and is the lead role more about people management or annotation quality and tooling?"
- "Where are you on the VLM-vs-classical-OCR question internally right now?"

## D. 工作权利脚本 Work-rights (remote full-time)
> *"To be upfront: I'm on a student visa completing my Master's in December 2026, with full, unrestricted work rights from then. Until then I have a course-break period with unrestricted hours and a 48-hours-per-fortnight cap during session. Since the role is remote, I'd be glad to discuss a part-time start moving to full-time, or a December start, whatever suits the team."*
**指导：** 主动、简短、给方案。远程全职在 12 月前受限，别回避。

## E. 期望管理 Reality check
这是你**最该认真投**的一家：技术匹配最高、远程、薪资好。策略就是**重锤 OCR/评估/效率三项真强项**，把 VLM/RL/带团队三处如实标成成长项。面试官若深挖 fine-tuning，如实答原理并说"没生产经验"——诚实反而是你的信号，别硬撑。相关：[[experience-bilingual]] 里的 Ping An 与 Hongtu 段落。
