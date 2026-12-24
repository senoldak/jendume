---
lang: en
title: "Microsoft launches Agensh 1.5 multi-agent framework for developers"
description: "Microsoft Research introduced Agensh 1.5, an open-source framework that manages teams of coding agents without requiring a lead orchestrator."
category: teknoloji
date: 2026-12-24T15:50:55.482Z
esId: "microsoft-uzun-kodlama-gorevleri-icin-agensh-1-5-altyapisini-sundu"
bolge: "Global"
perspektif: "This development allows software teams to cut token spending and speed up complex tasks by running multiple agents concurrently instead of relying on a single long-running agent."
why_matters: "It provides software developers with a way to scale complex coding tasks quickly while significantly cutting API token costs."
key_points:
  - "16 agents matched a 96-hour single-agent score in 4 hours"
  - "Achieved roughly 43% lower token spend per task with Claude Opus 5.5"
  - "System operates without a central orchestrator or lead agent"
rakamlar:
  - etiket: "Agent count"
    deger: "16"
  - etiket: "Cost reduction"
    deger: "43%"
  - etiket: "Peak pass rate"
    deger: "75.7%"
kaynakIzi: "v1.30nHdqS3nECE7zmW.8Lcq5bKVKRN+LUXdUTcZ5fs5imNoTyDcgoVyQs+4srTcdKdsRas9eLaelZAAmvVp+xIxu9JSaueKD93AiqPlNzoYsb+n6v+W3C9tJ/KyB4lPFzCBa6TFj1ZwH9HpRPaLxav0rHbMaDdY2KiC9DBwfTmny05prqOBqLbiZs0LkBM/"
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/24/microsoft-agensh-1-5-multi-agent-harness/"
haberDegeri: 71
featured: false
breaking: false
draft: false
---

Microsoft Research introduced Agensh 1.5, an open-source multi-agent harness designed to coordinate complex coding tasks over extended periods. The system prioritizes cost reduction alongside execution speed. Researchers tested the framework using a fixed budget of 96 agent-hours, comparing one agent operating for 96 hours against a group of 16 agents working simultaneously for 6 hours. Across five difficult software rebuild benchmarks, the 16-agent team achieved a higher average score than the standalone agent.

The framework coordinates independent workers without using a centralized lead agent. Every unit receives the same base prompt, claims a specific sub-task, and merges its completed code back into the main repository. In version 1.5, agents retire once their assigned assignment is complete. After submitting code and sharing findings, the agent exits, allowing a new unit to step in and maintain a constant active count. This mechanism prevents agents from getting stuck in their initial scope.

During benchmarks with Claude Opus 5.5, the 16-agent team reached a 73.0% completion rate in 4 hours at a cost of $1,472 per task. The single agent required 96 hours to reach a 72.0% rate, spending roughly $2,590. This reduction represents approximately 43% lower token spend per task. Conversely, runs using GPT 6.1 Sol improved overall scores but increased costs by about 13% compared to single-agent runs.

The software runs on Linux environments using Docker and systemd. Developers can access the framework under an MIT license to test parallel agent workflows on their own infrastructure.
