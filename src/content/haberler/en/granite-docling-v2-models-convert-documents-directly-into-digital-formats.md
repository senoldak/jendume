---
lang: en
title: "Granite Docling V2 models convert documents directly into digital formats"
description: "IBM introduced Granite Docling V2, a family of open-source vision-language models designed to convert page images into structured documents."
category: teknoloji
date: 2026-12-02T13:50:51.924Z
esId: "granite-docling-v2-modelleri-belgeleri-dogrudan-dijital-formata-donusturuyor"
bolge: "US"
perspektif: "Converting complex document formats into structured data using a single small model simplifies data pipelines and significantly reduces compute overhead for software developers."
why_matters: "These lightweight open-source models streamline complex document processing pipelines, lowering computational barriers for AI developers."
key_points:
  - "IBM released two open-source models sized at 2.48B and 0.54B parameters."
  - "The 2B model achieved 95.8% content accuracy across 20,502 benchmark pages."
  - "The 500M model processes up to 18.5 pages per second on an H100 GPU."
rakamlar:
  - etiket: "Model size"
    deger: "2.48 billion parameters"
  - etiket: "Content accuracy"
    deger: "95.8%"
  - etiket: "Processing speed"
    deger: "18.5 pages/s"
  - etiket: "Pages tested"
    deger: "20,502"
kaynakIzi: "v1.wn+5HjswFyUArv73.aDvorkFHW1c+nWZ9Akq8+1oGz0h5aoUogK1BWNRExxDS/IFffNDXjSbO+yX9UTmJe+ikEvHbRQuHWHL8o9zDA/U17k9O4AgK9qKZGeEBV0a8wsE8UrAdjjJXmNjxFKs0Z3ihNIkUwTt+d+A5pI7qd0ly5Ko3j53rxRPHsSqwb9cFgfOKLLuc2UtRFQ=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/02/ibm-granite-docling-v2-doclang-document-conversion/"
haberDegeri: 72
featured: false
breaking: false
draft: false
---

IBM has launched Granite Docling V2, a family of open-source vision-language models designed to transform page images into fully structured documents in a single pass. Released under the Apache 2.0 license, the lineup includes a 2-billion (2B) and a 500-million (500M) parameter model. These lightweight systems aim to replace multi-step OCR and layout processing stacks with a single model.

The system outputs text in DocLang, an open markup format that preserves structural element types, page positioning, and reading order. This allows headings, nested lists, full table cell structures, formulas, code, and captioned images to be converted losslessly into standard formats such as Markdown, HTML, or JSON. This open formatting architecture enables retrieval systems and artificial intelligence agents to operate much more efficiently.

According to benchmark tests across 20,502 pages, the 2.48B parameter model achieved a 95.8% content accuracy score. Running on a single Nvidia H100 GPU, the 2B model processes up to 10.1 pages per second with multi-token prediction, while the smaller 0.54B parameter version reaches up to 18.5 pages per second using a density router. The research team notes that training involves four stages including captioning alignment, document pre-training, supervised fine-tuning, and reinforcement learning.

Both models are optimized for accessible hardware deployment, with quantized 8-bit versions requiring around 4 GB of RAM on Apple Silicon. By releasing these models publicly, IBM provides developers building retrieval-augmented generation applications and autonomous agents with an efficient tool for document extraction while minimizing overall computational overhead.
