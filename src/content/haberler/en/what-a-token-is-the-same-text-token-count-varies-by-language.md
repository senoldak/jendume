---
date: 2026-12-28T08:00:00+03:00
yaziTuru: referans
lang: en
esId: "token-nedir-token-sayisi-dile-gore-degisiyor"
kjede: {"runder":{"ceviri":1},"kontrollert":292,"hentet":0}
uretim: yazi-isleri
title: "What a token is: the same text's token count varies by language"
description: "In the tokenizer used for ChatGPT and GPT-4, Turkish text takes 1.91 times as many tokens as its English equivalent; in the multilingual XLM-RoBERTa the ratio falls to 1.04."
category: yapay-zeka
why_matters: "Language models process sequences of tokens, not letters or words. How many tokens the same content takes depends on how the tokenizer was built as well as on the language of the text."
key_points:
  - "A token is a piece of text in a language model's vocabulary; a word can be a single token or several."
  - "According to a peer-reviewed paper published in 2023, Turkish text takes 2.43 times as many tokens as English in GPT-2's tokenizer and 1.04 times as many in XLM-RoBERTa's."
  - "Counted character by character, the Turkish ratio is 1.03; most of the gap comes from how the text is split, not from how long it is."
  - "Five methods compared in a December 2026 preprint split the same Turkish word in five different ways; the one that produces the most pieces has the highest accuracy in news classification, at 89.52%."
---

A token is the piece of text a language model works with: sometimes a whole word, sometimes a suffix, sometimes a single letter. How many tokens the same text takes varies by language. In the tokenizer used for ChatGPT and GPT-4, Turkish text takes 1.91 times as many tokens as its English equivalent, according to a peer-reviewed paper by University of Oxford researchers published at the NeurIPS conference in 2023. For the tokenizer of the multilingual XLM-RoBERTa model the ratio is 1.04, which puts the two languages almost level.

## How does text become tokens?

A large language model (LLM) is an artificial intelligence (AI) model that processes and generates text. Tokens concern how text enters that model; [how model size, data and loss relate](/en/news/scaling-laws-how-model-size-data-and-compute-shape-loss/) is the subject of a separate article. The model does not see a sentence as letters or words. As the Oxford team describes it, tokenization comes first: the text is divided into tokens drawn from a finite, predetermined vocabulary, and what the model processes are the integers that stand for those tokens.

Most vocabularies are learned from text rather than written by hand. A paper by University of Edinburgh researchers, published at the ACL conference in 2016, describes a method called byte pair encoding (BPE). It starts from single characters, merges the pair that most often appears side by side, and repeats the step. In the paper's small example, the English word “lower”, which is absent from the training vocabulary, is split into 2 pieces, “low” and “er”. The method can therefore write a word it has never seen using pieces it knows.

What counts as a token is a design choice. In their EMNLP paper from 2023, researchers at the University of Washington, Carnegie Mellon University and the Allen Institute for AI write that the term has no single universally accepted definition and that model developers make the decision.

## How much does the ratio vary by language and tokenizer?

For its comparison, the Oxford team used FLORES, a corpus of the same Wikipedia sentences translated by people into a large number of languages. Each language's token count is divided by the count in English. The authors call this ratio the tokenization premium (token premium in this article): at 1 the two languages are level, and at 2 the other language takes twice as many tokens.

In the tables appended to the paper, the Turkish ratio spans a wide range depending on the tokenizer.

![Bar chart: The Turkish token premium varies widely between tokenizers: Token premium: FlanT5: 2.67, GPT-2: 2.43, LLaMA: 2.09, BLOOM: 1.96, cl100k_base: 1.91, Qwen: 1.61, M2M100: 1.15, NLLB: 1.14, mT5: 1.12, XLM-RoBERTa: 1.04, CANINE: 1.03.](/grafik/token-nedir-token-sayisi-dile-gore-degisiyor/graf-3.svg)
*Turkish token count relative to English for the same text, ratio. Source: University of Oxford (NeurIPS 2023).*

FlanT5, which is weighted towards English, has a ratio of 2.67, and GPT-2's tokenizer 2.43. Put differently, GPT-2 produces 143% more tokens in Turkish than in English; that excess falls to 91% in cl100k_base, the tokenizer used for ChatGPT and GPT-4, and to 4% in XLM-RoBERTa. Being multilingual does not bring parity by itself: BLOOM is also a multilingual model, and its Turkish ratio is 1.96.

CANINE, a model that splits text into single characters instead of subword pieces, gives the main clue: in its row the Turkish ratio is 1.03. The translated sentences contain almost the same number of characters in both languages, so text length does not explain the ratio of 1.91 in cl100k_base. Text of the same length is split into smaller pieces in Turkish.

This gap is not specific to Turkish. In cl100k_base, German takes 58% more tokens than English, while the ratio is 2.15 for Hungarian, 2.64 for North Azerbaijani and 4.79 for Hindi.

![Dumbbell chart: Each of these languages has a lower token premium in XLM-RoBERTa: cl100k_base: Portuguese: 1.48, Spanish: 1.55, German: 1.58, French: 1.60, Italian: 1.64, Turkish: 1.91, Finnish: 1.99, Hungarian: 2.15, Japanese: 2.30, North Azerbaijani: 2.64, Arabic: 3.04, Hindi: 4.79; XLM-RoBERTa: Portuguese: 1.11, Spanish: 1.20, German: 1.17, French: 1.30, Italian: 1.19, Turkish: 1.04, Finnish: 1.14, Hungarian: 1.18, Japanese: 1.11, North Azerbaijani: 1.15, Arabic: 1.18, Hindi: 1.25.](/grafik/token-nedir-token-sayisi-dile-gore-degisiyor/graf-4.svg)
*Token count relative to English for the same text, ratio. Source: University of Oxford (NeurIPS 2023).*

With XLM-RoBERTa, all of these languages move closer to 1, and even Hindi drops to 1.25. Not every language gets that close to 1, however: for Shan the ratio is 15.05 in cl100k_base and still 4.43 in XLM-RoBERTa.

## Why does the same sentence take a different number of tokens?

Two factors are at work, according to the authors of the EMNLP paper: the language's share of the model's pretraining data, and the properties of the language itself and its writing system. They report that some languages need 5 times as many tokens as others to convey the same information.

In Turkish the two factors combine. A preprint (a paper that has not been peer reviewed) by Hasan Kalyoncu University researchers, dated 19 December 2026, notes that in agglutinative languages such as Turkish, which build words by adding suffixes, a single root can take long chains of derivational and inflectional endings. Another preprint, from the University of Potsdam and dated 12 October 2026, points to the training data. It says the tokenizers of multilingual models are trained on data dominated by a few high-resource languages, and that long words in Turkic languages are often split into many pieces as a result.

## One word, five different splits

The Hasan Kalyoncu University team proposes a method for Turkish called AFM, which combines frequency with morphological rules, and compares it with other methods. In the preprint, the word “küreselleşebileceklerimizden” is split as follows:

| Method | Split |
|---|---|
| SP-BPE | küresel · leş · ebilecek · lerimizden |
| SP-Unigram | küresel · le · ş · ebilecek · lerimizde · n |
| BERTurk | küresel · leş · ebilecekleri · mi · z · den |
| TurkishTokenizer | küreselleş · ebi · l · acak · lar · imiz · dan |
| AFM | küre · sel · leş · ebil · e · cek · leri · mi · z · den |

*Pieces are separated by a middle dot; word-start and continuation markers are not shown. Source: arXiv preprint, December 2026.*

To test the methods, the team also classified news texts by topic; fewer pieces did not always bring a better result there. SP-BPE, which produces the fewest tokens per word, has the lowest accuracy of the five methods, and AFM, which produces the most, has the highest.

| Method | Vocabulary (tokens) | Accuracy |
|---|---|---|
| SP-BPE | 32,000 | 86.94% |
| SP-Unigram | 32,000 | 87.62% |
| BERTurk | 32,000 | 87.89% |
| TurkishTokenizer | 16,300 | 88.98% |
| AFM | 16,000 | 89.52% |

*Methods are ordered from fewest to most tokens per word. Accuracy, per cent; average of five runs. Source: arXiv preprint, December 2026.*

These differences are small. The 0.54 points between AFM and TurkishTokenizer correspond to about four documents in the test set, and the preprint gives no significance test. As the authors also state, whether the gain carries over to large language models has not been tested.

## Token premium and tokens per word are different measures

Methods in the last table are ordered by a measure that differs from the one in the Oxford paper. Token premium compares the totals for the same sentences in two languages; tokens per word counts how many pieces a word is split into on average.

Using a small set of parallel sentences, the University of Potsdam preprint applies this second measure to the tokenizers of GPT-5.2, Qwen3.5, LLaMA 3 and OLMo 3. In all four, Turkish words are split into more pieces on average than English words. Figures from this measure cannot be set beside the premium of 1.91 and read as a rise or a fall.

Another source gives a different value for cl100k_base, one of the tokenizers for which the token premium was calculated. A preprint from Istanbul Technical University, dated 2026, puts Turkish at 2.16 in this tokenizer; it defines the measure as relative cost per character and does not say which text the table is based on. The comparisons here rely on the 1.91 in the peer-reviewed paper, whose definition and text are clear.

## What it shows, and what it does not

The ratios show how many tokens particular tokenizers produce on a particular corpus of translations. According to the Oxford team, the corpus contains many English-centric names of people and institutions, which might skew the results in favour of English. As the EMNLP paper recalls, translated texts may differ in many ways from texts originally written in that language. A Turkish email or novel may therefore have a different ratio.

Oxford's tables were published in 2023 and do not give the token premium of models released later. Nor does a token count measure how well a model understands Turkish or how accurate its answers are. Accuracy needs separate tests, and [how hallucination in language models is measured](/en/news/ai-hallucination-what-it-is-and-how-researchers-measure-it/) is one example.

## Sources

- [arXiv: Language model tokenizers and differences between languages, NeurIPS paper and appendix tables, October 2023](https://arxiv.org/abs/2305.15425)
- [ACL Anthology: Tokenization and cost by language in commercial language models, EMNLP paper, December 2023](https://aclanthology.org/2023.emnlp-main.614.pdf)
- [ACL Anthology: Translating rare words with subword units, ACL paper](https://aclanthology.org/P16-1162.pdf)
- [arXiv: Tokenization for Turkish based on frequency and morphological rules, preprint, December 2026](https://arxiv.org/abs/2612.32311)
- [arXiv: TurkicNLP, language processing for Turkic languages, preprint, October 2026](https://arxiv.org/abs/2602.19174)
- [arXiv: Preprint containing a table of relative token cost by language, Istanbul Technical University](https://arxiv.org/abs/2606.03618)
