---
lang: en
title: "Anthropic AI model discovers 18-year-old flaw in server firmware"
description: "An unreleased internal AI model developed by Anthropic has discovered a critical 18-year-old vulnerability in server firmware code and successfully written a patch."
category: teknoloji
date: 2026-11-30T19:50:52.133Z
esId: "anthropic-yapay-zeka-modeli-sunucu-yaziliminda-18-yillik-acik-buldu"
bolge: "Global"
perspektif: "The ability of AI models to autonomously identify deeply hidden software flaws transforms cybersecurity and highlights the growing race between defenders and attackers."
why_matters: "The ability of AI models to autonomously identify deeply hidden software flaws transforms cybersecurity and highlights the growing race between defenders and attackers."
key_points:
  - "Anthropic model found CVE-2026-97631 in EDK II code"
  - "The vulnerability was rated 9.5 out of 10 in severity"
  - "Google AI independently discovered the same flaw"
rakamlar:
  - etiket: "Severity rating"
    deger: "9.5"
kaynakIzi: "v1.wxBOaoHxHVZui56z.0Dmz2vWXdWEa2/P8ER3mjX3fqYYw9qo9hGD/PPTUS3s0n/uPF9NUO7GI3FnjtyApMFxbZSDMgq6M8A9V/4kZWL1PP0LVcGjo/YDsG6Dnj7VPHAfrip7/MhwQP0T3DcGN/ovrYLMLNV8//4T4Za/16LTZhSbB4d/aqPCXMIl1JFjsrUKHirFINMrlz/LmRYV/tQKNkbPlCvJT+r8F6LCBDBRABkP/QR9mic0nNA2lgHvf//dFY5tJCig6cWtLTD4QsWZlH9Ec9GHvfuEHeksbVaQs6Rq/GhKKj0pVGuD+qV5S5uuuGC0SjQ=="
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/anthropic-ai-model-18-year-old-firmware-flaw-edk-ii"
  - ad: "Unite.AI"
    url: "https://www.unite.ai/anthropic-model-finds-18-year-old-pre-boot-firmware-flaw/"
haberDegeri: 85
featured: false
breaking: true
draft: false
---

An unreleased internal artificial intelligence model developed by Anthropic has identified a critical, 18-year-old security vulnerability residing in foundational server firmware code. Designated as CVE-2026-97631, the flaw dates back to April 2008 and had managed to bypass multiple security audits and revisions over nearly two decades. The AI model pinpointed the vulnerability in September without receiving any specific prompts on where to look, and subsequently generated a patch, detection rules, and tests. A Google AI model independently discovered the exact same flaw around the identical timeframe.

The vulnerability is located within EDK II, an open-source codebase utilized heavily by firmware manufacturers. It allows an unauthenticated attacker to execute arbitrary code while a machine boots over a network before the operating system or security checks initiate. Given a severity rating of 9.5 out of 10, the bug represents a significant risk to server infrastructure globally. This discovery shows the evolving capability of advanced AI models to perform complex code analysis and autonomously remediate software defects faster than traditional methods.

The fix for the vulnerability was merged into the open-source repository in October, but industry experts note that the patch must pass through numerous chipmakers, firmware vendors, and server manufacturers before reaching operational hardware. Anthropic estimates this distribution process will take several months. Until updates are fully deployed, organizations are advised to isolate network setup environments or disable network booting entirely to mitigate potential exploitation risks.

Security researchers emphasize that the speed of AI-driven vulnerability discovery is rapidly outpacing the patching ecosystem. Earlier disclosures indicated that advanced models could flag thousands of potential software flaws within a single month. As automated discovery becomes more common, coordinated disclosure frameworks like Akrites, established with the Linux Foundation, are playing an important role in handling the surge of AI-identified security issues.
