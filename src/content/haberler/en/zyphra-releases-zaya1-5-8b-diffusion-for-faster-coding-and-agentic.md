---
lang: en
title: "Zyphra releases ZAYA1.5-8B-Diffusion for faster coding and agentic tasks"
description: "Zyphra has launched a new open-weight model that generates and verifies text in a single pass, increasing decoding speed by up to 2.1x."
category: yapay-zeka
date: 2026-12-11T13:50:51.998Z
esId: "zyphra-kodlama-ve-ajan-gorevleri-icin-zaya1-5-8b-diffusion-modelini"
bolge: "Global"
perspektif: "This development significantly speeds up developer workflows by enabling faster autonomous agents and coding tools."
why_matters: "This development significantly speeds up developer workflows by enabling faster autonomous agents and coding tools."
key_points:
  - "1.3 billion active parameters (MoE)"
  - "Up to 2.1x faster decoding"
  - "Apache 2.0 open-weight license"
rakamlar:
  - etiket: "Active parameters"
    deger: "1.3 billion"
  - etiket: "Speedup"
    deger: "2.1x"
  - etiket: "SWE-bench score"
    deger: "61.1%"
kaynakIzi: "v1.FqXcarowKcUYO8UH.QmhrAyZGRmxixCuAfulFUyuewqn4qDmhaL6VvNdXSHzAWD4oXaPN4IwjeEq3KmLAFAtdiAYobMah6SPV9XbcNU4/goIZyC1iTFqEI/ZhdcTi1QQG3ADYkMl+GJF9xC6vA2vDM6yEc49ty2WmzukYxIuotbONCKAewV47Vg=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/11/zyphra-zaya1-5-8b-diffusion-release/"
haberDegeri: 60
featured: false
breaking: false
draft: false
---

Zyphra has released ZAYA1.5-8B-Diffusion, an open-weight model specifically designed for coding and agentic tasks. The model introduces a "self-speculative diffusion" method, which fundamentally changes how text is generated. In traditional setups, developers often rely on a small draft model paired with a larger target model to speed up generation. This new architecture, however, combines both roles into a single network, significantly increasing processing speed.

Although the model has 8.8 billion total parameters, it only uses 1.3 billion active parameters during inference. This "Mixture-of-Experts" (MoE) structure allows the model to remain lightweight while delivering high performance. Testing indicates that the model's decoding speed is up to 2.1 times faster than standard autoregressive methods. For developers, this translates into faster agent loops and more efficient workflows, especially in complex coding environments.

A key advantage for developers is the elimination of the need to serve a separate draft model. The system drafts and verifies tokens within the same forward pass, streamlining the entire generation process. Released under an Apache 2.0 license, ZAYA1.5-8B-Diffusion supports vLLM and is compatible with modern hardware, including NVIDIA Blackwell, H200, and AMD Instinct MI355X.

In terms of performance, the model achieved a 61.1% score on the SWE-bench Verified benchmark, outperforming many competitors in its class. This success in coding and reasoning tasks highlights its potential to improve efficiency in technical workflows. Zyphra notes that the model was trained using open-source and self-generated synthetic data, without relying on third-party data vendors. This release represents a significant technical step toward creating faster, more efficient autonomous agents that can handle complex reasoning tasks with reduced latency.
