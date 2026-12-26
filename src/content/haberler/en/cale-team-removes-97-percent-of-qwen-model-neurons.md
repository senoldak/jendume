---
lang: en
title: "Cale team removes 97 percent of Qwen model neurons"
description: "Researchers shrank Alibaba's Qwen model without retraining it while preserving its core reasoning capabilities."
category: bilim
date: 2026-12-26T09:50:58.207Z
esId: "cale-ekibi-qwen-modelindeki-noronlarin-97-sini-cikardi"
bolge: "Global"
perspektif: "This development could make it easier to run powerful artificial intelligence models locally on everyday devices like smartphones and laptops."
why_matters: "This development could make it easier to run powerful artificial intelligence models locally on everyday devices like smartphones and laptops."
key_points:
  - "Qwen model reduced from 35 billion to about 2.99 billion parameters"
  - "About 97 percent of neurons were removed"
  - "Project code is available on GitHub"
rakamlar:
  - etiket: "Original parameters"
    deger: "35 billion"
  - etiket: "Remaining parameters"
    deger: "2.99 billion"
  - etiket: "Removed share"
    deger: "97%"
kaynakIzi: "v1.teHeA9K7JY+2aAVT.zBUd1XR3sVDBT1BJ/JnYusz3obTWXDlWpN1xyU+jhmM5GvhBNKncdkNaNscK10rAm6gwQr+tCQzsya8flo791Gu0QVfTVhKtDDYk/GzEN+BVipMcIPI1cU9rnULg0V2bG4gJ6GDg3r0hqJHPPXRPqvHDRX9QUvUf3UCsnn831TEUXRK+0iYz//uzAS9ph/Qcqjfcid7+X8GSptyRrIuRTz7Y8+l/1yTIcg=="
kaynakAdlari:
  - ad: "The Decoder"
    url: "https://the-decoder.com/researchers-strip-97-of-neurons-from-alibabas-qwen-model-and-find-its-reasoning-core-still-intact/"
haberDegeri: 74
featured: false
breaking: false
draft: false
---

The developers building Cale have reduced Alibaba's 35-billion-parameter Qwen model down to roughly 2.99 billion parameters without performing any retraining or fine-tuning processes. The project contributors eliminated about 97 percent of the mixture-of-experts computing units from the architecture and mathematically modified the connection weights solely to keep the reasoning core intact.

This smaller model lost specific factual knowledge, including the names of various capital cities. However, in testing sessions shared publicly, the system proved more likely to acknowledge when it lacked an answer rather than fabricating false information. It maintained the ability to solve logic puzzles, combine data tables, and utilize a calculator for correcting its own mistakes, though it occasionally stumbled during multistep web searches.

The project remains situated in its early development phases. The source code for Cale, which functions as a local runtime incorporating smaller editions of Google's Gemma 3n models, has been published on GitHub. The developers anticipate that this methodology will eventually enable individuals to operate powerful artificial intelligence models directly on laptops and smartphones.

Furthermore, the research team discovered that selecting reasoning neurons with greater precision successfully lowered reconstruction error rates. As the error metric decreased, the model demonstrated the capacity to manage a wider variety of tasks.
