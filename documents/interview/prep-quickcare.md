# Interview Prep — QuickCare (AI Computer Vision Engineer)

**Role:** standalone, hands-on; own design → development → deployment of CV/ML across edge and cloud; build/optimise models for video analytics; Python apps/APIs; concept to production. **3-5+ yrs asked, but they explicitly value demonstrated capability over years.** **Company:** childcare staffing & compliance platform (verified credentials, working rights, video profiles), building a next-gen video intelligence platform. Full-time (work-rights FLAG).

**Your angle:** this is your strongest domain. You've taken CV/ML from concept to production with a hard reliability bar and real users. Lead with demonstrated capability.

---

## A. 行为 / 经历题 Behavioral & Experience

### Q1. "This is a standalone role owning CV end to end. Why you?"
**Model answer (EN):** *"Because that's exactly what I've done. I built and maintained a production OCR and vision pipeline on-site at Ping An Technology that served 2,000+ institutions at 98%+ accuracy and recall, and I owned the data strategy for an industrial defect detector that reached MIoU 0.94 on a live line. I'm comfortable owning a vision problem from the messy-data stage through modelling to a deployed system that has to stay reliable."*

### Q2. "The posting asks 3-5+ years. You have around two. Why should we still talk?"
**Model answer (EN):** *"You said in the posting you value demonstrated capability over years, and I'd point to what I've actually shipped: a production system at real scale with a hard accuracy bar, and an industrial vision system on a live line. My computer-science background before ML was mechanical engineering, so the ML years are focused, but they're production years, not coursework."*
**指导：** 直接、自信、不道歉。引用他们自己那句"重实证胜过年限"，然后指向你交付过的生产系统。**绝不报总年数。**

### Q3. "Tell me about a creative solution to a hard data problem."
**Model answer (EN):** Use the gear class-imbalance / synthetic-data story (see Q5). Frame as: the obstacle was the data, not the model, and I built around it.

---

## B. 技术题 Technical

### Q4. "This is a video intelligence platform; your production work is on still images. How do you bridge that?"
**Model answer (EN):** *"Honestly, my hands-on production work has been images and document frames, not video streams. But video is frames plus time: the detection, segmentation and classification core transfers directly, and the delta is temporal, frame sampling, tracking objects across frames, and temporal smoothing to stabilise predictions. For a new video platform today I'd lean on strong foundation models to move fast, SAM 2 for segmentation and tracking, an efficient detector like the latest YOLO or RT-DETR, and a tracker like ByteTrack, then specialise with our own data."*
**指导：** 视频是核心缺口，**必须诚实**，但立刻展示你知道怎么做（帧+时间、SAM2、ByteTrack、VLM）。

### Q5. "Deep-dive: object detection. What have you used, and what would you choose now?"

**① 当年做法 (what you used):**
> *"I've worked with the YOLO family for one-stage detection and R-CNN family for two-stage, plus segmentation architectures like UNet, HRNet and DeepLabV3, and classification backbones like ResNet and MobileNet. On the gear project I handled severe class imbalance with GAN-generated synthetic defects; on medical imaging I did detection and classification with PyTorch and YOLO."*

**② 现在做法 (modern):**
> *"Today I'd default to a modern one-stage detector, the latest YOLO versions, or a transformer detector like RT-DETR when I want end-to-end without anchor/NMS tuning. For segmentation and interactive labelling I'd use SAM 2. If the platform needs to detect new categories without retraining, open-vocabulary detectors like Grounding DINO are worth it. And I'd use these foundation models to bootstrap labelling on a greenfield video platform, which cuts the cold-start data cost a lot."*

**指导：** ①讲你真用过的（YOLO/R-CNN/HRNet）；②展示前沿（RT-DETR、SAM2、Grounding DINO、用基础模型做冷启动标注）。清楚区分"用过" vs "现在会选"。

### Q6. "How would you take a model from concept to production across edge and cloud?"
**Model answer (EN):** *"On the edge side I have real experience: optimising inference with ONNX and TensorRT, with Docker and Linux, and I've cut a model's latency about 30% with ONNX conversion, lower-res inputs and comparing variants while holding accuracy. I'll be straight that cloud, Azure or AWS, is where I'd ramp up, since my deployment has been edge and on-premise, but the production discipline, versioning, monitoring the accuracy bar, catching drift, transfers directly."*
**指导：** 边缘有真货，云是缺口，如实。别装云经验。

### Q7 (bonus). "We verify credentials and working rights from documents. Relevant to your background?"
**Model answer (EN):** *"Very, that's document extraction, which is the core of my Ping An work: turning inconsistent documents into structured, verified data at a reliability bar. Today I'd combine OCR with document-understanding models like LayoutLM or Donut, or a multimodal model, depending on the document variety."*
**指导：** QuickCare 的 Compliance Passport 要核验证件/资质 = 你的 OCR 文档抽取强项。主动点出这个额外契合点。

---

## C. 你要问的问题 Ask them
- "What does the video intelligence platform actually need to detect or measure?"
- "Is this greenfield from zero, or extending something? What data do we have to start?"
- "Edge, cloud, or both for inference — and what latency does the product need?"

## D. 工作权利脚本 Work-rights (full-time role)
> *"I'm on a student visa finishing my Master's in December 2026, with full work rights from then and a 48-hours-per-fortnight cap during session until then. I'd be glad to discuss a start that works, part-time now moving to full-time, or a December start."*
