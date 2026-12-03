---
lang: tr
title: "NVIDIA, ilişkisel veriler üzerinde yapay zekâ eğitimi sağlayan Kumo Engine'i açtı"
description: "NVIDIA, büyük ölçekli veritabanlarında yapay zekâ modellerinin eğitimini hızlandıran açık kaynaklı Kumo Engine aracını duyurdu."
category: teknoloji
date: 2026-12-03T09:50:56.018Z
esId: "nvidia-releases-open-source-kumo-engine-for-training-ai-on-relational-data"
bolge: "Küresel"
perspektif: "Şirketler, devasa veri yığınlarını işleyerek yapay zekâ modellerini daha hızlı ve verimli eğitiyor."
why_matters: "Kurumsal verilerin karmaşıklığını basitleştirerek, yapay zekâ modellerinin daha az bellek ve zaman harcayarak eğitilmesini mümkün kılıyor."
key_points:
  - "İlişkisel veriler üzerinde doğrudan grafik tabanlı eğitim imkânı"
  - "RAM yerine NVMe SSD kullanımıyla devasa veri setlerini işleme kapasitesi"
  - "Geleneksel yöntemlere göre %36 daha kısa eğitim süresi"
rakamlar:
  - etiket: "Düğüm sayısı"
    deger: "50 milyar"
  - etiket: "Eğitim hızı artışı"
    deger: "%36"
  - etiket: "Bağlantı sayısı"
    deger: "175,5 milyar"
kaynakIzi: "v1.vsbLXPy86R5oSOuM.aYQbvRzS+2HUVdr0HjqD5PSibRbjwxAp0jqtqHkVJJsTZmsRHkS7fTcdPE2vzj2h4gVhTLQKPwBSQuglNRxC20h6Pq1aZ+y8q6o7fYMZaTfmQi4Kkojs5Zm18OfRNaoQvMcI5zwVW5IwWnhSXMhzfSItzqhwB8T1uEww37qz7Fosp841UKaxv1io2BLFIHb6xw=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/03/nvidia-kumo-engine-open-source-relational-graph-learning/"
haberDegeri: 85
featured: false
breaking: false
draft: false
---

NVIDIA, büyük ölçekli verilerle çalışan yapay zekâ modellerinin eğitimini hızlandırmak için geliştirdiği Kumo Engine'i açık kaynaklı hale getirdi. Bu yeni araç, şirketlerin veritabanlarında bulunan karmaşık ve birbirine bağlı veriler üzerinde, veriyi önceden düzleştirmeye gerek kalmadan doğrudan tahmin modelleri eğitilmesine olanak tanıyor. Geleneksel yöntemlerde, veritabanındaki tablolar birleştirilip özetlenerek "düz" bir yapıya dönüştürülür, bu da verideki ilişkisel yapının kaybolmasına neden olur. Kumo Engine ise bu yapıyı koruyarak veriyi bir grafik olarak işliyor.

Sistemin kalbinde, Rust diliyle yazılmış DiskGraph teknolojisi yer alıyor. Bu teknoloji, verileri RAM yerine doğrudan NVMe SSD'lerden okuyarak, belleğe sığmayacak kadar büyük veri setlerinin bile işlenmesini sağlıyor. Testlerde 50 milyar düğüm ve 175,5 milyar bağlantı içeren devasa bir ticaret grafiği üzerinde çalışan sistem, geleneksel yöntemlere kıyasla çok daha hızlı sonuçlar verdi. Örneğin, 2 adımlı veri erişiminde, benzer bir sistem olan DuckDB'ye göre 8 kat daha hızlı performans sergiledi.

Bu araç, kurumsal verilerle çalışan yapay zekâ modellerinde eğitim süresini kısaltıyor ve bellek kullanımını optimize ediyor. Eğitim sürelerini kısaltan ve bellek kullanımını optimize eden bu araç, aynı zamanda Apache 2.0 lisansıyla sunularak geliştiricilerin kullanımına açıldı. Eğitim süreçlerinde PyTorch Geometric (PyG) gibi popüler kütüphanelere kıyasla %36 daha kısa sürede eğitim tamamlayabilen Kumo Engine, doğruluk oranında ise çok küçük bir farkla (0,67 puan) rekabetçi kalmayı başarıyor.

Kumo Engine, sadece bir hız aracı değil, aynı zamanda yapay zekâ modellerinin gerçek dünya verileriyle nasıl daha verimli eğitilebileceğine dair yeni bir yaklaşım sunuyor. Python tabanlı iş akışlarıyla entegre çalışabilen bu motor, sınıflandırma, tahminleme ve öneri sistemleri gibi birçok farklı alanda kullanılabiliyor. Veri bilimciler için karmaşık veri hazırlama süreçlerini basitleştiren bu teknoloji, yapay zekânın kurumsal altyapılara daha derinlemesine entegre edilmesini kolaylaştırıyor.
