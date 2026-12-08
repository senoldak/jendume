---
lang: en
title: "Caltech researchers improve physical consistency in AI world models"
description: "Caltech researchers have developed a new method called DynaTokens to ensure AI models maintain consistent object motion independent of camera movement."
category: bilim
date: 2026-12-08T21:50:53.808Z
esId: "caltech-arastirmacilari-yapay-zeka-modellerine-fiziksel-gerceklik-kazandiriyor"
bolge: "USA"
perspektif: "This advancement improves the reliability of robotic and autonomous system simulations, allowing them to navigate the physical world."
why_matters: "This development enables AI models to simulate the physical world accurately, preparing robots for complex real-world tasks."
key_points:
  - "DynaTokens architecture separates camera motion from object motion."
  - "Only 16 extra tokens are needed to maintain complex video dynamics."
  - "The method enhances the realism and reliability of robotic simulations."
rakamlar:
  - etiket: "Extra tokens"
    deger: "16"
  - etiket: "Video frame tokens"
    deger: "1,500"
kaynakIzi: "v1.uECtzIwUe1kuwq3d.unhHC3BUIhukLwHpLgPBp7SHIvXQrfThP+j4jKIl7BZtPl6sW0HiyWLRfhgVP4uysz0jyO2vkD1jGODtamER7RTtb5Q+AOLzq0VSOz7tjnGcxkYx4ax+cPtEf7Qy33oAwNNF"
kaynakAdlari:
  - ad: "TechXplore"
    url: "https://techxplore.com/news/2026-12-ai-worlds.html"
haberDegeri: 59
featured: false
breaking: false
draft: false
---

In the field of artificial intelligence, the ability for models to not only generate images but also understand the laws of the physical world is a critical milestone. Researchers at the California Institute of Technology (Caltech) have enhanced so-called "world models." Current AI models often struggle when a camera moves within a scene, causing object motion to become tangled or objects to disappear entirely. To address this, the team developed a new architecture called "DynaTokens."

World models are systems capable of generating entire scenes from simple prompts at high speed. However, their primary weakness is that when the camera angle shifts, objects that should continue moving often freeze or become distorted. For instance, in a robotic surgical simulation, it is unacceptable for a surgical tool or a patient's organ to vanish simply because the camera view changed. The Caltech team successfully disentangled camera motion from object motion within the generated world using the DynaTokens method.

The researchers utilized a "cross-attention" mechanism to allow each part of an image to identify its own motion independently. By adding a small set of extra tokens to each scene, the model can distinguish which pixels belong to camera movement and which belong to independent object movement. As a result, using only 16 additional tokens, the system can successfully preserve the dynamics of a video frame containing over 1,500 tokens.

This technology makes simulation training for robots more realistic, aiding their operation in the real world. If a robot is trained using models that accurately reflect the characteristics governing the physical world, it is far more likely to succeed in real-world tasks. The findings of this research are scheduled to be presented at the NeurIPS 2026 conference this December.
