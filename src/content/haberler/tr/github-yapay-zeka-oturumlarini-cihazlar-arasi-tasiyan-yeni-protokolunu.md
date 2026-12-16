---
lang: tr
title: "GitHub, yapay zekâ oturumlarını cihazlar arası taşıyan yeni protokolünü duyurdu"
description: "Geliştiricilerin yapay zekâ asistanlarını masaüstü, mobil ve bulut ortamlarında kesintisiz kullanmasını sağlayan yeni bir standart geliştirildi."
category: teknoloji
date: 2026-12-16T17:50:57.300Z
esId: "github-introduces-protocol-to-sync-ai-agent-sessions-across-devices"
bolge: "Küresel"
perspektif: "Bu gelişme, yapay zekâ asistanlarını birer araç olmaktan çıkarıp geliştiricinin tüm çalışma ortamına yayılan sürekli bir iş ortağı haline getiriyor."
why_matters: "Geliştiricilerin farklı cihazlarda kesintisiz çalışmasını sağlayarak yapay zekâ asistanlarını parçalı bir araçtan sürekli bir iş ortağına dönüştürüyor."
key_points:
  - "Yapay zekâ oturumları artık cihazlar arasında taşınabiliyor"
  - "Protokol, oturumları editör bağımlılığından kurtarıyor"
  - "Rust, TypeScript, Kotlin, Swift, .NET ve Go desteği sunuluyor"
rakamlar:
  - etiket: "Kod satırı"
    deger: "400.000"
kaynakIzi: "v1.HWwPFhYh/krKajY9.F/NvK661wEj/MVLUL0L18yrCFpEdZeAn8AyUehVs3k4AvvseUg/KL3pOMfcmFf8pjTfmUEs5t6UECuOsZYygmnOJCUv/Q8ZqIoVVW4AbhJ+t4W439rfFiVqBA8B8nd9Hs9teJjL3ZthASTU8JVa45RgepYXve2kN8pOKpCStUfgKJ2QII6JPh7uCz5yN8kvTFCkEhr/28S7xyHvM417aLiZzGo+No45Wvypcsf61KyYRZKpjL2u7vtzToHtlsbpBu4A3npLgr9G3mmRKUw=="
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/github-agent-host-protocol/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 64
featured: false
breaking: false
draft: false
---

Yazılım geliştirme süreçlerinde yapay zekâ asistanları artık yalnızca bir editörle sınırlı kalmıyor. GitHub, geliştiricilerin yapay zekâ oturumlarını masaüstü editörler, mobil cihazlar ve bulut ortamları arasında kesintisiz bir şekilde sürdürebilmelerini sağlayan Agent Host Protocol (AHP) adlı yeni bir standart geliştirdi. Bu protokol, yapay zekâ asistanlarının çalışma mantığını kökten değiştirerek, oturumları belirli bir uygulama veya pencere bağımlılığından kurtarıyor.

Daha önce, bir yapay zekâ asistanı belirli bir kod editörü eklentisi içinde çalıştığında, o editör penceresi kapandığında veya yeniden başlatıldığında oturum sonlanıyordu. Bu durum, geliştiricilerin farklı cihazlarda aynı iş akışını sürdürmesini engelliyordu. Yeni geliştirilen protokol, oturumları istemcilerden ayırarak bağımsız bir yapıya kavuşturuyor. Böylece bir geliştirici, telefonunda başlattığı bir hata düzeltme işlemini, bilgisayarındaki kod editöründe inceleyip, bulut ortamında bir kod birleştirme isteği oluşturarak tamamlayabiliyor.

Protokol, işlevselliği temsil etmek için URI tabanlı kanallar kullanıyor. Bu kanallar; sohbet, oturum yönetimi ve temel komutlar gibi farklı görevleri üstleniyor. Bir ağ kesintisi yaşandığında, sistem sıraya alınmış eylemleri tekrar oynatarak oturumun kaldığı yerden devam etmesini sağlıyor. GitHub, bu protokolü açık bir standart olarak yayımladı ve Rust, TypeScript, Kotlin, Swift, .NET ve Go gibi diller için kütüphaneler sundu. Mevcut eklentilerin bu yeni yapıya uyarlanması sürecinde kod tabanının 400 bin satırı aştığı görülüyor.

Bu standart, yapay zekâ asistanlarının sadece birer araç olmaktan çıkıp, geliştiricinin tüm çalışma ortamına yayılan sürekli bir iş ortağı haline gelmesini sağlıyor. Ancak uzmanlar, uzun süren oturumlarda yapay zekânın başlangıçtaki görev amacından sapabileceği veya sorumluluk takibinin zorlaşabileceği konusunda uyarıyor. Bu protokol, yapay zekâ destekli yazılım geliştirme süreçlerinde parçalı yapıdan bütünleşik bir deneyime geçiş sağlıyor.
