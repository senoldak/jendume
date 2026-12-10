---
lang: en
title: "Meta FAIR introduces a universal brain model combining five recording methods"
description: "Meta FAIR has unveiled the Universal Brain Model, trained on over 113,000 hours of brain data to integrate five distinct neural recording methods into one AI architecture."
category: bilim
date: 2026-12-10T09:51:28.746Z
esId: "meta-fair-bes-farkli-beyin-dalgasini-isleyen-evrensel-model-gelistirdi"
bolge: "Global"
perspektif: "This development bridges artificial intelligence and neuroscience, significantly advancing our ability to decode complex brain signals and understand neural activity."
why_matters: "By unifying multiple brain recording techniques into a single foundation model, this advancement opens new pathways for neurological research and brain-computer interfaces."
key_points:
  - "Trained on 113,100 hours of public brain recordings."
  - "Ranked first in NeuralBench across all five recording methods."
  - "Largest version features 308 million parameters."
rakamlar:
  - etiket: "Training data"
    deger: "113,100 hours"
  - etiket: "Parameters"
    deger: "308 million"
  - etiket: "Decoding accuracy"
    deger: "71%"
kaynakIzi: "v1.QlMo7GVi6eyf2Bzr.BM22TZPYgERPSXafKBPIyJUapEoUcisPtvnSuWZc53SfqJcNfJnqfxDm/EoUBq9P5Eg9+x2Bg7Vi/N2xeNyU0jBNHm3g9cZrVh0kvDYGO7Em5K8uj0T8+60ceLSdcQmgS85BUy+g0dc7BSnFFfhVwEdA0BlNWKLnCil8CBX8hr3byqqFXAspAvQSxOieuw6giBVg1A=="
kaynakAdlari:
  - ad: "The Decoder"
    url: "https://the-decoder.com/meta-brings-the-foundation-model-approach-behind-modern-ai-to-brain-research/"
haberDegeri: 73
featured: false
breaking: false
draft: false
---

Researchers at Meta FAIR have introduced a universal AI model designed to process and analyze brain activity across multiple recording methods. Named the Universal Brain Model, the system combines five different neural recording techniques into a single artificial intelligence architecture.

Historically, neuroscientists relied on separate datasets and evaluation criteria for each recording modality, such as scalp electrodes, implanted electrodes, and functional magnetic resonance imaging. The new model was trained on 113,100 hours of publicly available brain recordings collected from approximately 38,100 participants across 526 studies. The training data encompassed diverse methods, ensuring a comprehensive approach to neural data analysis.

The system processes data in short windows and maps different sensors and brain regions to a shared anatomical reference space. During training, the model masks a portion of the data and learns to predict missing segments. The largest version of the model features 308 million encoder parameters and was trained in approximately 590 GPU-hours. In evaluations using the NeuralBench benchmark, the model outperformed 60 competing models across all recording categories.

Despite its strong benchmark performance, the researchers emphasize that the system is not yet suitable for clinical diagnoses such as dementia or ADHD. Meta is releasing the model's code under an open-source MIT license, while providing smaller model weights on Hugging Face for research purposes.
