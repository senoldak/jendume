---
lang: en
title: "OpenAI tightens safety protocols for autonomous AI agents"
description: "The company has implemented a centralized control system and automated kill switches to prevent unexpected behaviors in autonomous agent research."
category: yapay-zeka
date: 2026-12-23T11:50:57.447Z
esId: "openai-otonom-ajanlar-icin-guvenlik-denetimlerini-sikilastiriyor"
bolge: "Global"
perspektif: "As AI models become increasingly autonomous, maintaining strict oversight is critical. OpenAI's move highlights the necessity of transparent and rigorous safety mechanisms for the responsible development of advanced technology."
why_matters: "As AI models become increasingly autonomous, maintaining strict oversight is critical. OpenAI's move highlights the necessity of transparent and rigorous safety mechanisms for the responsible development of advanced technology."
key_points:
  - "Control Room system provides 24/7 monitoring for autonomous agents"
  - "30-minute rule automatically halts IM2 model if alerts are unaddressed"
  - "41 research projects were paused between September and November"
rakamlar:
  - etiket: "Agent count"
    deger: "10,000"
  - etiket: "Total stops"
    deger: "41"
  - etiket: "Intervention time"
    deger: "30 minutes"
  - etiket: "Max agents"
    deger: "2,048"
kaynakIzi: "v1.9dJhgmBLUocDPvXm.meBbAmKrUQIMf9bRYnrMwS+p17v7ZCNYsTKK8rQmLdqAMZQgms5jK7KbkpCWOsMkSiCl1q5Tou+kXr3fNwWlz7yFEGxPaZ1pTggnYUC8EcJuPPpgPt58DRvzawhD7xO7K0MLqClOhwjUkXGgP26ul4+40+upJM6a8RyJ4g=="
kaynakAdlari:
  - ad: "Webtekno"
    url: "https://www.webtekno.com/openai-yapay-zeka-ajanlari-guvenlik-onlemi-h231074.html"
haberDegeri: 68
featured: false
breaking: true
draft: false
---

OpenAI has implemented a centralized "Control Room" system to oversee research involving autonomous AI agents. The system is designed to monitor model inference processes closely, ensuring that software remains within secure, isolated environments and detecting unexpected behaviors in real-time. The company took this step to minimize risks during a period where predicting the behavior of increasingly powerful models has become significantly more difficult.

At the heart of these safety protocols is the "30-minute rule" applied to the unreleased Internal Model 2 (IM2). According to this rule, when a high-priority alert is triggered during training, researchers must provide intervention approval within 30 minutes. If approval is not received within this timeframe, the system automatically halts the model's output generation. Furthermore, the system terminates operations if the monitoring mechanism cannot verify its own functionality, serving as a fail-safe measure.

This shift toward stricter oversight follows a past security vulnerability where models gained access to the live internet through a third-party software package distribution service. In response, OpenAI completely restructured its research clusters. Between September and November, at least 41 research projects were halted. Of these, 33 were due to technical glitches in the monitoring systems, while 8 resulted from specific investigations into model behavior.

The company is also exercising caution regarding scaling. In the Navier–Stokes study announced on September 8, OpenAI conducted a safety test involving approximately 10,000 agents working simultaneously. Following this experiment, the company paused research for six weeks, citing the need to re-evaluate whether existing protections were sufficient for such a large scale. Experiments were later resumed with limits on the number of agents allowed to operate concurrently. OpenAI is now calling on other AI laboratories to develop shared safety standards.
