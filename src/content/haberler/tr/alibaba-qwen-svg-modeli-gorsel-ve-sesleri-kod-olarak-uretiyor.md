---
lang: tr
title: "Alibaba'nın Qwen-SVG modeli görsel ve sesleri kod olarak üretiyor"
description: "Alibaba'nın yeni modeli, görüntü ve sesleri pikseller yerine doğrudan tarayıcıda düzenlenebilir kod blokları halinde oluşturuyor."
category: yapay-zeka
date: 2026-12-11T17:50:55.481Z
esId: "alibaba-qwen-svg-model-generates-images-and-sound-as-editable-code"
bolge: "Küresel"
perspektif: "Bu gelişme, yapay zekânın ürettiği içeriklerin izlenebilir olmasının yanı sıra kod düzeyinde müdahale edilebilir hale gelmesini sağlayarak şeffaflığı ve düzenlenebilirliği artırıyor."
why_matters: "Yapay zekâ tarafından üretilen içeriklerin kod tabanlı olması, kullanıcıların bu içerikleri piksellerle uğraşmadan doğrudan düzenleyebilmesine olanak tanıyor."
key_points:
  - "Görsel ve sesleri tek bir kod dosyasında birleştiriyor"
  - "Sesleri matematiksel dalgalar (CodeAudio) olarak kodluyor"
  - "Çıktılar tarayıcıda doğrudan düzenlenebilir formatta"
rakamlar:
  - etiket: "Frekans örneği"
    deger: "429,7 hertz"
  - etiket: "Ses örneği"
    deger: "73.000 örnek"
kaynakIzi: "v1.x0n/GhihxVRMWycu.AeZNfcn/H5FrJdgXP54h7YPnJBL6mhBtr0i4cK1wlUEdppNwMH/TFgq5PjRNyGlpY78a8M/k9sDVwLN+PCctoR9BKuChIzkcxzcl61YgdcpeHdsPjlqQ1FW4hbi72B8rXEDZdaxTr7fsKvxCvoEysnh4hF5vojAol529wSjrmpLU2IDH6Bgo2x9oSTEV/M7dvBRDI0eSvacECW2NuJJsOGKMhFOxd+f1C4YreI2Q"
kaynakAdlari:
  - ad: "The Decoder"
    url: "https://the-decoder.com/alibabas-qwen-team-unveils-qwen-svg-an-ai-model-that-generates-images-animation-text-and-sound-as-code/"
haberDegeri: 68
featured: false
breaking: false
draft: false
---

Alibaba'nın Qwen ekibi, görsel, animasyon, metin ve ses verilerini tek bir kod dosyası içinde birleştiren yeni bir model geliştirdi. Qwen-SVG adı verilen bu sistem, geleneksel yapay zekâ modellerinin aksine, çıktılarını piksellerden oluşan görüntüler yerine doğrudan düzenlenebilir kod blokları halinde sunuyor. Bu yaklaşım, oluşturulan her bir öğenin tarayıcı üzerinde doğrudan çalıştırılabilmesini ve kod düzeyinde müdahale edilebilmesini sağlıyor.

Model, görselleri oluştururken vektör yollarını ve temel şekilleri kullanıyor. Işık, gölge ve malzeme detayları için gradyanlardan yararlanırken, nesneleri gruplandırarak kod içinde kolayca bulunabilir hale getiriyor. Hareketli sahneler için ise SVG animasyonları veya CSS anahtar kareleri devreye giriyor. Bu yöntem, statik görsellerin ötesine geçerek karmaşık iç mekân tasvirleri ve hareketli karakterler oluşturulmasına olanak tanıyor.

Ses üretimi tarafında ise "CodeAudio" adlı özel bir format kullanılıyor. Konuşma, müzik veya ses efektleri, kısa zaman pencerelerine bölünerek kosinüs dalgalarının toplamı şeklinde ifade ediliyor. Bu teknik, ses verisini matematiksel bir yapıya dönüştürerek, kodun değiştirilmesiyle sesin frekansının veya şiddetinin hassas bir şekilde ayarlanabilmesine imkân tanıyor. Örneğin, kod içindeki tek bir katsayının değiştirilmesi, sesin tonunu veya genliğini anında etkileyebiliyor.

Bu gelişme, çok modlu modellerin çalışma mantığındaki bir değişimi temsil ediyor. Geleneksel modeller veriyi "gizli uzay" denilen ve yorumlanması zor sayısal dizilere dönüştürürken, bu model her şeyi programlanabilir bir görev olarak ele alıyor. Henüz modelin performans verileri veya eğitim detayları paylaşılmamış olsa da, kod tabanlı üretim yaklaşımı, yapay zekâ tarafından oluşturulan içeriklerin düzenlenebilirliğini ve şeffaflığını artırıyor.
