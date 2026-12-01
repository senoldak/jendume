---
lang: en
title: "Amazon team open sources autonomous engineering agents for software development"
description: "Amazon's Strands team has released Strands Factory, an open-source reference architecture of autonomous agents for routine software engineering tasks."
category: teknoloji
date: 2026-12-01T21:50:52.612Z
esId: "amazon-ekibi-muhendislik-gorevleri-icin-acik-kaynakli-yapay-zeka-ajanlari-yayinl"
bolge: "Global"
perspektif: "Automating routine engineering tasks like bug fixing and code reviews streamlines software development and frees engineers to focus on complex problem-solving."
why_matters: "Autonomous engineering agents accelerate the software development lifecycle by handling repetitive coding tasks and improving codebase hygiene."
key_points:
  - "Strands Factory is open-sourced as an autonomous agent architecture for engineering."
  - "It handles code reviews, bug reproduction, and pull request generation."
  - "Security is enforced by separating agent runtimes from sandboxed environments."
rakamlar:
  - etiket: "Volume"
    deger: "40 GiB"
kaynakIzi: "v1.UIumezCuj8te9laJ.cgyIMV0inWCKq7DkVV1n0iLrNBmlQQVSe3hUcvYBiJze9nyofhNvG5TqhUBIwyW0zgwhSOmfOOQiPFlC8+GHKfqmehh8NfRdW5Gb+GvrbWnF1Mm3SfQmJcjlSyHt7wRVzQYq/Ec32YGhID+MLKzMf0qg1MgGe3R+sdYNdI+ktPkfeVwt1CAnWH3/jTUIK7TZ0CY9CGu0SWq/Y12mkcfTpiUL5AldBQEXNoaNz8gc6Up7aZhwmOMcLU5+TxVvSdkmVi+U/uyWGJV61zU="
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/aws-strands-rust-preview/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 76
featured: false
breaking: false
draft: false
---

Amazon's Strands team has made codebases publicly available by releasing Strands Factory, which functions as a reference setup using the Strands Harness and Harness SDK. Developed by Arron Bailiss and Murat Kaan Meral, the project acts as an autonomous agent framework designed to handle day-to-day engineering duties such as triaging issues, reproducing bugs, writing code fixes, and reviewing pull requests. The factory deploys directly into customer AWS accounts using Amazon Bedrock AgentCore Runtime.

Engineers can interact with the system through multiple interfaces, including GitHub mentions and Actions, Slack, web UI, and command-line clients. Sessions remain durable per issue or chat thread, while team and personal memory are managed via Amazon Bedrock AgentCore Memory. AWS principal developer advocate Morgan Willis noted that because it is delivered as a software development kit and library, developers can package and run their code across various environments, including Lambda.

Security architecture separates the agent runtime from the execution sandbox. Credentials and sessions stay securely within the runtime, which lacks a shell, while model-generated commands run inside a sandbox equipped with shell and git access alongside persistent workspaces. In the current Strands deployment, this utilizes 40 GiB volumes, and the agent refuses to start without an active sandbox. On GitHub, the agent operates similarly to an external contributor, requiring human approval before merging changes.

Beyond basic chat tasks, the factory can autonomously run experiments, check dependencies, and draft release notes. Subagents launch with fresh contexts, allowing orchestrators to synthesize reports rather than blindly relaying outputs. Although the project remains experimental, its source and CDK stacks are now available in the Strands devtools repository for developers seeking to automate their engineering workflows.
