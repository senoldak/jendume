---
lang: en
title: "Mistral Multimodal Embed maps images, video and text into shared space"
description: "Mistral AI has launched a new 1.24 billion-parameter open-weight model that maps images, videos, and multilingual text into a shared space."
category: yapay-zeka
date: 2026-12-01T17:51:05.276Z
esId: "mistral-multimodal-embed-gorsel-video-ve-metni-ortak-uzayda-bulusturuyor"
bolge: "Global"
perspektif: "This multimodal model simplifies search and classification tasks by processing different data types within a unified embedding space, enhancing overall efficiency."
why_matters: "Unifying multiple data types into a single space enhances the versatility and search efficiency of modern AI applications."
key_points:
  - "1.24B parameter open-weight model"
  - "Leads open models under 4B in retrieval"
  - "Licensed under Apache 2.0"
rakamlar:
  - etiket: "Parameters"
    deger: "1.24B"
  - etiket: "Image retrieval"
    deger: "80.2"
  - etiket: "Video retrieval"
    deger: "64.0"
  - etiket: "Multilingual retrieval"
    deger: "59.7"
kaynakIzi: "v1.vLn7kECMMdUpJw5q.rAYqBbsESfKKKb31hrI/OnLnaI6G+kziKu2atLcAB7BFHcjNids6YN2YLuS/1q5enJDNhTRoGMpA3k/jhYqUJdIhQZ/A8z+Ok/VF5eDGLag6kWxi6kL077bMf2UVsLLkEDG+8odI0afFEkxULPkUuXestkrW1RPEjosIuCrAGICNwR6MWhfhgjgmJeV5VlQ="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/01/mistral-ai-releases-mistral-multimodal-embed-clipstral/"
haberDegeri: 86
featured: false
breaking: false
draft: false
---

Mistral AI has released Mistral Multimodal Embed, codenamed Clipstral. It is a 1.24 billion-parameter open-weight model designed for images, videos, and multilingual text, mapping all three input types into a single shared embedding space. This allows a single encoder to handle tasks such as text-to-image search, text-to-video search, and zero-shot classification efficiently. The model weights are shipped under the Apache 2.0 license, alongside inference code and a technical report.

The architecture consists of a 409 million-parameter vision tower, a 50 million-parameter video encoder, and a 783 million-parameter text tower. The vision tower utilizes a 24-layer ViT with a patch size of 14, while the video encoder processes 16 evenly spaced frames using 3D rotary embeddings to align spatio-temporal data. Training was conducted in two contrastive stages, starting with image-text pairs and followed by video data alignment.

In performance evaluations across 37 zero-shot benchmarks, the model achieved a mean score of 80.2 in image retrieval and 64.0 in video retrieval. These results position it as a leader among open models under 4 billion parameters. Furthermore, the model demonstrates robust cross-lingual capabilities, scoring 59.7 across 36 languages in multilingual retrieval tasks.

The system is designed to run on a single NVIDIA H100 or H200 GPU, either on-premise or in a VPC. It supports the transformers library versions 4.57 through 5.23. Resolution changes have minimal impact on its performance, and it integrates with deployment frameworks like Mistral Forge, which allows developers to perform domain-specific fine-tuning for specialized retrieval tasks.
