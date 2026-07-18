# Interview Prep — Vontier / Teletrac Navman (Machine Learning Intern)

**Role:** ML internship, fleet management & telematics. Build/curate datasets (cleaning, labelling, prep), EDA, feature engineering, train/validate/compare/evaluate models. **Product:** TN360 platform + IQ/Smart dashcams that use AI on vehicle + dashcam data for driver safety. **Work rights: clean (internship).**

**Your angle:** you fit the "currently completing a degree" requirement AND bring real production ML experience most interns won't have. Confident, not arrogant.

---

## A. 行为 / 动机题 Behavioral & Motivation

### Q1. "Why this internship, and why telematics?"
**Model answer (EN):** *"I'm completing my Master's in ML and Big Data, and this internship covers the exact workflow I already have production experience in: preparing and labelling data, feature engineering, and training and evaluating models. Teletrac Navman using ML on vehicle and dashcam data to make fleets safer is the kind of applied problem I want to work on, real-world sensor data at scale with a safety standard the models have to meet. Telematics is a new domain for me, but taking messy data to a reliable result is what I've done before."*
**指导：** 大方承认车联网是新领域，但把"杂乱数据→可靠结果"这条主线拎出来。实习+已有生产经验是你的独特卖点。

### Q2. "You already have production experience — why an internship?"
**Model answer (EN):** *"Two honest reasons. My work rights fit an internship cleanly right now while I finish my degree, and this is a chance to broaden from computer vision into general ML and get Australian experience. I'd bring production instincts to intern-level work, things like caring about the accuracy bar and how the model behaves on messy real data."*
**指导：** 别回避这个问题。工作权利 + 拓宽方向 + 本地经验，三个真实理由。

### Q3. "Tell me about learning something hard on your own."
**Model answer (EN):** *"I moved into ML from mechanical engineering by studying online while working full time, two to three hours a day, seven days a week, plus hands-on projects on weekends. That got me hired as an algorithm engineer. I learn best hands-on, on a real problem."*
**指导：** 转型自学故事在实习面试里非常有力——直接证明"学习能力"。

---

## B. 技术题 Technical

### Q4. "Walk me through how you evaluate a model, including over/underfitting."
**Model answer (EN):** *"I start from the metric that matters for the problem. On my OCR system, precision and recall both mattered, so I tracked them together rather than optimising one. A baseline gave about 90% on both; the gap was recognition errors, and I closed it with rule-based post-processing to lift both to 98% instead of trading them off on a threshold. For over/underfitting I watch the gap between training and validation performance, use a held-out real test set, and I'm careful that data augmentation or synthetic data doesn't leak artefacts the model overfits to."*
**指导：** 用你 Ping An 的真实例子（精度召回一起提到 98%）+ 类别不平衡验证，讲得具体，别背教科书定义。

### Q5. "Fleet safety events are rare. How do you handle a rare-event / imbalanced problem, and how would you do it now?"

**① 当年做法 (GAN, on images):**
> *"On a gear line defects were only 4% of output. I proposed generating synthetic defect samples with CycleGAN plus augmentation to rebalance, and I validated they helped with a blind test and a with/without downstream comparison on real images."*

**② 现在做法 / 迁移到车队时序-表格数据 (modern):**
> *"That was image data. Telematics is time-series and tabular, so I'd adapt the idea rather than copy it. For tabular imbalance I'd start simple, class weighting or focal loss and proper resampling like SMOTE/ADASYN, and evaluate on precision-recall and the real minority-class performance, not accuracy. If I needed synthetic tabular data I'd look at modern tabular generators like TabDDPM, a diffusion model for tabular data, rather than a GAN. And for genuinely rare safety events I'd frame it as anomaly detection or self-supervised representation learning on the sensor streams, so I don't need many labelled events at all."*

**指导：** 这题展示你能把"类别不平衡"这个概念**跨模态迁移**（图像→表格/时序）。当年 GAN 是图像的；车队是表格/时序，就讲类别权重/focal loss/SMOTE、TabDDPM（表格扩散）、异常检测。这正是面试官想看的适应力。

### Q6. "Their dashcams use computer vision. What could you bring there?"
**Model answer (EN):** *"That's where my background maps directly. Driver-safety features like following-distance or speed detection are object detection and tracking problems. I've worked across detection, segmentation and classification in PyTorch and OpenCV. Today for that I'd look at efficient detectors like the latest YOLO or RT-DETR for on-device use, and SAM 2 if segmentation or tracking is needed."*
**指导：** 行车记录仪 = 视觉，是你的主场。把它作为"我能超出实习预期贡献"的点。

---

## C. 你要问的问题 Ask them
- "What does an intern's project usually look like end to end here?"
- "How much of the work is on the telematics/tabular side versus the dashcam vision side?"
- "What would make this internship a success from your side?"

## D. 工作权利脚本 Work-rights (easy here)
> *"An internship fits my situation well, I'm completing my Master's with full work rights from December 2026, and I can work within the standard student limits until then."*
**指导：** 实习无摩擦，一句带过即可。
