---
lang: en
title: "Haipeng Luo examines overconfidence issues in artificial intelligence models"
description: "Training language models to favor human-preferred answers can increase their overconfidence and reduce reliability."
category: perspektif
date: 2026-12-10T21:50:56.718Z
esId: "haipeng-luo-yapay-zeka-modellerinin-asiri-ozguven-sorununu-inceliyor"
bolge: "Global"
perspektif: "Understanding how reliable artificial intelligence decisions are directly impacts human lives in critical fields like healthcare and justice."
why_matters: "Understanding how reliable artificial intelligence decisions are directly impacts human lives in critical fields like healthcare and justice."
key_points:
  - "Training models with human preferences can lead to system overconfidence."
  - "Medical AI can underestimate risks for specific demographic groups due to biased training data."
  - "Calibration needs to be integrated directly into the model training objective."
kaynakIzi: "v1.aIZp1X7ERFMQWF4I.pPzG3eiuj7hGbeI1kAhI2BLYoCOobTFZaPgOpHMrQr5lc4yFP/0IvltfrFK6f9fBomJWCrzETsFpOSyV+5NPr71mZWNJbXP5MiHrNMrOiuJGVoeImhpCPaN2W7IL1+xx00VJQc59XDLgPTV4NGDlQuSEXqmH1FkSZtPM"
kaynakAdlari:
  - ad: "TechXplore"
    url: "https://techxplore.com/news/2026-12-qa-ai-deploy-overconfident-people.html"
haberDegeri: 51
featured: false
breaking: false
draft: false
---

When artificial intelligence systems make predictions, they often provide confidence scores alongside their outputs. In practice, however, these probabilities frequently do not match reality, and systems tend to exhibit overconfidence. Haipeng Luo from USC Viterbi works on the mathematical foundations of trustworthy artificial intelligence to understand why this gap exists. The reliability of a prediction system depends on whether it can be reliably used by diverse users who are trying to optimize for different objectives.

Researchers point out that this overconfidence is built into the training process of modern language models. While models tend to be reasonably well calibrated after pretraining, they often become overconfident following the post-training phase where they are aligned with human preferences using reinforcement learning. The reason is straightforward: the reward signal in that phase is human approval, and humans consistently prefer confident answers over hedged ones.

To fix this issue, calibration must be taken into account during training rather than treated as an afterthought. While traditional calibration is statistically demanding, decision-theoretic perspectives like omniprediction offer alternative routes. Fairness is also a major concern, as studies have documented that medical AI can systematically underestimate care needs for specific demographic groups due to biases embedded in training data.

Luo's research highlights the importance of integrating mathematical reliability and fairness into artificial intelligence development. Looking ahead, the theory of multiagent systems and game theory are expected to play increasingly vital roles in shaping how trustworthy artificial intelligence behaves in real-world applications.
