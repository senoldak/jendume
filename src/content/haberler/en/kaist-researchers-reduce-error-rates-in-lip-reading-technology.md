---
lang: en
title: "KAIST researchers reduce error rates in lip-reading technology"
description: "A newly developed diffusion-based model significantly decreases error rates while analyzing lip movements in videos."
category: bilim
date: 2026-11-29T17:50:54.910Z
esId: "kaist-arastirmacilari-dudak-okuma-teknolojisinde-hata-oranini-dusurdu"
bolge: "South Korea"
perspektif: "This artificial intelligence advancement can ease communication for hearing-impaired individuals and transform surveillance technologies."
why_matters: "This development improves the accuracy of visual speech recognition systems, paving the way for advanced communication technologies."
key_points:
  - "DLLM-VSR evaluates the entire video sequence simultaneously."
  - "Dream-7B model with 7 billion parameters was utilized."
  - "Word error rate dropped to 19.4 percent on the LRS3 dataset."
rakamlar:
  - etiket: "Parameters"
    deger: "7 billion"
  - etiket: "Dataset duration"
    deger: "433 hours"
  - etiket: "Error rate"
    deger: "19.4%"
  - etiket: "WildVSR error rate"
    deger: "39.9%"
kaynakIzi: "v1.rnTuhqQngTlKFbKg.8NakmhUDODLrHscC9JRpCH/8xUdpTdx0DKQ+gs0Dzvm8eLJkNa9oMWeGAgVRgt8n1zostYXR0cCKYF9egRZU3DZfBWz8TFGFnWoDQZZnytpHa/2Z2+iVF74j3wZym1QIdN6U2il8tH72U/LXb5hVMScZaHsU9bTavnx+0zVcfLRBQNgtWbxnxe9lO2nhC8zjPrCR"
kaynakAdlari:
  - ad: "DonanımHaber"
    url: "https://www.donanimhaber.com/yapay-zeka-destekli-dudak-okuma-teknolojisinde-yeni-bir-rekor--213540"
haberDegeri: 78
featured: false
breaking: false
draft: false
---

Researchers at KAIST in South Korea have achieved a significant breakthrough in artificial intelligence-supported lip-reading technology. By developing a diffusion-based model to overcome the viseme similarity problem inherent in traditional systems, the team successfully reduced error rates. Lip-reading technologies have long faced the challenge of distinct speech sounds appearing visually similar. While English contains around 40 to 44 phonemes, they correspond to only 10 to 15 visually distinguishable viseme groups, making it difficult to understand speech through mouth movements alone.

Traditional systems utilizing autoregressive decoding often suffer from accumulated errors throughout sentences. The new DLLM-VSR system developed by KAIST eliminates this limitation by evaluating the entire video sequence at once. The system identifies high-confidence words, temporarily leaves uncertain positions blank, and then fills in missing parts by analyzing semantic relationships. Researchers combined visual encoders with the 7-billion-parameter diffusion-based large language model called Dream-7B.

Evaluations on the LRS3 dataset containing 433 hours of labeled TED and TEDx videos showed that while a comparable traditional system recorded a 24.9 percent word error rate, the diffusion-based approach lowered this to 21.9 percent. Using a stronger visual encoder further reduced the error rate to 19.4 percent. However, factors such as poor lighting and unfavorable camera angles limit real-world performance, with the error rate rising to 39.9 percent on the more challenging WildVSR dataset. High processing power requirements and privacy risks regarding unauthorized resolution of private conversations also pose notable concerns.
