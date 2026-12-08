---
lang: tr
title: "Gemini Decisions API metin üretmeden çok modlu verileri milisaniyeler içinde analiz ediyor"
description: "Google DeepMind, metin oluşturmak yerine doğrudan karar verme süreçlerine odaklanan yeni Gemini Decisions API ve Gemini Decision 1 modelini kullanıma sundu."
category: teknoloji
date: 2026-12-08T21:50:53.808Z
esId: "gemini-decisions-api-analyzes-multimodal-data-in-milliseconds-without-generating"
bolge: "Küresel"
perspektif: "Bu teknoloji, yapay zekânın içerik üreten bir araç ve iş süreçlerinde hızlı, güvenilir kararlar alan bir mekanizma olarak konumlanmasını sağlıyor."
why_matters: "Yapay zekânın metin üretme maliyetini ve süresini ortadan kaldırarak, yazılım sistemlerinin anlık karar verme süreçlerini hızlandırıyor."
key_points:
  - "Metin üretmek yerine olasılık ve güven puanı döndürüyor"
  - "150-250 milisaniye arasında gecikme süresi sunuyor"
  - "Milyon giriş token'ı başına 0,10 dolar ücretlendiriliyor"
rakamlar:
  - etiket: "Gecikme süresi"
    deger: "150-250 ms"
  - etiket: "Soru kapasitesi"
    deger: "1.000 soru"
  - etiket: "Fiyat"
    deger: "0,10 dolar"
  - etiket: "Bağlam penceresi"
    deger: "256K token"
kaynakIzi: "v1.wFsDs5QUm/KsmdFD.j5gZFJpdteD+0vcdTKDSxKJC56MgMeTXLFgq5M7ICB80RTMisAKKbFVZ6QPkyTgSnmKmhDjS1+K8vo7vbDb2/KfjIA4WSM7/PPJA6S6r+AIusBP7biXsG4KuJ3y8syRVOjgN+pTMJ/TLKh8CC0ChU9x1o0gxZYBc1r3DFjCqKCs4fApsWt4WBug/dVUBhxBfNZacMNrMqj9vj+Z2CzVSZ5ZF/KGpWRuZXhmEYodxQF9o4KBBPOWv7SdW3sjw3wYWPP6yP3qnrg=="
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/gemini-decisions-api/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 67
featured: false
breaking: false
draft: false
---

Google DeepMind, metin üretmek yerine doğrudan karar verme süreçlerine odaklanan yeni Gemini Decisions API ve Gemini Decision 1 modelini kullanıma sundu. Bu sistem, geleneksel yapay zekâ modellerinin aksine, kendisine yöneltilen soruları metin oluşturarak değil, olasılık ve güven puanları döndürerek yanıtlıyor. Kullanıcılar; metin, görsel, ses, video ve PDF gibi farklı formatlardaki verileri sisteme yükleyerek, tek bir istekte 1.000'e kadar evet/hayır, çoktan seçmeli veya derecelendirme sorusuna yanıt alabiliyor.

Sistem, yazılım geliştiriciler ve otomasyon sistemleri için hız avantajı sağlıyor. Sistem, 150 ile 250 milisaniye arasında değişen gecikme süreleriyle çalışarak, uygulama kodlarının ihtiyaç duyduğu veriyi anında sağlıyor. Metin üretme aşamasını atladığı için hem daha hızlı sonuç veriyor hem de maliyetleri düşürüyor. Araç seçimi, model yönlendirme ve politika denetimi gibi "karar" gerektiren alanlarda, uzun metin yanıtları yerine doğrudan işlenebilir veriye ihtiyaç duyan sistemler için optimize edildi.

Sistem, rekabetçi bir fiyatlandırma sunuyor. Milyon giriş token'ı başına 0,10 dolar ücretlendirilen sistemde, çıktı token'ı için herhangi bir ücret alınmıyor. Bu, özellikle yüksek hacimli veri işleme süreçlerinde maliyetleri ciddi oranda aşağı çekiyor.

Sistemin çalışma mantığı, soruları bağımsız olarak değerlendirmeye dayanıyor. Ancak geliştiricilerin dikkat etmesi gereken kritik bir nokta var: Model, kendisine sunulan seçenekler arasında her zaman birini seçmeye meyilli. Bu nedenle, "diğer" gibi kapsayıcı seçeneklerin eklenmesi veya güven eşiklerinin doğru yapılandırılması, yanlış yönlendirmeleri önlüyor. Google, bu API'nin hâlihazırda kendi ürünlerinde, özellikle arama ve içerik yönlendirme süreçlerinde kullanıldığını belirtiyor. Bu teknoloji, yapay zekânın sadece "yaratıcı" değil, aynı zamanda "karar verici" bir araç olarak iş süreçlerine entegrasyonunda önemli bir adım olarak öne çıkıyor.
