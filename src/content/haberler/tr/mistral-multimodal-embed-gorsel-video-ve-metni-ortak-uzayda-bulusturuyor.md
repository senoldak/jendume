---
lang: tr
title: "Mistral Multimodal Embed görsel, video ve metni ortak uzayda buluşturuyor"
description: "Mistral AI, görselleri, videoları ve çok dilli metinleri ortak bir uzayda işleyen 1,24 milyar parametreli açık ağırlıklı yeni modelini yayımladı."
category: yapay-zeka
date: 2026-12-01T17:51:05.276Z
esId: "mistral-multimodal-embed-maps-images-video-and-text-into-shared-space"
bolge: "Küresel"
perspektif: "Bu çok modüllü model, yapay zekânın farklı veri türlerini aynı anda anlamasını sağlayarak arama ve sınıflandırma süreçlerini hızlandırıyor ve çok yönlülüğü artırıyor."
why_matters: "Farklı veri türlerini tek bir uzayda birleştiren bu tür modeller, yapay zekâ uygulamalarının çok yönlülüğünü ve arama verimliliğini artırıyor."
key_points:
  - "1,24 milyar parametreli açık model"
  - "Görsel ve video getirmede lider performans"
  - "Apache 2.0 lisansı ile erişim"
rakamlar:
  - etiket: "Parametre"
    deger: "1,24 milyar"
  - etiket: "Görsel getirme"
    deger: "80,2"
  - etiket: "Video getirme"
    deger: "64,0"
  - etiket: "Çok dilli arama"
    deger: "59,7"
kaynakIzi: "v1.vLn7kECMMdUpJw5q.rAYqBbsESfKKKb31hrI/OnLnaI6G+kziKu2atLcAB7BFHcjNids6YN2YLuS/1q5enJDNhTRoGMpA3k/jhYqUJdIhQZ/A8z+Ok/VF5eDGLag6kWxi6kL077bMf2UVsLLkEDG+8odI0afFEkxULPkUuXestkrW1RPEjosIuCrAGICNwR6MWhfhgjgmJeV5VlQ="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/01/mistral-ai-releases-mistral-multimodal-embed-clipstral/"
haberDegeri: 86
featured: false
breaking: false
draft: false
---

Mistral AI, Clipstral kod adıyla bilinen Mistral Multimodal Embed modelini kullanıma sundu. Model; görseller, videolar ve çok dilli metinler için geliştirilen 1,24 milyar parametrelik açık ağırlıklı bir yapı sunuyor. Farklı veri türleri, tek bir ortak vektör uzayında işlenerek metin ile görsel arama veya sıfır örnekli sınıflandırma gibi işlemler tek bir kodlayıcı üzerinden yapılıyor. Modelin ağırlıkları Apache 2.0 lisansıyla paylaşılırken, geliştiriciler için çıkarım kodu ve teknik rapor da erişime açıldı.

Teknik mimari, 409 milyon parametreli görsel kulesi, 50 milyon parametreli video kodlayıcı ve 783 milyon parametreli metin kulesinden oluşuyor. Görsel kulesi, 14 yama boyutuna sahip 24 katmanlı bir ViT yapısı kullanıyor. Video kodlayıcı ise 16 eşit aralıklı kareyi işleyerek 3D döner gömme teknikleriyle uzamsal-zamansal veriyi hizalıyor. Eğitim süreci, görsel-metin çiftleriyle başlayan ve video verilerinin eklenmesiyle devam eden iki aşamalı karşılaştırmalı bir süreçle tamamlandı.

Model, 37 farklı sıfır örnekli değerlendirme kriterinde test edildi. Görsel getirme testlerinde 80,2 ortalama puan elde eden sistem, video getirmede ise 64,0 puanlık sonuca ulaştı. Bu sonuçlar, modelin 4 milyar parametre altındaki açık modeller arasında ilk sırada yer aldığını ortaya koyuyor. Çok dilli metin aramasında ise 36 farklı dilde 59,7 puan alan model, sınıflandırma görevlerinde de rekabetçi sonuçlar ortaya koyuyor.

Sistem, tek bir NVIDIA H100 veya H200 grafik kartı üzerinde şirket içi sunucularda veya sanal özel bulut ortamlarında çalışabiliyor. Çözünürlük değişikliklerinden neredeyse hiç etkilenmeyen yapı, geliştiricilerin alan adı aramalarında özelleştirme yapabilmesine imkân veren Mistral Forge altyapısıyla destekleniyor. Model, transformers kütüphanesinin 4.57 ile 5.23 sürümleri arasında çalışabiliyor.
