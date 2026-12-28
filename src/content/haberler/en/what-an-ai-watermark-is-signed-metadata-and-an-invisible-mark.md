---
date: 2026-12-28T08:00:00+03:00
yaziTuru: referans
lang: en
esId: "yapay-zeka-filigrani-nedir-imzali-meta-veri"
kjede: {"runder":{},"kontrollert":152,"hentet":0}
uretim: yazi-isleri
title: "What an AI watermark is: signed metadata and an invisible mark"
description: "The EU's code of practice calls for at least two layers of marking on AI output; for plain text a watermark alone is enough, though the code accepts that this watermark may be less reliable."
category: perspektif
why_matters: "Under a provision that has applied in the EU since 2 August 2026, AI output must be marked in a machine-readable format and be detectable as artificially generated. Knowing what each layer carries also shows how much a detection result can say."
key_points:
  - "The EU code of practice, published in June 2026, calls for AI output to be marked with at least two machine-readable layers: digitally signed metadata and an imperceptible watermark."
  - "Because plain text cannot carry metadata, a watermark alone is considered sufficient there; text longer than 200 tokens (the units into which a language model splits text) must still be watermarked."
  - "Fines for breaching the AI Act's transparency obligations can reach 15 million euros or 3% of total worldwide turnover for the preceding financial year."
  - "In a peer-reviewed paper published in 2023, the AUC of watermark detection falls from 0.998 to 0.954 when 30% of the tokens are changed."
---

An artificial intelligence (AI) watermark is a marker embedded in generated content in a way that people cannot perceive and that can still be read back after the content has been altered. The European Union (EU) wants providers to mark what their systems generate, so that an image or a text made with AI can be recognised as such. Its Code of Practice on Transparency of AI-Generated Content, published in June 2026, calls for at least two layers: digitally signed metadata and an imperceptible watermark. Plain text cannot carry metadata, so there a watermark alone is considered sufficient, but the code accepts that this watermark may be less reliable.

## What does the law require?

The [AI Act](/en/news/eu-ai-act-risk-classes-and-the-obligations-each-tier-carries/) requires providers of AI systems that generate audio, images, video or text to make sure the output is marked in a machine-readable format and can be detected as artificially generated. According to the European Commission's FAQ page, this transparency provision has applied since 2 August 2026. Systems placed on the market before that date were given a grace period for the marking and detection obligation only, and their providers have to comply with it from 2 December 2026.

Independent experts drew up the code of practice, which describes how to comply with this provision, in a process run by the AI Office. Joining the code is voluntary, the Commission says, while the transparency requirements are legal obligations. The Commission and the AI Board have also confirmed the code as an adequate voluntary tool for demonstrating compliance. Fines for breaching the transparency obligations can reach 15 million euros or 3% of total worldwide turnover for the preceding financial year, according to the same Commission FAQ page.

## Which layers mark the content?

First comes metadata, a descriptive record that travels with the content of a file. Under the code, all recorded information is digitally signed and, on systems where time information is available, time-stamped. The signature is applied in a way that makes tampering with the record evident.

A second layer, the imperceptible watermark, complements the signed metadata. The US National Institute of Standards and Technology (NIST), in a document on synthetic content dated November 2024, describes digital watermarking as embedding information into an image, text, audio or video in order to make it difficult to remove.

There is also an optional third layer: fingerprinting, or keeping a log of the generated content. Providers that sign the code may apply it as an additional measure, but the code does not consider relying on fingerprinting or logging alone sufficient to meet the Act's quality requirements.

## Why is one layer not enough?

According to the code's recitals, in most cases, and especially for content that can spread online, no single marking technique meets the Act's four requirements of effectiveness, interoperability, robustness and reliability. The NIST document reaches the same point: none of the techniques offers a comprehensive solution on its own, it says, and their value depends on the use case and on how they are implemented.

NIST uses an image to explain how the layers complement each other. Metadata recorded in a file can be stripped altogether, the document says, and often is when files are shared, for example on social media platforms. It may therefore be useful to embed in the image a robust, covert watermark that is unlikely to be stripped as the image moves between platforms, and to attach signed metadata that gives further information to those who can access it.

Free-form text does not allow this pairing. The code's glossary defines it as a raw sequence of characters with no surrounding structure, schema or container format. Since such text cannot carry metadata, the code considers a single layer, the watermark, sufficient to comply with the Act. Free-form text longer than 200 tokens (the units into which a language model splits text) must still be watermarked, and the code notes that this watermark may be less reliable than one in very long text. In the glossary, text below 200 tokens counts as very short text.

## How does a text watermark work?

Most text watermarks, according to NIST, slightly shift the probabilities with which a model picks its next token, depending on several preceding words. A text watermark is described in a peer-reviewed paper published at the International Conference on Machine Learning (ICML) in 2023. Its authors report that the watermark makes synthetic text detectable from a span of as few as 25 tokens. In a simple calculation for the strictest form of the watermark, they also report that any watermarked sequence of 16 or more tokens will be detected. In the experiments, 98.4% of the texts generated with random sampling were caught at the chosen detection threshold.

![Table: The code's text threshold and two token lengths from the paper: Tokens: EU code: watermark required: 200, Paper: shortest detection: 25, Paper: strict watermark: 16.](/grafik/yapay-zeka-filigrani-nedir-imzali-meta-veri/graf-3.svg)
*Number of tokens, threshold or shortest detectable span. Source: European Commission (AI Office), Code of Practice on Transparency of AI-Generated Content, Proceedings of the 40th International Conference on Machine Learning (ICML 2023), PMLR 202.*

Changes to the text weaken the watermark, and the paper also measures by how much. Detection success is expressed as AUC, a measure that takes values between zero and one; for text that has not been attacked it is 0.998. When 30% of the tokens in the text are changed, AUC falls to 0.954, and when 50% are changed it falls to 0.838. According to the authors, marked weakening appears only once the changes reach 30%.

![Column chart: Watermark detection weakens as more tokens are changed: AUC: Unattacked: 0.998, 30% changed: 0.954, 50% changed: 0.838.](/grafik/yapay-zeka-filigrani-nedir-imzali-meta-veri/graf-4.svg)
*Detection success by share of tokens changed, AUC. Source: Proceedings of the 40th International Conference on Machine Learning (ICML 2023), PMLR 202.*

NIST draws a more general limit for [how well a text watermark withstands later edits](/en/news/openai-s-text-watermark-technology-struggles-against-simple-text-edits/): according to its document, multiple theoretical results show that any text watermarking scheme can, in principle, be defeated by deliberate modifications.

## What does detection rely on?

A mark is meaningful only if it can be read, and under the code the providers that sign it will offer their detection solution free of charge. Access to detection tools for free-form text watermarks may be restricted to the extent that those tools are less reliable and less robust.

Detection results, under the code, will also indicate whether they rest on a metadata marking, a watermark, forensic detection or another technique, to the extent technically feasible. Forensic detection looks for traces in the content itself without searching for a mark; when the code was published, such methods were not deemed mature enough to meet the Act's quality requirements. Signatories will put in place an interoperability solution for their detection tools by 2 February 2027.

One more distinction appears on the Commission's FAQ page. Those who use an AI system in their professional activity and publish deepfake content cannot simply rely on the machine-readable mark embedded by the provider to fulfil their own disclosure obligations.

## What it shows, and what it does not

Marking can show that content was generated with AI as long as the provider applied the mark and the mark has not been removed. The absence of a mark does not mean that a person made the content: metadata can be stripped when a file is shared, a text watermark weakens with edits, and when the code was published, detection methods that work without a mark were not considered mature enough.

Figures in the paper are results for a single method, measured with a particular model under particular attack conditions, and they cannot be carried over as they stand to other watermarks or other models. The code of practice, for its part, is a voluntary text that describes how to comply with the Act; it does not show which providers have signed it or how the detection tools work in practice.

## Sources

- [European Commission: Code of Practice on Transparency of AI-Generated Content, final text, June 2026](https://ec.europa.eu/newsroom/dae/redirection/document/129555)
- [European Commission: policy page on the code of practice](https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content)
- [European Commission: AI Act transparency obligations, frequently asked questions](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act)
- [NIST: Reducing risks posed by synthetic content, technical approaches to digital content transparency, November 2024](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-4.pdf)
- [Peer-reviewed paper published at ICML in 2023: a watermark for language model text](https://proceedings.mlr.press/v202/kirchenbauer23a/kirchenbauer23a.pdf)
