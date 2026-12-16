---
lang: en
title: "Base Labs launches Nibbling to improve Inkling 2 Small model efficiency"
description: "Base Labs has introduced Nibbling, a post-trained version of Inkling 2 Small that reduces output tokens by 35% while maintaining performance."
category: yapay-zeka
date: 2026-12-16T03:50:51.217Z
esId: "base-labs-inkling-2-small-modelini-daha-verimli-kilan-nibbling"
bolge: "Global"
perspektif: "Optimizing the output length of AI models reduces computational costs and latency, making them more practical for real-world deployment."
why_matters: "Optimizing the output length of AI models reduces computational costs and latency, making them more practical for real-world deployment."
key_points:
  - "Output tokens reduced by 35%"
  - "Achieved a score of 44.5 on 15 benchmarks"
  - "Audited 13,698 software tasks for training"
rakamlar:
  - etiket: "Output reduction"
    deger: "35%"
  - etiket: "Benchmark score"
    deger: "44.5"
  - etiket: "Active parameters"
    deger: "17 billion"
  - etiket: "Audited tasks"
    deger: "13,698"
kaynakIzi: "v1.1VPeAoC7WeMFA+jD.h6UfevCOlcMPx5U6ZeGsI5d4euZcPcZK2V5uQRAW4O0/X9OlE81MTjGMD5u5clBfXa9z/Dd40IcFNgJwuq7zLBQm0rIqt0uBVq1hsnhJ60tQ81AbLNVQAJSatauWzbu9EOwVXkUcXyC2TYvwfZ4IsBugdjXp1JBmIO9X0oLsRxv9Kq3lCL7D2V2+7pFG9A=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/15/base-labs-nibbling-inkling-2-small-post-trained-model/"
haberDegeri: 50
featured: false
breaking: false
draft: false
---

Base Labs has released "Nibbling," a post-trained version of the Inkling 2 Small model originally developed by Thinking Machines. The release focuses on operational efficiency by reducing the number of output tokens generated during reasoning tasks. Large language models often produce excessively long responses, which increases computational costs and latency. By optimizing the output length, Nibbling makes the model more practical for real-world applications without sacrificing performance.

On 15 unseen benchmarks, Nibbling achieved a score of 44.5 compared to 45.0 for the base model, while utilizing 35% fewer output tokens. The underlying architecture consists of a 594B-parameter mixture-of-experts model with 17B active parameters. The training process involved a two-stage approach. Initially, three specialized teacher models were trained using reinforcement learning to focus on software engineering, knowledge work, and scientific reasoning. These were then distilled into a single student model using multi-teacher on-policy distillation (MOPD). Each training run utilized up to 400 B200 chips to achieve these results.

During the data preparation phase, Base Labs audited 13,698 software tasks, retaining only 1,568 of them, or 11.4%, to ensure high-quality training data. This audit was necessary to address issues such as LLM judges being susceptible to prompt injection or graders accepting incorrect answers. The team also developed 6 specific environments, including causal graph discovery and parametric CAD, to tune the model's difficulty. Base Labs released the model as the industry emphasizes making reasoning models more efficient and resource-conscious rather than simply increasing their size. At high effort levels, the student model achieved a score of 74.0, closely trailing the 74.7 score of its teachers.
