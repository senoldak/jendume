---
lang: en
title: "AMD runs 300 GB DeepSeek model on computer with 192 GB memory"
description: "AMD tested a new optimization method to run a massive AI model on a system with lower memory capacity."
category: teknoloji
date: 2026-12-20T17:50:58.202Z
esId: "amd-300-gb-buyuklugundeki-deepseek-modelini-192-gb-bellekli-sistemde"
bolge: "Global"
perspektif: "This development holds the potential to lower the hardware costs required to run massive AI models, making high-performance models usable on more accessible devices."
why_matters: "This development holds the potential to lower the hardware costs required to run massive AI models, making high-performance models usable on more accessible devices."
key_points:
  - "763-billion parameter model run on 192 GB RAM"
  - "Model size reduced to 300.5 GB using 2-bit quantization"
  - "Engram table stored on SSD to optimize memory usage"
rakamlar:
  - etiket: "Model parameters"
    deger: "763 billion"
  - etiket: "Memory capacity"
    deger: "192 GB"
  - etiket: "Model size"
    deger: "300.5 GB"
  - etiket: "Processing speed"
    deger: "32 tokens/sec"
kaynakIzi: "v1.qOpN3yKyB5Wxi896.7fmFJNZ5vSH6GYdg8iQxhawLY0Rgf0ETQ2GuaAwzUMbtNjJS8awMOrfgb2lpvrlJXNBQkFTMUyjeztuEgV0uXfeEJ2Bb/hpmbmcYpc3fe8ZliHrZtKZMIwyU+154hGwVCikBYCsElZ9d"
kaynakAdlari:
  - ad: "Teknoblog"
    url: "https://www.teknoblog.com/amd-deepseek-v4-1-flash-ryzen-ssd/"
haberDegeri: 68
featured: false
breaking: false
draft: false
---

AMD successfully ran the 763-billion parameter DeepSeek V4.1 Flash model on a computer equipped with 192 GB of memory. Running a model with a file size exceeding 300 GB on a system with this capacity is a significant technical challenge. AMD conducted this experiment on a system powered by the Ryzen AI Max+ PRO 495 processor, where the central processor and graphics processor share the same 192 GB memory pool.

The key to this success lies in reducing the model's file size and optimizing memory management. By using a 2-bit version prepared by Unsloth, where weights are stored with lower precision, the total file size was reduced from 508.4 GB to 300.5 GB. Furthermore, a 135.2 GB table called "Engram" was kept on the SSD instead of in RAM. The model determines which rows to read from this table by looking at the last few parts of the processed text. Since it only needs a few rows at a time, there is no need to keep the entire table in RAM.

This method represents a critical step in managing the hardware requirements of AI models. During the test, the model utilized small units specialized for different tasks. For instance, approximately 8 billion parameters were active while reading user commands, and this number increased to 16 billion while generating responses. This optimization achieved a speed of 32 tokens per second.

AMD conducted the test by running a command asking the model to write two SQL queries three times and averaging the results. This outcome, achieved in predictable tasks like coding, demonstrates how hardware and software can be optimized together to improve the efficiency of large language models. Such efforts pave the way for utilizing large models on more accessible hardware instead of relying on servers with extremely high memory capacities. Users gain the potential for a more efficient AI experience on their local devices.
