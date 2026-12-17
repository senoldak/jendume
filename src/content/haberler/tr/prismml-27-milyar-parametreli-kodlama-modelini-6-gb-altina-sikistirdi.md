---
lang: tr
title: "PrismML, 27 milyar parametreli kodlama modelini 6 GB altına sıkıştırdı"
description: "PrismML, geliştirdiği yeni modelle yüksek performanslı kodlama yeteneklerini standart ev bilgisayarlarında çalışabilecek boyuta indirdi."
category: teknoloji
date: 2026-12-17T13:50:50.334Z
esId: "prismml-compresses-27-billion-parameter-coding-model-under-6gb"
bolge: "Küresel"
perspektif: "Bu gelişme, güçlü yapay zekâ modellerinin pahalı sunuculara ihtiyaç duymadan kişisel bilgisayarlarda çalışmasını sağlayarak yazılım geliştirme süreçlerini demokratikleştiriyor."
why_matters: "Güçlü yapay zekâ modellerinin yerel donanımlarda çalışabilmesi, yazılımcıların bulut bağımlılığını azaltarak gizlilik ve maliyet avantajı sağlıyor."
key_points:
  - "Model 6 GB'tan daha az yer kaplıyor"
  - "Orijinal performansın %90'ını koruyor"
  - "Standart tüketici donanımlarında çalışabiliyor"
rakamlar:
  - etiket: "Model boyutu"
    deger: "6 GB altı"
  - etiket: "Parametre sayısı"
    deger: "27 milyar"
  - etiket: "Performans koruma"
    deger: "%90"
  - etiket: "Araç çağırma skoru"
    deger: "77,2"
kaynakIzi: "v1.np9MKQz+75KTIQg8.0gtT0HET7gL0GUEaljMckRZJG9+m7TFeEALYR+CZB0Rha8u7RJ0wgSJfnoYb64F7c5AoP1zOYCSFaJjEE/gVgGXrQ2pldET0RaCg+L3+tlPXyBFY/+CumqVBpQU76KnuSCtOjQM1Og5U4AoNE9JadC7g+Q=="
kaynakAdlari:
  - ad: "KDnuggets"
    url: "https://www.kdnuggets.com/this-27b-ai-coding-model-is-smaller-than-6gb"
haberDegeri: 59
featured: false
breaking: false
draft: false
---

PrismML, "Ternary Bonsai 2.5 27B" adlı yeni yapay zekâ modelini duyurdu. Bu model, 27 milyar parametreye sahip olmasına rağmen, "ternary quantization" (üçlü nicemleme) tekniği sayesinde 6 GB'tan daha az bir depolama alanına sığdırılabiliyor. Büyük yapay zekâ modelleri genellikle çok güçlü ve pahalı ekran kartları gerektirir. Bu yeni teknik, 27 milyar parametrelik güçlü bir modelin, standart bir oyun bilgisayarında bile yerel olarak çalışmasına olanak tanıyor. Yazılımcılar artık bulut tabanlı servislere bağımlı kalmadan, kendi donanımları üzerinde gelişmiş kodlama asistanlarını kullanabiliyor.

Model, orijinal Qwen3.8-27B modelinin performansının yaklaşık %90'ını koruyor. Araç çağırma (tool-calling) testlerinde 77,2 puan alarak orijinal modelin 77,7'lik skoruna oldukça yaklaşıyor. PrismML, ağırlıkları 16-bit veya 8-bit yerine -1, 0 ve +1 değerlerine indirgeyen bir yöntem kullanıyor. Bu, modelin etkin hassasiyetini ağırlık başına yaklaşık 1,76 bite düşürüyor.

Kullanıcılar, llama.cpp gibi araçlar sayesinde bu modeli kendi bilgisayarlarında kolayca çalıştırabiliyor ve OpenAI uyumlu API'ler üzerinden kendi uygulamalarına entegre edebiliyor. Bu gelişme, yapay zekâ modellerinin daha erişilebilir ve verimli hale gelmesi açısından önemli bir adım. Özellikle sınırlı VRAM kapasitesine sahip cihazlarda bile karmaşık kodlama görevlerini yerine getirebilen bu model, yerel yapay zekâ uygulamalarının yaygınlaşması için yeni bir kapı aralıyor.
