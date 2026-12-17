---
lang: en
title: "Anthropic and Arm expand AI standard for industrial hardware"
description: "Anthropic and Arm are expanding the Model Hardware Standard to allow artificial intelligence agents to communicate with sensors and robots from different manufacturers."
category: teknoloji
date: 2026-12-17T05:50:49.604Z
esId: "anthropic-ve-arm-endustriyel-cihazlar-icin-yapay-zeka-standardi"
bolge: "Global"
perspektif: "This standard makes industrial automation more accessible by enabling artificial intelligence agents to work with multi-vendor hardware through a common interface."
why_matters: "This standard allows artificial intelligence agents to communicate with industrial hardware through a standardized interface."
key_points:
  - "Anthropic and Arm expand the Model Hardware Standard project"
  - "The standard connects AI agents to multi-vendor robots and sensors"
  - "The project is currently in the research preview stage"
kaynakIzi: "v1.aFfdagCTVn0tkb8k.lSGMOElAncP2wwDq2auWu+w+Rbz7mjNi4Fjmjb7FWcJfM8ZXRHAlHC+yslbbwYHMwvajrUvhbrL7r48qhk0ZZkS5WSrhzbbDAenE1LfOUYPKXnmJZuNXq86xkZh6eTDpj8u1mvevEEVeHopQ11RGWbdVOGJS0ZoQvzjkxmQ8Qg=="
kaynakAdlari:
  - ad: "Teknoblog"
    url: "https://www.teknoblog.com/anthropic-ve-arm-model-hardware-standard-i-genisletiyor/"
haberDegeri: 66
featured: false
breaking: false
draft: false
---

Anthropic and Arm are collaborating to enable artificial intelligence agents to connect with sensors, cameras, and robots from various manufacturers through a common interface. The two companies detailed how the Model Hardware Standard (MHS), developed alongside the HHMI Janelia Research Campus, has been expanded from a single experimental setup to device groups across a network. Anthropic is not launching a new feature for Claude; the standard remains in research preview and is planned for open-source release.

Running devices from different brands on the same software in a production line often creates compatibility problems. The Model Hardware Standard aims to reduce these problems by describing the capabilities of each device in a standardized format. An agent can learn what operations a piece of equipment offers and request authorized actions. For instance, a camera can capture an image of a part, and the agent can then request a permitted operation from another device on the same line based on that visual data.

The project has its roots in research laboratories. Anthropic shared the initial research preview of its work with Janelia on August 27, focusing on running different lab devices within the same workflow. The recent announcement details Arm's contribution as a co-developer regarding networking and expanding the standard to industrial equipment. Arm's Device Connect contribution enables the description, network discovery, and access permission management of device functions.

System security and authorization processes remain central to this framework. Accessing temperature readings from a sensor and commanding a robot to move do not fall under the same security clearance. Equipment owners determine which agents can connect and what actions they can request, while the hardware continues to enforce its own safety boundaries. Arm's contribution also allows sensors with limited memory to transmit data directly without requiring an intermediate computer.

Various companies are adopting the standard. Arm notes that support has been added to AWS's Strands Agents toolkit, while Universal Robots demonstrated the technology and aims to offer agent control as an option in PolyScope X. NXP is exploring integration, and Oracle has joined the research preview. Practical deployment in facilities requires evaluating device and software support independently.
