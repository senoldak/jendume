---
lang: en
title: "Amazon Web Services releases framework to control agent costs"
description: "Amazon Web Services has open-sourced a framework to control token costs for multi-agent applications."
category: teknoloji
date: 2026-12-14T17:50:54.497Z
esId: "amazon-web-services-ajan-maliyetlerini-kontrol-eden-cerceve-yayinladi"
bolge: "Global"
perspektif: "This development aims to solve high cost and budget overrun issues that companies face when moving AI agents from the pilot stage to production."
why_matters: "This development aims to solve high cost and budget overrun issues that companies face when moving AI agents from the pilot stage to production."
key_points:
  - "AWS open-sourced the Agent Tokenomics Framework"
  - "The system separates the application plane from the control plane"
  - "Governance mechanisms enforce per-user quotas and session budgets"
rakamlar:
  - etiket: "Token reduction"
    deger: "70 to 80 percent"
  - etiket: "Tokens saved"
    deger: "30,000 to 45,000"
kaynakIzi: "v1.WJUfo9KBd6eHCj2i.d5tJNH33i0Gawk/MzpmsYH4iHShlNrpuKQKL1CVnMxwsmNzMpBy5Zj5F4DWAhqO2fQA6CRYRlLgYl/xzUKEZPokYtRxjz16lFtI+Qu7uaFFtAyMohC3bGi5FWA3p4AzkS/Wuh3JAiKxWgXVnvoF81aUqlSx0+eeXDx4Dfi9SPOllW18UVuGk0O30YUtuEUM2tgaHIFwGT1ObnRntromaj14HDx98lwBE7yWnLq8CuB5mF1/buUp4nkEZi21cUmi/iclOnwO+VA=="
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/aws-tokenomics-agent/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 62
featured: false
breaking: false
draft: false
---

Amazon Web Services has open-sourced the Agent Tokenomics Framework, a reference implementation designed to control token costs for multi-agent applications. The framework addresses common problems that engineering teams encounter after the pilot stage, such as processing loops, repeated tool calls, and growing context sizes that can trigger unexpected billing spikes. Because cloud billing data can lag by hours, runaway execution loops can rack up massive expenses before monitoring alarms are even triggered, making proactive cost management essential for scalable operations.

The system cleanly separates the application plane from the control plane, allowing organizations to track spending granularly by individual agent, user identity, and specific time window. It includes five distinct optimization patterns that can be toggled independently through feature flags without requiring a full system redeployment. Governance rules run directly inside the active agent execution loop, enforcing strict per-user daily and monthly quotas, per-minute rate throttles, and per-session spending budgets.

While Amazon Web Services publishes no specific savings figures for the sample application itself, technology partners report substantial token efficiency improvements. Independent implementations demonstrated that deterministic workflows successfully prevented thousands of excessive operations and dropped revision token utilization significantly across specific enterprise deployment pipelines. These comprehensive cost management tools help companies scale their artificial intelligence architectures much more sustainably.
