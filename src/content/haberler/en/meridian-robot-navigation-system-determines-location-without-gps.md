---
lang: en
title: "Meridian Robot Navigation System Determines Location Without GPS"
description: "A newly developed AI-based system called Meridian enables robots to determine their location by analyzing their surroundings without relying on satellite signals."
category: teknoloji
date: 2026-12-29T19:50:58.530Z
esId: "meridian-robot-navigasyon-sistemi-gps-olmadan-konum-belirliyor"
bolge: "Global"
perspektif: "This technology enables autonomous robots to operate in challenging environments where GPS infrastructure is unavailable or unreliable, transforming exploration and rescue operations."
why_matters: "By eliminating dependence on GPS, this system allows robots to navigate autonomously in the most challenging and remote areas, significantly expanding exploration capabilities."
key_points:
  - "Localization without GPS signals"
  - "Capability to operate across different seasons"
  - "Potential for space exploration and field missions"
rakamlar:
  - etiket: "Test distance"
    deger: "20 kilometers"
  - etiket: "Error margin"
    deger: "2.5 meters"
kaynakIzi: "v1.MwQ0D4QEPSeHhvkS.6DUqUtPXCFiMI+2E0Aq4AhH0+qCfPQLAMamgN8lnmcIAdUToJqXWP4F8X+DPvTrY+CPLJFWu55mL0iJtHD6FlcWTGb2ewACC7OKmto2Bc8vXWFzRNSZpJ6M7HwSPql5WYJCp21GlFKv++HArCUfC/rQfAJuzUZAM/o2HTCRhHTNPPq3p5aM4iZGzu/F5JLH+Hb8="
kaynakAdlari:
  - ad: "DonanımHaber"
    url: "https://www.donanimhaber.com/gps-e-ihtiyac-duymadan-konumunu-bulabilen-robot-gelistirildi--214814"
haberDegeri: 62
featured: false
breaking: false
draft: false
---

A new AI-based navigation system called Meridian enables robots to determine their precise location without relying on GPS signals. The system functions by comparing ground-level camera data captured by the robot with pre-existing aerial or satellite imagery. The robot converts objects in its surroundings, such as trees, paths, and benches, into a geometric model composed of points and lines. This model is then matched against corresponding features in aerial maps. By incorporating the robot's own movement data, the system filters out incorrect matches and continuously refines the location data over time.

This technology paves the way for autonomous robots to operate effectively in environments where GPS is unavailable or unreliable. It offers a significant advantage for challenging field operations such as search and rescue, agriculture, and forestry. Furthermore, it could provide a critical solution for exploration rovers on planets like Mars or the Moon, where GPS infrastructure does not exist. In field tests covering a total route of 20 kilometers, the system achieved an average error margin of 2.5 meters. Supported by existing autonomous driving datasets, the system demonstrates success even under varying seasonal conditions. For instance, a robot navigating through a forest in winter can successfully determine its location using aerial imagery captured when the trees were in full leaf.

The system's success depends on the availability of detailed aerial imagery and the presence of distinct reference points in the environment. Consequently, performance may decrease in featureless areas like deserts. Meridian addresses only the localization aspect of autonomous navigation; additional technologies are still required for obstacle avoidance and path planning.
