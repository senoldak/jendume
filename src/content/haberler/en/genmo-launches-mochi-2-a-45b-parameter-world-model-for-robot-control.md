---
lang: en
title: "Genmo launches Mochi 2, a 45B parameter world model for robot control"
description: "Genmo introduces Mochi 2, a new model capable of simulating robot futures and controlling hardware in real-time."
category: yapay-zeka
date: 2026-12-15T13:51:00.045Z
esId: "genmo-robotlari-kontrol-eden-45-milyar-parametreli-mochi-2-modelini"
bolge: "Global"
perspektif: "This development removes the need for task-specific training, paving the way for more flexible and general-purpose robotic systems."
why_matters: "This development removes the need for task-specific training, paving the way for more flexible and general-purpose robotic systems."
key_points:
  - "45B parameter world model"
  - "Zero-shot robot control"
  - "59.6% success on MolmoSpaces"
rakamlar:
  - etiket: "Parameter count"
    deger: "45 billion"
  - etiket: "Success rate"
    deger: "59.6%"
  - etiket: "Required hardware"
    deger: "NVIDIA B200"
kaynakIzi: "v1.4Sxa6aoHbKA50r7+.bpTS2zR+lKYhvhl0+j2wbWMbsbPBiew6AWMGesPtrl0Lya1CulHIvs4NZGxccPFt/3K2yZlVE/nYe1MUADD2NtOZXnrgLpKMo8E7KAelXLQcNtFnLQUH9FqyzgwbFY6mg/uC0OCXxpCRybagPo8p5g6DEWBys2GWkfoEP2f9Q6k="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/15/genmo-mochi-2-world-model-robot-control/"
haberDegeri: 76
featured: false
breaking: false
draft: false
---

Genmo has unveiled Mochi 2, a 45-billion parameter "world model" designed to both simulate and control robotic systems. This new model represents a significant leap in how machines interact with the physical world. Unlike traditional robotics, which typically require specific training data and complex programming for every individual task, Mochi 2 utilizes "zero-shot" control. This means the model can perform tasks it has not been explicitly trained for, making robots significantly more versatile and capable of handling novel situations without constant human intervention.

The importance of this development lies in its potential to move robotics toward general-purpose utility. Mochi 2 was trained on video data from over 70 human and robot embodiments. It functions as a sparse mixture-of-experts video diffusion model, predicting the next segment of video based on past frames and translating these predictions into actionable robot commands. A standout feature of the model is its data efficiency; it retains and labels failed interactions rather than discarding them, allowing the system to learn from mistakes and improve its physical reasoning capabilities more effectively than previous methods.

In terms of performance, Mochi 2 has demonstrated strong results, achieving a 59.6% success rate on the MolmoSpaces benchmark, outperforming several existing robotic policy models. However, this high level of performance requires significant computational power. To achieve real-time control, the system requires at least one NVIDIA B200 GPU. When scaled to four B200s, the latency is reduced, allowing for smoother and more responsive robotic operation.

Beyond simple control, Mochi 2 acts as a simulator. When provided with an action trajectory, it can predict the resulting video and the state of the robot, effectively allowing it to "imagine" the outcome of its actions before executing them. This capability is crucial for safe robot training and error reduction in complex environments. As these world models continue to evolve, they are likely to become the standard for robotic control, accelerating the integration of humanoid and bimanual robots into diverse, real-world applications.
