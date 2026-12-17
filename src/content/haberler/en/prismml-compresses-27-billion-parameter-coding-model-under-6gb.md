---
lang: en
title: "PrismML compresses 27-billion parameter coding model under 6GB"
description: "PrismML brings high-performance coding capabilities to consumer hardware with a new, highly compressed model."
category: teknoloji
date: 2026-12-17T13:50:50.334Z
esId: "prismml-27-milyar-parametreli-kodlama-modelini-6-gb-altina-sikistirdi"
bolge: "Global"
perspektif: "The model enables powerful AI to run on personal computers without the need for expensive servers."
why_matters: "Enabling powerful AI models to run on local hardware reduces cloud dependency for developers, offering significant privacy and cost benefits."
key_points:
  - "Model size under 6GB"
  - "Retains 90% of original performance"
  - "Runs on consumer-grade hardware"
rakamlar:
  - etiket: "Model size"
    deger: "Under 6GB"
  - etiket: "Parameter count"
    deger: "27 billion"
  - etiket: "Performance retention"
    deger: "90%"
  - etiket: "Tool-calling score"
    deger: "77.2"
kaynakIzi: "v1.np9MKQz+75KTIQg8.0gtT0HET7gL0GUEaljMckRZJG9+m7TFeEALYR+CZB0Rha8u7RJ0wgSJfnoYb64F7c5AoP1zOYCSFaJjEE/gVgGXrQ2pldET0RaCg+L3+tlPXyBFY/+CumqVBpQU76KnuSCtOjQM1Og5U4AoNE9JadC7g+Q=="
kaynakAdlari:
  - ad: "KDnuggets"
    url: "https://www.kdnuggets.com/this-27b-ai-coding-model-is-smaller-than-6gb"
haberDegeri: 59
featured: false
breaking: false
draft: false
---

PrismML has introduced "Ternary Bonsai 2.5 27B," a new AI model that packs 27 billion parameters into a footprint of less than 6GB using a technique called ternary quantization. Large AI models typically require expensive, high-end hardware to run. This breakthrough allows a powerful 27-billion-parameter model to operate locally on consumer-grade hardware, such as standard gaming laptops. Developers can now run advanced coding assistants without relying on cloud-based services, ensuring privacy and reducing costs.

The model retains approximately 90% of the original Qwen3.8-27B model's performance. In tool-calling benchmarks, it achieves a score of 77.2, closely rivaling the original model's score of 77.7. PrismML reduces model weights to three possible values: -1, 0, and +1, effectively bringing the precision down to about 1.76 bits per weight.

Users can run the model locally using tools like llama.cpp and integrate it into their own applications via an OpenAI-compatible API. This development marks a significant step toward making high-performance AI models more accessible and efficient for everyday users. By enabling complex coding tasks on devices with limited VRAM, this model opens new possibilities for the widespread adoption of local AI applications, allowing developers to build and test sophisticated tools directly on their own machines.
