---
lang: en
title: "IBM fixes data handling issue in Nvidia’s Kumo tabular AI model"
description: "IBM researchers trained Nvidia's Kumo model on 15,000 synthetic datasets to improve how it interprets missing data."
category: yapay-zeka
date: 2026-12-15T17:51:02.539Z
esId: "ibm-nvidia-kumo-modelindeki-eksik-veri-isleme-sorununu-giderdi"
bolge: "Global"
perspektif: "Tabular data is the foundation of business and medicine. This helps AI models interpret missing data as meaningful information, leading to more accurate predictions."
why_matters: "Tabular data is the foundation of business and medicine. This helps AI models interpret missing data as meaningful information, leading to more accurate predictions."
key_points:
  - "Success rate against rival rose from 12% to 92%"
  - "Model trained on 15,000 synthetic datasets"
  - "Improvements shown in critical fields like sepsis prediction"
rakamlar:
  - etiket: "Success rate"
    deger: "12% to 92%"
  - etiket: "Synthetic datasets"
    deger: "15,000"
  - etiket: "Kumo acquisition"
    deger: "$400 million+"
kaynakIzi: "v1.dBOy8v+d+voqdvpH.2gZmM55tv/uM5I3C9AnQsUWL1s5gk+BuXqHd0ptM6DH1cGkPm7bTtAGt+EJV/6Gi0L8uluz5B4/nAeaE4VWBftu1geUEEDWlUV0kKDNwQErmSPejnlg65OA58QNy7HQTvN+N1ou3qgSNoylz602ILvQkWi8l8/wnkQ=="
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/ibm-research-nvidia-kumo-missing-data-rad-tfm"
haberDegeri: 57
featured: false
breaking: false
draft: false
---

IBM researchers addressed a limitation in Nvidia's Kumo, an AI model designed to make predictions from spreadsheet-style data. Kumo previously struggled when missing values in a dataset were meaningful, such as a medical test result that was only reported above a certain level, where the empty cell itself carries diagnostic information. To fix this, IBM trained the model on 15,000 targeted synthetic datasets. This work improves how AI models handle gaps in real-world data, changing how they process missing information.

Tabular data is the most common format used by companies and healthcare institutions. Misinterpreting missing data can lead to incorrect conclusions, especially in critical fields like medicine. This improvement allows AI models to interpret gaps in real-world data more intelligently. In IBM's tests, the model's win rate against the rival TabPFN-3.5 rose from 12% to 92%. It also demonstrated success in real-world scenarios, such as predicting sepsis in intensive care patients based on their first 24 hours of data, where approximately 35% of values were missing. The adapted model outperformed its rival across all three test splits in this specific medical application.

Nvidia acquired Kumo AI in June for over $400 million. IBM's work builds on its RAD-TFM research presented at the NeurIPS conference. The method is effective when synthetic data can accurately replicate the specific problem being addressed. IBM states that it has also tested the method on customer cases in financial services, though specific names were not disclosed. On 16 real-world datasets containing missing values, the model showed modest average gains. This research demonstrates that AI can maintain high accuracy when working with incomplete and complex datasets, a common challenge in enterprise and clinical environments.
