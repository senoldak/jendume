---
lang: en
title: "Amazon SageMaker AI introduces FLOPs tracking tool for EU AI Act compliance"
description: "Amazon has launched an open-source tool to help organizations fine-tuning large language models comply with European Union AI Act regulations."
category: teknoloji
date: 2026-11-30T19:50:52.133Z
esId: "amazon-sagemaker-ai-ab-yapay-zeka-yasasi-uyumlulugu-icin-flops-olcum-aracini-duy"
bolge: "Europe"
perspektif: "This development helps companies accurately calculate their legal obligations and potential regulatory risks when customizing AI models, facilitating compliance."
why_matters: "This tool helps companies navigate complex EU regulations while fine-tuning AI models, reducing the risk of severe financial penalties."
key_points:
  - "Fine-Tuning FLOPs Meter added to Amazon SageMaker AI workflows."
  - "European Commission can fine up to 15 million euros or 3 percent of turnover."
  - "Tool automatically tracks compute resources during fine-tuning."
rakamlar:
  - etiket: "Default threshold"
    deger: "3.3×10²² FLOPs"
  - etiket: "Maximum fine"
    deger: "15 million euros"
  - etiket: "Turnover penalty"
    deger: "3%"
kaynakIzi: "v1.7X6Y6V3gVe7TDJdt.rIWF00Un0T5HAScSO5XStd6Mgk76f0GcLUbQFKVm0B6UHvX4Q2TWm74p2bazu+v6Sxyolp+F1HvtjNbD/WFgJwi6uC/k0uaog/2u7V12vQHhMh09GFlsQORROndu0Ls7T+Kx3ZC8qdyGAnUILDO4QDpo7+K4OH/IsZKCrERAS2KGDcAIvadQhz+EO9GX50eVsJOzOzu8AFHUk0kytmN+RLhABRB5e8lCMorW8eSIlzW+WxxVHajp8w=="
kaynaklar:
  - ad: "AWS Machine Learning Blog"
    url: "https://aws.amazon.com/blogs/machine-learning/navigating-eu-ai-act-requirements-for-llm-fine-tuning-on-amazon-sagemaker-ai/"
haberDegeri: 70
featured: false
breaking: false
draft: false
---

The legal responsibilities of organizations fine-tuning large language models are being reshaped by European Union regulations. Companies that modify AI models for specific use cases can become model providers under certain computing thresholds, bringing new legal obligations. This makes accurate tracking of training compute essential for developers and enterprises navigating compliance frameworks.

To address this challenge, Amazon SageMaker AI has integrated the open-source Fine-Tuning FLOPs Meter toolkit into its machine learning workflows. The system automatically measures compute resources during fine-tuning workloads and compares them against thresholds established by the European Commission's guidelines. This eliminates manual calculation errors and maintains a reliable audit trail for regulatory reviews across distributed training environments and managed infrastructure.

Under the EU AI Act, rules for general-purpose artificial intelligence model providers apply, and the European Commission can enforce fines of up to 15 million euros or 3 percent of a company's worldwide annual turnover for non-compliance. These strict penalties make compliance tracking critical for organizations deploying customized AI solutions using tools like Amazon SageMaker AI and Hugging Face integration.

The new tool automatically evaluates different scenarios based on whether the pretraining compute of the base model is known. For example, fine-tuning models like Llama-3-70B involves specific threshold calculations to determine if regulatory obligations are triggered. This automation allows organizations to identify and manage legal risks proactively, ensuring transparent governance and adherence to statutory guidelines.
