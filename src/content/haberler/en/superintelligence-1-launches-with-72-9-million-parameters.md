---
lang: en
title: "Superintelligence 1 Launches with 72.9 Million Parameters"
description: "Developed by CyberTofue, this new reasoning model offers an open-source, compact tool for developers to study training recipes."
category: yapay-zeka
date: 2026-12-27T11:50:56.597Z
esId: "superintelligence-1-modeli-72-9-milyon-parametreyle-kullanima-sunuldu"
bolge: "Global"
perspektif: "This model provides a transparent training recipe, unlike massive proprietary models, allowing developers to closely inspect and learn from reasoning processes."
why_matters: "This development creates a transparent and accessible learning resource for those interested in understanding how AI models are trained."
key_points:
  - "72.9 million parameter open-weight model"
  - "Pretrained on 20 billion tokens"
  - "Transparent learning tool for architecture and training"
rakamlar:
  - etiket: "Parameter count"
    deger: "72.9 million"
  - etiket: "GSM8K score"
    deger: "18.95%"
  - etiket: "SciQ score"
    deger: "79.40%"
  - etiket: "Training data"
    deger: "20 billion tokens"
kaynakIzi: "v1.o4qDd3BfCmEjJmUm.2zmS73vNIyTg4sshgg04DPU4/jh3AdJKlrgpJOLzYds5wsAgv08EGZabZrCIkRL4Dzq3jX1AwVhzbnCNjooQwJTpIRepSClctoPG6o1hhSGj8ygYa5YQC6BtRCMlCGcI1FnaPrToHqUoKrb8DCgRPrPHtp/FFJhasDjR6oG8Tw=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/27/cybertofue-superintelligence-1-release/"
haberDegeri: 56
featured: false
breaking: false
draft: false
---

Developer CyberTofue has released Superintelligence 1, a new reasoning model available as an open-weight project. With only 72.9 million parameters, the model is notable for its extremely compact size, contrasting sharply with the massive models currently dominating the industry. The model was pretrained on 20 billion tokens and released under an Apache-2.0 license, making it fully accessible for inspection.

This project serves as a "training recipe" for developers interested in understanding how reasoning models are built and how their internal processes are structured. Rather than a production-grade system, it acts as a valuable learning tool for those wanting to inspect model architecture and training methodologies due to its transparent design. The model achieved an 18.95% score on the GSM8K math benchmark and 79.40% on the SciQ test.

Technically, the model features a deep, thin decoder architecture with 20 layers and a width of 512. The developer suggests that its small footprint makes it suitable for edge computing or mobile environments. During the training process, the team utilized a specialized optimizer called NorMuon alongside standard methods.

However, the model's performance on several benchmarks remains close to random guessing, indicating that it is still in the experimental phase. Since independent replication is currently unavailable and the performance metrics are closely tied to the training data, this work should be treated as a study project rather than a ready-to-use application. The weights and training code are publicly available for developers to explore and test.
