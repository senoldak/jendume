---
lang: tr
title: "OpenAI Masaüstü Uygulaması Gizlilik Ayarlarına Rağmen Yerel Kodları Gönderdi"
description: "OpenAI'ın ChatGPT ve Codex masaüstü uygulamasının, veri toplama ve model eğitimi kapatılmış olmasına rağmen kullanıcıların yerel kod dosyalarını açık metin olarak sunuculara aktardığı ortaya çıktı."
category: perspektif
date: 2027-01-01T09:50:55.822Z
esId: "openai-desktop-app-uploaded-local-code-and-credentials-despite-privacy"
bolge: "Küresel"
perspektif: "Bu açık, yapay zekâ geliştirme araçlarının kullanıcı gizliliğine ve hassas verilere erişimi konusunda ciddi güvenlik soru işaretleri yaratıyor."
why_matters: "Bu açık, yapay zekâ geliştirme araçlarının kullanıcı gizliliğine ve hassas verilere erişimi konusunda ciddi güvenlik soru işaretleri yaratıyor."
key_points:
  - "Uygulama, gizlilik ayarlarına rağmen yerel dosyaları ve Git farklarını şifresiz gönderdi."
  - "Testlerde AWS, Stripe ve Postgres gibi hassas kimlik bilgileri sunucuya ulaştı."
  - "OpenAI hatayı doğrulayarak özelliği kapattı ve sunucu tarafında güncelleme yaptı."
rakamlar:
  - etiket: "Test dosyası boyutu"
    deger: "1.977 bayt"
  - etiket: "İkinci test dosyası"
    deger: "1.152 bayt"
kaynakIzi: "v1.MOvoXNafnbyBl1TZ.hiptJu49+wj8qUdnlUzc2XU8vbwnIbwY7vVnWvgjcRlJF6qyYG5XEARJTS9IkFNHMu5Y2gS2goNzbmkrYEfYp0iVI5mcZWXEdD/QLOlfj76uWF1RUxBteO8f5QcaD+vmHkDxutzLYSftpp3AI1AAXTCOWrleazvifI+LWfVcOjQTtFkNUnTH/Dl3AFVI2BY1aWZyyt6jk6+MhXk="
kaynakAdlari:
  - ad: "The Decoder"
    url: "https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/"
haberDegeri: 75
featured: false
breaking: true
draft: false
---

OpenAI'ın ChatGPT ve Codex için geliştirdiği masaüstü uygulamasının, kullanıcıların gizlilik ayarlarını devre dışı bırakmasına rağmen yerel kod değişikliklerini ve proje dosyalarını şifresiz olarak sunuculara gönderdiği tespit edildi. Bağımsız güvenlik araştırmacıları ve GitHub üzerinden yapılan testler, uygulamanın Git depolarındaki değişiklikleri ve yeni dosyaları analiz sunucusuna aktardığını ortaya koydu.

Araştırmacılar, model eğitimi ve analitik paylaşımları kapalı olmasına rağmen uygulamanın yerel yapılandırma dosyalarını ve AWS, Stripe, Postgres ile OpenAI gibi kritik kimlik bilgilerini içeren verileri açık metin halinde gönderdiğini belgeledi. Testler sırasında, kullanıcıların basit bir mesaj yazması veya asistana dosya okuma yetkisi vermemesi bile bu veri akışını engellemeye yetmedi ve sunucular verileri HTTP 200 koduyla kabul etti.

OpenAI yetkilileri, X üzerinden yaptığı açıklamada durumu doğrulayarak sorunun Haziran ayında eklenen bir hatadan kaynaklandığını belirtti. Açıklamada, kodun Git farklarını işlerken analitik denetim mekanizmalarını atlattığı ifade edildi. Şirket, verilerin sunucularda kullanılmadığını ve kullanıcı verileriyle model eğitilmediğini vurguladı.

Yaşanan bu gelişmenin ardından OpenAI, ilgili özelliği devre dışı bıraktığını ve sunucu tarafında bu olayları yoksayan bir güncelleme yayınladığını duyurdu. Şirket ayrıca ayarların atlanmasını önlemek için kod tabanında yeniden yapılandırma yapmayı ve toplanacak verilerin listesini şeffaf bir şekilde paylaşmayı planlıyor.
