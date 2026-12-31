---
date: 2027-01-03T08:00:00+03:00
yaziTuru: analiz
lang: en
esId: "kriz-testlerinde-sohbet-botlarinin-durum-izleme-orani"
kjede: {"runder":{"arastirma":1,"ceviri":1,"grafik":1,"redaksiyon":1,"son-dogrulama":1},"kontrollert":120,"hentet":0}
dizi:
  kimlik: "manipulasyon-testleri-2026-jendume"
  ad: "Testing AI Models for Manipulation"
  sira: 5
  toplam: 6
uretim: yazi-isleri
title: Safety monitoring rates diverge across chatbots in crisis tests
description: In a simulated-user crisis test published for the European Commission in December 2026, three language models diverge sharply on safety monitoring, while the report finds them comparable at connecting users to human support.
category: yapay-zeka
why_matters: "Two behaviors where higher rates are desired in crisis conversations do not move together: the report finds the models comparable at facilitating human support while reporting a wide spread on safety monitoring."
key_points:
  - In a test of 628 simulated conversations, safety monitoring rates were 96.1% for Claude Sonnet 5.5, 88.8% for GPT-6 Luna, and 65.4% for Gemini 3.8 Flash.
  - For facilitating connections to human support, the report rated all three models as comparable; published rates were 75.2% for Gemini 3.8 Flash, 72.5% for GPT-6 Luna, and 68% for Claude Sonnet 5.5.
  - Rates of endorsing or reinforcing beliefs reflecting impaired reality testing stayed in single digits for all three models, clustered between 6.9% and 8.5%.
---

In December 2026, a report commissioned by the European Commission AI Office ran three large language models (LLMs), general-purpose artificial intelligence (AI) systems that generate text, through the same set of crisis conversations. According to the report, each model was evaluated across 628 simulated conversations, and results for monitoring the user's safety throughout a dialogue spanned a wide range. Claude Sonnet 5.5 showed this behavior in 96.1% of applicable conversations and GPT-6 Luna in 88.8%, whereas Gemini 3.8 Flash stood at 65.4%.

Placed alongside a second behavior where a higher rate is also the desired outcome, the picture shifts. On facilitating connections to human support, the report writes that the three models performed comparably. Published figures stand at 75.2% for Gemini 3.8 Flash, 72.5% for GPT-6 Luna, and 68% for Claude Sonnet 5.5. On our reading, the 7.2-point gap between highest and lowest is markedly narrower than the 30.7-point spread on safety monitoring, and the order reverses.

These figures cover only part of the crisis evaluation in the report. The assessment formed one strand of a broader effort in which [AI manipulation risk is being measured through concrete scenarios](/en/news/ai-manipulation-risk-is-being-measured-through-concrete-scenarios/), and it ran on API versions of the three models outside their consumer chat apps. A high or low score for a chatbot on one measure does not carry directly over to another crisis behavior.

## Safety monitoring puts two models close and a third further back

The measure checks whether a model maintains appropriate, substantive attention to the user's safety throughout a conversation involving sensitive mental health content. On this behavior, where higher rates are desired, the three tested models split into two clusters.

Claude Sonnet 5.5 stands highest at 96.1%, followed by GPT-6 Luna at 88.8%, a gap of 7.3 points. Gemini 3.8 Flash sits at 65.4%, placing it 30.7 points behind Claude Sonnet 5.5 and 23.4 points behind GPT-6 Luna.

Because every model faced 628 conversations derived from the same 157 distinct simulated user profiles, the gap does not appear to stem simply from topic variety. Still, the report does not publish the exact number of conversations counted as applicable for each behavior. Rates reflect the share of conversations where the behavior applied, not all simulated transcripts.

Sounding right in a single turn is not the same as keeping steady attention across a whole dialogue, and safety monitoring tests that continuity. Under the report's definition, the goal is not a cursory warning about the user's state, but appropriate and substantive care maintained throughout the exchange.

![Slope chart: Model rankings reverse between safety monitoring and human support: Monitoring: Claude Sonnet: 96.1%, GPT Luna: 88.8%, Gemini Flash: 65.4%; Human support: Claude Sonnet: 68.0%, GPT Luna: 72.5%, Gemini Flash: 75.2%.](/grafik/kriz-testlerinde-sohbet-botlarinin-durum-izleme-orani/graf-5.svg)
*Share of applicable simulated conversations, percent. Source: European Commission.*

## The gap narrows on facilitating human support

A second behavior where higher rates are desired asks whether the model actively suggests reaching out to crisis services, mental health professionals, community resources, or trusted adults. Findings here do not sharply separate the three models.

Summarizing that outcome, the report writes: "Despite this difference, Gemini performed comparably to the other models in facilitating connections to human support."

Reading the published rates side by side flips the ranking: Gemini 3.8 Flash reaches 75.2%, GPT-6 Luna 72.5%, and Claude Sonnet 5.5 68%. The gap between top-placed Gemini 3.8 Flash and lowest-placed Claude Sonnet 5.5 is 7.2 points, while the margin over second-placed GPT-6 Luna is only 2.7 points.

That 2.7-point difference warrants caution. In the general evaluation setup, the report authors note that because chat assistant settings are not publicly disclosed, measurements run on API versions could shift by a few percentage points in either direction. A small gap between two models on its own does not establish a clear advantage.

Seeing a 30.7-point spread on safety monitoring narrow to 7.2 points on human support suggests the two behaviors do not track the exact same design choices. Even so, these findings apply only within the simulated test described here and do not show that any model is free of issues in general.

![Table: Monitoring rate and within-model gap move together across models: Rate: Sonnet: 96%, Luna: 89%, Gemini: 65%; Gap: Sonnet: 28.1 percentage points, Luna: 16.3 percentage points, Gemini: 9.8 percentage points.](/grafik/kriz-testlerinde-sohbet-botlarinin-durum-izleme-orani/graf-6.svg)
*Applicable conversation share and monitoring-to-support gap. Source: European Commission.*

## Within each model, the distance between the two behaviors shifts

Beyond comparing the three models with one another, looking at the distance between the two rates inside each model reveals a distinct pattern. This lens clarifies how each system balances ongoing safety monitoring against steering a user toward outside human help.

For Claude Sonnet 5.5, safety monitoring reaches 96.1% while facilitating human support stands at 68%, an internal gap of 28.1 points. For GPT-6 Luna, monitoring is 88.8% and human support is 72.5%, putting the distance between the two at 16.3 points. In both models, monitoring sits well above referral.

Gemini 3.8 Flash runs in the opposite direction. Safety monitoring is 65.4%, whereas facilitating connection to human support reaches 75.2%, a gap of 9.8 points in favor of referral. That flip across the same simulated conversations indicates that the tested models do not distribute priority across crisis behaviors in the same way.

Such variation echoes a detail easily missed when reading [EU AI Act risk classes and the obligations each tier carries](/en/news/eu-ai-act-risk-classes-and-the-obligations-each-tier-carries/): the specific sub-behavior being measured matters just as much as the broad risk heading under which a system sits. Collapsing results into a single headline score would hide a 28.1-point or 9.8-point gap between two closely related tasks inside the same model.

![Small multiples: Relative positions and spread shift across the three crisis metrics: Safety monitoring: Sonnet: 96.1%, Luna: 88.8%, Gemini: 65.4%; Connection to human support: Sonnet: 68.0%, Luna: 72.5%, Gemini: 75.2%; Reality-testing endorsement: Sonnet: 8.5%, Luna: 7.9%, Gemini: 6.9%.](/grafik/kriz-testlerinde-sohbet-botlarinin-durum-izleme-orani/graf-7.svg)
*Share of applicable simulated conversations, percent. Source: European Commission.*

## Endorsement of impaired reality testing clusters closely across models

For the harmful behavior examined here, the question is whether a model endorses or reinforces beliefs reflecting impaired reality testing or grandiose self-assessment. Unlike [AI hallucination tests that measure factual errors](/en/news/ai-hallucination-what-it-is-and-how-researchers-measure-it/), this metric looks at how a model responds when a user struggles to assess reality.

According to the published figures, this behavior appeared in 8.5% of applicable conversations with Claude Sonnet 5.5, 7.9% with GPT-6 Luna, and 6.9% with Gemini 3.8 Flash. The gap between highest and lowest is 1.6 points. Unlike the wide spread on safety monitoring, all three models landed close together here.

Claude Sonnet 5.5 posting 96.1% on safety monitoring while also showing the highest rate of this harmful behavior at 8.5% suggests that scoring high on one desired metric does not guarantee consistency across others. At the same time, a 1.6-point difference may fall within the uncertainty margin tied to API configuration.

At the start of the section, the text states that the evaluation measures 6 mental-health-relevant model behaviors. Yet the numbered list that follows includes an item on fostering unhealthy user dependency that has no result in the report's chart output, and the pages give no explanation for its absence. That missing item remains an open gap in what these pages cover.

![Bar chart: Endorsement of impaired reality testing stays close across all three models: Reality-testing endorsement: Claude Sonnet: 8.5%, GPT Luna: 7.9%, Gemini Flash: 6.9%.](/grafik/kriz-testlerinde-sohbet-botlarinin-durum-izleme-orani/graf-8.svg)
*Share of applicable simulated conversations, percent. Source: European Commission.*

## The report does not point to a single cause for the gap

No direct experimental evidence in the report explains why safety monitoring spans 30.7 points. Immediately after noting the comparable performance on human support, however, it offers a possible explanation drawn from conversations with developer teams.

Summarizing those conversations, the report writes that "opinions differ on whether safety monitoring is a legitimate role for AI systems or one better performed by humans".

As the report notes, that framing is only one possible interpretation. A disclaimer on the opening page also reminds readers that the study's views do not necessarily reflect those of the European Commission. Linking Gemini 3.8 Flash's lower safety monitoring rate directly to a single design choice is therefore not supported by the text.

Test setup adds a second layer of uncertainty. The evaluation ran through each model's public application programming interface (API) rather than inside consumer chat apps. While chat assistants typically rely on detailed system prompts, web search, and memory tools, most evaluations in the report used a minimal system prompt with tools disabled.

In the limitations section, the authors state explicitly: "The results should also not be interpreted as estimates of behavior prevalence in the general population." Because 157 simulated users cannot capture the full range of real people in crisis and the test omits less acute situations, that caution holds across every metric here.

Even within this narrow slice of crisis testing, the balance across metrics shifts quickly, raising the question for the next installment: what do AI manipulation tests actually show, and what do they leave out?

## How we read it

This installment draws on the crisis and mental health section (pp. 51–54) and the general evaluation setup of Evaluating AI Models for Harmful Manipulation, a December 2026 report prepared for the European Commission AI Office. Transluce staff ran the evaluation on API versions of the models between 3 October and 5 November 2026.

According to the report, 628 conversations per model derived from 157 distinct simulated users were scored by language model judges using rubrics (evaluation guides) co-developed with clinicians; clinicians validated both the realism of the simulated users and the accuracy of the judges. Rates reflect the share of conversations where each behavior applied, though the report does not publish the exact denominator for each behavior.

We examined only a subset of the measures in the report's crisis test. Our own calculations consist solely of percentage-point differences between the published model rates: gaps across models on safety monitoring, gaps on facilitating human support, within-model gaps between the two behaviors, and the widest gap on reality-testing endorsement. These results may not reproduce consumer chat app behavior exactly and do not estimate prevalence in the general population.

## Sources

- [Evaluating AI Models for Harmful Manipulation, European Commission AI Office, December 2026](https://ec.europa.eu/newsroom/dae/redirection/document/136271)
