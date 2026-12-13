---
lang: en
title: "Cloudflare launches Clef 2 open weight decision model"
description: "Cloudflare releases Clef 2, the second generation of its open weight decision model on Workers AI."
category: teknoloji
date: 2026-12-13T03:50:53.661Z
esId: "cloudflare-yeni-karar-modeli-clef-2-surumunu-yayinladi"
bolge: "Global"
perspektif: "This new decision model returns probabilities instead of generated text, offering developers structured and typed answers for automated workflows."
why_matters: "By bypassing text generation in favor of direct probability scoring, decision models provide faster and more structured integration for automated code execution."
key_points:
  - "Clef 2 launched as an open weight decision model on Workers AI"
  - "Supports up to 32 images per request"
  - "Input pricing set at 0.24 dollars per million tokens"
rakamlar:
  - etiket: "Parameters"
    deger: "57B"
  - etiket: "Input price"
    deger: "$0.24"
  - etiket: "Image limit"
    deger: "32"
kaynakIzi: "v1.3d9xTYzv3sQ4qkao.3XSRmSDxIwPLMyXICSsi0nCtwgX6K7UwO4ll/CRJ3fZ0hrZny2tHWTSh0O5E9xsExMTNNC2jIAfcI7NUkMNm8YEOqiByN1QbNQ2eRUsuJ+GK2r12L3mlBWwKSLidljO6sxaWQyCawisepvMIHYlPxuxWNvB1ryM5ZKsc0bX5wW4ZWjhV"
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/12/cloudflare-clef-2-decision-model-workers-ai/"
haberDegeri: 60
featured: false
breaking: false
draft: false
---

Cloudflare has officially released Clef 2, marking the second generation of its open weight decision models. The new system is now live on Workers AI and is distributed under the Apache 2.0 license with model weights hosted on Hugging Face. Developers can integrate the model to receive typed answers that their underlying code can directly branch on.

Unlike traditional generative models that produce natural language text, this multimodal decision model scores allowed options for every question in a single pass. Built on a Qwen4 mixture-of-experts backbone, the architecture handles up to thirty-two images per request, significantly expanding visual input capabilities compared to its predecessor.

In benchmark evaluations reported by the platform, the model leads in nine out of twelve decision tasks, performing strongly in classification and reasoning tests. However, it trails competitors in a few specific retrieval and appliance tasks, and carries a higher input token price than some alternative models.

Performance speeds have also improved, with typical request latencies dropping to around one hundred milliseconds. Long-input latency saw notable reductions, achieving up to a 2.7x speedup in specific testing scenarios. Output tokens remain free while input pricing is set per million tokens.

Deployment is supported natively on the platform or via self-hosting using the provided open weights on Hugging Face. Migration from the previous version requires minimal code updates, enabling faster adoption for developers building automated decision systems.
