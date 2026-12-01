---
lang: tr
title: "Mistral ilk açık kaynaklı çok modüllü gömme modeli Clipstral'ı duyurdu"
description: "Fransız yapay zekâ şirketi Mistral, görselleri, videoları ve metinleri ortak bir vektör uzayında buluşturan ilk açık kaynaklı çok modüllü gömme modelini yayımladı."
category: yapay-zeka
date: 2026-12-01T21:50:52.612Z
esId: "mistral-releases-its-first-open-multimodal-embedding-model-clipstral"
bolge: "Fransa"
perspektif: "Bu model, çok modüllü aramaların ve veri analizi süreçlerinin tek bir açık kaynaklı sistem üzerinden daha verimli ve yerel olarak yapılabilmesini sağlıyor."
why_matters: "Bu model, çok modüllü aramaların ve veri analizi süreçlerinin tek bir açık kaynaklı sistem üzerinden daha verimli ve yerel olarak yapılabilmesini sağlıyor."
key_points:
  - "Clipstral, 1,24 milyar parametreye sahip."
  - "Model, Apache 2.0 lisansıyla Hugging Face üzerinden yayımlandı."
  - "Sistem tek bir Nvidia H100 veya H200 üzerinde çalışabiliyor."
rakamlar:
  - etiket: "Parametre"
    deger: "1,24 milyar"
  - etiket: "Test sayısı"
    deger: "37"
  - etiket: "Model sayısı"
    deger: "14"
  - etiket: "Dil sayısı"
    deger: "35"
kaynakIzi: "v1.NsPsswSZipGeRKmW.ehyq37bnxc260UMDn5ZfEZ6kYvfO9NebE4MsHylSNBVuua/4MBlVPHJkEJvXnmul6ozqhPvuave6WWBfsuJgYlWbjy3OIUxxJMfQKaEePSMwEr5NkjYViG/JgHgw83Ye64MSkHP+nTFAJioOEQ4Gu8oiU1fbERfEZNLuxGUj1I15yg7mLvNos6KVj2cyTiOQRSMrk0uR3kJK5Kc0Ch/2FjQRlhUIetgzE3fZ"
kaynakAdlari:
  - ad: "The Decoder"
    url: "https://the-decoder.com/mistral-releases-its-first-open-multimodal-embedding-model-and-it-rivals-systems-six-times-its-size/"
haberDegeri: 94
featured: false
breaking: false
draft: false
---

Fransız yapay zekâ şirketi Mistral, dahili olarak Clipstral adını taşıyan yeni açık gömme modelini tanıttı. Görselleri, videoları ve metinleri ortak bir vektör uzayında eşleyen model; cümle, fotoğraf veya video klip şeklindeki arama sorgularına karşılık her üç formatta da sonuç döndürüyor. Model, herhangi bir ek eğitime gerek duyulmaksızın kopyaları tespit edebiliyor ve resimleri serbest biçimli kategoriler halinde sıralayabiliyor.

Teknik altyapı tarafında Clipstral; bir Görsel Dönüştürücü, bir video kodlayıcı ve bir metin modelini bir araya getirerek toplam 1,24 milyar parametreye ulaşıyor. Görsel ve videoları orijinal çözünürlükleri ile en-boy oranlarında işleyen sistem, her uzunluktaki metni de ele alıyor. Mistral, Clipstral modelini 14 açık model karşılığında 37 testten geçirdi. Erişim görevlerinde yalnızca 8 milyar parametrelik çok daha büyük Qwen3-VL-Embedding modelinden daha düşük puan aldı. Ayrıca sistemin, İngilizce dışındaki 35 ayrı dilde de benzer bir performans sergilediği kaydedildi.

Modelin ağırlıkları, kaynak kodları ve ilgili teknik rapor Apache 2.0 lisansıyla Hugging Face platformu üzerinden erişime açıldı. Mistral modelin tek bir Nvidia H100 veya H200 üzerinde çalıştığını, bunun da kendi sunucusunda barındırma dağıtımını pratik kıldığını söyledi. Bunun yanı sıra şirket, Mistral Forge hizmeti aracılığıyla modeli kurumların kendi özel verileri doğrultusunda da fine-tune edebiliyor.

Gelişmenin arka planına bakıldığında, şirket daha önceki süreçte gömme modellerini yalnızca API aracılığıyla sunuyordu. Bu kapsamdaki en son ürün, 2025 yılının mayıs ayında kaynak kodu için çıkarılan Codestral Embed modeli olmuştu. Clipstral, Mistral'ın ilk açık gömme modeli ve ilk çok modüllü modeli olma özelliğini taşıyor.
