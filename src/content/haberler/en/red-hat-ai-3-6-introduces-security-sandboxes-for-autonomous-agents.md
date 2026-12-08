---
lang: en
title: "Red Hat AI 3.6 introduces security sandboxes for autonomous agents"
description: "Red Hat announced its 3.6 platform update, featuring isolated execution environments and centralized governance to control autonomous AI agents in enterprise systems."
category: teknoloji
date: 2026-12-08T15:50:58.437Z
esId: "red-hat-ai-3-6-otonom-ajanlar-icin-guvenlik-katmanlari-getiriyor"
bolge: "Global"
perspektif: "As AI shifts from chat interfaces to autonomous agents that execute code and hold credentials, this update provides the necessary guardrails to prevent unauthorized actions in core business systems."
why_matters: "It establishes critical security and governance frameworks for AI agents that have the power to execute code and access sensitive corporate data."
key_points:
  - "OpenShell provides isolated sandboxes to restrict autonomous agent actions"
  - "Model Context Protocol Gateway validates identities for all tool invocations"
  - "Multi-cluster inference enables unified management of distributed AI infrastructure"
rakamlar:
  - etiket: "Version"
    deger: "3.6"
kaynakIzi: "v1.OTHPpU0ytDnPv7V3.d+fkHK6pYRBOtwkwJQT2Air6FZjenWtZG/Jx0JThNp93U8/ZFEQllprR5k+6LtClNqhG8+QqC2XfWdsmCPuJMzrhu5aheD7A2V5odSTY/hM6F960YrmFkTabhz6UQ0jhLEEw0pOAPQp3j4XlLQfD+I7DfCSIWmQWWyifrT98I6iM95HfRWVASNJN1U0WXZPAoq5S0dPlWfpxXlxQLPTj8PpNvnwIaWB0wIChra4Azwxa8P/USiSoQHHuJMhMvzkiA9Z8sQhWHEzLn9/TPTlNqrCgoyCS3l5tOceyFsyLR7Uej7kPM1AnrJc2QcVninB5pZsppkw0T4B5etvcthrMJTi/qAU1AP3ne/5i2YnIZ5cV/LTfW5El3Rh4"
kaynakAdlari:
  - ad: "Unite.AI"
    url: "https://www.unite.ai/red-hat-ai-3-6-previews-agent-sandboxes-and-multicluster-routing/"
  - ad: "SiliconANGLE"
    url: "https://siliconangle.com/2026/12/08/red-hat-expands-ai-platform-to-govern-autonomous-agents-and-distributed-inference/"
haberDegeri: 54
featured: false
breaking: false
draft: false
---

Red Hat has unveiled Red Hat AI 3.6, an update to its enterprise artificial intelligence platform focused on governing autonomous agents and distributed inference. Announced on December 8, 2026, the release addresses the operational challenges organizations face as AI deployments transition from conversational tools to systems that execute multi-step workflows and modify production environments. The company emphasizes that because agents now hold credentials and take live actions, they require a fundamentally different security approach than traditional AI models.

A core component of the release is OpenShell, a technology preview that runs AI agent frameworks in isolated execution environments known as sandboxes. Through a browser-based interface, administrators can establish strict boundaries for agent activities, delegate digital identities, and manage execution policies. OpenShell is also designed to function in air-gapped or disconnected environments, ensuring that high-security industries can deploy autonomous agents without exposing sensitive internal networks to the open internet.

The update also introduces the Model Context Protocol Gateway, which is now generally available. This component screens network traffic and validates caller identities whenever an agent attempts to invoke a business tool. It establishes clear tool ownership, tracks versioning, and provides a centralized registry for developers to discover approved tools. Furthermore, new multi-cluster inference capabilities allow large enterprises and sovereign AI providers to manage geographically distributed infrastructure as a single, unified model-serving environment while maintaining data residency requirements.

Red Hat AI 3.6 brings batch inference and prefill-decode disaggregation to general availability via the open-source llm-d framework. These features optimize hardware performance by separating prompt processing from response generation and utilizing spare GPU capacity for background tasks. The platform also extends its intelligent scheduling to Amazon Web Services Elastic Kubernetes Service and introduces enhanced observability tools based on MLflow. These tools allow administrators to audit agent decisions and identify ways to reduce token consumption. The full release is expected to reach general availability by the end of December 2026.
