---
lang: tr
title: "Anthropic OSS Scanner açık kaynak projelerinde 85 bin hata tespit etti"
description: "Yapay zekâ destekli kod tarama aracı, açık kaynak projelerindeki güvenlik açıklarını tespit ederek geliştiricilere rehberlik ediyor."
category: teknoloji
date: 2026-12-25T17:50:58.351Z
esId: "anthropic-oss-scanner-identifies-over-85-000-bugs-in-open-source"
bolge: "Küresel"
perspektif: "Yazılım güvenliğinin otomatize edilmesi, dijital altyapıların korunmasında kritik bir hız kazandırıyor ancak sistemin hata payı ve hassasiyeti, geliştiricilerle yapay zekâ arasındaki iş birliğini yeniden şekillendiriyor."
why_matters: "Yazılım güvenliğinin otomatize edilmesi, dijital altyapıların korunmasında hız sağlıyor."
key_points:
  - "85.077 hata raporu oluşturuldu"
  - "594 proje sisteme dahil oldu"
  - "21.337 sorun çözüme kavuşturdu"
rakamlar:
  - etiket: "Hata raporu"
    deger: "85.077"
  - etiket: "Giderilen hata"
    deger: "21.337"
  - etiket: "Proje sayısı"
    deger: "594"
  - etiket: "Yapay zekâ maliyeti"
    deger: "8,7 milyon dolar"
kaynakIzi: "v1.QD1w9zD+NUQeeZfE.MdY3PCtbD3l5OMacWAbGPto21GtJe+Xb7O/FM1BQkvtarTKI1FJXGkldVDOWZWCg0LmkCO+MH+P2w0sw3F+Xk9v0EFf8Xr60u2s7fXZ5DsgKkt13ra83X0PPHUOihMjNJ11Xp+b+77fi/7VWh0WTEzCO82rxylQbBzkVk6VuzlkUMnn2"
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/anthropic-oss-scanner-85077-bug-reports-open-source-curl"
haberDegeri: 62
featured: false
breaking: false
draft: false
---

Anthropic tarafından geliştirilen ve açık kaynak kodlu yazılımlardaki güvenlik açıklarını tespit etmeyi amaçlayan OSS Scanner, yazılım dünyasında geniş kapsamlı bir güvenlik taraması yürütüyor. Sistem, kod tabanlarını otomatik olarak inceleyerek potansiyel hataları ve güvenlik zayıflıklarını raporluyor. Ekim ayından bu yana 594 farklı yazılım projesinin dahil olduğu bu süreçte, sistem toplamda 85.077 adet hata raporu oluşturdu. Bu raporların 12.253 tanesi yüksek veya kritik seviyede güvenlik riski taşıdığı gerekçesiyle işaretlendi. Geliştiriciler, bu kritik seviyedeki hataların %36'sını giderdi. Genel toplamda ise yazılımcılar, sistemin tespit ettiği 21.337 sorunu çözüme kavuşturdu.

Yazılım güvenliği, modern dijital altyapının temel bileşenlerinden birini oluşturuyor. Anthropic'in bu girişimi, insan gücüyle yapılan manuel incelemelerin ötesine geçerek, kodlardaki zayıflıkları çok daha geniş bir ölçekte ortaya koymayı hedefliyor. Şirket, bu operasyonel süreç için 8,7 milyon dolarlık bir yapay zekâ kullanım maliyetini kendi bütçesinden karşıladı. Sistem, Anthropic'in birlikte çalıştığı dış uzmanlar tarafından test edildi. JavaScript projeleri Express ve Lodash'in yöneticilerinden Ulises Gascón, incelediği yaklaşık 120 raporda tek bir hatalı güvenlik açığına rastlamadığını belirtti.

Sistemin çalışma prensibi ise tartışmalara neden oluyor. Veri aktarım aracı curl'ün geliştiricisi Daniel Stenberg, raporların kalitesini kabul etmekle birlikte, sistemin bazı durumlarda çok küçük hataları bile güvenlik açığı olarak etiketlediğini ifade etti. Hatta bazı raporların yanlış yönlendirmelere yol açabileceği konusunda uyarılarda bulundu. Gerçek riskler de mevcut; Drupal yazılımında tespit edilen iki güvenlik açığı, sistemin sağladığı uyarılar henüz tam anlamıyla giderilmeden saldırganlar tarafından istismar edildi.

Anthropic, geliştiricilerden gelen geri bildirimler doğrultusunda stratejisini güncelliyor. Ciddi güvenlik açıklarının kamuoyuna açıklanması için tanınan süre 90 günden 30 güne indiriliyor. Ayrıca, geliştiricilere daha az önemli bulguları göz ardı etme veya taramaları geçici olarak durdurma seçenekleri sunuluyor. Bu gelişmeler, yazılım güvenliği süreçlerinin otomasyonla değişimini ve insan-makine iş birliğinin dengesini yansıtıyor.
