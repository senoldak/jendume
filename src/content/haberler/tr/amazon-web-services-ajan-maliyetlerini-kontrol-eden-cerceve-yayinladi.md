---
lang: tr
title: "Amazon Web Services ajan maliyetlerini kontrol eden çerçeve yayınladı"
description: "Amazon Web Services, çoklu yapay zekâ ajanlarının token maliyetlerini kontrol etmek için açık kaynaklı bir çerçeve yayınladı."
category: teknoloji
date: 2026-12-14T17:50:54.497Z
esId: "amazon-web-services-releases-framework-to-control-agent-costs"
bolge: "Küresel"
perspektif: "Bu gelişme, şirketlerin yapay zekâ ajanlarını test aşamasından üretime geçirirken karşılaştıkları yüksek maliyet ve bütçe aşımı sorunlarını çözmeyi amaçlıyor."
why_matters: "Bu gelişme, şirketlerin yapay zekâ ajanlarını test aşamasından üretime geçirirken karşılaştıkları yüksek maliyet ve bütçe aşımı sorunlarını çözmeyi amaçlıyor."
key_points:
  - "AWS, Agent Tokenomics Framework çerçevesini açık kaynaklı hale getirdi"
  - "Sistem uygulama düzlemi ile kontrol düzlemini birbirinden ayırıyor"
  - "Yönetişim mekanizmaları günlük ve aylık kotalar ile oturum bütçeleri belirliyor"
rakamlar:
  - etiket: "Tasarruf oranı"
    deger: "%70 ila %80"
  - etiket: "Token tasarrufu"
    deger: "30.000 ila 45.000"
kaynakIzi: "v1.WJUfo9KBd6eHCj2i.d5tJNH33i0Gawk/MzpmsYH4iHShlNrpuKQKL1CVnMxwsmNzMpBy5Zj5F4DWAhqO2fQA6CRYRlLgYl/xzUKEZPokYtRxjz16lFtI+Qu7uaFFtAyMohC3bGi5FWA3p4AzkS/Wuh3JAiKxWgXVnvoF81aUqlSx0+eeXDx4Dfi9SPOllW18UVuGk0O30YUtuEUM2tgaHIFwGT1ObnRntromaj14HDx98lwBE7yWnLq8CuB5mF1/buUp4nkEZi21cUmi/iclOnwO+VA=="
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/aws-tokenomics-agent/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 62
featured: false
breaking: false
draft: false
---

Amazon Web Services, yapay zekâ ajan uygulamalarının token maliyetlerini kontrol altında tutmak için açık kaynaklı Agent Tokenomics Framework çerçevesini yayınladı. Bu sistem, ekiplerin projeleri pilot aşamasından sonra yaşadığı döngüler, tekrarlanan araç çağrıları ve artan bağlam maliyetleri gibi bütçe sorunlarını hedefliyor. Fatura verilerinin saatlerce gecikebilmesi nedeniyle kontrolsüz çalışan süreçlerin alarmlar devreye girmeden maliyetleri artırması bu sistemle engellenmeye çalışılıyor.

Çerçeve, uygulama düzlemi ile kontrol düzlemini birbirinden ayırarak maliyetlerin detaylı bir şekilde takip edilmesini sağlıyor. Uygulama düzlemi, bir e-ticaret müşteri destek uygulaması örneği üzerinden çalışırken, kontrol düzlemi ise harcamaları ajan, kullanıcı ve zaman aralığı bazında raporluyor. Sistem içerisinde beş farklı optimizasyon deseni yer alıyor ve bu desenler yeniden dağıtım yapmadan özellik bayrakları aracılığıyla açılıp kapatılabiliyor. Yönetişim mekanizmaları doğrudan ajan döngüsünün içinde çalışarak kullanıcılar için günlük ve aylık kotalar ile oturum bütçeleri belirliyor.

Amazon Web Services, örnek uygulama için herhangi bir tasarruf rakamı yayınlamazken, bazı iş ortakları belirli iş akışlarında token kullanımında ciddi düşüşler elde ettiklerini belirtiyor. Belirli iş akışlarında token tasarrufu 30 bin ila 45 bin arasında değişirken, revizyon token kullanımında %70 ila 80 oranında azalma sağlandığı ifade ediliyor. Bu tür maliyet kontrol araçları, şirketlerin yapay zekâ projelerini daha sürdürülebilir bir şekilde ölçeklendirmelerine olanak tanıyor.
