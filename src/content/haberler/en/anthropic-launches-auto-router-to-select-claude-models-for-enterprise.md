---
lang: en
title: "Anthropic launches Auto router to select Claude models for enterprise tasks"
description: "Anthropic introduced Auto in beta for Claude Enterprise, a router that analyzes incoming messages to automatically select Haiku, Sonnet, or Opus models."
category: teknoloji
date: 2026-12-14T19:50:54.959Z
esId: "anthropic-kurumlar-icin-model-secimi-yapan-auto-aracini-duyurdu"
bolge: "US"
perspektif: "Businesses will no longer need to train employees on model selection or enforce rigid caps, making AI budget allocation more efficient."
why_matters: "It allows organizations to optimize AI infrastructure spending automatically by pairing low-cost models with simple tasks and reserving high-tier models for complex workflows."
key_points:
  - "Auto routes queries between Haiku 5.5, Sonnet 5.5, and Opus 5.5 based on task complexity"
  - "The routing feature is free, billing chats at the rate of whichever model is chosen"
  - "Accenture previously instituted a $29 monthly limit per worker to control Claude expenses"
rakamlar:
  - etiket: "Monthly cap"
    deger: "$29"
kaynakIzi: "v1.dS44qVdFPIKTkiyb.txAo3lZoNDPcGpW5iXdT4vdi0kA7+mZyocTogvKnUhULxC6Mh28Sxgj3/NkSCXDtN4/wb61USmUxNTtUqWY+pnvFvKzuW8hWIIhA9q8MErMvWfDPtGyHKk9W8sA9FwgXm1w9ukyjMNU0stWPcZ9MIwVy7JHGB7pw3g=="
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/anthropic-auto-model-router-claude-enterprise"
haberDegeri: 53
featured: false
breaking: false
draft: false
---

AI developer Anthropic has released "Auto" in beta for Claude Enterprise customers, a feature designed to read the first message of a chat and automatically pick the best model for the job. The router evaluates the task and assigns it to Haiku 5.5, Sonnet 5.5, or Opus 5.5, while also setting an appropriate effort level.

The feature operates inside the unified Claude application. Under the system, Haiku handles quick tasks such as grammar correction, Sonnet manages everyday work like drafting documents, and Opus takes on complex jobs including data analysis and strategic planning. Employees retain the option to manually select a different model if they prefer.

Anthropic noted that many businesses currently assign a single default model or restrict access to premium models to manage expenses. For instance, Accenture capped employee spending on Claude at $29 per month in October. Auto aims to reserve frontier model spending strictly for tasks that require deep reasoning.

In Anthropic's initial testing, the free router proved roughly cost neutral overall, though organizations previously defaulting to smaller models saw slight spend increases. Enabling Auto overrides administrator limits for the three supported models. The feature is not yet available for accounts using zero data retention, HIPAA-ready configurations, or custom encryption keys.
