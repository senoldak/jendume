---
lang: en
title: "Uber develops a new method to test the effectiveness of AI agent skills"
description: "The company is measuring the efficiency of AI agents by testing their skills in isolated environments to ensure task success."
category: teknoloji
date: 2026-12-09T11:50:54.108Z
esId: "uber-yapay-zeka-ajanlarinin-becerilerini-test-etmek-icin-yeni-bir-yontem-gelisti"
bolge: "USA"
perspektif: "This methodology provides a critical standard for increasing the reliability and performance of enterprise AI applications while reducing error rates."
why_matters: "This methodology provides a critical standard for increasing the reliability and performance of enterprise AI applications while reducing error rates."
key_points:
  - "Skill-enabled queries won 87% of comparisons"
  - "Lack of skills increased error rates by 6 times"
  - "Shared catalog contains over 5,000 skills"
rakamlar:
  - etiket: "Success rate"
    deger: "87%"
  - etiket: "Skill count"
    deger: "5,000"
  - etiket: "Processing time increase"
    deger: "31%"
kaynakIzi: "v1.IG2ofLSVaDzUW7EE.WmNWLWpQbwvhZwz3ZjHfLvuNloCm6snGc1088ekg9efuxxWRElHpNX+4cFLDf6t+a8H+lwktVPsrMFh8wMwuHjcfl4YzTcjWT4z+Zxlhr00V0DDKDbBvdhaTwT5CM6Fu+007RSkWA70+G3VKmc5VwmPap1ead2SstUQlMm7pLEuIEOFztu0D/QDKpTgtTWoXB0xWPZJ2LYzQWwcpNQTjeBjv/eRSgjJHbpGEO/RRnIEHLMPKz2vtDzkfPksGVWc1AfJrVA=="
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/uber-agent-skills/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 51
featured: false
breaking: false
draft: false
---

The Uber engineering team has established a systematic testing process to measure how specific skills improve the performance of AI agents. To determine if a skill genuinely enhances task outcomes, the company employs a blind testing methodology. In this process, identical prompts are executed in isolated environments, both with and without the skill enabled. A judge then compares the two outputs without knowing which one utilized the skill, selecting the superior result. This approach allows the team to verify whether skills provide consistent value, even as the underlying AI models evolve over time.

This testing framework is critical for ensuring the reliability of enterprise-grade AI applications. In tasks such as querying data warehouses, the impact of these skills is measurable and significant. During testing, answers generated using the skill won 87% of the comparisons. Conversely, runs without the skill resulted in 13% more tool calls, six times as many tool errors, and a 31% increase in processing time. These figures demonstrate how well-structured skills directly influence the efficiency and accuracy of AI agents.

To manage these workflows, Uber utilizes an internal command-line interface called "aifx." This tool consolidates configuration settings across various AI models and agents, ensuring standardized installation options. The company maintains a shared catalog containing over 5,000 skills, with approximately 100 of these classified in the company-wide "always-on" tier.

While the platform team reviews every change to core skills for quality and utility, the system also allows individual teams to share their own workflows without requiring central approval for every update. Once a skill is deployed, its performance is tracked using OpenTelemetry. This enables skill authors to monitor metrics such as cost, latency, and error rates, helping them identify which skills require further optimization. This infrastructure provides a robust model for managing and scaling AI agent capabilities within large organizations.
