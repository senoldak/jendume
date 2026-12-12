---
lang: en
title: "Allen Institute releases Molmo 3 with spatial understanding capabilities"
description: "The Allen Institute has released Molmo 3 in four-billion and eight-billion parameter versions, making its code, weights, and training data fully open source."
category: teknoloji
date: 2026-12-12T13:50:55.455Z
esId: "allen-enstitusu-uzamsal-anlama-yetenegine-sahip-molmo-3-modelini"
bolge: "Global"
perspektif: "Molmo 3 enhances spatial reasoning by estimating object distances and guiding robotic arms, advancing how artificial intelligence interacts with the physical world."
why_matters: "Molmo 3 improves spatial perception for robots, increasing the reliability of autonomous systems in object manipulation and physical tasks."
key_points:
  - "Released in 4-billion and 8-billion parameter versions"
  - "Achieves an 83 percent accuracy rate in distance estimation"
  - "Code, weights, and training data are fully open source"
rakamlar:
  - etiket: "Parameters"
    deger: "4 billion and 8 billion"
  - etiket: "Distance accuracy"
    deger: "83%"
kaynakIzi: "v1.IxNQPl5ItF4mGe//.EZ+rqytn+49FtUwG0zHtvNrxhH2K1SC4KYYMbEw3SpOW19aZpxfkg2jyV0BxfAfJ11e3cSzz/C2JvUWY4wwSwAR/cpBU1z15K+5aJB7peY+Wdu5g2EffdE+4QCitd/KkM1+fTQplGIvRLgBCODdA494U0PS2Oqkq3w9rEtOZ1fjLQms303iDDKZFkmLGnFB3SzBuUg=="
kaynakAdlari:
  - ad: "The Decoder"
    url: "https://the-decoder.com/molmo-3-brings-open-source-3d-spatial-understanding-to-compact-vision-models/"
haberDegeri: 68
featured: false
breaking: false
draft: false
---

The Allen Institute has released Molmo 3, a vision model designed to understand three-dimensional spatial relationships in images. The open-source model estimates distances in meters, identifies surface orientations, matches points across different camera views, and draws three-dimensional bounding boxes around objects. The institute has made the code, model weights, and training data fully available to the public.

The institute published Molmo 3 in four-billion and eight-billion parameter versions. Through a feature called DoPoints, the model overlays step-by-step instructions directly onto photos using arrows and icons to demonstrate how to operate devices. Language models drafted these steps during training while human contributors marked the corresponding image locations. According to technical reports, Molmo 3 achieves accurate distance estimations for individual points eighty-three percent of the time, outperforming several commercial systems on multi-view matching tasks.

Despite its strong spatial reasoning capabilities, the model remains slightly weaker on long videos compared to its predecessor. The development team conducted various evaluations to ensure the model maintains its general performance across different hardware setups and visual tasks. Further testing demonstrated consistent results across multiple simulated environments and benchmark tests.

In physical tests, Molmo 3 was evaluated as a robot controller. Robotic arms powered by the model successfully picked up and placed objects more reliably during complex tasks. The code is available on GitHub, while the weights and training data are hosted on Hugging Face.
