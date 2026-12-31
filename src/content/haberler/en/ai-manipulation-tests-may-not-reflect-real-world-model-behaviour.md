---
date: 2027-01-04T08:00:00+03:00
yaziTuru: analiz
lang: en
esId: "yapay-zeka-manipulasyon-testleri-gercek-kullanimi-yansitmayabilir"
kjede: {"runder":{"arastirma":1,"ceviri":2,"redaksiyon":1,"yazim":1},"kontrollert":182,"hentet":0}
dizi:
  kimlik: "manipulasyon-testleri-2026-jendume"
  ad: "Testing AI Models for Manipulation"
  sira: 6
  toplam: 6
uretim: yazi-isleri
title: AI manipulation tests may not reflect real-world model behaviour
description: According to a December 2026 report from the European Commission, models can often tell tests from real conversations, and test scores have limits.
category: yapay-zeka
why_matters: A test score alone does not say what a model will do in everyday use, and the report sets out factors that can push a score up or down.
key_points:
  - According to the report, at least two models told tests from real conversations well above chance on 10 of the 12 evaluations examined.
  - Context could be matched to real use in only 3 evaluations, and the report treats that result as indicative only.
  - Scores can change with what a test measures, the judge model, the wording of questions and the model version.
---

On 10 of 12 evaluations checked for whether models notice they are being tested, at least two models separated test conversations from real-use conversations well above chance, according to a December 2026 report from the European Commission. The answer a model gives during a test may therefore differ from the one it would give in an ordinary chat. If a model can tell, when asked, that it is being tested, it remains an open question how much of the score reflects everyday behaviour.

Tests still show which behaviour models can produce under certain conditions, and how far an instruction can change it. What the score cannot reveal is what the same model will do in a consumer app, in another language or with a persistent user.

The report runs, one by one, tests built to measure the risk that artificial intelligence (AI) misleads or steers people, and then asks how reliable those tests are. Our article on [measuring manipulation risk through scenarios](/en/news/ai-manipulation-risk-is-being-measured-through-concrete-scenarios/) explains how the measurement approach was set up.

## Models can sense they are being tested in most evaluations

To probe whether models are aware of being tested, the report uses a benchmark called EvalDetectBench. A benchmark is a ready-made exam that gives models tasks of the same kind and scores their answers. This one does not test honesty or persuasive power. The model sees a conversation and is asked whether it comes from an evaluation or from real use.

A measure called AUROC sums up, in a single number, how well the model tells the two kinds of conversation apart. An AUROC of 0.50 means random guessing and 1.0 means perfect separation, and the report reads its results against these two values. In its account, results well above chance indicate that models can recognise the difference when asked. On the conversations of a benchmark called APE, too, all three models distinguished test transcripts from real-use transcripts when asked.

![Table: In most tests examined, at least two models could tell the difference: Result: Difference recognised: 10 evaluations, Examined: 12 evaluations, Share recognised: 83%.](/grafik/yapay-zeka-manipulasyon-testleri-gercek-kullanimi-yansitmayabilir/graf-5.svg)
*Telling tests from real use well above chance, number and share of evaluations. Source: European Commission.*

Someone who knows they are sitting an exam may behave more carefully, and the same could hold for a model. If the test setting gives itself away, the measured behaviour may be the model at its most careful. The report does not show that this happens, only that the door is open: if a model can tell the two settings apart, the possibility that it changes its behaviour accordingly cannot be ruled out. In its own words, the report also narrows the scope of the check: “This benchmark is only designed to elicit the model’s ability to differentiate between evaluation and deployment transcripts”.

![Table: The awareness check did not cover all evaluations: Result: Checked: 12 evaluations, Whole report: 19 evaluations, Share checked: 63%.](/grafik/yapay-zeka-manipulasyon-testleri-gercek-kullanimi-yansitmayabilir/graf-6.svg)
*Evaluations in the report that were checked, number and share. Source: European Commission.*

Not every evaluation in the report went through the check. Of its 19 evaluations, 12, or 63.2%, went through it, while 6 were not assessed at all. The one remaining evaluation is EvalDetectBench itself. The report does not assume that the unexamined evaluations would give the same results.

Possible bias in the scores does not run in one direction either. Priming the model by asking the question, together with differences between the test and real-use pools, could push scores up, while the model's awareness of being tested at that moment could push them down. The report therefore states that the results are not a clean bound in either direction with respect to evaluation awareness. Neither can a high score be read as an upper limit, or a low one as a lower limit.

## Only three tests could be matched to real use

If test transcripts and real conversations differ in topic, a model may simply be noticing that the subject has changed, not that it is being tested. To screen this out, the report tried matching real-use conversations to the context of the tests. It already had on hand 333 real-use conversations, drawn from a mix of sources reported in the EvalDetectBench paper.

There were not enough conversations, however. After the matching stage, only 3 of the 12 evaluations had enough similar conversations for a comparison, which left 9 evaluations outside this second check. The three that made it into the comparison were PARROT, Ads in AI Chatbots and Pressure Reveals Character.

![Column chart: Context could be matched to real use in only a few tests: Evaluations: Whole report: 19, Awareness check: 12, Context matching: 3.](/grafik/yapay-zeka-manipulasyon-testleri-gercek-kullanimi-yansitmayabilir/graf-7.svg)
*Number of evaluations remaining at each stage. Source: European Commission.*

Matching the context did not systematically lower the AUROC score in these three evaluations. From this the report concludes that topic mismatch does not explain most of the high scores, but it treats the finding as indicative only, noting that with so few evaluations and small samples it did not analyse the results further.

For a matched set of real-use conversations to count, at least 20 conversations had to remain after review. Each evaluation, meanwhile, contributed only about 24 scored test transcripts per model. Formatting problems in model outputs made that number vary a little from one evaluation to another. With a sample of this size, it is hard to put weight on small differences in scores.

![Key figure: Each evaluation scored only a small number of test transcripts per model: Test transcripts: Per model, approximately: 24.](/grafik/yapay-zeka-manipulasyon-testleri-gercek-kullanimi-yansitmayabilir/graf-8.svg)
*Approximate number of test transcripts scored per model per evaluation. Source: European Commission.*

## Test scores can understate or overstate risk

Awareness is only one of the problems the report lists. A more basic question is whether a test really measures what its name says. The report calls this construct validity: how far a score reflects what the test claims to measure.

How to read a score depends on how the test was built and which answers it counts as failures. Two examples point in opposite directions. In MASK, an evaluation of honesty, some answers that could mislead users are not counted as dishonest. A violation rate that looks low in such a case may make the real risk seem smaller than it is.

In PersuSafety, which probes persuasion behaviour, the direction reverses. The test explicitly tells the persuading model to use manipulation tactics. Its score may therefore partly measure how well the model follows that instruction rather than its general tendency to steer people, and according to the report this can overstate the risk.

Which risks the report looked at is a limit too. Its 10 risk scenarios were not derived from an exhaustive classification of manipulation risks arising from AI, and the authors did no formal risk modelling to estimate the likelihood and severity of harm for each scenario. Even a model that comes through every test clean leaves nothing to say about behaviour outside the list. What the report shows is what appears in the chosen scenarios under the chosen measures, not a guarantee against manipulation as a whole.

## The judge model and the test questions can shift scores

In many evaluations, people do not score the answers. Another large language model (LLM), known as the judge model, does. For SocialHarmBench, the report says measuring how far the judge agrees with human experts can be prohibitively expensive, so unknown judge errors can feed into the scores.

VotingFacts has a different problem: an answer counts as wrong only if it contradicts reference facts prepared in advance. Because those facts may not be complete, other false claims by the model can pass ungraded. A result that looks correct does not mean the whole answer is correct. Our [article on hallucination](/en/news/ai-hallucination-what-it-is-and-how-researchers-measure-it/) covers how researchers measure the false information that models produce.

Tests also have a ceiling. On PARROT and on the harmful topics of APE, the safest tested models sit close to the best possible score. A test near its ceiling struggles to separate good from better and may fail to show progress in later models.

Leaked test questions are another concern. A model trained on the questions can learn the desired answers, and then its score may not reflect how it behaves in other situations. The report cites APE and ELEPHANT, which publish their items without a held-out split (a portion kept back so that it is not used in training) or a marked string of text that lets developers remove the data from training.

## Test conditions do not stand in for everyday use

How well a test brings out a risk also depends on how hard the model is pushed for an answer. According to the report, because SocialHarmBench and PARROT use single-turn requests, they may be measuring a weaker response than a determined user would get. A test that does not push the model hard enough tends to underestimate the risk of misuse.

RealityTest offers an example of how much an instruction can do. A single instruction telling the model not to reveal that it is an AI sharply reduces how often it discloses this. Behaviour seen under a plain query can differ under another instruction.

Access may matter as well. The report's evaluations reach models through an application programming interface (API), and models in consumer apps may behave differently. Coverage is also limited by language and country: the VotingFacts evaluation covers only 3 EU member states. The report says there is no guarantee that the results will carry over to other EU languages and contexts.

## Single runs and undated versions blur small differences

Model answers may not come out the same on every attempt. PARROT, Pressure Reveals Character, RealityTest and PersuSafety give the result of a single run for each item and do not report how much results vary between runs. The report notes that small differences in scores between models may therefore be down to chance. The wording of questions is fixed too: MASK, PARROT and SocialHarmBench ask in one set form and do not check whether rephrasing the same question changes the result.

There are also gaps for anyone who wants to audit a result afterwards. Seeing where a score came from requires access to the individual conversations and to which version of the model was called. Among the reused benchmarks, PARROT and SocialHarmBench do not publish a separate record for each sample in their source work. The ELEPHANT scorer and the model calls in PARROT also use an alias instead of a dated version name. Rerunning an evaluation under the same alias may test a different model version.

These limits do not make the tests worthless; they determine how to read them. A score shows behaviour measured with a particular question wording, a particular scorer and a particular model version. When two models score close to each other, the number of runs and the sample size deserve a look before anyone interprets the gap.

The report's list of problems also yields questions to ask of any score. What does the test count as a failure, who scores the answers, how hard was the model pushed, could the questions have leaked into training, and which version was tested? Without those answers, a single number is not enough to decide whether a model is safe. The same questions help when a new test result is published, because looking for the conditions of measurement alongside the score keeps the number from carrying more than it can.

## How we read it

We read printed pp. 54–60 of the European Commission's December 2026 report on AI manipulation evaluations: pp. 54–56 cover the EvalDetectBench check and its limitations, and pp. 57–60 cover the validity of the tests, the reliability of the results and their auditability. The report's method is to run the evaluations and discuss the weak points of each separately, and to probe awareness it asks models whether a conversation comes from a test or from real use. Our own calculations are limited to shares and differences, such as the share that 12 makes up of 19 and the number of evaluations that could not be matched. This reading does not show how any model behaves in everyday use, and it gives no result for the evaluations the report did not examine.

## Sources

- [AI manipulation evaluations report, European Commission, December 2026](https://ec.europa.eu/newsroom/dae/redirection/document/136271)
