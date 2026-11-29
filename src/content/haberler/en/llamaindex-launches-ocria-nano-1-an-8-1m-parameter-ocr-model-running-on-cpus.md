---
lang: en
title: "LlamaIndex launches OCRia-nano-1, an 8.1M-parameter OCR model running on CPUs"
description: "LlamaIndex has released a lightweight optical character recognition model designed to process large document backlogs efficiently on standard CPUs without requiring a GPU."
category: teknoloji
date: 2026-11-29T05:50:48.451Z
esId: "llamaindex-cpu-uzerinde-calisan-8-1-milyon-parametreli-ocr-modeli-ocria-nano-1-i"
bolge: "Global"
perspektif: "This lightweight model eliminates expensive hardware barriers, enabling rapid document parsing on everyday computers and web browsers."
why_matters: "This model removes expensive hardware requirements from AI-based document processing, making advanced parsing accessible to everyone."
key_points:
  - "Features 8.1M parameters and runs exclusively on CPUs."
  - "Achieves a score of 59.2 on ParseBench-2."
  - "Free for commercial use only under $2M in revenue and funding."
rakamlar:
  - etiket: "Model parameters"
    deger: "8.1M"
  - etiket: "Processing time"
    deger: "426 ms"
  - etiket: "ParseBench-2 score"
    deger: "59.2"
kaynakIzi: "v1.is7KaFZkgEQ2PBMd.jq1vMcvhxjv91S3SEQl7LXJ5k0808Uhlk19bK9zKy3y0MKlkjy5ChBb4KNVZ/kNjQVOv463GAEy88oBkSLFlYVKe9F21MvEgcu84PensTMXqKsP0LmG7LNKjtwWvX8vaC/hVUOUx83h6wTD+uiKrC/uFT4kCbC2iT+851D3JD+2AZBw="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/11/28/lamaindex-ocria-nano-1-cpu-document-parser/"
haberDegeri: 75
featured: false
breaking: false
draft: false
---

LlamaIndex has released OCRia-nano-1, a new optical character recognition model designed to handle large document archives quickly and efficiently. Featuring approximately 8.1 million parameters, the lightweight system operates entirely on standard CPUs running Linux, macOS, or Windows, completely bypassing the need for a dedicated graphics processing unit (GPU). It runs directly inside the company's open-source local parser, LiteParse, and supports web browsers via WebAssembly.

One of the most notable aspects of this release is its high performance on modest hardware. According to benchmark results, the model averages 426 milliseconds per page on a single core and scores 59.2 on ParseBench-2, outperforming several competing systems. It excels particularly in table formatting and layout reconstruction, outputting results in Markdown or JSON formats.

The technical architecture of the model relies on a chain of seven specialist models rather than a single neural network. This pipeline includes a line detector, a script router, and multiple recognizers for different languages, alongside a 6-layer transformer component called LayoutNet that predicts table and block relationships.

LlamaIndex has made the model weights openly available on Hugging Face. The model is free for research and personal use, as well as for commercial organizations with under $2 million in annual revenue and total funding. However, products competing directly with LlamaParse or LlamaCloud require a commercial license regardless of company size.
