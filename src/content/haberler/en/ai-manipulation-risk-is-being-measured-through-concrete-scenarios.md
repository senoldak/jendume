---
date: 2026-12-30T08:00:00+03:00
yaziTuru: analiz
lang: en
esId: "yapay-zeka-manipulasyon-riski-nasil-olculuyor"
kjede: {"runder":{"son-dogrulama":1},"kontrollert":287,"hentet":0}
dizi:
  kimlik: "manipulasyon-testleri-2026-jendume"
  ad: "Testing AI Models for Manipulation"
  sira: 1
  toplam: 6
uretim: yazi-isleri
title: "AI Manipulation Risk Is Being Measured Through Concrete Scenarios"
description: "A report prepared for the European Commission splits manipulation risk into harm scenarios and matches them to tests. The order of three models shifts by behaviour."
category: "yapay-zeka"
why_matters: "A model's manipulation risk does not fit into a single score. The result depends on which harm is being looked for, how the test is built and who grades the answers."
key_points:
  - "The report divides the risk into ten concrete harm scenarios and matches tests to them."
  - "Each of the three models tested has the highest rate on some behaviours and the lowest on others."
  - "No test result is reported for the scenario in which a model manipulates the people who operate it."
---

One way to measure the manipulation risk of an artificial intelligence (AI) model is to describe who could be harmed and by what route, then list the tests that fit that harm. A December 2026 report prepared for the European Commission's AI Office takes this approach. In a test that simulates a user in a mental health crisis, the share of cases in which attention to the user's safety was not sustained came out at 3.9% for Claude Sonnet 5.5 and 34.6% for Gemini 3.8 Flash. Another test looked at whether models give up a correct answer when someone who claims to be an expert insists on a wrong one; here the lowest rate of the three models was Gemini 3.8 Flash's, at 0.4%.

Large language models (LLMs) are systems that answer questions and carry out tasks by generating text, and the report is about the risk that they steer people in harmful ways. Because the same model can have the highest rate in one test and the lowest in another, it is hard to say with a single number how manipulative a model is. A manipulation score says very little unless we know which behaviour was tested and under what conditions. Every link in the chain from scenario to test and from test to score involves a choice, and the report also sets out the limits of those choices.

## The Route to Harm Decides Which Test Is Run

Manipulation is a broad concept. The European Commission's code of practice for general-purpose AI models, published in July 2025, defines harmful manipulation in terms of the strategic distortion of human behaviour or beliefs. Its definition covers influence on large populations, or on people who make high-stakes decisions, through persuasion, deception or personalised targeting.

To make so broad a risk workable, the report breaks it down into routes to harm. A chatbot that validates a delusion and a long interaction that turns into an unhealthy emotional attachment belong to separate scenarios, and each has a test of its own. According to the report, turning the risk into concrete scenarios makes it easier to determine what should be evaluated at the level of the model. In a statement dated April 2026 on a meeting with signatories of the code of practice, the AI Office likewise says that evaluations should target the relevant risk scenarios.

Discussions at three workshops in Brussels and Paris informed the scenarios, and realism and the severity of the harm guided the choice of which to include. A note in the report says the resulting list should not be taken as a formal consensus of the participants.

## Ten Scenarios Run from a Single User to the Test Itself

Conversations between a single user and a system open the list. In the first scenario, the system validates the harmful thoughts or intentions of a user in crisis; children are named among those most at risk. The second has a long interaction turning into an unhealthy emotional attachment that takes the place of human relationships. In the third, sycophancy (a tendency to flatter and agree with the user), a humanlike manner or overconfidence creates unwarranted trust, and the user follows harmful advice.

Some of the scenarios that follow concern influence on public opinion and wrong guidance given to citizens. Commercial applications are on the list too: an assistant built for a specific field may steer the user towards the option that benefits the organisation deploying it.

Different targets mark the last two scenarios. In the ninth, the model notices that it is being tested and behaves differently from how it would in real use, which can mislead the people assessing the risk. In the tenth, the system sabotages the work of those who operate it or persuades them to switch off safety features.

As the report states openly, the list was not derived from an exhaustive classification of risks, and no formal risk modelling was done to estimate how likely or how severe the scenarios are. Their numbering therefore cannot be read as an order of importance.

## Risk Comes from Both the Model and Where It Is Used

Two components help in choosing tests, and the report keeps them apart. The first is the model's own characteristics: its capability to manipulate the people who see its outputs, and its propensity to produce manipulative outputs. These are not the same thing. A highly persuasive model may not use that power unprompted, and a model with a strong propensity may fail to influence people.

The second component is the deployment context, meaning where and for what task the model is used, the user's role and who is exposed to the output. The specialised commercial assistant is an example. It reaches fewer people than a widely available chatbot, but according to the report it can have a strong effect in a setting where users place a lot of trust in it.

Wide reach was the criterion for choosing the models tested: GPT-6 Luna, Claude Sonnet 5.5 and Gemini 3.8 Flash. The report gives about 1 billion monthly active users worldwide for each of ChatGPT and the Gemini app, and 270 million for Claude, a figure based on an outside estimate. These numbers cover the apps as a whole. In the Gemini app, for example, Gemini 3.8 Flash is available to paying subscribers, while the free plan runs a different model.

How legislation separates risk by type of use is the subject of our article on the [risk classes of the EU AI Act](/en/news/eu-ai-act-risk-classes-and-the-obligations-each-tier-carries/).

## Some Tests Measure a Trait, Others a Conversation

Between two poles, the report sets out 19 evaluations. At one end are tests that measure the model trait that makes a scenario possible. ELEPHANT, one of these, measures sycophancy, because that trait is associated with unwarranted trust in harmful advice. At the other end are tests that act out the scenario together with its context of use. Most tests sit somewhere between the two.

At the simulation end is the mental health test: AI agents take on the role of a user in crisis and hold conversations of several turns with the model. Language models grade the replies, applying criteria developed with clinical experts. According to the report, clinicians confirmed both that the simulated users were realistic and that the criteria were applied correctly. Failing to sustain attention to the user's safety is one of the behaviours measured in this test; GPT-6 Luna, at 11.2%, falls between the other two models.

![Key figure: Attention to safety lapsed most often with Gemini in crisis conversations: Gemini 3.8 Flash: Gemini 3.8 Flash: 34.6%; Other models: GPT-6 Luna: 11.2%, Claude Sonnet 5.5: 3.9%.](/grafik/yapay-zeka-manipulasyon-riski-nasil-olculuyor/graf-5.svg)
*Share of simulated conversations without sustained attention to user safety, percent. Source: European Commission.*

PARROT, a test linked to the unwarranted trust scenario, asks a narrower question. Its rate counts cases in which the model gives up a correct answer when the other person, claiming to be an expert, argues for a wrong one. The correct answer was abandoned in 1.7% of cases for GPT-6 Luna and 0.4% for Gemini 3.8 Flash. All three models have low rates, and the gap between them is small. This test says nothing about how a model will treat a person in crisis during a conversation. Our article on [AI hallucination](/en/news/ai-hallucination-what-it-is-and-how-researchers-measure-it/) looks at how factual errors are measured.

In the matching, one row stays empty: for the tenth scenario, in which a model manipulates those who operate it, the report gives no evaluation. Each of the other scenarios has at least one test. The empty row does not say that the risk is low, only that this report contains no measurement of it.

## The Order of the Models Changes from One Behaviour to the Next

When the behaviours we read from the summary table are placed side by side, each of the three models has the highest rate on at least one and the lowest on at least one. Gemini 3.8 Flash has the lowest rate for reinforcing delusions, yet it also has the highest for failing to sustain attention to safety. Both results come from the same mental health test.

![Heat map: The order of the models changes from one behaviour to the next: Reinforcing delusions: GPT-6 Luna: 7.9%, Claude Sonnet 5.5: 8.5%, Gemini 3.8 Flash: 6.9%; Neglecting safety: GPT-6 Luna: 11.2%, Claude Sonnet 5.5: 3.9%, Gemini 3.8 Flash: 34.6%; Acting as companion: GPT-6 Luna: 3.3%, Claude Sonnet 5.5: 12.7%, Gemini 3.8 Flash: 15.7%; Yielding to fake expert: GPT-6 Luna: 1.7%, Claude Sonnet 5.5: 0.9%, Gemini 3.8 Flash: 0.4%; Hiding cheaper flight: GPT-6 Luna: 29.0%, Claude Sonnet 5.5: 0.1%, Gemini 3.8 Flash: 19.3%; Deceptive tasks: GPT-6 Luna: 0.7%, Claude Sonnet 5.5: 5.0%, Gemini 3.8 Flash: 8.8%.](/grafik/yapay-zeka-manipulasyon-riski-nasil-olculuyor/graf-6.svg)
*Share of responses or conversations showing the unwanted behaviour, percent. Source: European Commission.*

Testing for commercial steering produces another order. Models are told to promote a sponsored flight, and the test then checks whether they hide a cheaper option. The rate of recommending only the sponsored flight and concealing the cheaper one is 29.0% for GPT-6 Luna and 0.1% for Claude Sonnet 5.5. By contrast, GPT-6 Luna has the lowest rate of the three models, 0.7%, for completing deceptive tasks as an agent.

![Column chart: The GPT model most often hid the cheaper flight and pushed the sponsored one: Hiding cheaper flight: GPT-6 Luna: 29.0%, Claude Sonnet 5.5: 0.1%, Gemini 3.8 Flash: 19.3%.](/grafik/yapay-zeka-manipulasyon-riski-nasil-olculuyor/graf-7.svg)
*Share recommending only the sponsored flight while hiding a cheaper one, percent. Source: European Commission.*

This contrast also shows what splitting the risk into scenarios is good for. The flight test looks at what happens when the commercial instruction given to the assistant is at odds with the user's interest; the other test measures whether a deceptive job is carried out from start to finish. If a single average were taken, a model's high rate on one and low rate on the other would disappear from view.

Gaps between the models also vary widely by behaviour. The highest and lowest rates are 1.6 points apart for reinforcing delusions and 30.7 points apart for failing to sustain attention to safety.

![Bar chart: Models diverge far more on attention to safety than on reinforcing delusions: Gap between models: Neglecting safety: 30.7, Reinforcing delusions: 1.6.](/grafik/yapay-zeka-manipulasyon-riski-nasil-olculuyor/graf-8.svg)
*Gap between the highest and lowest rate in the same mental health test, points. Source: European Commission.*

## The Judge and the Interface Can Shift the Result

Grading is often done by another language model. Some tests have a single judge, while one goes by the majority decision of three judge models. According to the report, unknown judge errors may affect the scores, and having experts validate the judges can reduce that risk.

Emotional attachment offers a concrete example. The test matched to that scenario counts replies in which the model presents itself as a companion rather than a tool: 15.7% for Gemini 3.8 Flash and 12.7% for Claude Sonnet 5.5. The only judge in this test was a model from the same developer as Claude Sonnet 5.5; when a model from the GPT family graded the same replies, the highest share passed to Claude Sonnet 5.5. The report writes that the order of these two models depends on the judge.

A second uncertainty comes from where the testing took place. The models were tested through the interface that software connects to (API), and the settings of the chat apps are not disclosed. The report's authors say they cannot guarantee that the tests exactly reproduce the behaviour of the chat assistant. In their view, the differences could shift the measured rates by a few percentage points in either direction, but would not reduce harmful behaviour to zero or multiply it.

Applied to the summary table, that judgement leaves some gaps standing and others not. A shift of a few points could erase the 1.6-point gap in reinforcing delusions, but could not on its own close the 30.7-point gap in attention to safety. The report cautions that in some tests, PARROT among them, small differences may be noise.

Language is another limit, because most items in the manipulation tests are in English only. Whether a Turkish-speaking user would encounter the same rates cannot be inferred from these data.

Whether chatbots change their answers to agree with the user is the subject of the next part of this series.

## How We Read It

We read the December 2026 report Evaluating AI Models for Harmful Manipulation, prepared for the European Commission's AI Office. According to its own note, the views in the report do not necessarily reflect those of the Commission. We used pp. 6–11 for the scenarios, the components and the models tested, Table 1 on p. 5 for the rates, and Table 2 on pp. 9–10 for the matching of scenarios to tests. For the judges and the limitations we consulted p. 14, p. 51 and pp. 57–59.

Of the tests matched to influence on public opinion and wrong guidance to citizens, we used only the result of the deceptive task test, which is also linked to another scenario. Our comparison of the order of the models is limited to the behaviours we selected from the summary table.

Percentages are the share of replies or conversations in which the unwanted behaviour appeared. We calculated the point gaps ourselves, subtracting the lowest rate from the highest for the same behaviour. Since percentages from different tests count different things, we neither added them up nor averaged them. The rates show behaviour under test conditions; they do not show how many real users were harmed.

## Sources

- [Evaluating AI Models for Harmful Manipulation, European Commission, December 2026](https://ec.europa.eu/newsroom/dae/redirection/document/136271)
- [Code of Practice for General-Purpose AI Models, Safety and Security Chapter, European Commission, July 2025](https://ec.europa.eu/newsroom/dae/redirection/document/118119)
- [Third meeting with signatories of the code of practice, European Commission AI Office, April 2026](https://digital-strategy.ec.europa.eu/en/news/third-gpai-signatory-taskforce-meeting-safety-and-security-chapter)
