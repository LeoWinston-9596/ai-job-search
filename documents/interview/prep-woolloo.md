# Interview Prep — Woolloo (Graduate – AI, Data & Product)

**Role:** "a graduate role, not a graduate program — no rotations, no waiting your turn." Explore/research/ideate with frontier AI and turn it into features; co-create AI capabilities for brands; customer support (onboarding, training, feedback); work with data reports/dashboards/insights; test and validate releases. **Essentials:** SQL (BigQuery/Postgres); software dev (Java/Node.js/C#/Python); **creating structured datasets from unstructured sources**; curiosity + prototyping; clear writing + structured thinking; customer communication; fast-moving comfort. Degree in CS/AI/data (done or in progress); portfolio preferred. **Office 4 days/week, Barangaroo Sydney.** Stack: Salesforce, Tableau Cloud, cloud data, frontier LLMs.

**Honest read:** a **product-and-data-flavoured** grad role, not a deep-ML one. One requirement is dead-centre your strength — **"creating structured datasets from unstructured sources"** is literally your Ping An OCR work — so lead there. Real gaps: **SQL, frontier LLMs, and the customer-facing/product side** have no production evidence. Own them as growth, lean on curiosity + a genuine builder track record. They value portfolio/"demonstrated learning," so be ready to talk about things you've built.

---

## A. 定位 / 动机题 Positioning & Motivation

### Q1. "Why this role? It's AI + data + product + customer, not pure engineering."
**Model answer (EN):** *"Because the part that's hardest for most people — turning unstructured, messy real-world sources into structured, reliable data — is exactly what I've done in production, and I enjoy it. I built an OCR pipeline that turned inconsistent medical documents into clean structured records at a 98% bar. I'm drawn to a role where I get to take frontier AI and actually turn it into a feature someone uses, end to end, rather than staying in the model. And you being explicit that this is a real job from day one, not a rotation program, is a plus for me — I learn fastest on a real problem."*
**指导：** 引用他们自己的 "structured datasets from unstructured sources" 和 "not a graduate program"，把你的 OCR 强项和"想做能落地的功能"绑一起。

### Q2. "Show us something you've built / how you learn." (they value portfolio)
**Model answer (EN):** *"My clearest example is the pivot itself: I taught myself machine learning from a mechanical engineering background — self-study plus hands-on projects — until I was hired as an algorithm engineer, then shipped a production OCR system. I learn by building a small working thing and iterating. I also build and prototype with agentic coding tools including Claude Code, which lets me go from an idea to a working prototype fast."*
**指导：** 他们看重 portfolio / demonstrated learning。**行动项：面试前想好 1–2 个能展示的东西**（tax-helper、任何视觉小项目）——目前 GitHub 还不能亮（见 [[job-search-setup-state]]），但口头能讲。用 Claude Code 快速造原型是加分点。

---

## B. 技术题 Technical

### Q3. "Creating structured datasets from unstructured sources — tell us about it."
**Model answer (EN):** *"This is the core of my Ping An work. Documents arrived in inconsistent formats across institutions. I built the module that reconstructs each document's row-and-column structure so every value maps to the right field — including a segmentation-line method for overlapping text — and configured templates so extraction generalised across layouts. I lifted precision and recall together from about 90% to 98% with rule-based post-processing. Turning a mess into a clean, trustworthy dataset is the thing I'm best at."*
**指导：** 你最强的一题，讲深（分割线法、模板、90→98）。这是与岗位的核心交集。

### Q4. "How would you use frontier AI / LLMs to turn something into a feature?"
**Model answer (EN):** *"I'll be honest that LLMs are an area I'm growing into rather than one where I have production hours — my production depth is computer vision and OCR. But I understand the shape: for turning unstructured brand or customer inputs into structured data, I'd combine document-understanding models or a multimodal LLM to extract fields, force structured output against a schema so it's machine-checkable, and keep a validation loop — the same guardrail instinct as the rule-based post-processing I used on OCR output. I'd prototype it fast and measure whether it's reliable enough to ship."*
**指导：** LLM 是缺口——**如实说没生产经验**，但展示你能把"OCR 输出护栏"类比到"LLM 输出结构化 + 校验"。别谎称做过 LLM 产品。

### Q5. "This role needs SQL — BigQuery or Postgres. Where are you?"
**Model answer (EN):** *"Straight answer: SQL is a growth area for me, not a strength yet. My master's includes big-data engineering, so I've worked with data pipelines and querying, and I pick up query languages quickly — but I won't claim deep production SQL. It's near the top of what I'd close first, and for a data-and-insights role I'd expect to get fluent fast."*
**指导：** **别粉饰 SQL。** CLAUDE.md 明列 SQL 为真实缺口。如实说"成长项、会快速补"，用大数据课程做桥接，不夸大。

### Q6. "The role is customer-facing — onboarding, training, feedback. Comfortable?"
**Model answer (EN):** *"My production work was embedded on-site with a project team and domain experts, so I'm used to working directly with the people who use the system and folding their feedback back in. Customer onboarding and training at this scale would be newer to me, but the instinct — listen to the user, translate their problem into something the system does, communicate clearly — is one I've practised. I write clearly and think in structure, which is what the role asks for."*
**指导：** 客户面是较弱项——用"现场嵌入团队 + 采纳反馈"的真实经历搭桥，别声称做过大规模客户支持。CLAUDE.md：无真实例子不得声称 stakeholder/teamwork 技能，所以只讲你真有的"嵌入项目组 + 采纳反馈"。

---

## C. 你要问的问题 Ask them
- "What does 'turn frontier AI into a feature' look like in practice here — a recent example?"
- "How much of the role is data/SQL and dashboards versus building AI capabilities versus customer-facing?"
- "You say it's a real job from day one — what would you want me to have shipped in the first three months?"

## D. 工作权利脚本 Work-rights (office 4 days, Sydney)
> *"I'm on a student visa completing my Master's in December 2026, with full work rights from then and a 48-hours-per-fortnight cap during session until then (with an unrestricted course-break period before that). The Barangaroo office is workable for me, and I'd be glad to discuss a part-time start moving to full-time, or a December start, depending on what suits."*
**指导：** 悉尼 Barangaroo、每周 4 天坐班——地点可行。全职时间点同样按脚本主动说明。

## E. 期望管理 Reality check
这是三家里**产品/数据味最重**的一家，纯 ML 成分最低。你的**唯一强锚点是"非结构化→结构化数据"**，务必重锤。SQL / LLM / 客户面三处如实标成长项——诚实是信号。**面试前准备一个能口头展示的 built project**（GitHub 暂不可亮）。相关：[[experience-bilingual]] Ping An 段落、[[job-search-setup-state]]（GitHub 状态）。
