---
lang: en
title: "Perplexity improves agent task efficiency by pairing strong and cheap models"
description: "Perplexity demonstrated that a strong AI model delegating subtasks to a cheaper model outperforms automatic routing systems in agent-based tasks."
category: yapay-zeka
date: 2026-12-15T11:50:54.824Z
esId: "perplexity-guclu-ve-ekonomik-modelleri-birlestirerek-verimliligi"
bolge: "Global"
perspektif: "This method allows companies to maintain high performance while significantly reducing operational costs, making AI applications more sustainable and accessible."
why_matters: "This development proves that performance can be maintained while lowering AI costs, helping companies build more efficient and sustainable systems."
key_points:
  - "Strategic model pairing reduced costs by nearly half"
  - "The paired approach outperformed dedicated automatic routers"
  - "Hierarchy and model selection are critical for agent success"
rakamlar:
  - etiket: "Success rate"
    deger: "53.1%"
  - etiket: "Cost per task"
    deger: "$3.32"
  - etiket: "Tasks tested"
    deger: "158"
kaynakIzi: "v1.gnJJ3AiD3Wmwm1Z5.cXw8soHmTslxvOQBJhT3bQQwYv1hrrCfnIIVVxenhs0AKTfMyldXIi8T5Ms4e5ufXN2KkCo3B7H8RrFkeNBECBl+K+dwk75VH8iXPGEXjB612Ptjm8xwFZ9dsQkxB33+2w2o17NmkmVsaJTD9RC8cR5wVf9fSfiYBnOnOT6gVwZNXeTLncter1QUeOJxYWN/cydNWjrZH1+kScUGJ/1Ql/f3yKBGrhDUMg=="
kaynakAdlari:
  - ad: "The Decoder"
    url: "https://the-decoder.com/perplexity-says-pairing-a-strong-ai-with-a-cheap-one-beats-automatic-model-routers-on-agent-tasks/"
haberDegeri: 59
featured: false
breaking: false
draft: false
---

Perplexity has demonstrated a new method for improving efficiency in AI agent tasks by pairing a powerful primary model with a more cost-effective secondary model. This approach, which involves delegating subtasks to a cheaper model, consistently outperformed existing automatic routing systems in recent tests. For developers and companies looking to scale AI applications while managing operational costs, this finding offers an optimization strategy.

In the evaluation, the team used Gemini 4 Neon as the primary model, delegating subtasks to Deepseek V4.1-Flash. Across a set of 158 tasks, this specific pairing achieved a 53.1 percent success rate at a cost of $3.32 per task. To put these figures into perspective, the study compared this performance against established routing tools. OpenRouter’s Auto Router, utilizing the same models, achieved a 41.4 percent success rate while costing $7.06 per task. Similarly, TypeSafe’s Jev Router managed a 40.9 percent success rate with a cost of $6.94.

When Gemini 4 Neon was used alone, it achieved a 53 percent success rate, but the cost was $6.32, nearly double the cost of the paired approach. This demonstrates that strategic model pairing can maintain high performance while significantly reducing expenses. The research also showed the role of hierarchy in agent design. When the roles were swapped—making the cheaper model the primary leader—the success rate dropped significantly to 33.5 percent.

This indicates that the architecture of AI agent teams requires careful planning. While some industry players, such as Anthropic, advise using a single primary agent, these results suggest that multi-model structures can offer substantial benefits when configured correctly. The company has been active in this space since November, offering an API product called Orchestrator that connects to models from various providers, further emphasizing the industry's shift toward more sophisticated model orchestration.
