---
lang: en
title: "Amazon releases Ergo, a 1.1T open-weight model for agentic coding"
description: "Amazon Frontier Model Research has released Amazon Ergo, a 1.1 trillion-parameter mixture-of-experts model designed for software engineering and agentic workflows."
category: yapay-zeka
date: 2026-12-02T07:50:58.595Z
esId: "amazon-1-1-trilyon-parametreli-acik-agirlikli-kodlama-modeli-ergo-yu-duyurdu"
bolge: "Global"
perspektif: "This new AI model empowers developers and enterprises by offering an open-weight frontier class tool that can be self-hosted, fine-tuned, and integrated into complex coding workflows."
why_matters: "Providing a frontier-class open-weight model gives developers unprecedented control, customizability, and self-hosting capabilities for AI-driven software engineering."
key_points:
  - "1.1T total parameters with 55B active parameters per token"
  - "Support for a 1-million-token context window"
  - "Available on Hugging Face for commercial use and self-hosting"
rakamlar:
  - etiket: "Total parameters"
    deger: "1.1T"
  - etiket: "Active parameters"
    deger: "55B"
  - etiket: "Context window"
    deger: "1M tokens"
  - etiket: "Max output"
    deger: "128K tokens"
kaynakIzi: "v1.UTfTJ65/F44bZZq8.9ef8W+t15bbxnfcpK2v/iXZydiZAcRMHbKlRmahl0gvPrR1UhhbJOPzPUuXEiM+MKf/PEQZvSRf+Oq/QUn45tyV7rp1mGdIiK9wfwVqmq58trh4j3w2fkAA9EdM1lWBadijOEo+QkPmCqQbHsKnLmYtbPnRtVy9YPYbP/6M="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/01/amazon-ergo-open-weight-coding-model/"
haberDegeri: 90
featured: false
breaking: true
draft: false
---

Amazon Frontier Model Research has introduced Amazon Ergo, an open-weight model tailored for software engineering and agentic workflows. Built as a 1.1 trillion-parameter mixture-of-experts transformer with 55 billion active parameters per token, Ergo is now available on Hugging Face under a commercial-use license. This marks Amazon's first frontier-class model that developers can download, fine-tune, and self-host.

Designed specifically for long-running coding and agent tasks, Amazon Ergo features a 1 million-token context window and up to 128,000 output tokens. The model is structured to reason before answering, providing enhanced logic for complex software development tasks. According to Amazon's benchmarks, Ergo ranks first among U.S. open-weight models across several coding evaluations, though competitors maintain leads in specific public benchmarks.

Ergo was trained on AWS GPU clusters, and developers can choose from three weight variants including MXFP4, MXFP8, and BF16. Deploying the default MXFP4 variant requires a minimum setup of four NVIDIA GPUs in a single node. For cloud deployment, the model runs on Amazon Bedrock using Trainium infrastructure, delivering fast token generation speeds and zero data retention policies.

By releasing Ergo with open weights and robust deployment options across vLLM, SGLang, and Amazon SageMaker, Amazon is providing developers with greater flexibility and control over their AI-assisted coding environments, reshaping how software engineering agents are deployed globally.
