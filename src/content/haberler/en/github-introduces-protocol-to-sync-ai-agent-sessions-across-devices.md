---
lang: en
title: "GitHub introduces protocol to sync AI agent sessions across devices"
description: "A new standard allows developers to maintain AI assistant sessions across desktop, mobile, and cloud environments."
category: teknoloji
date: 2026-12-16T17:50:57.300Z
esId: "github-yapay-zeka-oturumlarini-cihazlar-arasi-tasiyan-yeni-protokolunu"
bolge: "Global"
perspektif: "This development allows AI assistants to maintain sessions and workflows across different devices and environments."
why_matters: "It allows AI assistants to maintain sessions and workflows across different devices and environments."
key_points:
  - "AI sessions can now persist across different devices"
  - "Protocol decouples sessions from specific editor windows"
  - "Libraries available for Rust, TypeScript, Kotlin, Swift, .NET, and Go"
rakamlar:
  - etiket: "Lines of code"
    deger: "400,000"
kaynakIzi: "v1.HWwPFhYh/krKajY9.F/NvK661wEj/MVLUL0L18yrCFpEdZeAn8AyUehVs3k4AvvseUg/KL3pOMfcmFf8pjTfmUEs5t6UECuOsZYygmnOJCUv/Q8ZqIoVVW4AbhJ+t4W439rfFiVqBA8B8nd9Hs9teJjL3ZthASTU8JVa45RgepYXve2kN8pOKpCStUfgKJ2QII6JPh7uCz5yN8kvTFCkEhr/28S7xyHvM417aLiZzGo+No45Wvypcsf61KyYRZKpjL2u7vtzToHtlsbpBu4A3npLgr9G3mmRKUw=="
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/github-agent-host-protocol/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 64
featured: false
breaking: false
draft: false
---

AI assistants in software development are no longer confined to a single editor. GitHub has introduced the Agent Host Protocol (AHP), a new standard that allows developers to maintain AI agent sessions across desktop editors, mobile devices, and cloud environments. This protocol fundamentally changes how AI assistants operate by decoupling sessions from specific applications or windows.

Previously, when an AI assistant ran within a specific code editor extension, the session would terminate if the editor window closed or restarted. This limitation prevented developers from maintaining a consistent workflow across different devices. The new protocol separates sessions from clients, creating an independent structure. Consequently, a developer can start a bug fix on a mobile phone, review the changes in a desktop code editor, and finalize the task by creating a pull request in the cloud.

The protocol utilizes URI-identified channels to manage functionality, handling tasks such as chat, session management, and core commands. In the event of a network interruption, the system replays queued actions, ensuring the session resumes exactly where it left off. GitHub has released this protocol as an open standard, providing libraries for languages including Rust, TypeScript, Kotlin, Swift, .NET, and Go. The transition to this new stack involved refactoring of existing extension codebases.

This development marks a shift from AI assistants being simple tools to becoming persistent partners that span a developer's entire workspace. While this integration offers efficiency, experts have raised questions regarding accountability and the potential for task intent to drift during long-running sessions. This standard moves AI interactions from fragmented tools to a unified, cross-platform experience in software engineering.
