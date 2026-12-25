---
lang: tr
title: "Ampixa Labs ses sentezleme modelini 2,8 kilobayta sığdırdı"
description: "Ampixa Labs, geliştirdiği metinden sese dönüştürme modelini özel bir sıkıştırma yöntemiyle 2,8 KB boyutuna kadar küçülterek bir QR koduna sığdırdı."
category: teknoloji
date: 2026-12-25T17:50:58.351Z
esId: "ampixa-labs-compresses-text-to-speech-model-into-2-8-kilobytes"
bolge: "Küresel"
perspektif: "Bu gelişme, yapay zekâ modellerinin çalışması için her zaman güçlü donanımlara ihtiyaç duyulmadığını kanıtlayarak, IoT cihazları ve düşük maliyetli mikrodenetleyicilerde yerel yapay zekâ kullanımının önünü açıyor."
why_matters: "Bu gelişme, yapay zekâ modellerinin çalışması için her zaman güçlü donanımlara ihtiyaç duyulmadığını kanıtlayarak, IoT cihazları ve düşük maliyetli mikrodenetleyicilerde yerel yapay zekâ kullanımının önünü açıyor."
key_points:
  - "Model boyutu 2,8 KB'a düşürüldü"
  - "Özel sıkıştırma yöntemiyle 2,5 bit temsil kullanıldı"
  - "Mikrodenetleyicilerde çalışma hedefi"
rakamlar:
  - etiket: "Model boyutu"
    deger: "2,8 KB"
  - etiket: "Kelime hata oranı"
    deger: "%11,04"
  - etiket: "Sıkıştırma yöntemi"
    deger: "2,5 bit"
kaynakIzi: "v1.LCgdlbyqo1UE13CQ.Fuyh89I6SBXE2c4Ztfa6Qt63ohhFhnc4FDiTbk5wXspqjCanTEVOgGiJ+7ndE/DAnGB7bA1ggDhXJ2RigScD6s5NB1icvoD6ngKO2OiQLep6S3St90HZS7xsfzNDs3YB3/4T6OxY7VnO+BtvuiDkAKmDIy+Q2GzwhVv91sH8unRw1/tMbzrHNIqtx9whJgc0V0Gy8g=="
kaynakAdlari:
  - ad: "DonanımHaber"
    url: "https://www.donanimhaber.com/yapay-zeka-modeli-qr-koduna-sigdirildi-sadece-2-8-kb-boyutunda--214665"
haberDegeri: 59
featured: false
breaking: false
draft: false
---

Ampixa Labs, metinden sese dönüştürme (TTS) teknolojisinde sınırları zorlayan bir çalışmaya imza attı. Şirket, geliştirdiği ses sentezleme modelini 2,8 kilobayta kadar küçülterek bir QR kodunun içine sığdırmayı başardı. Bu çalışma, yapay zekâ modellerinin çalıştırılması için her zaman devasa sunuculara veya yüksek performanslı işlemcilere ihtiyaç duyulmadığını kanıtlıyor. Geliştirici ekip, bu çalışmayı daha çok bir mühendislik gösterisi olarak tanımlasa da, asıl hedeflerinin bu teknolojiyi Arduino Uno gibi son derece kısıtlı donanımlarda çalıştırabilmek olduğunu belirtiyor.

Başlangıçta 18,3 KB olan model, sayısal değerlerin 16 bit yerine ortalama 2,5 bit ile temsil edildiği özel bir sıkıştırma yöntemiyle 2.795 bayta indirildi. Bu küçültme işlemi, ses kalitesinden ödün verilmesine neden oluyor. Şirketin 200 İngilizce cümle üzerinde gerçekleştirdiği test sonuçlarına göre, 2,8 KB'lık modelin kelime hata oranı %11,04 seviyesindeyken, 203 KB'lık daha büyük bir sürümde bu oran %3,89'a düşüyor. Modelin doğallık puanı da boyut küçüldükçe düşüyor.

Sistem, sesi doğrudan üretmek yerine konuşmadaki ses birimlerinin süresini, perdesini ve tonunu hesaplayarak çalışıyor. Ardından bu veriler, açık kaynaklı eSpeak NG yazılımı aracılığıyla gerçek konuşmaya dönüştürülüyor. Her ne kadar eSpeak NG'nin tarayıcı sürümü 11,6 MB gibi daha büyük bir boyuta sahip olsa da, modelin kendisinin bu kadar küçük olması, geliştiricilerin ESP32-S3 gibi düşük maliyetli mikrodenetleyicilerde gerçek zamanlı ses üretimi yapma hedefine bir adım daha yaklaştığını gösteriyor. Bu teknoloji, internet bağlantısının kısıtlı olduğu veya donanım gücünün düşük olduğu cihazlarda yerel sesli asistanlar veya uyarı sistemleri için potansiyel sunuyor.
