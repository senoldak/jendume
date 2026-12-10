---
lang: en
title: "Anthropic advises developers to remove rigid structures from AI agent harnesses"
description: "Complex and rigid control structures for AI agents are often unnecessary, increasing costs without improving performance as modern models become more capable."
category: yapay-zeka
date: 2026-12-10T19:50:54.121Z
esId: "anthropic-yapay-zeka-ajanlarinda-gereksiz-kisitlamalari-kaldirmayi"
bolge: "Global"
perspektif: "Trusting the model's inherent reasoning rather than relying on exhaustive, restrictive instructions improves both cost efficiency and output quality."
why_matters: "Trusting the model's inherent reasoning rather than relying on exhaustive, restrictive instructions improves both cost efficiency and output quality."
key_points:
  - "Rigid control structures increase costs without improving performance"
  - "Removing 80% of system prompts showed no loss in coding evaluations"
  - "New audit tools can reduce operational costs by 23%"
rakamlar:
  - etiket: "Tool check cost increase"
    deger: "89%"
  - etiket: "System prompt reduction"
    deger: "80%"
  - etiket: "Audit cost reduction"
    deger: "23%"
  - etiket: "Instruction booster cost"
    deger: "11%"
kaynakIzi: "v1.1cH1JiKe9y8Hsd21.ghq+gu+WNt+7vAS7wkkkYdFUatvOKVaG65/rc5/lbwxcFfCZPbW0NajFnnkW9zuAiRw8DyMeSI1M3Pcz/aQUxRAoz1tM4dr/9BLhzmqqrYITAJfC1055CgzGwoMshj0/uBqy4vd+CNk20uTerLHvsnLT3VSk5hkaVVLWETlvV+v7fVTM5sSItaEhyLrZqTjDG0L8LnKZ9St2qs/fbcBJag2jFlfV5pnDpTWImUixYZqhMr4MZoenaId41XmhpeqRtIM0nNndRST10CIn"
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/anthropic-agent-harnesses/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 50
featured: false
breaking: false
draft: false
---

Anthropic has released a new playbook titled "Unhobbling Agent Harnesses," aimed at developers building AI agents. The guide argues that the rigid, complex structures often used to control AI agents are now outdated. As frontier models have become more capable of self-correction and handling complex tasks, the heavy-handed "hand-holding" prompts designed for earlier, less capable models are no longer necessary and often hinder performance.

This shift affects cost efficiency and operational effectiveness. Forcing AI agents to follow excessive verification rituals or constant rule-checking often increases expenses without delivering better results. For instance, implementing a system that checks every tool call raised the cost per ticket by approximately 89% while failing to improve accuracy. Similarly, adding instruction boosters like "important" or "critical" increased costs by about 11%, while requiring the agent to send fact-finding tasks to a specialist raised costs by 55%.

In tests with Claude Opus 5 and Fable 5, the company found that removing over 80% of system prompts resulted in no measurable loss in coding evaluations. This demonstrates that shifting judgment from rigid prompts to the model's own reasoning capabilities is a more efficient path forward. To help developers clean up their setups, Anthropic introduced new audit commands for Claude Code and the Claude API.

Developers can now use tools like `/doctor prompt-audit` or `/claude-api prompt-audit` to identify and remove outdated structures from their agent harnesses. These audits can reduce costs by approximately 23% by eliminating "anti-patterns" that inflate expenses without improving output. Resource allocation is also vital; a 6,000-token budget resolved only 41% of tickets, whereas a 40,000-token budget achieved a 100% resolution rate. Anthropic reports that trusting the model's inherent reasoning rather than relying on exhaustive, restrictive instructions reduces costs and maintains performance.
