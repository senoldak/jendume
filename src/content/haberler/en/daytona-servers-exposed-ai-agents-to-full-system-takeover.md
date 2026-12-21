---
lang: en
title: "Daytona servers exposed AI agents to full system takeover"
description: "Security researchers discovered a critical vulnerability in Daytona's infrastructure that allowed root access to servers running autonomous AI agents."
category: perspektif
date: 2026-12-21T13:50:56.192Z
esId: "daytona-sunucularindaki-acik-yapay-zeka-ajanlarini-savunmasiz-birakti"
bolge: "Global"
perspektif: "As AI agents handle increasingly sensitive tasks, the isolation of their execution environments is vital to prevent massive data breaches and system hijacking."
why_matters: "Breaches in AI execution environments can lead to the theft of proprietary models and sensitive corporate data handled by autonomous agents."
key_points:
  - "Root access gained on servers hosting over 100 organizations"
  - "Vulnerability identified as CVE-2026-138002 with a 7.1 severity score"
  - "Security patch deployed by Daytona on October 5"
rakamlar:
  - etiket: "Investment"
    deger: "$60 million"
  - etiket: "Valuation"
    deger: "$1 billion"
  - etiket: "Severity Score"
    deger: "7.1"
kaynakIzi: "v1.DXV0dETqFKI4ZLyP.y4e81sc5yVlub9fp9zp19w3vZa8/DNOIvISSETqp1tyQCnoAWtjen78QmoEgCTpBI0T4vIVg0mMwaYaqO3LcHVFVamnASAUjSpJa1h1LN6L7eIVAYEGU8tqBXRXRIAFPnDYzY2ULhCgwqrSkH4DEY7A5VOHdd5tSAvnOiJNz7PY="
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/daytona-sandbox-exploit-syncjack-sysbox-root-codeant"
haberDegeri: 52
featured: false
breaking: true
draft: false
---

Security researchers at CodeAnt AI have revealed a significant vulnerability in Daytona, a platform used by AI labs to run and train autonomous agents. The exploit chain, dubbed "SyncJack," allowed the researchers to gain root control over production servers using just a single paying account. Daytona provides sandboxed environments where AI code can execute safely without affecting the host system, but this flaw broke those isolation barriers.

According to the research, the vulnerability resided in Sysbox, an open-source software designed to keep customer sandboxes separate on shared servers. By exploiting a flaw in how files were synced between the host and the sandbox, researchers could plant malicious code that the system executed with highest privileges. This gave them access to seven shared servers and a high-end machine equipped with eight Nvidia H100 GPUs.

Once root access was established, the researchers could potentially view, modify, or delete data belonging to over a hundred other customer organizations. They also found a job feed containing plaintext environment variables dating back seven weeks. CodeAnt stated they followed ethical disclosure practices, masking all sensitive values and deleting any access keys after confirming the reach of the exploit. They reported the findings to Daytona on October 2, and the path was patched by October 5.

This incident highlights the growing security challenges in the AI infrastructure sector. Major players like OpenAI and Anthropic are also focusing on "sandbox escapes," as these vulnerabilities represent a primary threat to AI safety. Daytona has since updated all its servers with the fixed Sysbox release. However, security experts advise any customers who used the platform before the October 5 fix to rotate their secrets and API keys as a precautionary measure.
