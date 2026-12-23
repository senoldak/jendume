---
lang: tr
title: "Qualcomm Adreno sürücü güncellemesi yapay zekâ performansını geri kazandırdı"
description: "Qualcomm, Adreno grafik sürücüsü ve GenieX yazılımı için yayınladığı güncellemelerle yerel yapay zekâ modellerinin çalışma hızını optimize etti."
category: teknoloji
date: 2026-12-23T09:51:09.085Z
esId: "qualcomm-adreno-driver-update-restores-ai-performance-levels"
bolge: "Küresel"
perspektif: "Donanım ve yazılım uyumu, yapay zekâ modellerinin bulut sunucularına ihtiyaç duymadan kişisel cihazlarda verimli çalışmasını sağlar."
why_matters: "Donanım optimizasyonu, yapay zekâ modellerinin bulut yerine yerel cihazlarda hızlı ve güvenli çalışmasını sağlar."
key_points:
  - "Adreno 32.0.187.1 sürücüsü LLM performans düşüşlerini giderdi"
  - "GenieX 0.14.0 güncellemesi NPU hızını artırdı"
  - "GPU istem işleme performansı %33 yükseldi"
rakamlar:
  - etiket: "NPU performans artışı"
    deger: "%29"
  - etiket: "GPU istem artışı"
    deger: "%33"
  - etiket: "Qwen3-0.6B yeni hız"
    deger: "95,2 token/s"
  - etiket: "Qwen3-Coder-30B yeni hız"
    deger: "26,6 token/s"
kaynakIzi: "v1.iZv+Jlg+Me6EBHP1.qvhxHzzJ99tgB4heeBtxlgXNS9xVbzx+MlQS0WagAlpIl7udnx2yJLEcdn0w97OnS4l8bM3ihOZLjl8MBmYBk1rDQ38mlNUwBFZvPXRqnzIJL6YwpSANYxs1vEng/mx7zjnLDKDUl56fjL1odrWE17GDvvXR1z1AQOmeF6xxqwhPkiNu2dJiDdIhvjaQGkcrl85RG3s7"
kaynakAdlari:
  - ad: "DonanımHaber"
    url: "https://www.donanimhaber.com/qualcomm-dan-surpriz-guncelleme-ai-performansina-yuzde-350-artis--214560"
haberDegeri: 50
featured: false
breaking: false
draft: false
---

Qualcomm, yapay zekâ modellerini yerel cihazlarda çalıştırmaya yönelik yazılım güncellemesi yayınladı. Şirketin Adreno grafik sürücüsü için sunduğu 32.0.187.1 sürümü, özellikle büyük dil modellerinin (LLM) çalışma hızında yaşanan önceki aksaklıkları giderdi. Bir önceki sürücü sürümünde, Qwen3-0.6B gibi modellerin metin üretim hızlarında ciddi düşüşler gözlemlenmişti. Yeni güncelleme ile bu hızlar, olması gereken seviyelere geri döndü.

Güncelleme yalnızca grafik birimi (GPU) tarafında değil, aynı zamanda yapay zekâ işlemleri için özel olarak tasarlanmış NPU (Sinir İşleme Birimi) tarafında da iyileştirmeler içeriyor. 21 Aralık'ta yayınlanan GenieX 0.14.0 yazılımı, NPU üzerinden gerçekleştirilen metin üretim süreçlerini hızlandırdı. Örneğin, Qwen3-4B modeli NPU üzerinde saniyede 34,1 token hızından 43,9 token hızına ulaşarak %29'luk bir performans artışı sergiledi.

Bu gelişmeler, yapay zekâ modellerinin bulut sunucularına ihtiyaç duymadan, doğrudan kişisel bilgisayarlar ve mobil cihazlar üzerinde çalışmasını sağlıyor. Donanım ve yazılım uyumu, yerel yapay zekâ uygulamalarının yaygınlaşması ve kullanıcıların gizliliklerini koruyarak kendi cihazlarında güçlü modelleri kullanabilmeleri açısından belirleyici bir rol oynuyor.

Test sonuçları, GPU tarafındaki istem işleme performansında iyileşme olduğunu gösteriyor. Önceki sürücüde yaşanan yavaşlamalar, yeni güncellemelerle birlikte giderilerek %33'lük bir artışla 379 token/s seviyesine ulaştı. Qualcomm'un bu hamlesi, donanım optimizasyonunun yapay zekâ deneyimindeki belirleyici etkisini bir kez daha kanıtlıyor. Kullanıcılar, güncel sürücüleri yükleyerek cihazlarının yapay zekâ kapasitesini yeniden optimize edebiliyor.
