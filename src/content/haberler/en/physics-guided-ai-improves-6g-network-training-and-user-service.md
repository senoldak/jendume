---
lang: en
title: "Physics-guided AI improves 6G network training and user service"
description: "Researchers have developed a physics-guided transformer method that enables 6G wireless networks to serve users and train AI models simultaneously over the same airwaves."
category: bilim
date: 2026-12-01T03:50:52.856Z
esId: "fizik-odakli-yapay-zeka-6g-aglarinda-model-egitimini-hizlandiriyor"
bolge: "Global"
perspektif: "This development contributes to native AI integration in future wireless networks, balancing physical laws with efficient machine learning."
why_matters: "It provides a realistic hybrid pathway for future wireless networks to run artificial intelligence natively without compromising physical constraints and user service quality."
key_points:
  - "Physics-guided stochastic transformer method introduced"
  - "Published in the IEEE Internet of Things Journal"
  - "Outperformed traditional neural and random-search alternatives in simulations"
kaynakIzi: "v1.NVdcDxK4+yiuIK/G.AOGvIPDepJt/YtIuexjz6SUJuQTdv1skVWijryao5JpO1c9EZ/V6ohXJvJAKt8941pDc50lzkNkHbvV66ONI2X+hsDLvriuY+jqrPeh3CH0YSEZtn7ljNDfy5TLiJmNErTjMnPimujDBszdZMYTO0jRysRGfQw=="
kaynakAdlari:
  - ad: "TechXplore"
    url: "https://techxplore.com/news/2026-11-physics-ai-6g-networks-users.html"
haberDegeri: 80
featured: false
breaking: false
draft: false
---

A study published in the IEEE Internet of Things Journal addresses a design challenge for sixth-generation mobile networks: using the same radio channels to carry user calls and train artificial intelligence models simultaneously. Traditional wireless systems struggle to handle heavy data traffic and federated learning updates without sacrificing connection quality or generating excessive latency.

Federated learning allows devices such as phones and vehicles to train a shared model locally by transmitting only their model updates rather than private data. Over-the-air federated learning takes advantage of the physical addition of radio waves, where all devices transmit at once and the receiver captures the sum directly. However, channel noise and fading can distort this sum, creating a dual challenge for the network: maintaining an accurate learning signal for the AI while guaranteeing reliable service for standard users.

To address this, researchers utilized reconfigurable intelligent surfaces, which are thin panels covered in elements that can alter incoming radio waves to steer signals around obstacles. By connecting elements through tunable circuits, the system achieves fine control over the wireless environment. Because classical iterative solvers are too slow for rapidly changing wireless channels, the team introduced a hybrid design principle where artificial intelligence proposes configurations and physics enforces hardware limits.

The developed method, a physics-guided stochastic transformer, reads current channel conditions and generates candidate configurations that are projected onto valid hardware settings. Simulations showed that this approach outperformed purely neural and random-search alternatives by offering competitive error rates with significantly reduced computation time. While these findings remain simulation-based, they point toward realistic hybrid pathways for running native AI in future communication networks.
