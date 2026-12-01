---
lang: en
title: "Cerebras and Nvidia partner to accelerate AI agents with combined hardware"
description: "Cerebras and Nvidia announced a multiyear collaboration to combine their AI hardware and disaggregate inference for faster AI agents."
category: teknoloji
date: 2026-12-01T13:50:56.124Z
esId: "cerebras-ve-nvidia-yapay-zeka-ajanlarini-hizlandirmak-icin-is-birligi-yapti"
bolge: "Global"
perspektif: "This hardware partnership enhances the speed and efficiency of AI agents, enabling them to complete multi-step tasks faster and expanding enterprise AI capabilities."
why_matters: "By combining different computing architectures, this disaggregated inference approach delivers faster token generation and higher throughput, enabling AI agents to operate more efficiently at scale."
key_points:
  - "Cerebras and Nvidia announced a multiyear collaboration"
  - "Nvidia GB300 NVL72 and Cerebras CS-3 systems are paired first"
  - "Inference is split between prompt processing and token generation"
kaynakIzi: "v1.jrgd1t3yXOMwgG58.VG/0A5a2+jJ1TwUVKfScvs/CKpGtX6gtQFf99HMEoj08xvT5FTwSKV4YSCERFdlQ1Xm67EmoEn7O9wpxVA2isQIkWuw1ZLIDmL0/QpQY8XelfIzJbELdgoSN19fUeZbk00o5+6mPuaArVJmkJhs4HQ6Khc6Y6WjrZewMzivDokaB/L9mxrNheijlXFS4JC3f/Q1O13DdLUdexvY1WMKfsZEOgRsr80b8Y6pJmj4MZxWVZAjzdkBfcDWyD6TefFYLyWb/Lorpojt89GDkkd/TLO1f8UhD+9seygPJAyFw3STPR727CX/M0IQgb9JXw6otYkf3"
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/cerebras-nvidia-disaggregated-inference-gb300-cs-3"
  - ad: "Unite.AI"
    url: "https://www.unite.ai/cerebras-pairs-wafer-scale-engines-with-nvidia-for-agentic-inference/"
haberDegeri: 90
featured: false
breaking: false
draft: false
---

Cerebras Systems and Nvidia have announced a multiyear collaboration to run AI agents faster by integrating their hardware technologies. Announced at the GTC conference in Washington, DC, the initial deployments connect Nvidia GB300 NVL72 server racks directly with Cerebras CS-3 units, which utilize processors built on complete silicon wafers.

The joint solution is expected on Cerebras Cloud this year, with customer data centre deployments already underway. The companies did not disclose financial terms. When an AI model generates an answer, it processes prompts and then generates tokens token by token. The joint design splits these two stages, known as disaggregated inference, with Nvidia GPUs handling prompts and Cerebras systems generating tokens.

Nvidia's open-source Dynamo software coordinates both stages, while Cerebras' KVPortal software moves the model's working memory between the two systems. This split delivers very fast tokens with higher throughput per megawatt, allowing agents to respond sooner and complete multi-step tasks faster. The companies noted potential use cases in drug discovery, retail, financial research, and coding agents.

The roadmap for next year extends the design to Nvidia's Vera Rubin NVL72 and Cerebras' CS-4 and CS-5 systems. Both companies are also exploring additional ways to split inference and connect wafer-scale chips to Nvidia's hardware infrastructure.
