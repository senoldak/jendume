---
lang: en
title: "MatMul-free LM architecture cuts AI energy consumption by 96 percent"
description: "Researchers have developed a new language model architecture that eliminates matrix multiplication, reducing energy consumption by over 96 percent."
category: bilim
date: 2026-12-21T11:50:56.615Z
esId: "matmul-free-lm-mimarisi-enerji-tuketimini-96-dusuruyor"
bolge: "Global"
perspektif: "This new architecture enables AI models to run on portable devices like smartphones on a single charge while reducing dependence on large data centers."
why_matters: "It radically reduces the energy consumption of AI models, enabling them to run on mobile devices and easing the burden on data centers."
key_points:
  - "Energy consumption reduced by over 96 percent"
  - "Model requires 2.5 watts to generate 100 words per second"
  - "Three models developed with up to 2.7 billion parameters"
rakamlar:
  - etiket: "Energy reduction"
    deger: "96%"
  - etiket: "Power consumption"
    deger: "2.5 watts"
  - etiket: "Parameters"
    deger: "2.7 billion"
kaynakIzi: "v1.d9WJks29lXrecQVC.yuOMdnzg21f64Yx9OGo3vQFIgScsHtKJOYRUg+b00asTimRXy7YOtjktay99kLt24uoYTGm3OprUIJVfPs6IGIzyZ+GEXz6Dbjc12koaWJ/UrfGWd4dmVQTxIYNnWYCWECW1mynr560Db9+adXzhZERsQmzQdbyhOvNSmYQeldzTqNLXK+QTh10upqnOXKmgbi2Tef1sCg=="
kaynakAdlari:
  - ad: "DonanımHaber"
    url: "https://www.donanimhaber.com/yapay-zeka-modellerinde-enerji-tuketimini-yuzde-96-azaltan-yontem--214459"
haberDegeri: 80
featured: false
breaking: false
draft: false
---

The substantial energy consumption caused by running artificial intelligence models, especially at scale, has driven researchers to seek new methods. An alternative language model architecture has been designed that bypasses the matrix multiplication process fundamental to traditional models. This novel approach manages to pull down energy consumption by more than 96 percent without significantly compromising performance levels. Classical large language models rely heavily on matrix multiplication computations during text generation, creating a heavy load on hardware for every single token produced.

The research team aims to completely eliminate this dependency through an approach they call MatMul-free LM. Focusing on much more basic mathematical steps like addition and subtraction instead of matrix multiplications, the system limits model weights to just three distinct values: -1, 0, and +1. This considerably eases the complexity of mathematical processes that the hardware must execute. The developed model operates with a much simpler calculation layout without requiring traditional multiplication operations.

The team not only altered matrix multiplication but also integrated a recurrent structure named MLGRU instead of the standard self-attention mechanism that interprets relationships between different data. This new structure maintains a brief summary of information previously processed by the model and refreshes this summary as new data arrives. Thus, the system can establish connections between prior data and new inputs without needing the intensive computational steps triggered by classical attention mechanisms.

One of the greatest advantages offered by this architecture stands out as its ability to operate without depending on conventional graphics processing units. Testing of the developed models utilized Loihi 2 neuromorphic chips designed by Intel, inspired by the human brain structure. Team leader Jason Eshraghian stated that they were inspired by the fact that the human brain does not require massive data centers to produce language. According to detailed statements, the new model requires only 2.5 watts of electrical power to output approximately 100 words per second.

Alongside energy savings, a notable decrease was recorded in memory requirements as well. The removal of the matrix multiplication requirement allows the model to store data in a much more compact area, driving memory costs down. Test measurements demonstrate that the new architecture can yield results remarkably close to classical large language models. Within the scope of the research, three distinct models featuring 370 million, 1.3 billion, and 2.7 billion parameters were introduced.
