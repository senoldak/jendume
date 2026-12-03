---
lang: en
title: "MolmoWeb 2 introduces new open-source visual agents for web automation"
description: "Ai2 has released a new family of open-source visual web agents capable of reading browser screens and executing actions autonomously."
category: yapay-zeka
date: 2026-12-03T07:50:52.467Z
esId: "ai2-gorsel-web-ajani-ailesi-molmoweb-2-yi-yayinladi"
bolge: "Global"
perspektif: "This release expands access to web automation, allowing developers to deploy and customize AI agents that navigate the web like humans."
why_matters: "These agents automate complex web tasks, enhancing digital productivity while ensuring the technology remains accessible through an open-source framework."
key_points:
  - "Open-source models available in 4B, 9B, and 27B sizes"
  - "Operates using visual input only, bypassing the need for page code"
  - "27B model achieved 94.2% on the WebVoyager benchmark"
rakamlar:
  - etiket: "Model Sizes"
    deger: "4B, 9B, 27B"
  - etiket: "WebVoyager Score"
    deger: "94.2%"
kaynakIzi: "v1.Kwp/5HY+fUzRQNjz.4h0oSjWIGluQQSsSTs2HRter87HIOpJtj4Qb7ePvzwN8vANqHhIpZ4WpAjyPG5XeZhRMakbTbgNPCV92KE3ATE0KIisS1kl5p9rb7zOyj7s9ITcCk6A+gKYAZwIsvm0nbbT6YrjmNWXheNrmnWdHCGi9rmhXU5q8f96zIPE="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/02/ai2-molmoweb-2-open-visual-web-agent/"
haberDegeri: 85
featured: false
breaking: false
draft: false
---

Ai2 has launched MolmoWeb 2, a new family of open-source visual web agents designed to navigate the internet and perform tasks just like a human user. These models operate by analyzing browser screenshots directly, allowing them to click, type, and scroll on websites without needing access to the underlying page code or accessibility trees. This "pixels-only" approach makes the agents highly versatile, as they can interact with any website regardless of its structure or complexity.

The release provides new resources for the open-source AI community. By providing the model weights, training data, and code under an open license, developers can now inspect, retrain, and self-host these agents on their own infrastructure. This shift reduces reliance on proprietary, closed-source systems and empowers independent researchers and companies to build custom automation solutions tailored to their specific needs.

MolmoWeb 2 comes in three sizes: 4 billion, 9 billion, and 27 billion parameters. Built upon the Qwen3.5 architecture, these models were refined using reinforcement learning, which significantly improved their performance on complex web-based tasks. The largest model, with 27 billion parameters, achieved a 94.2% success rate on the WebVoyager benchmark, demonstrating its capability to handle intricate navigation and interaction sequences.

During operation, the model processes a 1280x720 resolution screenshot at each step, while also considering the history of the last 30 actions. The training process involved thousands of tasks on live websites, ensuring the agents learn from real-world scenarios rather than just static datasets. This technology automates repetitive tasks such as data extraction, form filling, and complex research, saving time and increasing productivity across various industries.
