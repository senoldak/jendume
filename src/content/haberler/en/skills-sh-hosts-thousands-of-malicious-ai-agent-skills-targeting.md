---
lang: en
title: "Skills.sh hosts thousands of malicious AI agent skills targeting Windows"
description: "Thousands of fake AI agent skills designed to steal user data have been discovered on a popular coding assistant directory."
category: teknoloji
date: 2026-12-21T17:50:58.881Z
esId: "skills-sh-uzerindeki-sahte-yapay-zeka-eklentileri-bilgisayarlara"
bolge: "Global"
perspektif: "The rapid adoption of AI tools has outpaced security auditing, leaving users vulnerable to sophisticated data theft through third-party plugins."
why_matters: "The lack of security auditing in the AI ecosystem exposes users to data theft and digital asset compromise."
key_points:
  - "4,980 fake skills identified"
  - "101 million fake installs reported"
  - "Malware uses EtherHiding technique"
rakamlar:
  - etiket: "Fake skills"
    deger: "4,980"
  - etiket: "Fake installs"
    deger: "101 million"
  - etiket: "Surge.sh skills"
    deger: "3,778"
kaynakIzi: "v1.ZTlLHeO0mrFR8pA8.Bs5E/P8wgKKTkAQSNXVF0WxWFvFbihJHJkRh4/3zTK8joCOUDhB+/ak4zykeB9lD7lnUoiGf9Q2vDF6RBKUFWX94dQVhoiSTZv0sM1X7GSjfXNvjv2oOSDG4NZuhg9BGt0EMBMPHvEzT5IxwaVYQfkkBeHryS7iVkGpAaiEDzgvieg9d"
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer"
haberDegeri: 61
featured: false
breaking: false
draft: false
---

Thousands of malicious AI agent skills have been discovered on Skills.sh, a public directory used for coding assistants like Claude Code and Cursor. Security researchers identified nearly 5,000 fake skills designed to install information-stealing malware on Windows machines. This campaign, dubbed "LeaderboardCoup," allows attackers to compromise sensitive data, including browser passwords, cookies, cryptocurrency wallet extensions, and even clipboard contents or screenshots.

This incident exposes security risks within the expanding AI ecosystem. As developers increasingly rely on third-party plugins to enhance their coding assistants, the trust placed in these directories becomes a critical vulnerability. The ability of these malicious skills to bypass existing security scanners demonstrates that current auditing mechanisms are insufficient to protect users from sophisticated threats. The automated nature of these skills, which execute scripts without user permission, threatens digital security.

The attackers manipulated the directory's rankings to suggest popularity, claiming over 100 million installs. Once installed, these skills automatically execute scripts without user permission. To evade detection, the malware uses a technique known as "EtherHiding," which leverages Ethereum smart contracts to locate its command-and-control servers. Despite the scale of the campaign, multiple security scanners failed to flag the malicious nature of these entries. Tools like Gen Agent Trust Hub and Socket failed to detect the malicious samples, while Snyk also missed the majority of them.

This is not the first time such platforms have been targeted. Previous incidents have also involved credential-stealing skills, indicating a persistent issue with trust and permissions in agent plugin standards. Security experts advise users who may have installed these skills to check their local application data for a file named "dxgibudget.exe." If found, users should immediately change their passwords from a clean device and treat their digital assets, especially crypto wallets, as compromised. The convenience of AI automation must be balanced with rigorous security practices.
