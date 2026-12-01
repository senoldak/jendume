---
lang: en
title: "DoorDash slashes AI search costs by 98% with a new gateway architecture"
description: "DoorDash engineers have developed a new architecture that reduces the cost of web searches performed by large language models by over 98%."
category: teknoloji
date: 2026-12-01T09:51:04.218Z
esId: "doordash-yapay-zeka-arama-maliyetlerini-98-oraninda-dusuren-yeni-bir-yontem-geli"
bolge: "Global"
perspektif: "This development is a critical step for the commercialization and integration of AI into daily services, allowing companies to operate models with lower overhead and greater control."
why_matters: "By drastically lowering the cost of AI web access, this method makes AI services more sustainable and scalable for real-world applications."
key_points:
  - "Search moved to MCP gateway"
  - "Cost reduced from $7.90 to $0.11 per 1K queries"
  - "Latency reduced by 68%"
rakamlar:
  - etiket: "Cost reduction"
    deger: "98%"
  - etiket: "Cost per 1K queries"
    deger: "$0.11"
  - etiket: "Latency reduction"
    deger: "68%"
kaynakIzi: "v1.tBl5g6LWjqZNkZtQ.7y4xM0Z3hplEfGSKiBbrhqn5TEQH3FOFIF33z689RXpogjL+W+DHkGGaMeNvN4EKpVoerR0DuADQ7/cNxH6PX0BDquCaK0tMJTAjsEVjAseKrXbK4jUAgkhIJRnSyvX7l254ieKxOEBVx4smpBdiC+mIVm3plRj6UIIqxOAmAG5rAb7ISfmKNA=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/11/30/doordash-decoupled-search-grounding-mcp-gateway/"
haberDegeri: 80
featured: false
breaking: false
draft: false
---

DoorDash engineers have developed a new architecture that reduces the cost of web searches performed by large language models (LLMs) by over 98%. Typically, when AI models perform web searches, they rely on the search infrastructure provided by the model vendor. While convenient, this native integration often leads to high costs and limits the developer's ability to control or optimize the search process. The new system, called Decoupled Search Grounding (DSG), moves the search process outside the model's API, utilizing a shared gateway compatible with the Model Context Protocol (MCP).

The most striking result of this shift is the dramatic reduction in costs. In production tests, the cost per 1,000 queries dropped from $7.90 to just $0.11. For large-scale applications, this represents a massive efficiency gain. Crucially, this method does not sacrifice performance. In internal benchmarks, the accuracy of the DSG system was found to be nearly identical to that of native search methods, proving that cost-cutting does not have to come at the expense of quality.

Another significant advantage of this system is its sophisticated caching capability. When identical or similar questions are asked, the system retrieves answers from a shared cache, providing results much faster and at virtually no cost. This reduces latency by 68% and significantly boosts overall system efficiency. Furthermore, because the search process is decoupled from the model's generation stream, the AI models are less likely to produce "chatty" or irrelevant text. They can follow instructions like "answer only" more effectively, leading to cleaner and more structured outputs.

This development is a critical step for the commercialization and integration of AI into daily services. Companies can now operate their models with lower overhead, greater control, and faster response times. This architecture has the potential to set a new standard for AI-powered services that require constant access to real-time information, making them more sustainable and scalable in the long run.
