---
lang: tr
title: "Google DeepMind hücre tepkilerini öngören açık kaynaklı model duyurdu"
description: "Google DeepMind, ilaçların ve genetik müdahalelerin hücreler üzerindeki etkilerini önceden tahmin eden CellGemma modelini erişime açtı."
category: bilim
date: 2026-12-02T07:50:58.595Z
esId: "google-deepmind-releases-open-biological-model-for-cell-drug-response"
bolge: "Küresel"
perspektif: "Bu model, ilaç keşfi ve kanser tedavisi alanlarında deney süreçlerini dijital ortama taşıyarak bilimsel araştırmaları hızlandırıyor."
why_matters: "Bu model, ilaç keşfi ve kanser tedavisi alanlarında deney süreçlerini dijital ortama taşıyarak bilimsel araştırmaları hızlandırıyor."
key_points:
  - "CellGemma, 564 milyondan fazla hücre durumu üzerinde eğitildi."
  - "Model, tek bir iş istasyonu grafik kartı üzerinde çalışabiliyor."
  - "Sistem Apache 2.0 lisansıyla açık kaynak olarak yayımlandı."
rakamlar:
  - etiket: "Eğitim verisi"
    deger: "564 milyon hücre"
  - etiket: "Bellek ihtiyacı"
    deger: "18 GB VRAM"
kaynakIzi: "v1.i5o1eM/0FrK4c0GJ.NH6wBOBD8KnmlStaC7x0BCWPfseg20OiLVIQgmup4P2roxj/WW/5PEIVTAMFyG31Yc3K5OcKgBhYWDhCxYgUBtoxZMYGLPRBD95oZwyxl5x+sKWvMseP7jWNB8NDl07jd4jv0GgNC459yRTnxTzuYgSajJiqkPnB0ZUT9fMvCwomNkZ7Kdn8PaOdQg=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/01/google-deepmind-cellgemma-open-model-cell-response/"
haberDegeri: 85
featured: false
breaking: false
draft: false
---

Google DeepMind ve Google Research, hücrelerin ilaçlara, sitokinlere ve CRISPR düzenlemelerine verdiği tepkileri öngörmek üzere tasarlanan CellGemma adlı yeni açık biyolojik temel modelini duyurdu. Gemma 4 E4B altyapısı üzerine kurulan ve Apache 2.0 lisansıyla yayımlanan bu sistem, geleneksel sohbet botlarından farklı olarak metin üretmiyor; hücre ve tedavi verilerini okuyarak gen ekspresyonundaki değişimleri tahmin ediyor.

Geliştirilen sistem, küçük moleküllerden hasta tümör tedavilerine kadar geniş bir yelpazeyi kapsıyor ve 564 milyondan fazla hücre durumu üzerinde eğitildi. Model, verileri işlerken her geni ayrı bir belirteç olarak ele alıyor ve iki aşamalı bir mimariyle çalışıyor. İlk aşamada Gemma 4 çekirdeği gen artış veya azalışlarını belirlerken, ikinci aşamadaki küçük bir yapay zekâ katmanı bu verileri ifade vektörlerine dönüştürüyor.

Araştırma ekibinin paylaştığı bilgilere göre CellGemma, test edilen tüm veri setlerinde temel ortalama tahmin yöntemlerini geride bırakmayı başardı. Özellikle bilinmeyen ilaçlar üzerinde yapılan testlerde kayda değer başarı oranları elde edildi. Akademik ortaklar ayrıca modelin simülasyon yeteneklerini canlı kanser hücreleri üzerinde test ederek, bazı ilaç ön tedavilerinin hedefe yönelik kanser hücrelerini görünür kılmasını sağladığını gösterdi.

Modelin ağırlıkları, kodları ve yardımcı dosyaları Hugging Face üzerinden paylaşılırken, geliştiriciler için Colab defterleri ve tarayıcı demoları da sunuldu. Sistem, tek bir iş istasyonu grafik işlemcisi üzerinde çalışabiliyor ve tam hassasiyet modunda yaklaşık 18 gigabayt video belleği gerektiriyor. Google ayrıca bir Colab defteri, tarayıcı demosu ve Google AI Studio erişimi de sunuyor.
