---
lang: en
title: "Allen Institute develops new Olmo model using Google Cloud infrastructure"
description: "Allen Institute for AI is training its next open-source language model in collaboration with Google Cloud, focusing on transparency and efficiency."
category: yapay-zeka
date: 2026-12-10T19:50:54.121Z
esId: "allen-institute-yeni-olmo-modelini-google-cloud-altyapisiyla"
bolge: "Global"
perspektif: "This development is significant as it makes the model-building process transparent, allowing researchers to identify errors and build more efficient systems."
why_matters: "Transparent development of open-source models ensures that AI technologies become more reliable and auditable for the broader community."
key_points:
  - "72.6 billion total parameters"
  - "14 trillion tokens trained"
  - "70% less training compute"
rakamlar:
  - etiket: "Total parameters"
    deger: "72.6 billion"
  - etiket: "Training duration"
    deger: "17.8 days"
  - etiket: "Data processed"
    deger: "14 trillion tokens"
  - etiket: "Compute savings"
    deger: "70%"
kaynakIzi: "v1.S3BWPNMcFEduWm27.2VqjK8sn42uAX/tFfJEnGrmF9RX43zQJrr/T14MO9oY3xEcmqEnJNnaM30J9K2inmUjJhn4UVvL0z4DUs9ouyT0sxcCTEm0K2KRBd3s8YmxcFlI+4wx+nrJxM0bsr2ZV1dXNLsT7DsOQ/3ynsfZkCainA9PVKiqdT8++yf5XVZJ7IPAvrP9HJ0J0gCZj4PUjHuXnhrbUujX4DAkndqRS7etk9JLwaVzJzPcBLOvA/dYGUX/meZpguzCxd1gWcZgifnb7/4y5j1S2uRhVYGJaARlhyVr5uc8="
kaynaklar:
  - ad: "Hugging Face Blog"
    url: "https://huggingface.co/blog/allenai/google-cloud-neurips"
karmaKaynak: true
kaynakAdlari:
  - ad: "Unite.AI"
    url: "https://www.unite.ai/ai2-previews-next-olmo-model-trained-on-google-cloud-tpus/"
haberDegeri: 63
featured: false
breaking: false
draft: false
---

The Allen Institute for AI (Ai2) is advancing its open-source language model series with the development of the next version of Olmo. Created in collaboration with Google Cloud, this project aims to enhance transparency and efficiency in the artificial intelligence landscape. The model was trained using a cluster of 3,072 Cloud TPU v4 chips, processing 14 trillion tokens over a period of 17.8 days. This development is significant for making the creation process of open-source AI models more accessible and understandable.

By sharing the model's weights, training data, and code, Ai2 allows researchers to examine how the model is built. This level of openness enables the broader AI community to identify and resolve issues that often remain hidden within proprietary, closed-source models. Technically, the model utilizes a mixture-of-experts architecture with 72.6 billion total parameters, though only 4.1 billion parameters are active for any single token. This design allows the model to achieve higher performance while requiring significantly less computational power.

Preliminary evaluations indicate that the new model performs on par with or better than previous iterations while utilizing approximately 70% less training compute. The training process combined Ai2's research expertise with Google Cloud's infrastructure, utilizing technologies such as JAX and MaxText to ensure hardware and software stack optimization. While post-training is currently underway, the final version is targeted for release in early 2027. This collaboration serves as a key example of how large-scale AI models can be trained more efficiently and transparently, providing a blueprint for future open-source research.
