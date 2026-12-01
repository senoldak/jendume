---
date: 2026-12-03T08:00:00+03:00
yaziTuru: referans
lang: en
esId: "olcekleme-yasalari-nedir"
kjede: {"runder":{"grafik":1,"redaksiyon":2},"kontrollert":169,"hentet":0}
uretim: yazi-isleri
title: "Scaling laws: how model size, data and compute shape loss"
description: "The loss of language models follows a power law in model size, data and compute, according to a preprint from January 2020. Its rule for splitting a compute budget was revised in March 2022, after tests on over 400 models."
category: yapay-zeka
why_matters: "Scaling laws decide how a fixed training budget is split between a bigger model and more training text. Three preprints, from January 2020, March 2022 and April 2024, gave different answers to that question, and the answer changes what a well-trained model looks like."
key_points:
  - "In the paper from January 2020, doubling the number of parameters multiplies the loss by about 0.95. As the second paper later summarised that earlier rule, a 10 times larger compute budget calls for a 5.5 times larger model but only 1.8 times more data."
  - "Chinchilla, the 70 billion parameter model trained for the paper from March 2022, reached 67.6% accuracy on the MMLU benchmark, against 60.0% for Gopher, a gap of 7.6 points."
  - "Published in April 2024, the replication reports a confidence interval about 50 times wider than the one in the paper from March 2022."
---

Making a language model bigger, giving it more text or spending more computing power on its training all lower its error, but slowly and by a fixed rule. According to a paper published in January 2020, doubling the number of parameters multiplies the loss by about 0.95. A second paper, from March 2022, reported that model size and training data should grow at the same pace. A replication attempt, published in April 2024, questioned one of the estimates behind that result.

All three papers are available as arXiv versions, and an arXiv preprint has not been peer reviewed. The findings below belong to their authors.

## What does a scaling law measure?

Every scaling law is built on one quantity, loss: a number that says how badly a model predicts the next token, the small piece of text a language model reads and writes. Lower is better. The authors of the first paper, researchers at OpenAI and Johns Hopkins University, summed up their result in one sentence: “The loss scales as a power-law with model size, dataset size, and the amount of compute used for training, with some trends spanning more than seven orders of magnitude.”

In a power law, each multiplication of the input buys the same fraction of improvement; it does not buy a fixed amount. The paper gives three exponents: 0.076 for the number of parameters, 0.095 for the size of the training data and 0.050 for compute. The 0.95 factor comes from the first of these, the exponent for parameters, and it applies again with each further doubling of model size. The models in that study ranged from 768 parameters to 1.5 billion, not counting the embedding layer.

## How the first paper split the budget

For a fixed compute budget, the first paper found that the best model size grows with compute to the power 0.73, and the data needed grows only to the power 0.27. Its authors put it this way: “Larger models are significantly more sample-efficient, such that optimally compute-efficient training involves training very large models on a relatively modest amount of data and stopping significantly before convergence.”

That paper also reports a rule for overfitting, the point where a model memorises its training text instead of learning from it: every time model size grows 8 times, data needs to grow only about 5 times to avoid it. As the second paper summarised it in March 2022, the first paper's rule for splitting compute meant that with 10 times more compute, the model should grow 5.5 times and the training data only 1.8 times.

## Why the second paper grew model and data together

Researchers at DeepMind set out to “investigate the optimal model size and number of tokens for training a transformer language model under a given compute budget.” They trained over 400 language models, from 70 million to over 16 billion parameters, and estimated the answer with three separate methods.

| Method | Model size exponent | Data exponent |
|---|---|---|
| First paper | 0.73 | 0.27 |
| Minimum over training curves | 0.5 | 0.5 |
| IsoFLOP profiles | 0.49 | 0.51 |
| Parametric fit of the loss | 0.46 | 0.54 |

*How fast the optimal model size and number of training tokens grow with compute, as exponents. Source: arXiv preprint, March 2022.*

All three methods land near one half for both quantities. In the words of the paper: “for every doubling of model size the number of training tokens should also be doubled.”

![Dot chart: In the second paper, the data exponent overtook the model exponent: Data exponent: First paper: 0.27, IsoFLOP: 0.51; Model exponent: First paper: 0.73, IsoFLOP: 0.49.](/grafik/olcekleme-yasalari-nedir/graf-4.svg)
*Growth exponent of compute-optimal model size and token count as the compute budget rises. Source: arXiv (Training Compute-Optimal Large Language Models, 2203.15556v1).*

From the first of those methods, the authors projected the data needs of compute-optimal models at several sizes, one of them 1 trillion parameters. They conclude that a model with 1 trillion parameters is unlikely to be the optimal choice unless the compute budget is over 250 times what was used to train Gopher, an earlier model with 280 billion parameters. For the compute budget of Gopher itself, they estimated that the optimal model should be 4 times smaller and trained on 4 times more tokens, somewhere between 40 billion and 70 billion parameters. Chinchilla, with 70 billion parameters, was built to that plan.

On the MMLU benchmark, [a fixed set of test questions](/en/news/uk-ai-security-institute-questions-the-reliability-of-ai-safety-tests/) on which models are compared, Chinchilla scored an average accuracy of 67.6% and the 280 billion parameter Gopher 60.0%, a gap of 7.6 points.

![Bar chart: The smaller Chinchilla scored higher than Gopher on MMLU: MMLU accuracy: Gopher: 60.0%, Chinchilla: 67.6%.](/grafik/olcekleme-yasalari-nedir/graf-5.svg)
*MMLU average accuracy, per cent. Source: arXiv (Training Compute-Optimal Large Language Models, 2203.15556v1).*

## Why were models trained on so little data?

According to the authors of the second paper, published in March 2022, large models had been built under the earlier rule: “We find that current large language models are significantly undertrained, a consequence of the recent focus on scaling language models whilst keeping the amount of training data constant.”

## What the replication found in April 2024

Researchers at Epoch AI tried to reproduce the third method of the second paper, the formula that models loss directly from model size and data. To do so, they extracted data points from a figure in that paper and fitted the formula again. Their summary: “We find that the reported estimates are inconsistent with their first two estimation methods, fail at fitting the extracted data, and report implausibly narrow confidence intervals”.

| Coefficient | March 2022 | April 2024 |
|---|---|---|
| Model term exponent (α) | 0.3392 | 0.3478 |
| Data term exponent (β) | 0.2849 | 0.3658 |

*Exponents of the loss formula. Source: arXiv preprint, April 2024.*

![Dumbbell chart: The data-term exponent changed most in the replication: March 2022: Model-term exponent: 0.3392, Data-term exponent: 0.2849, Model growth exponent: 0.4540; April 2024: Model-term exponent: 0.3478, Data-term exponent: 0.3658, Model growth exponent: 0.5126.](/grafik/olcekleme-yasalari-nedir/graf-6.svg)
*Coefficients of the parametric loss model. Source: arXiv (Chinchilla Scaling: A replication attempt, 2404.10102v2).*

The second paper published the formula in rounded form, with a model term exponent of 0.34 and a data term exponent of 0.28. According to the replication from April 2024, using 0.28 introduces a bias of about 13% for a typical dataset size. Its authors also report that their own fit gives lower loss for 90% of all observations, and that 98% of their fitting errors are smaller than the median error of the original estimate.

For the share of compute that should go to model size, a third exponent that the second paper calls a, the replication arrives at 0.5126 rather than 0.454. The second paper gave a confidence interval of 0.454 to 0.455 for it, whereas the replication estimates a standard error of 0.018 and an interval about 50 times wider. An interval as narrow as the original would need far more experiments than the original authors likely ran, the replication authors wrote in April 2024.

The fits also disagree on the number of training tokens per parameter. According to the replication from April 2024, the rule derived from the published parameters does not match the ratio actually used to train Chinchilla, while its own fit does.

## What it shows, and what it does not

Scaling laws describe how loss, an average prediction error on text, changes with model size, data and compute within the range the authors tested. These fits to experiments are not laws of nature, and the largest model sizes in this article are projections from them.

Loss is also not the same as usefulness, and the MMLU comparison is only one benchmark result, reported by the authors of the paper from March 2022. Published in April 2024, the replication does not train new models; it works with data extracted from a figure and checks only one of three methods. None of the three papers says [what a given model will be able to do](/en/news/ai-hallucination-what-it-is-and-how-researchers-measure-it/).

## Sources

- [arXiv: Scaling Laws for Neural Language Models, preprint, January 2020](https://arxiv.org/abs/2001.08361)
- [arXiv: Training Compute-Optimal Large Language Models, preprint, March 2022](https://arxiv.org/abs/2203.15556)
- [arXiv: Chinchilla Scaling: A replication attempt, preprint, April 2024](https://arxiv.org/abs/2404.10102)
