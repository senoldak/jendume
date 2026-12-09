---
lang: en
title: "ServiceNow launches open protocol for AI agents to share problem-solving knowledge"
description: "ServiceNow has introduced an open-source protocol that allows AI agents and human teams to save and reuse successful problem-solving workflows across different tools."
category: teknoloji
date: 2026-12-09T15:51:06.574Z
esId: "servicenow-yapay-zeka-ajanlarinin-deneyimlerini-paylasmasini-saglayan-yeni-proto"
bolge: "Global"
perspektif: "This development allows AI agents to build upon past successes rather than solving the same problems repeatedly, significantly increasing efficiency and consistency in enterprise workflows."
why_matters: "Enabling AI agents to share past experiences reduces redundant work and improves organizational efficiency."
key_points:
  - "The protocol allows AI agents to save and reuse problem-solving records."
  - "29 launch partners include Google Cloud, IBM, and Accenture."
  - "The implementation is licensed under Apache 2.0."
rakamlar:
  - etiket: "Launch partners"
    deger: "29"
kaynakIzi: "v1.u7i3vduxoWJtl6VB.BHKR7zi4t6Ir8L+IPic7Ev8426rykIbxnyNMqzp/s3wXWAQOiPRf1bP+zl36OQ6PmKS0euCq7aI9df6wZUceREIOQhXPc7RTRDq/dB91twPJ4VHtC9bENUJkQqtE9cqXjKxbFoi98kgGm+dowA=="
kaynakAdlari:
  - ad: "Unite.AI"
    url: "https://www.unite.ai/servicenow-craft-sharing-protocol-ai-agents/"
haberDegeri: 52
featured: false
breaking: false
draft: false
---

ServiceNow has released the Craft Sharing Protocol, an open specification designed to help teams capture the knowledge gained by AI agents and humans while solving specific problems. This new format allows other agents to discover and utilize these "crafts" in future sessions, even when using different compatible software tools. By enabling the reuse of successful solutions, the protocol aims to eliminate redundant work and streamline complex enterprise operations.

The core concept involves saving a versioned record of a procedure, including notes on when it applies and cases where it should be avoided. Because a fix that works for one team might depend on specific software versions or internal policies, the protocol mandates human approval at every stage: creation, sharing, importing, and updating. This ensures that the knowledge remains reliable and context-aware. The release includes 29 launch partners, such as Google Cloud, IBM, Accenture, and Replit, who are expected to pilot the protocol within their respective environments.

From a technical perspective, the reference implementation is licensed under Apache 2.0 and supports storage in local filesystems or GitHub repositories. This gives teams control over their data, allowing them to keep records in a repository they manage rather than sending them to a central registry. Each published revision includes a unique fingerprint, enabling teams to verify that the files they retrieve match the version they originally reviewed. While ServiceNow engineers are already using the implementation, the company notes that they have not yet measured how frequently agents successfully identify the correct "craft" when one is available. Ultimately, this protocol represents a shift toward making AI agents not just task-executors, but active contributors to an organization's collective intelligence and operational memory.
