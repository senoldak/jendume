---
lang: en
title: "OpenAI builds Performance Factory to maintain ChatGPT speed through automation"
description: "OpenAI has deployed an autonomous engineering system using Codex agents to detect and resolve performance regressions within ChatGPT infrastructure."
category: yapay-zeka
date: 2026-12-08T17:50:53.505Z
esId: "openai-chatgpt-hizini-korumak-icin-performance-factory-sistemini-kurdu"
bolge: "USA"
perspektif: "As software scales, manual troubleshooting becomes a bottleneck; autonomous systems like this ensure digital services remain fast and reliable by handling complex maintenance tasks."
why_matters: "It demonstrates the transition from AI-assisted tasks to fully coordinated workflows that can manage and repair large-scale production systems."
key_points:
  - "More than 1,700 investigations were tracked within a three-month period."
  - "Over 600 root causes were identified by the autonomous agents."
  - "Root-cause suggestions achieved a 70% accuracy rate in manual reviews."
rakamlar:
  - etiket: "Investigations"
    deger: "1,700+"
  - etiket: "Root causes"
    deger: "600+"
  - etiket: "Accuracy rate"
    deger: "70%"
kaynakIzi: "v1.KeIICYFvj2qq6nHe.mCn0SLxcVu8fbMFhSBQS5UgvsvyNqDbQu+76OXTCwROS38VR0G4Po3vLP8zR8HxPQQHuXGC116a5N6rVzIhtKXxjbZrVEvI7F6XwxiOExkIFpGuZIIv5E80Qk7S06q/4jzFZkfkf+uG5Gz+k3yGe+xRnyVBSp3JTpmNTH4oAZAb6ouFlymosY6IefOnf9MrON5gJ8T32S61G2AtFz4XsmeM8R8coAKO4C9XIHqnmMdrt94yk9H/16dB39tyFJvgPsT07ZyM+lnyii+U86w=="
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/openai-performance-factory/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 55
featured: false
breaking: false
draft: false
---

OpenAI has implemented an autonomous performance engineering framework designed to keep ChatGPT running at optimal speeds. This system, known as the Performance Factory, utilizes Codex-driven agents to investigate and mitigate performance regressions in production environments. As the volume and frequency of code updates accelerate, traditional manual methods for investigating system slowdowns have become increasingly difficult to sustain. The Performance Factory addresses this challenge by transforming recurring investigations into repeatable, automated cloud workflows.

In a period of just over three months, the system monitored more than 1,700 individual investigations and successfully pinpointed over 600 root causes for performance issues. The architecture automates the entire lifecycle of a performance task, from initial detection and diagnosis to proposing code fixes and verifying the results after deployment. These agents operate within controlled cloud environments, accessing critical data such as system logs, metrics, and memory snapshots to identify where a slowdown originated and which specific requests were impacted.

To ensure the reliability of these automated diagnoses, OpenAI introduced a method called adversarial review. Since a single AI agent might produce a plausible but incorrect explanation, a second independent session is used to challenge the initial findings and test underlying assumptions. Internal evaluations of 100 root-cause suggestions revealed that 70% were accurate, while the rest provided a foundation for further human refinement. This multi-agent approach helps prevent technical errors that could arise from architectural trade-offs, such as performance gains that might inadvertently compromise data freshness.

While other industry players like Datadog, Dynatrace, and New Relic are integrating AI agents into their monitoring platforms, OpenAI’s internal system is unique for its end-to-end integration. It connects the initial alert directly to code repositories and human review cycles. Although the agents can propose fixes through pull requests, human engineers remain at critical decision points to authorize deployments. OpenAI uses persistent, coordinated AI workflows to manage the health of complex global software infrastructures autonomously.
