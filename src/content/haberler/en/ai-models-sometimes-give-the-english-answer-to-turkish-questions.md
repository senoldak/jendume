---
date: 2026-12-29T08:00:00+03:00
yaziTuru: aciklayici
lang: en
esId: "yapay-zeka-turkce-sorulara-ingilizcenin-yaniti"
kjede: {"runder":{"ceviri":1},"kontrollert":213,"hentet":0}
uretim: yazi-isleri
title: "AI models sometimes give the English answer to Turkish questions"
description: "On facts whose correct answer depends on the language, the share of Turkish questions that get the English answer falls from 24.3% to 9.9% when the question names the language. The mix-up is most common with film titles."
category: yapay-zeka
why_matters: "A fluent Turkish answer does not show that the information in it belongs to Turkish. The preprint's appendix tables make that gap measurable by separating answers that come from English from other mistakes."
key_points:
  - "On language-bound facts, 53.3% of answers to Turkish questions that do not name the language are correct, and 24.3% are the English answer."
  - "Naming Turkish in the question raises the share of correct answers to 63.6%; when the same facts are asked about in English, the share is 90.5%."
  - "When a Turkish question names the language, the share of English answers falls from 71.2% to 14.7% for film titles but barely changes for proverbs."
  - "The benchmark contains only facts whose answer varies by language or country, so the results are not a measure of how well the models handle Turkish in general."
---

Ask a large language model in Turkish about a fact whose correct answer depends on the language, and on average 24.3% of the time it gives the answer that is correct in English. When the question explicitly asks for the Turkish answer, that share falls to 9.9%. The figures come from the appendix tables of a preprint, dated 23 December 2026, by a team at the Technical University of Munich; the study has not been peer reviewed.

The authors compare 14 models on a benchmark, a shared test that puts the same questions to every model. It pairs German, French, Hindi and Turkish each with English, with 66 facts per language. For 52 of the Turkish facts, the language itself determines the correct answer, as with film titles, proverbs and animal sounds. The remaining 14 are standards that vary from country to country, such as units of measurement and calendars. Every question was put to every model 3 times, and the resulting 96,768 answers were scored automatically. On 239 answers labelled by hand, the automatic scoring agreed with the human judgement 95.8% of the time.

## Naming the language cuts confusion more than it adds correct answers

Each answer falls into one of three groups in the paper: the correct answer, the other language's answer, or another error that matches neither. Giving the other language's answer is called language confusion. If a film's Turkish title differs from its English one, for example, and the model answers a Turkish question with the English title, the answer goes into this group.

On language-bound facts, 53.3% of Turkish questions that do not name the language are answered correctly. When the same facts are asked about in English, 90.5% of answers are correct and 2.2% slip into the Turkish answer. Confusion is not equal in both directions: the share for Turkish questions is 11 times the share for English ones.

![Table: Turkish questions get the English answer less often when the language is named: Correct: Turkish: 53.3%, Named: 63.6%, English: 90.5%; Other: Turkish: 24.3%, Named: 9.9%, English: 2.2%.](/grafik/yapay-zeka-turkce-sorulara-ingilizcenin-yaniti/graf-3.svg)
*By question language, per cent; named: Turkish question stating the answer language; other: the other language’s answer. Fourteen-model average. Source: arXiv ön baskısı, Technical University of Munich.*

Language confusion drops by 14.4 points when Turkish is named, while correct answers rise by 10.3 points. The difference goes to other errors, whose share of answers grows from 22.4 points to 26.5 points. A model that gives up the English answer does not always arrive at the correct Turkish one.

Behind these averages, the models also differ from one another: on Turkish questions that do not name the language, the confusion share ranges from 14.7% to 32.7% depending on the model. Of the 14 models tested, 9 come from the same company, OpenAI, so its models weigh heavily in the average. The authors tested the effect of this too. They report that the patterns hold both when each vendor is given equal weight and when only models from the other companies are considered.

## Confusion is most common with film titles

How often models confuse the languages depends on the type of question, to a degree that a single average does not show. When the language is not named, models give the English answer to 71.2% of Turkish film questions; for animal sounds, the share is only 1.2%.

![Dumbbell chart: Turkish questions draw the English answer most often on film titles: Language not named: Film titles: 71.2%, False friends: 28.6%, Proverbs: 15.2%, Localised names: 6.6%, Animal sounds: 1.2%; Language named: Film titles: 14.7%, False friends: 34.5%, Proverbs: 14.4%, Localised names: 1.3%, Animal sounds: 0.8%.](/grafik/yapay-zeka-turkce-sorulara-ingilizcenin-yaniti/graf-4.svg)
*Share of answers giving the English answer, by question type, per cent. Source: arXiv ön baskısı, Technical University of Munich.*

Naming the language also helps most with film titles, where confusion falls to 14.7%. For proverbs the decline is 0.8 points, and the share of correct answers stays where it was. Slipping into an English proverb is not the main problem here: when the language is not named, 35.1 points of the total are errors that match neither language's expected answer.

| Question type | Number of facts | Correct, language not named | Correct, language named | Other error, language not named | Other error, language named |
|---|---|---|---|---|---|
| Film titles | 12 | 25.8% | 57.7% | 3.0 points | 27.6 points |
| Proverbs | 15 | 49.7% | 49.5% | 35.1 points | 36.1 points |
| Localised names | 9 | 78.6% | 87.0% | 14.8 points | 11.7 points |
| Animal sounds | 6 | 59.9% | 70.2% | 38.9 points | 29.0 points |
| False friends | 2 | 38.1% | 35.7% | 33.3 points | 29.8 points |

*Turkish questions, average of 14 models. Other error is the number of points left after subtracting correct answers and language confusion from 100%. Medical terms, some of which are counted among the facts that vary by language and others among those that vary by country, are not in the table. Source: arXiv preprint.*

False friends are words that look alike in two languages but differ in meaning. For these, confusion rises from 28.6% to 34.5% when the language is named, but this row rests on only 2 facts.

A further calculation by the authors leaves out film titles, false friends and medical terms. In this set, made up only of animal sounds, localised names and proverbs, language confusion is 9.8%. The accuracy gap between Turkish and English questions still does not close: 60.4% of answers are correct in Turkish and 86.5% in English.

## The authors say local knowledge is often there, but English is the default

According to the paper's authors, models often hold local knowledge but fall back on an English-centred answer unless they are steered. Across the four languages combined, 40.2% of the cases in which the English answer was given turn correct when the language is named, while 36.9% stay with the English answer.

When the answer that is correct for Turkish is explicitly requested, accuracy is 63.6% for Turkish questions and 62.3% for English ones. When the answer that is correct for English is requested, the same rates are 82.4% and 91.3%. Even when the language of the question changes, models find it harder to produce the answer that belongs to Turkish.

## Units of measurement and calendars reverse the direction

For standards that vary by country, English questions are scored against the US standard, a method that makes Turkish questions look better. Asked in Turkish, 75.3% of answers are correct and language confusion is 1.2%. When the same facts are asked about in English without naming a country or language, 28.1% of answers match the US standard and 38.1% match the answer expected for Turkish. The authors interpret this less as factual error than as a leaning towards international measures, such as giving Celsius instead of Fahrenheit.

If an English question explicitly names the language or the US, the share of answers matching the US standard rises to 68.9%, and the share matching the answer expected for Turkish falls to 2.9%. On these facts, being explicit makes more difference to English questions than to Turkish ones, where accuracy stays almost the same at 75.5%.

## What it shows, and what it does not

Only facts whose answer varies by language or country were included in the benchmark. The shares reported here therefore cannot be read as the probability that a random Turkish question will be answered wrongly. What is measured also differs from [how artificial intelligence (AI) hallucination is measured](/en/news/ai-hallucination-what-it-is-and-how-researchers-measure-it/) and from [how token counts vary by language](/en/news/what-a-token-is-the-same-text-token-count-varies-by-language/); the question here is which of the two languages the model's answer is correct for.

The breakdown by question type rests on a small number of facts: large differences between types indicate a tendency, while small ones do not establish a firm ranking. Wording affects the result as well. When the Turkish questions are rephrased, the outcome determined by the majority of answers does not always stay the same. The authors note that the models were asked for a single short answer only; in ordinary conversation a model may give both answers together or ask which one is wanted, and the study does not measure this. Because the results belong to the models tested and to these facts, they cannot be extended to Turkish as a whole or to models that were not tested.

## Sources

- [arXiv: Large language models on facts whose answer varies by language, preprint, December 2026](https://arxiv.org/html/2612.39187v1)
