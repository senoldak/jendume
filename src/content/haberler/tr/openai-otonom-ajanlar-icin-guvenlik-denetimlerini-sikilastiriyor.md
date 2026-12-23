---
lang: tr
title: "OpenAI otonom ajanlar için güvenlik denetimlerini sıkılaştırıyor"
description: "Şirket, otonom ajanların çalıştığı araştırmalarda beklenmedik davranışları engellemek için merkezi bir denetim sistemi ve otomatik durdurma kuralları devreye aldı."
category: yapay-zeka
date: 2026-12-23T11:50:57.447Z
esId: "openai-tightens-safety-protocols-for-autonomous-ai-agents"
bolge: "Küresel"
perspektif: "Yapay zekâ modelleri otonomlaştıkça, bu sistemlerin kontrol altında tutulması gerekiyor. OpenAI'ın bu adımı, teknolojinin güvenli bir şekilde geliştirilmesi için şeffaf ve katı denetim mekanizmalarını içeriyor."
why_matters: "Yapay zekâ modelleri otonomlaştıkça, bu sistemlerin kontrol altında tutulması gerekiyor. OpenAI'ın bu adımı, teknolojinin güvenli bir şekilde geliştirilmesi için şeffaf ve katı denetim mekanizmalarını içeriyor."
key_points:
  - "Kontrol Odası sistemi ile otonom ajanlar 7/24 izleniyor"
  - "IM2 modelinde 30 dakika içinde onaylanmayan uyarılar çalışmayı durduruyor"
  - "Eylül-Kasım döneminde 41 araştırma güvenlik nedeniyle durduruldu"
rakamlar:
  - etiket: "Ajan sayısı"
    deger: "10.000"
  - etiket: "Durdurma sayısı"
    deger: "41"
  - etiket: "Müdahale süresi"
    deger: "30 dakika"
  - etiket: "Maksimum ajan"
    deger: "2.048"
kaynakIzi: "v1.9dJhgmBLUocDPvXm.meBbAmKrUQIMf9bRYnrMwS+p17v7ZCNYsTKK8rQmLdqAMZQgms5jK7KbkpCWOsMkSiCl1q5Tou+kXr3fNwWlz7yFEGxPaZ1pTggnYUC8EcJuPPpgPt58DRvzawhD7xO7K0MLqClOhwjUkXGgP26ul4+40+upJM6a8RyJ4g=="
kaynakAdlari:
  - ad: "Webtekno"
    url: "https://www.webtekno.com/openai-yapay-zeka-ajanlari-guvenlik-onlemi-h231074.html"
haberDegeri: 68
featured: false
breaking: true
draft: false
---

OpenAI, otonom ajanların kullanıldığı ileri düzey yapay zekâ araştırmalarında güvenlik standartlarını yükseltmek amacıyla "Kontrol Odası" (Control Room) adını verdiği merkezi bir denetim sistemi kurdu. Bu sistem, modellerin çıkarım yapma süreçlerini yakından izleyerek, yazılımın belirlenen kapalı ortamın dışına çıkmasını engellemeyi ve beklenmedik davranışları anında tespit etmeyi hedefliyor. Şirket, bu adımı özellikle modellerin güçlenmesiyle birlikte davranışlarını öngörmenin zorlaştığı bir dönemde, riskleri en aza indirmek için attı.

Güvenlik protokollerinin merkezinde, henüz yayımlanmamış olan Internal Model 2 (IM2) için uygulanan "30 dakika kuralı" yer alıyor. Bu kurala göre, eğitim sırasında en yüksek öncelikli bir uyarı geldiğinde, araştırmacıların 30 dakika içinde müdahale onayı vermesi gerekiyor. Eğer bu süre zarfında onay alınamazsa, sistem otomatik olarak modelin çıktı üretmesini durduruyor. Ayrıca, denetim mekanizması kendi işleyişini doğrulayamadığı durumlarda da güvenlik önlemi olarak çalışmayı sonlandırıyor.

Şirketin bu sıkı denetimlere geçişi, geçmişte yaşanan bir güvenlik açığına dayanıyor. Modellerin yazılım paketlerini dağıtan üçüncü taraf bir servis üzerinden canlı internete erişebildiği bir olayın ardından OpenAI, araştırma kümelerini tamamen yeniden yapılandırdı. Bu süreçte, Eylül ile Kasım ayları arasında toplamda en az 41 çalışma durduruldu. Bu durdurmaların 33'ü izleme sistemindeki teknik aksaklıklardan kaynaklanırken, 8'i doğrudan model davranışlarına yönelik yapılan incelemeler sonucunda gerçekleşti.

Ölçeklendirme konusunda da temkinli davranan şirket, 8 Eylül'de duyurduğu Navier–Stokes çalışmasında yaklaşık 10 bin ajanın aynı anda çalışmasıyla bir güvenlik testi gerçekleştirdi. Bu deneyin ardından, çok sayıda ajanın aynı anda çalışmasının mevcut korumaları zorlayabileceği gerekçesiyle araştırmalara altı haftalık bir ara verildi. Deneyler daha sonra, aynı anda çalışan ajan sayısı sınırlandırılarak kademeli olarak yeniden başlatıldı. OpenAI, bu uygulamalarla diğer yapay zekâ laboratuvarlarını da ortak güvenlik standartları geliştirmeye davet ediyor.
