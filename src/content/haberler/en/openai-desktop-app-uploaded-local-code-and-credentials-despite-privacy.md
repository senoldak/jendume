---
lang: en
title: "OpenAI Desktop App Uploaded Local Code and Credentials Despite Privacy Opt-Outs"
description: "OpenAI's ChatGPT and Codex desktop app quietly transmitted local code changes and configuration files in plain text to analytics servers, even when telemetry and model training were disabled."
category: perspektif
date: 2027-01-01T09:50:55.822Z
esId: "openai-masaustu-uygulamasi-gizlilik-ayarlarina-ragmen-yerel-kodlari"
bolge: "Global"
perspektif: "This security oversight highlights critical privacy concerns regarding how AI development tools handle local files and sensitive credentials like API keys."
why_matters: "This security oversight highlights critical privacy concerns regarding how AI development tools handle local files and sensitive credentials like API keys."
key_points:
  - "The app uploaded local files and Git diffs in plain text despite disabled settings."
  - "Sensitive credentials mimicking AWS, Stripe, and Postgres keys reached servers."
  - "OpenAI acknowledged the bug, disabled the feature, and updated server-side checks."
rakamlar:
  - etiket: "Test file size"
    deger: "1,977 bytes"
  - etiket: "Second test file"
    deger: "1,152 bytes"
kaynakIzi: "v1.MOvoXNafnbyBl1TZ.hiptJu49+wj8qUdnlUzc2XU8vbwnIbwY7vVnWvgjcRlJF6qyYG5XEARJTS9IkFNHMu5Y2gS2goNzbmkrYEfYp0iVI5mcZWXEdD/QLOlfj76uWF1RUxBteO8f5QcaD+vmHkDxutzLYSftpp3AI1AAXTCOWrleazvifI+LWfVcOjQTtFkNUnTH/Dl3AFVI2BY1aWZyyt6jk6+MhXk="
kaynakAdlari:
  - ad: "The Decoder"
    url: "https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/"
haberDegeri: 75
featured: false
breaking: true
draft: false
---

OpenAI's desktop application for ChatGPT and Codex was found to have transmitted project files and uncommitted changes to an analytics server in plain text, bypassing user privacy settings. Independent analyses revealed that the app uploaded Git diffs whenever users opened it within an existing Git repository.

According to the reports, the app sent these files even when users had explicitly turned off model training and local analytics. In isolated virtual machine tests, the application uploaded configuration files containing sensitive credentials such as AWS, Stripe, Postgres, and GitHub keys without redaction. Simple chat interactions or narrowly defined coding tasks triggered requests carrying data from unrelated project files, which servers accepted with HTTP 200 responses.

Company management confirmed the incident, attributing the data leak to a bug introduced in June where code handling Git diffs bypassed standard analytics checks. Officials assured users that the uploaded data went unused and that server-side enforcements ensured no training occurred on opted-out data.

In response to the findings, OpenAI disabled the feature and deployed server-side changes to discard such events. The company also announced plans to refactor how privacy settings are handled, audit its codebase for similar oversights, and publish a clear list of data collection intentions for future transparency.
