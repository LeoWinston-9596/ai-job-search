# Interview Prep — Intertek Inform (AI Solutions Engineer)

**Role:** AI for standards/compliance/GRC content — turn regulatory/legal/risk info from low-quality unstructured docs into structured, auditable data. **Essential:** LLMs, prompt design, RAG, search/retrieval, APIs/integration, BA + QA. **Highly regarded:** OCR, document parsing, metadata/entity extraction; SQL; Python. Full-time (work-rights FLAG).

**Honest read:** this is the **hardest fit** of your four. The essentials (LLMs, RAG, integrations) are your weak area; your edge is the OCR/document-extraction "highly regarded" item, which happens to be the heart of their product. **Strategy: lead hard on document extraction, be candid that LLM/RAG is your growth area, and show you understand it conceptually and can ramp fast. Do not fake LLM experience — the follow-ups go deep.**

---

## A. 定位 / 动机题 Positioning & Motivation

### Q1. "This role is LLM and RAG heavy. Your background is OCR and vision. Why apply?"
**Model answer (EN):** *"Because the core of the product, turning low-quality, unstructured regulatory documents into structured, accurate, auditable data, is exactly the problem I solved in production. My Ping An OCR system parsed inconsistent medical and lab reports into structured records at 98%+ accuracy and recall. I'm honest that LLMs and retrieval-augmented generation are where I'd be growing rather than where I have production hours, but I'd be building on a strong foundation in the underlying data problem, and I understand how the pieces fit."*
**指导：** 诚实但自信。用"我建过的正是你产品的核心难题"开头，把 LLM/RAG 明确说成成长项。**这是全场基调。**

### Q2. "Handling low-quality, semi-structured source material — tell me about it."
**Model answer (EN):** *"That's the heart of my Ping An work. Reports came in inconsistent formats across institutions. I built the column-splitting extraction module that reconstructs each document's row-column structure so every value maps to the right field, including a segmentation-line method for overlapping text, and I configured templates so extraction generalised across differing layouts. The reliability bar was hard: I lifted precision and recall together from about 90% to 98% with rule-based post-processing rather than trading them off."*
**指导：** 这是你最强的一题，讲深、讲细（分割线法、模板、90→98）。

---

## B. 技术题 Technical

### Q3. "How would you build document comparison / obligation extraction from regulatory documents — today?"

**① 当年做法 (what you built):**
> *"On Ping An I used PaddleOCR for recognition, then reconstructed row-column structure and applied rule-based post-processing to hit the accuracy bar. That's a classic OCR-plus-rules pipeline, and it was the right tool for structured medical forms."*

**② 现在做法 (modern):**
> *"For regulatory documents today I'd move up the stack. Instead of OCR-plus-rules I'd use layout-aware document understanding, LayoutLMv3, or an OCR-free model like Donut, or a multimodal LLM, to extract fields and clauses directly with their layout context. For obligation extraction and document comparison I'd combine that with an LLM: extract candidate obligations, then use retrieval-augmented generation over the standards corpus so answers are grounded in the actual source text. The key for a compliance product is auditability, so I'd force structured output against a schema, attach citations back to the source clause, and add validation and review loops, the same guardrail instinct as my rule-based post-processing, just applied to LLM output."*

**指导：** ①讲你真做的（PaddleOCR + 规则）；②展示现代栈（LayoutLMv3/Donut/多模态 LLM + RAG + 结构化输出 + 引用溯源）。把你当年的"规则后处理"类比成现在的"LLM 输出护栏"——这个类比很打动人。

### Q4. "You haven't used RAG in production. Explain how it works and how you'd apply it here."
**Model answer (EN):** *"Retrieval-augmented generation grounds a model's answer in retrieved source text instead of relying on what's baked into the weights. You chunk and embed your corpus, here the standards and regulations, into a vector store; at query time you embed the query, retrieve the most relevant chunks, and pass them to the model as context so it answers from the actual source and can cite it. For a compliance product that matters because outputs must be explainable and auditable, retrieval gives you the citation. Failure modes I'd watch are retrieval quality and chunking, and I'd evaluate the end-to-end answer, not just the generation."*
**指导：** 你没做过 RAG 生产，但要能**讲清原理 + 应用场景 + 失败点**。会讲原理 ≠ 假装做过。面试官接受"我理解、我会快速上手"，只要你别谎称做过。

### Q5. "Outputs have to be explainable and auditable. How do you ensure that?"
**Model answer (EN):** *"Three things. Structured output against a defined schema so results are machine-checkable. Citations back to the source clause so a human can verify. And validation and review loops, deterministic checks and guardrails around the model, plus a human-in-the-loop where confidence is low. On my medical work I used exactly that pattern, confidence tiers where borderline cases went to a clinician, which is the same idea."*
**指导：** 把 Hongtu 的"三档置信度 + 医生在环"迁移过来，作为"可审计/护栏"的真实经验证据。很强。

---

## C. 你要问的问题 Ask them
- "How much of the role is building AI features versus integration and business analysis?"
- "What does the current extraction pipeline look like, and where are the accuracy or trust gaps?"
- "How do you evaluate whether an AI output is 'good enough' for a compliance customer?"

## D. 工作权利脚本 Work-rights (full-time role)
> Same as QuickCare/MEQ: student visa, full rights from December 2026, 48h/fortnight during session; offer a part-time or December start.

## E. 期望管理 Reality check
这家你要投得**诚实**：核心 essentials（LLM/RAG/集成）你缺，靠文档抽取强项和快速学习意愿撑。若面试深挖 LLM 生产经验，如实说"这是我的成长项"，别硬撑。即使这次不成，面试本身能帮你摸清 LLM/RAG 岗位的门槛（对你 [[job-search-setup-state]] 里"补云/MLOps/LLM 缺口"的方向有用）。
