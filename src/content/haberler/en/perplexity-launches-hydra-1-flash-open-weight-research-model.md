---
lang: en
title: "Perplexity launches Hydra 1 Flash open-weight research model"
description: "Perplexity has released Hydra 1 Flash, a 321 billion parameter open-weight model designed for advanced web research tasks."
category: yapay-zeka
date: 2026-12-17T15:50:55.063Z
esId: "perplexity-web-arastirmalari-icin-yeni-yapay-zeka-modeli-tanitti"
bolge: "Global"
perspektif: "This new model advances multi-agent web research capabilities while offering cost-effective solutions for developers and researchers."
why_matters: "This release expands the capabilities of open-weight research models by integrating multi-agent teamwork and lowering operational costs for complex web tasks."
key_points:
  - "321 billion total parameters"
  - "55.77% score on Legal Research Bench v2"
  - "Approximately 328 gigabytes in FP8 weights"
rakamlar:
  - etiket: "Parameters"
    deger: "321 billion"
  - etiket: "Test score"
    deger: "55.77%"
  - etiket: "Model size"
    deger: "328 GB"
kaynakIzi: "v1.N5ezggWY/j0Lcv8u.16D9QVrCkliWACIEhaMK7KaPoe1qb249vv6t4D9LyNZDINqoz/ImFNaABUzWd+qXEDvYRP5YrCrCDoQ7UbJbHaIHkkIcLAHwByZqbjxd9Tzb78HMtHa8V1ua8Y3JNEGz2PgPcl/Um9F05St+Xm8jNyChEjkOAv6AchagWd6azNpkfSnZQKGpk/5pKN5lZYIxPhdqvzMLKr/Y96v2"
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/17/perplexity-releases-hydra-1-flash-a-321b-open-weight-research-model/"
haberDegeri: 72
featured: false
breaking: false
draft: false
---

Perplexity has released Hydra 1 Flash, an open-weight model built for web research tasks. Based on Z.ai's GLM-5.3-Flash, the new system features 321 billion total parameters and utilizes a mixture-of-experts architecture. The model can operate either independently or as part of a collaborative team of agents sharing the same workspace.

Designed to lower costs for developers, the model achieved notable scores in independent evaluations. According to Vals AI measurements, it scored 55.77% on Legal Research Bench v2 and 63.52% on Finance Agent v2.1. The training process utilized one thousand NVIDIA GB300 GPUs for approximately five days, covering around 212 billion trained tokens.

The multi-agent architecture allows peers to write short programs that search, fetch, and filter pages asynchronously. Testing showed that increasing the number of active agents from one to sixteen on Perplexity's WANDR benchmark raised performance scores while scaling operational costs accordingly. Developer deployment options include the Perplexity API and a command-line interface for macOS and Linux.

For self-hosting, the FP8 files total about 328 gigabytes, requiring robust server hardware rather than consumer-grade cards. By combining open weights with multi-agent reinforcement learning, Perplexity aims to provide a competitive research tool that matches established proprietary models at a fraction of the cost.
