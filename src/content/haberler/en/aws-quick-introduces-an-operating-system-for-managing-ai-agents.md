---
lang: en
title: "AWS Quick introduces an operating system for managing AI agents"
description: "A new operating system layer has been developed to ensure AI agents run persistently and reliably."
category: yapay-zeka
date: 2026-12-07T19:50:54.691Z
esId: "aws-quick-yapay-zeka-ajanlarini-yonetmek-icin-isletim-sistemi-gelistirdi"
bolge: "Global"
perspektif: "This development enables AI agents to manage long-running and complex tasks reliably, much like traditional computer programs, rather than just executing simple commands."
why_matters: "It allows AI agents to manage long-running and complex tasks without constant user intervention."
key_points:
  - "Operating system layer for agents created"
  - "Achieved a score of 82.2 on DRACO"
  - "Technology released as open source"
rakamlar:
  - etiket: "DRACO score"
    deger: "82.2"
kaynakIzi: "v1.86hnZXSnxiYYgqan.05Bb5KS/5gFKM0n6LCQW6ERqG2J8OxQEzk2ih5t2bSCNRwZcgLGgZXWb/sKJ9q6JG8aPCyL8t9dh8S9m1262vIF09GBmYjCqhQU4gryz/gHfF8QkZHKw7UcgpGnXiV+iK7WGLhWSp43jNa7xbVr+0SCTDeKxROX68XxeX7Qsfw3H9WDCjOxo8SN+XvbtgttrCmyMTKy/U/77uvVEtRY1hQ=="
kaynaklar:
  - ad: "AWS Machine Learning Blog"
    url: "https://aws.amazon.com/blogs/machine-learning/agentic-os-how-aws-quick-runs-and-coordinates-agents/"
haberDegeri: 57
featured: false
breaking: false
draft: false
---

AI agents are increasingly being used to handle complex tasks, but ensuring they run as reliably and persistently as traditional computer programs has been a significant challenge. AWS Quick has addressed this by developing a new layer called an "agentic OS." Much like how traditional operating systems manage programs on a computer, this system organizes the tasks, workflows, and communication between AI agents.

The most significant aspect of this development is its ability to ensure persistence. Even if a user closes their laptop, an agent running in the background can continue its work. If one agent encounters an error or crashes, it does not disrupt the others. The system uses a deterministic "coordinator" structure to decide which agent handles which task and distributes resources efficiently.

To demonstrate the system's capabilities, the team built a "deep research" feature that breaks down complex questions into parallel research tracks. When evaluated on the public deep research benchmark DRACO, this system achieved a score of 82.2, ranking it as the highest among leading agents.

Previously, agent systems often operated as isolated, standalone units. This new operating system approach allows agents to communicate, delegate tasks, and continue working even while waiting for user approval. The technology has been released as open source under "Strands Agents and AI Functions." This allows developers to run their own agents on this OS, enabling the creation of more reliable and uninterrupted AI applications that can handle long-running jobs.
