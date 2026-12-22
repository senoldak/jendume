---
lang: en
title: "Heart ultrasound AI models overestimate pumping in low measurements"
description: "Researchers at Rice University and Houston Methodist found that two AI models tended to overestimate heart pumping when reference measurements were low."
category: bilim
date: 2026-12-22T03:51:10.132Z
esId: "kalp-ultrasonu-inceleyen-yapay-zeka-modelleri-dusuk-olcumlerde"
bolge: "USA"
perspektif: "The tendency of AI models to miscalculate critical health scans shows the need for careful evaluation and screening mechanisms before deployment in clinical settings."
why_matters: "Understanding the limitations of medical AI in diagnostic scans is essential for ensuring patient safety and improving clinical reliability."
key_points:
  - "Two AI models overestimated heart pumping at low reference values"
  - "The study analyzed 4010 ultrasound videos from 1208 patients"
  - "A screening filter reduced error for one model but left the other unchanged"
rakamlar:
  - etiket: "Ultrasound videos"
    deger: "4,010"
  - etiket: "Patients"
    deger: "1,208"
kaynakIzi: "v1.xktgTf9xqrUAsKvi.94+G1pvYC+dYZoUkUa0JHZUKg7+hMLD17v40c+RoeVK5DPB846mu9dwgPSLzZ/D4Mv8HVdpjeS/XCeUQEyUZtG2TZ1QY/UiAecWE9JpUmzunMHrh8tmj3d6r/WBMmEUYef4JyTC6+U2VTJ/1Izj+fcgee+T+"
kaynakAdlari:
  - ad: "Unite.AI"
    url: "https://www.unite.ai/when-ai-should-hold-back-a-heart-ultrasound-reading/"
haberDegeri: 66
featured: false
breaking: false
draft: false
---

Researchers at Rice University and Houston Methodist evaluated how well artificial intelligence models analyze heart ultrasound scans. The study revealed that two distinct AI models tended to overestimate how well the heart pumped blood when reference measurements were low. Published in JACC: Advances, the research showed that both models also struggled with contrast-enhanced scans and ultrasound clips that provided poor views of the heart.

The research team examined retrospective ultrasound data from a single hospital to test the software. Using models named EchoNet and PanEcho, they analyzed thousands of videos showing the heart's main pumping chamber. The findings indicated that both systems shared a weakness, overestimating ejection fraction at lower reference values and struggling with ambiguous visual angles where the left ventricle was difficult to spot.

To address this issue, the team tested a separate screening tool designed to flag scans likely to produce large errors and withhold automated readings. When this filter was applied, one model showed a reduced average error rate, while the other model's average error remained essentially unchanged. Researchers noted that an average accuracy score across thousands of scans can mask unreliability in specific types of difficult images.

The study shows that medical AI tools require thorough evaluation beyond broad accuracy metrics. Although the research did not measure direct clinical decisions or patient outcomes, it demonstrates why healthcare providers must carefully assess how automated systems handle ambiguous or low-quality diagnostic images before adopting them into routine care.
