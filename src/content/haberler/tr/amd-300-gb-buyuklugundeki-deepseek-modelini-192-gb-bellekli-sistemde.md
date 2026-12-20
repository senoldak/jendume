---
lang: tr
title: "AMD, 300 GB büyüklüğündeki DeepSeek modelini 192 GB bellekli sistemde çalıştırdı"
description: "AMD, devasa bir yapay zekâ modelini daha düşük bellek kapasitesine sahip bir sistemde çalıştırmak için yeni bir optimizasyon yöntemi denedi."
category: teknoloji
date: 2026-12-20T17:50:58.202Z
esId: "amd-runs-300-gb-deepseek-model-on-computer-with-192-gb-memory"
bolge: "Küresel"
perspektif: "Bu gelişme, devasa yapay zekâ modellerinin çalıştırılması için gereken donanım maliyetlerini düşürerek, yüksek performanslı modellerin daha erişilebilir cihazlarda kullanılabilmesine olanak tanıyor."
why_matters: "Bu gelişme, devasa yapay zekâ modellerinin çalıştırılması için gereken donanım maliyetlerini düşürerek, yüksek performanslı modellerin daha erişilebilir cihazlarda kullanılabilmesine olanak tanıyor."
key_points:
  - "763 milyar parametreli model 192 GB RAM'de çalıştırıldı"
  - "Model boyutu 2 bitlik sıkıştırma ile 300,5 GB'ye düşürüldü"
  - "Engram tablosu SSD'de tutularak bellek kullanımı optimize edildi"
rakamlar:
  - etiket: "Model parametresi"
    deger: "763 milyar"
  - etiket: "Bellek kapasitesi"
    deger: "192 GB"
  - etiket: "Model boyutu"
    deger: "300,5 GB"
  - etiket: "İşlem hızı"
    deger: "32 token/sn"
kaynakIzi: "v1.qOpN3yKyB5Wxi896.7fmFJNZ5vSH6GYdg8iQxhawLY0Rgf0ETQ2GuaAwzUMbtNjJS8awMOrfgb2lpvrlJXNBQkFTMUyjeztuEgV0uXfeEJ2Bb/hpmbmcYpc3fe8ZliHrZtKZMIwyU+154hGwVCikBYCsElZ9d"
kaynakAdlari:
  - ad: "Teknoblog"
    url: "https://www.teknoblog.com/amd-deepseek-v4-1-flash-ryzen-ssd/"
haberDegeri: 68
featured: false
breaking: false
draft: false
---

AMD, 763 milyar parametreli DeepSeek V4.1 Flash modelini, 192 GB belleğe sahip bir bilgisayarda çalıştırmayı başardı. Normal şartlarda 300 GB'ı aşan dosya boyutuna sahip bir modeli 192 GB belleğe sahip bir sistemde çalıştırmak teknik açıdan zorlayıcıdır. AMD, bu denemeyi Ryzen AI Max+ PRO 495 işlemcili bir sistem üzerinde gerçekleştirdi. Merkezi işlemci ve grafik işlemcisi, aynı 192 GB'lık bellek havuzunu ortaklaşa kullanıyor.

AMD, modelin dosya boyutunu küçülttü ve bellek yönetimini optimize etti. Unsloth tarafından hazırlanan ve ağırlıkların daha düşük hassasiyetle saklandığı 2 bitlik sürüm kullanılarak, modelin toplam boyutu 508,4 GB'den 300,5 GB'ye düşürüldü. Ayrıca, "Engram" adı verilen 135,2 GB'lık tablo, RAM yerine SSD üzerinde tutuldu. Model, işlediği metnin son parçalarına bakarak bu tablodan hangi satırları okuyacağını belirliyor. Her defasında sadece birkaç satıra ihtiyaç duyulması sayesinde, tablonun tamamını RAM'de tutmaya gerek kalmıyor.

Bu yöntem, yapay zekâ modellerinin donanım gereksinimlerini yönetmeye yarıyor. Test sırasında modelin farklı görevler için uzmanlaşmış küçük birimleri kullanıldı. Örneğin, kullanıcı komutlarını okurken yaklaşık 8 milyar parametre devreye girerken, yanıt yazarken bu sayı 16 milyara çıkıyor. Bu optimizasyon sayesinde saniyede 32 token hıza ulaştı.

AMD, test kapsamında modelden iki SQL sorgusu yazmasını isteyen bir komutu üç kez çalıştırıp sonuçların ortalamasını aldı. Kod yazma gibi tahmin edilebilir görevlerde alınan bu sonuç, büyük dil modellerinin verimliliğini artırmak için donanım ve yazılımın nasıl bir arada optimize edildiğini gösteriyor. Bu çalışmalar, çok yüksek bellek kapasitesine sahip sunucular yerine, daha erişilebilir donanımlarla büyük modellerin çalıştırılmasını sağlıyor. Kullanıcılar, yerel cihazlarında daha verimli bir yapay zekâ deneyimi yaşıyor.
