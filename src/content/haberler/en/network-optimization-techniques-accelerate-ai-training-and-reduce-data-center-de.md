---
lang: en
title: "Network optimization techniques accelerate AI training and reduce data center delays"
description: "Researchers at Seoul National University have developed two new networking technologies to overcome data center bottlenecks that slow down AI model training."
category: teknoloji
date: 2026-12-08T21:50:53.808Z
esId: "veri-merkezlerinde-ag-trafigini-optimize-eden-yeni-teknolojiler-yapay-zeka-egiti"
bolge: "Global"
perspektif: "As AI models grow, training times and costs increase; these new methods optimize existing hardware to accelerate training, saving both time and energy."
why_matters: "As AI models grow, training times increase; these methods optimize existing hardware to accelerate training and reduce operational costs."
key_points:
  - "PRC technology improves training speed by up to 28%."
  - "Gambit reduces data transmission slowdowns by up to 49.7%."
  - "The new methods are compatible with existing hardware."
rakamlar:
  - etiket: "Training speed increase"
    deger: "28%"
  - etiket: "Delay reduction"
    deger: "49.7%"
  - etiket: "GPU utilization increase"
    deger: "9%"
kaynakIzi: "v1.+C7vDQij2PhWp+vF.aADpJLvugHYvFMf5dJytABTk9ZJTqMZ2/KSOFy9VkVrrpNuGmfKy+D92TbJat7qHiHgfoqzcw29c5VCS0q96lx51fz+QzAmprzDXa1GCLX4mMx2x0OsYf3LKF/sUaItXo7hqfTjdD4U3/Ux472UpRjfmkgsLv8EFHE8F7uz2UyQ="
kaynakAdlari:
  - ad: "TechXplore"
    url: "https://techxplore.com/news/2026-12-networking-techniques-ai-center-delays.html"
haberDegeri: 57
featured: false
breaking: false
draft: false
---

Training large-scale AI models is a complex process that requires thousands of graphics processing units (GPUs) to work in perfect synchronization. In this distributed environment, even a temporary slowdown in a single GPU can force the entire cluster to wait. These units, known as "stragglers," extend training times. Researchers from Seoul National University have developed two networking technologies to manage data center traffic and mitigate these delays.

The first technology, PRC, enables network interface cards to monitor the progress of individual GPUs. By prioritizing bandwidth for communication critical to training progress, the system prevents lagging units from stalling the workload. This approach improves training speed by 7% to 28% and increases GPU utilization by up to 9%.

The second technology, Gambit, addresses the "head-of-line blocking" problem within data centers. In standard network switches, data packets waiting in congested queues often block other data that could otherwise be transmitted normally. Gambit utilizes unused network capacity to provide transmission opportunities to less congested queues, reducing flow completion time slowdowns by up to 49.7%.

A key advantage of these innovations is their compatibility with existing hardware. The researchers successfully validated PRC on commercially available network interface cards without requiring modifications to the AI models or training software. Optimizing how data flows through existing infrastructure reduces the operational burden of AI training. Shortening training times not only saves time but also directly impacts the energy consumption and costs associated with running massive data centers. This research highlights that improving the efficiency of existing infrastructure is just as critical as developing more powerful hardware for the future of artificial intelligence.
