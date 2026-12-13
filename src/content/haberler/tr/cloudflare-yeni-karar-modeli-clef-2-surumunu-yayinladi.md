---
lang: tr
title: "Cloudflare yeni karar modeli Clef 2 sürümünü yayınladı"
description: "Cloudflare, açık ağırlıklı ikinci nesil karar modeli Clef 2 sürümünü Workers AI üzerinde kullanıma sundu."
category: teknoloji
date: 2026-12-13T03:50:53.661Z
esId: "cloudflare-launches-clef-2-open-weight-decision-model"
bolge: "Küresel"
perspektif: "Clef 2, geleneksel metin üretimi yerine olasılık ve puanlama yaparak geliştiricilere yanıtlar sunuyor."
why_matters: "Geliştiricilere metin üretmek yerine doğrudan olasılık ve puan döndüren bu modeller, otonom iş akışları ve kod tabanlı karar mekanizmaları için kullanılıyor."
key_points:
  - "Clef 2 modeli Workers AI üzerinde yayına alındı"
  - "Model, istek başına 32 adede kadar görsel kabul ediyor"
  - "Girdi token maliyeti milyon token başına 0,24 dolar olarak belirlendi"
rakamlar:
  - etiket: "Parametre"
    deger: "57B"
  - etiket: "Girdi maliyeti"
    deger: "0,24 dolar"
  - etiket: "Görsel limiti"
    deger: "32"
kaynakIzi: "v1.3d9xTYzv3sQ4qkao.3XSRmSDxIwPLMyXICSsi0nCtwgX6K7UwO4ll/CRJ3fZ0hrZny2tHWTSh0O5E9xsExMTNNC2jIAfcI7NUkMNm8YEOqiByN1QbNQ2eRUsuJ+GK2r12L3mlBWwKSLidljO6sxaWQyCawisepvMIHYlPxuxWNvB1ryM5ZKsc0bX5wW4ZWjhV"
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/12/cloudflare-clef-2-decision-model-workers-ai/"
haberDegeri: 60
featured: false
breaking: false
draft: false
---

Cloudflare, popüler açık ağırlıklı karar modelinin ikinci versiyonu olan Clef 2 modelini duyurdu. Yeni model, doğrudan Workers AI platformu üzerinden geliştiricilerin erişimine açıldı ve Hugging Face üzerinden Apache 2.0 lisansıyla paylaşıldı. Geliştiriciler bu sürüm sayesinde kodlarının dallanabileceği türden yanıtlar alabiliyor.

Sistem, metin üretmek yerine bir duruma karşılık tüm izinleri tek seferde puanlayan çok modlu bir yapı sunuyor. Qwen4 tabanlı karışık uzman mimarisiyle çalışan model, istek başına otuz iki adede kadar görsel kabul edebiliyor. Önceki sürüme kıyasla görsel işleme kapasitesi artırıldı.

Model, kendi test tablolarında 12 karar testinden 9'unda lider konumda yer alıyor. MMLU-Pro testinde yüksek skorlar elde eden model, özellikle sınıflandırma ve akıl yürütme alanlarında öne çıkıyor. Buna karşın bazı belirli testlerde ve maliyet konusunda rakiplerinin gerisinde kalabiliyor.

Çalışma hızı açısından da ciddi geliştirmeler içeren sistem, tipik bir istekte yaklaşık yüz milisaniye gibi sürelerde yanıt veriyor. Uzun girdilerde gecikme süreleri önceki sürüme göre azaldı. Fiyatlandırma tarafında ise girdi token maliyeti belirli bir düzeyde tutulurken çıktı tokenleri ücretsiz sunuluyor.

Dağıtım seçenekleri arasında bulut platformunun kendi servisleri ve Hugging Face üzerinden kendi sunucularında barındırma yer alıyor. Geliştiriciler model kimliğini güncelleyerek mevcut sistemlerini kolayca yeni sürüme taşıyabiliyor. Model, Hugging Face üzerinden Apache 2.0 lisansıyla sunuluyor.
