---
lang: en
title: "Weight Space Labs launches Theta trained on 50 thousand models"
description: "Swiss-based Weight Space Labs unveiled Theta, a foundational model trained on the weights of 50 thousand neural networks."
category: yapay-zeka
date: 2026-12-10T13:50:52.129Z
esId: "weight-space-labs-50-bin-modelden-egittigi-theta-modelini-tanitti"
bolge: "Switzerland"
perspektif: "Theta aims to revolutionize neural network compression and training speeds by leveraging the weights of existing AI models."
why_matters: "Theta enables neural networks to be compressed and trained faster with significantly less computational overhead."
key_points:
  - "Theta was trained on 50 thousand models from Hugging Face"
  - "The model is available in 200 million, 1 billion, and 3 billion parameter sizes"
  - "Training the largest version took about 10 days using a single server"
rakamlar:
  - etiket: "Model count"
    deger: "50 thousand"
  - etiket: "Parameters"
    deger: "3 billion"
kaynakIzi: "v1.ZH8bIGaSZ6LmEnMu.71upQWdH69Sm6pJKkwE5pvkFne4j7RPh5GJn1LyQlVt96GEbH1qi1C4npfCuJwrmrGLRVA5vs7MuedSnvh4KZ4ICs7NcFI42wTHm0jAENCHqdPUgIic2E2xXMBbxmGmUksJhzOrs5xkZvIzMVsdkdZZf"
kaynakAdlari:
  - ad: "TechInside"
    url: "https://www.techinside.com/theta-weight-space-labs-yapay-zeka-modeli"
haberDegeri: 63
featured: false
breaking: false
draft: false
---

Swiss startup Weight Space Labs has introduced Theta, described as a foundational model designed for neural networks. Theta is trained by reading the weights of other artificial intelligence models, allowing it to compress neural networks down to half their size and reconstruct them. The training dataset consists of 50 thousand models selected from over three million models hosted on Hugging Face.

The selection process utilized a scoring system that factored in download counts, likes, and documentation quality. Covering language, image, speech recognition, audio, and reinforcement learning models, the dataset primarily features models with up to three billion parameters. Theta comes in three sizes: 200 million, 1 billion, and 3 billion parameters. Training the largest version took about 10 days using eight specialized processor units on a single server.

The model automatically groups AI systems according to their functions, placing language models and variants of the same base model close together. This organization aims to simplify model searches and tracking model lineage on platforms. Although compression leads to a slight decrease in accuracy, the largest version is capable of partially reconstructing networks.

Developers noted that Theta can accelerate the training of new networks by shifting positions within its compressed space rather than directly adjusting weights. Based on the data shared by the team, the evaluated image recognition system achieved its target considerably faster compared to traditional training methods. Weight Space Labs ultimately hopes Theta will evolve to directly generate working networks, potentially reducing the need for traditional training methods.
