---
lang: en
title: "Anthropic Discloses Sift Data Leak Affecting Claude Chats"
description: "Anthropic reveals that Claude chat titles and certain user data were accidentally shared with fraud detection provider Sift."
category: perspektif
date: 2027-01-01T09:50:55.822Z
esId: "anthropic-claude-verilerinin-sift-ile-paylasildigini-acikladi"
bolge: "Global"
perspektif: "This data leak highlights critical concerns regarding the safety of user data shared between AI providers and third-party vendors."
why_matters: "This development highlights the growing need for strict data governance and transparency when AI companies share information with third-party vendors."
key_points:
  - "Claude chat titles and URLs leaked to Sift"
  - "Leak affected users from June 2024 to December 2026"
  - "Subscribers filed a lawsuit in California"
rakamlar:
  - etiket: "Affected Period"
    deger: "June 2024 to December 2026"
kaynakIzi: "v1.5gWvktuUgDji9Kez.IasC/nMwg+WAIu+TPB2fef95L3EI/FLziqtHgwycOptjqHQklk0NrUjtg0jEx+cmdsxbEh3HuqVeJUC+X9sJe+5PLnoL6Db5Gt5Z62XMtkYLyhrXnvoI6wb6fSLOP8yVNWMrf9kwZ8eJSnJ5PReXaT5+cdRAHlzuntJGJDA5Hmn9aKG6tHAdnBTJM85fSA+BSMvzHZOYDePGjYo="
kaynakAdlari:
  - ad: "The Decoder"
    url: "https://the-decoder.com/anthropic-discloses-a-second-claude-data-leak-involving-fraud-detection-vendor-sift/"
haberDegeri: 70
featured: false
breaking: false
draft: false
---

Anthropic has disclosed an incident involving the accidental sharing of Claude user data with fraud detection provider Sift. The exposed information included chat titles, project names, artifacts, and certain page URLs. While most of these titles were automatically generated summaries, some contained verbatim user prompts. Furthermore, certain URLs potentially included prefilled search terms or prompts. In instances where users granted the necessary permissions, Sift may have also accessed location data from mobile devices.

This issue affected web and desktop versions of Claude, including Claude Code and Claude Duet, between June 2024 and December 2026. The company clarified that full conversation logs, API requests and API responses remained secure, and cloud services such as Bedrock and Vertex AI were not impacted. Anthropic is currently working with Sift to ensure the deletion of the shared data and has confirmed that Sift did not utilize the titles for model training purposes.

This incident marks the second data leak disclosed by Anthropic regarding Claude, following a previous event known as Umber Finch. In response to these privacy concerns, two Claude subscribers filed a lawsuit in a California federal court, alleging that the company conducted device checks without obtaining adequate user consent and seeking unspecified damages. Following these events, Anthropic has initiated a comprehensive audit of its data-sharing practices with all third-party vendors to prevent similar occurrences in the future.
