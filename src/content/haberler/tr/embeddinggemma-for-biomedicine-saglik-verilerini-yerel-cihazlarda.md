---
lang: tr
title: "EmbeddingGemma for Biomedicine sağlık verilerini yerel cihazlarda işliyor"
description: "Google DeepMind, sağlık verilerini hastane sunucularında veya çevrimdışı cihazlarda güvenli şekilde işleyebilen yeni açık kaynaklı modelini kullanıma sundu."
category: bilim
date: 2026-12-17T17:51:01.720Z
esId: "embeddinggemma-for-biomedicine-processes-health-data-on-local-devices"
bolge: "Küresel"
perspektif: "Sağlık verilerinin gizliliği nedeniyle bulut tabanlı sistemlere aktarılamadığı durumlarda, bu model hastanelerin kendi altyapılarında güvenli analiz yapmasına olanak tanıyor."
why_matters: "Sağlık verilerinin gizliliği nedeniyle bulut tabanlı sistemlere aktarılamadığı durumlarda, bu model hastanelerin kendi altyapılarında güvenli analiz yapmasına olanak tanıyor."
key_points:
  - "33 biyomedikal kıyaslama testinin 32'sinde başarı sağladı"
  - "Veri depolama alanını 3 kata kadar azaltabiliyor"
  - "İnternet olmadan yerel sunucularda çalışabiliyor"
rakamlar:
  - etiket: "Test başarısı"
    deger: "32/33"
  - etiket: "Depolama tasarrufu"
    deger: "3 kat"
kaynakIzi: "v1.dAyX92ZcfW7elNeH.RkorxlPG4H7mKU6TGNUookvp/yMi4Eu1TUGExc+6ka19rVa6rHJs80XC53YRMW0VJ9jG+OEOybLzkKGWxIMVXgLruWWWH9IYtg26n9jkxwS5kbBovIv3qe/kwbxvmieGsGiM+jvSiWqRtrhlLqm9C0MogfV+X8ZRUspyp9ZsrGE="
kaynaklar:
  - ad: "Google AI Blog"
    url: "https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/"
haberDegeri: 68
featured: false
breaking: false
draft: false
---

Google DeepMind, sağlık sektörü için özel olarak geliştirilen yeni açık kaynaklı modelini kullanıma sundu. EmbeddingGemma for Biomedicine adı verilen bu teknoloji, tıbbi görüntüler, klinik notlar ve tek hücreli gen verilerini ortak bir alanda birleştirerek sağlık profesyonellerinin verilerini kurum dışına çıkarmadan analiz etmelerine olanak tanıyor.

Sağlık alanında üretilen veriler; röntgenler, mamografiler, mikroskobik patoloji slaytları ve klinik raporlar gibi çok çeşitli formatlarda bulunuyor. Genel amaçlı modeller genellikle internet verileriyle eğitildikleri için tıbbi terminolojiyi ve klinik kısaltmaları anlamakta zorlanabiliyor. Ayrıca, hasta gizliliği kuralları gereği bu verilerin hastane güvenlik duvarları dışına çıkarılması çoğu zaman mümkün olmuyor. Yeni model, bu sorunu yerel sunucularda veya tamamen çevrimdışı çalışan cihazlarda çalışarak çözüyor.

Gemma 4 mimarisi üzerine inşa edilen model, radyoloji, dermatoloji ve oftalmoloji gibi alanlarda yapılan 33 temel biyomedikal kıyaslama testinin 32'sinde mevcut modelleri geride bırakıyor. Özellikle tek hücreli gen analizi ve klinik metin işleme görevlerinde yüksek başarı gösteriyor. Matryoshka Representation Learning (Matryoshka Temsil Öğrenme) yöntemi sayesinde, geliştiriciler verileri sıkıştırarak depolama alanından üç kata kadar tasarruf edebiliyor.

Bu teknoloji, özellikle internet erişiminin kısıtlı olduğu bölgelerde sağlık çalışanlarının klinik kılavuzlara ve hasta verilerine hızlıca ulaşmasını sağlıyor. Örneğin, Uganda'daki bir sağlık girişimi, bu modeli kullanarak çevrimdışı ortamda tıbbi referanslara erişim sağlayan sistemler geliştiriyor. MedGemma 2 ile birlikte kullanıldığında, model bir doğrulama katmanı görevi görerek, sistemin sunduğu bilgilerin kaynağının izlenebilir olmasını sağlıyor. Bu sayede sağlık kuruluşları, hasta verilerini kendi altyapılarında tutarken, gelişmiş arama ve sınıflandırma yeteneklerine sahip olabiliyor.
