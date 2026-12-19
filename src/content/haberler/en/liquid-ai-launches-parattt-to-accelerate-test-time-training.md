---
lang: en
title: "Liquid AI launches ParaTTT to accelerate test-time training"
description: "Liquid AI has introduced ParaTTT, a new method that speeds up the training process for AI models. This technology enhances memory performance while significantly reducing training time."
category: yapay-zeka
date: 2026-12-19T09:50:58.424Z
esId: "liquid-ai-test-zamani-egitimini-hizlandiran-parattt-algoritmasini"
bolge: "Global"
perspektif: "Faster training for AI models lowers development costs and enables the processing of more complex data. This advancement contributes to making models more efficient and accessible."
why_matters: "Faster training for AI models lowers development costs and enables the processing of more complex data."
key_points:
  - "7.3x faster training throughput"
  - "340M and 1.3B parameter models"
  - "Tested on AMD MI325X GPUs"
rakamlar:
  - etiket: "Training speedup"
    deger: "7.3x"
  - etiket: "Model size"
    deger: "340M and 1.3B"
  - etiket: "SWDE score (340M)"
    deger: "41.9%"
kaynakIzi: "v1.H2tGH6v/0ZxWtVfq.zw9jzkHhAW/g4XlVsMoVK7OpCu7nd9DhcsxTGuNKHv28v9C2j1aMhahpThJ6H+3lu7mW+obYkB0G3qcg122pv16Wc69P0ga/kNwuUTywY3mekHWpLtl+zGClWNmb9BVAN/KImQ/Us+iA9NxaWAtjjhDLAUn0rXVk+gJG+DxmdAzQTrItljY="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/19/liquid-ai-parattt-parallel-test-time-training/"
haberDegeri: 69
featured: false
breaking: false
draft: false
---

The balance between learning capacity and training speed has always been a critical challenge for AI developers. Liquid AI has introduced ParaTTT, a parallel training algorithm that addresses this balance. Traditionally, test-time training (TTT) layers have been slow because they update their weights sequentially as each piece of data is processed. ParaTTT addresses this by parallelizing the process, significantly increasing training throughput.

The core innovation of ParaTTT lies in its ability to estimate memory updates and refine them through a two-round loop. This approach eliminates the bottleneck created by the sequential updates that occur during token processing. Researchers report that this method delivers 7.3x faster training performance compared to previous methods, particularly in models with 340 million and 1.3 billion parameters. This speedup allows models to be trained on larger datasets in a shorter amount of time.

In performance benchmarks, ParaTTT has outperformed architectures like Gated DeltaNet and Mamba-2. It demonstrated higher accuracy in tasks such as field extraction from web pages (SWDE) and FDA document analysis. While the models still trail behind traditional Transformer architectures in terms of recall capability, this work improves the efficiency of recurrent models.

Technically, ParaTTT has been optimized for AMD MI325X GPUs and released as open-source software. Developers can integrate this new layer structure into their own projects to achieve faster results in memory-intensive tasks. This development is a tangible step toward making AI models not only more intelligent but also faster and more resource-efficient.
