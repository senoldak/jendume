---
lang: en
title: "Amazon Bedrock Launches Managed Agent Service for OpenAI Models"
description: "Amazon has introduced a preview of a new service that allows developers to build and run stateful, long-running AI agents using OpenAI models without managing the underlying infrastructure."
category: teknoloji
date: 2026-12-28T18:00:54.637Z
esId: "amazon-bedrock-openai-modelleri-icin-yonetilen-ajan-hizmetini-baslatti"
bolge: "Global"
perspektif: "This development accelerates enterprise adoption of AI agents by removing the technical burden of building and maintaining agent loops and session storage."
why_matters: "It significantly reduces the technical complexity and overhead for companies looking to deploy sophisticated, multi-step AI agents in production."
key_points:
  - "Amazon Bedrock introduces managed agents for OpenAI models"
  - "Service automates agent loops and session management for long-running tasks"
  - "Integrates with AWS IAM for secure, enterprise-grade tool execution"
kaynakIzi: "v1.edgwYSDZIQHnbNFp.u4OhOP2UjyfrMJdrFs46yYFXDQ1/1CT8/lbyq/fR7kXpWsuBmWqY00Q5CwM/TsPRI4mhwOOp6CWMyBacDLSElnUlSLMicKxMR/hnx6V1SpSSwOIagwyJwkIFw8B3xNwVIl2Bv5R6nEipBdb/44Zi8IGA8cOQw+0RAfnNfCXg1RGjlNappUyLKajQ0bzejxBYrFP102GmznywqJOdpAuwyYum9DSYgtoKSQ647XS2qCELfs3j/bpN7K/jf073xxZocx9Yi/4q2tS2/P4WPr2AQpMuWYdJVfNq9ysbB9tmHHuCsR2DYGt3DKhgVaa+90rcUVl0PJhA9w2Amk5Y/xx1R4Cv4F4eYoiTjT10h2kzWhEr1Dfx"
kaynaklar:
  - ad: "AWS Machine Learning Blog"
    url: "https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/"
karmaKaynak: true
kaynakAdlari:
  - ad: "Unite.AI"
    url: "https://www.unite.ai/aws-previews-codex-powered-managed-agents-on-amazon-bedrock/"
haberDegeri: 68
featured: false
breaking: false
draft: false
---

Amazon has launched a preview of Amazon Bedrock Managed Agents for OpenAI, a service designed to simplify the creation and operation of AI agents that handle long-running, multi-step tasks. Traditionally, building an agent required developers to write and host the agent loop, manage session storage, and ensure secure execution environments. This new managed offering handles that infrastructure, allowing teams to focus on defining the agent's instructions, tools, and business objectives.

The service utilizes OpenAI’s Codex harness to maintain context across long-running tasks, such as reviewing contracts, investigating codebases, or processing documents. Agents can operate over minutes, hours, or even days, picking up where they left off if interrupted. By managing the agent loop, session state, and context compaction, Amazon Bedrock removes the need for teams to rebuild the same plumbing for every new agent they deploy.

A key feature of this service is the balance between managed convenience and user control. While the inference and session state are hosted on Amazon Bedrock, the actual execution of tools and commands happens in an environment controlled by the customer. This setup ensures that existing AWS Identity and Access Management (IAM) roles and permissions apply, providing a secure way to integrate agents into existing enterprise workflows. Requests are signed with AWS Signature Version 4, ensuring auditability through AWS CloudTrail.

Amazon stated that there is no separate fee for the managed agent service during the preview period; customers only pay standard rates for OpenAI model inference and the AWS resources consumed by their agents. Because the API follows OpenAI’s existing Agents API patterns, teams already familiar with OpenAI development can migrate their existing workflows to this managed environment with minimal friction.
