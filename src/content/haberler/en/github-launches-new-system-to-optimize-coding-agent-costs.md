---
lang: en
title: "GitHub launches new system to optimize coding agent costs"
description: "GitHub introduces Copilot Fusion, a system designed to improve coding agent performance while significantly reducing operating costs."
category: teknoloji
date: 2026-12-20T19:50:58.393Z
esId: "github-kodlama-ajani-maliyetini-dusuren-yeni-sistemini-tanitti"
bolge: "Global"
perspektif: "Optimizing AI models for coding tasks reduces development costs and accelerates the broader adoption of artificial intelligence in software engineering."
why_matters: "Optimizing AI models for coding tasks reduces development costs and accelerates the broader adoption of artificial intelligence in software engineering."
key_points:
  - "Copilot Fusion Max reduces task cost by 67 percent"
  - "System supports three workflow patterns"
  - "GitHub team is working on granular developer controls"
rakamlar:
  - etiket: "Cost reduction"
    deger: "67%"
kaynakIzi: "v1.a45g9cRCdqaXQVfG.yWpwO++cw74c28Kv+wwplzksvL+4HB/vpwhqzX/TuM1143O8fy7hPnNa6hJqUn8MZwrjXmjmjONNgaNSHsBC8UcyT6fdnQEoLKpQHIGQrS3ZY+SKE5EwwdeLAIRy+6jsK3/dPiGaApBxd5nNQLXka2RdNgyRxSM2kLm+TxIptMrpml33ivH/MOG/LJAZQtHoFfx4n/jrVomkVIv98uz30w9k5P0LvZDtk4eky3hpm0tdX/0k6aQMjEPlm2iz/TsV9dAHWPK6mpap+tNcUd/h"
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/copilot-fusion-orchestration/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 50
featured: false
breaking: false
draft: false
---

Software development platform GitHub has announced Copilot Fusion, a new system designed to enhance coding agent performance while lowering costs. The platform combines multi-model orchestration, turn-based adaptive reasoning, intelligent routing, and prompt-cache optimization. Instead of relying on a single model for every prompt, the system determines an optimal plan combining workflow patterns and appropriate models for each specific role.

The system supports three distinct workflow patterns: single, cascade, and critique. According to AI benchmarking firm Artificial Analysis, Copilot Fusion Max costs 67 percent less per task compared to certain alternative setups, while using approximately half the tokens and completing tasks in less than half the time.

To address the hidden cost of prompt caching in multi-model systems, Copilot Fusion implements mechanisms such as assigning a root model to own the conversation. Judges and critics provide feedback without taking over the context, and the system retains the existing model for follow-up turns unless switching is strictly justified.

The features are organized into three effort levels: Fusion Standard, Fusion High, and Fusion Max. While early users have reported mixed experiences regarding automated model selection, the development team has clarified that the system respects organization-enabled models and is working on providing more granular controls for developers.
