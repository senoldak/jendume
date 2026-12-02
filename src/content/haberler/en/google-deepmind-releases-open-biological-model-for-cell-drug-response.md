---
lang: en
title: "Google DeepMind releases open biological model for cell drug response"
description: "Google DeepMind has launched CellGemma, an open foundation model designed to predict how cells respond to drugs and genetic interventions."
category: bilim
date: 2026-12-02T07:50:58.595Z
esId: "google-deepmind-hucre-tepkilerini-ongoren-acik-kaynakli-model-duyurdu"
bolge: "Global"
perspektif: "This model accelerates scientific research by digitalizing experimental processes in critical medical fields such as drug discovery and cancer treatment."
why_matters: "This model accelerates scientific research by digitalizing experimental processes in critical medical fields such as drug discovery and cancer treatment."
key_points:
  - "Trained on over 564 million cell states."
  - "Runs on a single workstation graphics card."
  - "Released openly under the Apache 2.0 license."
rakamlar:
  - etiket: "Training data"
    deger: "564 million cells"
  - etiket: "Memory requirement"
    deger: "18 GB VRAM"
kaynakIzi: "v1.i5o1eM/0FrK4c0GJ.NH6wBOBD8KnmlStaC7x0BCWPfseg20OiLVIQgmup4P2roxj/WW/5PEIVTAMFyG31Yc3K5OcKgBhYWDhCxYgUBtoxZMYGLPRBD95oZwyxl5x+sKWvMseP7jWNB8NDl07jd4jv0GgNC459yRTnxTzuYgSajJiqkPnB0ZUT9fMvCwomNkZ7Kdn8PaOdQg=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/01/google-deepmind-cellgemma-open-model-cell-response/"
haberDegeri: 85
featured: false
breaking: false
draft: false
---

Google DeepMind and Google Research have introduced CellGemma, a new open biological foundation model built to predict cellular responses to drugs, cytokines, and CRISPR edits. Built on the Gemma 4 E4B architecture and released under the Apache 2.0 license, the system differs from conventional conversational bots by reading cell and treatment data to forecast shifts in gene expression rather than generating chat text.

The system covers a wide range of biological data, from small molecules to patient tumor treatments, and was trained on more than 564 million cell states. Operating in a two-stage architecture, the model treats each human protein-coding gene symbol as a token. In the first stage, the core outputs ranked residual genes, while a specialized dataset-specific layer translates those tokens into expression and log-fold-change vectors.

According to findings shared by the research team, CellGemma consistently outperformed standard baseline prediction methods across multiple held-out data splits, achieving significant performance gains particularly on unseen drugs. Academic partners further tested the model's capabilities in living cancer cells, demonstrating that specific drug pretreatments could successfully sensitize previously resistant tumor cells to targeted therapies.

The model weights, decoders, and helper files have been made available on Hugging Face alongside Colab notebooks and browser demos. The software can run on a single workstation graphics card, requiring roughly 18 gigabytes of video memory for full precision execution. By lowering digital screening barriers, this technology aims to transform next-generation pharmaceutical research.
