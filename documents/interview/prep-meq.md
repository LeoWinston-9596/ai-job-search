# Interview Prep — MEQ Solutions (ML Engineer, via nDeva)

**Role:** greenfield computer vision + ML pipeline for real-time steak grading; train/deploy/monitor models on edge devices; debug hardware-software-ML pipelines; cross-functional with hardware/factory/field. Fully remote (AU). **Product:** MEQ Camera (first video-based tech USDA-certified for beef grading), MEQ Probe (IMF%/marble score in hot carcases).

**Your one-line angle:** MEQ replaces subjective manual grading with objective machine vision — you did exactly that on a live gear line.

---

## A. 行为 / 经历题 Behavioral & Experience

### Q1. "Tell me about a computer vision system you took all the way to production."
**Model answer (EN):** Lead with the gear line (most relevant to MEQ). *"On a gear production line, defect parts were only about 4% of output. I owned the data strategy: I generated synthetic defects with CycleGAN plus OpenCV augmentation to rebalance the training set, validated them with a QC-engineer blind test and a with/without downstream comparison on real images. The deployed HRNet-based system reached MIoU 0.94 running inline in real time. I'll be clear on scope: I owned the data strategy, not the architecture choice."*
**指导：** 齿轮项目和 MEQ 的"产线实时视觉"最像，先讲它。守住"数据策略"边界。

### Q2. "Why MEQ? Why agtech?"
**Model answer (EN):** *"The red meat industry still runs on subjective manual grading, and MEQ is turning that into objective, certified measurement. That's the same shift I worked on: replacing subjective, costly manual inspection on a gear line with a system that holds a measurable accuracy bar. MEQ Camera being the first video-based tech USDA-certified for beef grading is exactly that kind of milestone."*
**指导：** 用你核实过的具体点（USDA 认证、"取代主观人工分级"）。别泛泛。

### Q3. "This role works across hardware, factory and field teams. Are you comfortable with that?"
**Model answer (EN):** *"Yes, and it's part of why the role fits. I spent three years in mechanical engineering before ML, so I'm comfortable with hardware, sensor data and factory constraints, not just the model. On the gear project the whole problem lived on a physical production line."*
**指导：** 机械背景在这里是**加分项**，主动讲。

---

## B. 技术题 Technical

### Q4. "You had 4% defects — severe class imbalance. How did you solve it, and how would you do it today?"

**① 当年做法 (GAN) — what I actually did:**
> *"I generated synthetic defect samples with CycleGAN, translating normal gear faces into defective ones, plus OpenCV augmentation. The risk with CycleGAN is it can take shortcuts, hiding high-frequency artefacts to satisfy cycle-consistency, or learning a colour shift instead of the real defect texture. So I validated two ways: a blind test with the factory's QC engineers mixing real and generated images, and a downstream check, training the detector with and without the synthetic data and comparing on a held-out set of real images."*

**② 现在做法 (Diffusion / modern) — how I'd approach it now:**
> *"Today I'd reach for diffusion models instead of a GAN. A latent diffusion model with inpainting, conditioned on a defect mask (ControlNet-style), lets me paint a specific defect type onto a normal gear face at a controlled location. Diffusion trains more stably than a GAN, avoids mode collapse, and covers the defect distribution better, which matters when defect types are diverse. I'd keep the same validation: FFT / spectral comparison of real vs generated, an adversarial real-vs-synthetic classifier with Grad-CAM to check it discriminates on the defect region and not a background fingerprint, and the same with/without downstream ablation on real test data.*
> *There's also a paradigm I'd consider that sidesteps the imbalance entirely: unsupervised anomaly detection that trains only on normal samples — feature-memory methods like PatchCore/PaDiM, or diffusion-based reconstruction methods like DRAEM/DDAD, which flag anything that doesn't reconstruct as normal. With defects at only 4%, not needing defect labels at all is often the cleaner win."*

**指导：** 这是最可能被深挖的题。①诚实讲你当年做的（CycleGAN + 两种验证）；②展示你跟得上前沿（diffusion inpainting + ControlNet，或干脆用只学正常样本的异常检测 PatchCore/DRAEM）。**明确区分"当年"和"如果今天"**，别把今天的说成当年做过。

### Q5. "The role deploys and monitors models on edge devices. What's your experience?"
**Model answer (EN):** *"My deployment work has been optimising inference with ONNX and TensorRT — the same toolchain used for edge and embedded inference — with Docker and Linux. On the Hongtu project I cut a detection model's response time by about 30% with ONNX conversion, lower-resolution inputs and comparing model variants, while keeping accuracy within about two points. Today for edge I'd add INT8 quantisation and profile latency/throughput on the target device."*
**指导：** 边缘部署你有真东西（ONNX/TensorRT + Hongtu 提速），但要诚实：你没在生产里做过大规模边缘监控。承认后桥接。

### Q6. "Your hands-on vision work is images, not video. How do you handle video?"
**Model answer (EN):** *"That's the honest gap. My production work has been on still images and document frames. But video is a sequence of frames, and the detection and segmentation core transfers directly — the delta is temporal handling: frame sampling, tracking across frames, and temporal smoothing. For grading specifically I'd look at picking the best frame or aggregating a short clip. Modern options I'd explore are video segmentation with SAM 2 and lightweight trackers."*
**指导：** 视频是真缺口，如实承认 + 展示你知道怎么补（帧采样、跨帧跟踪、SAM 2）。

---

## C. 收尾 / 你要问的问题 Ask them
- "What does the grading pipeline look like today, and where's the greenfield part I'd own?"
- "How do you handle the hardware-model feedback loop when a camera or lighting setup changes on-site?"
- "What does 'good enough to deploy' look like — what accuracy bar does a grade have to meet?"

## D. 工作权利脚本 Work-rights script
> *"To be upfront: I'm on a student visa completing my Master's in December 2026, with full work rights from then. Until then I have a course-break period with unrestricted hours and a 48-hours-per-fortnight cap during session. Since this role is fully remote, I'd be glad to discuss a part-time start or a December start if that works for the team."*
**指导：** 主动、简短、给方案（兼职或 12 月起）。别等表格逼你尴尬回答。
