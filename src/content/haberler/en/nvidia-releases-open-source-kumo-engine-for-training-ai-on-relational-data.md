---
lang: en
title: "NVIDIA releases open-source Kumo Engine for training AI on relational data"
description: "NVIDIA has introduced Kumo Engine, an open-source tool that accelerates the training of AI models on large-scale relational databases."
category: teknoloji
date: 2026-12-03T09:50:56.018Z
esId: "nvidia-iliskisel-veriler-uzerinde-yapay-zeka-egitimi-saglayan-kumo-engine-i-acti"
bolge: "Global"
perspektif: "This development simplifies the processing of massive datasets, enabling AI models to be trained faster and more efficiently for enterprise applications."
why_matters: "It simplifies the complexity of enterprise data, making it possible to train AI models with significantly less memory and time."
key_points:
  - "Enables graph-based training directly on relational data"
  - "Uses NVMe SSDs instead of RAM to handle massive datasets"
  - "Reduces training time by 36% compared to standard frameworks"
rakamlar:
  - etiket: "Node count"
    deger: "50 billion"
  - etiket: "Training speed improvement"
    deger: "36%"
  - etiket: "Edge count"
    deger: "175.5 billion"
kaynakIzi: "v1.vsbLXPy86R5oSOuM.aYQbvRzS+2HUVdr0HjqD5PSibRbjwxAp0jqtqHkVJJsTZmsRHkS7fTcdPE2vzj2h4gVhTLQKPwBSQuglNRxC20h6Pq1aZ+y8q6o7fYMZaTfmQi4Kkojs5Zm18OfRNaoQvMcI5zwVW5IwWnhSXMhzfSItzqhwB8T1uEww37qz7Fosp841UKaxv1io2BLFIHb6xw=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/03/nvidia-kumo-engine-open-source-relational-graph-learning/"
haberDegeri: 85
featured: false
breaking: false
draft: false
---

NVIDIA has open-sourced Kumo Engine, a new tool designed to accelerate the training of AI models on large-scale relational data. This engine allows developers to train predictive models directly on relational databases without needing to "flatten" or aggregate the data first. In traditional machine learning pipelines, tables are often joined and summarized, which can lead to the loss of valuable structural relationships within the data. Kumo Engine preserves this structure by treating the data as a graph.

At the core of the system is a Rust-based technology called DiskGraph. Instead of relying solely on RAM, it reads data directly from local NVMe SSDs, enabling the processing of datasets that are too large to fit into memory. In tests involving a massive commerce graph with 50 billion nodes and 175.5 billion edges, the system demonstrated significant speed advantages. For instance, in 2-hop retrieval tasks, it performed up to 8 times faster than traditional methods like DuckDB.

This release is a significant step for AI engineers working with enterprise-scale data, offering a substantial boost in efficiency. By optimizing memory usage and reducing training times, the tool helps streamline complex workflows. When compared to standard frameworks like PyTorch Geometric (PyG), Kumo Engine completed training tasks 36% faster while maintaining competitive accuracy, trailing by only 0.67 points.

Kumo Engine is more than just a speed optimization tool; it represents a shift in how AI models can be trained on real-world, connected data. With support for Python-based workflows, it integrates into existing pipelines for tasks such as classification, forecasting, and recommendation systems. By simplifying the data preparation process, this technology makes it easier for organizations to integrate advanced AI capabilities into their existing data infrastructure.
