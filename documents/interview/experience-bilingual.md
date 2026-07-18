# Experience Record — Bilingual (中英双语面试用)

面试用英语讲述自己经历的底稿。**先读英文（面试要说的），中文是帮你理解和记忆的对照。** 全部符合简历口径：不报总年数，齿轮项目只认领数据策略、HRNet 不是你选的，Hongtu 只讲你的贡献。

---

## 0. "Tell me about yourself" / 自我介绍（60–90 秒）

**EN (say this):**
> I'm a computer vision engineer, currently completing a Master of Computer Science in Machine Learning and Big Data at the University of Wollongong. My strongest work is a production OCR system I built on-site with the project team at Ping An Technology: it parsed medical and lab reports into structured data for more than 2,000 health-screening institutions, and it held 98% or better on both accuracy and recall. Before that I moved into machine learning from mechanical engineering, and I did computer vision for industrial defect detection on a live gear production line. What I enjoy most is taking messy, real-world data and turning it into a system people can actually rely on, with a hard accuracy bar. Right now I'm broadening from vision into machine learning more generally.

**中文对照：**
> 我是计算机视觉工程师，正在 UOW 读机器学习与大数据方向的计算机硕士。我最拿得出手的是在平安科技项目组现场做的一套生产级 OCR 系统：把医疗和化验报告解析成结构化数据，服务 2000+ 体检机构，精度和召回都保持在 98% 以上。在那之前我从机械工程转入机器学习，做过产线齿轮缺陷检测的计算机视觉。我最喜欢的是把杂乱的真实数据做成别人能真正依赖的系统，带一个硬性精度门槛。现在我在从视觉往更广的机器学习拓展。

> 记忆要点：**先讲平安 OCR（最强、有规模、有硬指标、有国际知名客户）→ 再讲工业视觉 → 再讲转型 → 再讲方向**。不要按时间从机械讲起。

---

## 1. Farben / Ping An — OCR / Computer Vision（2023–2024，最强项）

**EN (say this):**
> At Farben I was placed on-site with the project team at Ping An Technology. I built and maintained an OCR pipeline that extracted structured data from medical examination and lab-test reports. The hard part wasn't the text recognition, it was the layout: once you recognise the text, you have to reconstruct the row-and-column structure so each test result maps to the correct test item. I owned the column-splitting extraction module. One specific problem was overlapping text on electronic reports. I designed a method based on pre-placed vertical segmentation lines: when a line of text crossed a cell boundary, I used the two adjacent lines to bound candidate regions, computed the overlap between the text's coordinates and each region, and assigned the text to the region with the highest overlap. To get both precision and recall up, OCR plus my row-column reconstruction gave a baseline around 90%. The remaining errors were mostly recognition mistakes, like 'I' misread as 'l'. Instead of trading precision against recall with a threshold, I added rule-based post-processing, which lifted both together to 98%. It was delivered to over 2,000 institutions.

**中文对照：**
> 在华博我被派到平安科技项目组现场。我建并维护了一套 OCR 流水线，从体检和化验报告里抽结构化数据。难点不是文字识别，是版面：识别完还要重建行列结构，让每个检测值对上它的检测项。我负责分列抽取模块。一个具体问题是电子报告里的文字重叠。我设计了基于预置竖直分割线的方法：当一行文字跨越单元格边界，用相邻两条线框出候选区域，算文字坐标和各区域的重叠度，把文字分给重叠最大的区域。为了精度召回一起上：OCR 加我的行列重建基线约 90%，剩下误差多是识别错误（比如 I 认成 l），我没用阈值在精度召回间取舍，而是加了规则后处理，把两者一起提到 98%。系统交付给 2000+ 机构。

> 面试官会追问的：**分割线法的细节、90%→98% 具体怎么做的**。这两点你答得出，放心讲深。

---

## 2. DeepBlue — 齿轮缺陷检测（2021–2023，数据策略 · 转型期）

**EN (say this):**
> At DeepBlue I worked on a gear surface defect detection system for a gear factory, replacing manual inspection on a live production line. I owned the data strategy. The core problem was class imbalance: defective parts were only about 4% of line output, so a model trained on the raw distribution barely sees defects. I proposed generating synthetic defect samples rather than waiting for real ones to accumulate. I used CycleGAN to turn normal gear-face images into defective ones, together with OpenCV augmentation. The part I want to be clear about is how I checked the synthetic defects were good enough to train on rather than teaching the model artefacts: I ran a blind test where I mixed generated and real defect images and had the factory's QC engineers try to tell them apart, and I trained the detector with and without the synthetic data to confirm it actually improved performance on real images. To be honest about scope: I owned the data strategy. The architecture was HRNet, but that choice and the end-to-end design weren't mine, I contributed to training and tuning. The deployed system reached MIoU 0.94.

**中文对照：**
> 在深兰我做齿轮表面缺陷检测，取代产线人工检验。我负责数据策略。核心问题是类别不平衡：缺陷件只占产线约 4%，用原始分布训模型几乎看不到缺陷。我提出合成缺陷样本而不是等真实缺陷攒够。我用 CycleGAN 把正常齿面图转成缺陷图，配合 OpenCV 增强。我要讲清楚的是怎么验证合成缺陷够真、能用来训练而不是让模型学到伪影：我做了盲测，把生成图和真实缺陷图混在一起让质检工程师分辨；并且拿合成数据"加/不加"分别训练，在真实图上对比确认确实有提升。诚实讲边界：我负责的是数据策略；架构是 HRNet，但选型和端到端设计不是我做的，我参与了训练和调优。部署系统达到 MIoU 0.94。

> **红线**：绝不说"我设计了整套算法"或"我选了 HRNet"。这两条是假的，面试深挖会崩。转型期就大方讲："我当时在边工作边学机器学习。"

---

## 3. Hongtu — 皮肤影像诊断项目（2023，两个月 · 贡献级）

**EN (say this):**
> This was a short, two-month placement on a skin-imaging diagnostic project that was already running when I joined. My main contribution was speeding up the syphilis titre detection. I read through the existing code first to understand the logic, then focused on inference speed: I converted the model to ONNX, tested lower-resolution inputs, and compared different YOLO variants. I cut the response time by about 30%. Accuracy dropped only about two points, and that was acceptable because the system is a medical assist tool with a clinician in the loop: results were bucketed into three confidence tiers, above 90% auto-confirmed, 70 to 90 flagged for doctor review, below 70 not confirmed. I also started building a baseline OpenCV classifier for freckle and pigment detection, but I left before that shipped.

**中文对照：**
> 这是一段两个月的短岗，加入时皮肤影像诊断项目已经在跑。我主要的贡献是给梅毒滴度检测提速。我先通读现有代码理解逻辑，然后专注推理速度：转 ONNX、测更小分辨率输入、对比不同 YOLO 变体，把响应时间砍了约 30%。精度只掉约 2 个点，可以接受，因为这是有医生在环的医疗辅助工具：结果分三档置信度，>90% 自动确认，70–90% 转医生复核，<70% 不确认。我还开始用 OpenCV 搭雀斑/色素检测的基础分类器，但没做完就离职了。

> **两个必被追问**：①为什么只两个月——"工作强度和薪资不匹配，我换了更合适的机会"，简短、不吐槽。②提速后精度保住了吗——就用上面三档置信度那套答。

---

## 4. 机械 → 机器学习的转型 / Career pivot

**EN (say this):**
> I started in mechanical engineering and spent about three years at Kangni as an overseas after-sales engineer. I'd become genuinely drawn to machine learning, classmates of mine had retrained into the field and I could see a concrete path in. So I studied online while working full time, two to three hours a day, seven days a week, working through the maths, Python, PyTorch and OpenCV, and then did hands-on projects over about eight weekends. That got me hired as an algorithm engineer at DeepBlue. The mechanical background turned out to be an asset, not something I left behind: I understood factories and hardware, and the gear-factory project was assigned to me specifically because of that industrial experience.

**中文对照：**
> 我起步是机械工程，在康尼做了约三年海外售后工程师。我逐渐真正被机器学习吸引，身边有同学转型成功、我看到了具体路径。于是我一边全职工作一边网课自学，每天 2–3 小时、一周 7 天，啃数学、Python、PyTorch、OpenCV，再用大约 8 个周末做实战项目。靠这个入职深兰做算法工程师。机械背景后来是资产而不是被抛弃的东西：我懂工厂懂硬件，齿轮厂那个项目正是因为我的工业背景才分给我。

> **重心**：讲专业动机 + 自律（这是"你怎么学习"的最好证据）+ 工业差异化收尾。别把"离家远/异国恋"当首要理由讲。

---

## 常用英文短语库 / Handy phrases

| 中文意思 | 面试英文 |
|---------|---------|
| 我负责的是数据策略 | "I owned the data strategy." |
| 严格讲边界 | "To be honest about scope, ..." |
| 有硬性精度门槛 | "...with a hard accuracy bar." |
| 有真实用户依赖 | "...with real users depending on it." |
| 把杂乱数据做成可靠系统 | "taking messy, real-world data to a dependable result" |
| 我当时边工作边学 | "I was learning ML on the job at that point." |
| 这是我会成长的方向 | "That's the area I'd be growing into." |
| 有医生在环 | "with a clinician in the loop" |
| 类别不平衡 | "class imbalance" |
| 合成样本 | "synthetic samples" |
