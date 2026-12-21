---
lang: tr
title: "Daytona sunucularındaki açık yapay zekâ ajanlarını savunmasız bıraktı"
description: "Güvenlik araştırmacıları, yapay zekâ ajanlarının kodlarını çalıştıran Daytona platformunda tüm sistemin kontrolünü ele geçirmeyi sağlayan kritik bir açık keşfetti."
category: perspektif
date: 2026-12-21T13:50:56.192Z
esId: "daytona-servers-exposed-ai-agents-to-full-system-takeover"
bolge: "Küresel"
perspektif: "Yapay zekâ ajanları karmaşık görevleri yerine getirirken izole alanlarda çalıştırılmalıdır; bu tür açıklar ajanların kontrol ettiği hassas verilerin ve sistemlerin tamamen ele geçirilmesine yol açabilir."
why_matters: "Yapay zekâ ajanlarının çalıştığı ortamların sızdırılması, şirketlerin en gizli verilerinin ve otonom sistemlerinin kontrolünün yabancı ellere geçmesine neden olabilir."
key_points:
  - "Tek bir hesapla 100'den fazla kurumun verisine erişim sağlandı"
  - "Açık kaynaklı Sysbox yazılımındaki hata 7.1 şiddet puanı aldı"
  - "Daytona sunucularındaki açık 5 Ekim tarihinde kapatıldı"
rakamlar:
  - etiket: "Yatırım"
    deger: "60 milyon dolar"
  - etiket: "Değerleme"
    deger: "1 milyar dolar"
  - etiket: "Güvenlik Puanı"
    deger: "7,1"
kaynakIzi: "v1.DXV0dETqFKI4ZLyP.y4e81sc5yVlub9fp9zp19w3vZa8/DNOIvISSETqp1tyQCnoAWtjen78QmoEgCTpBI0T4vIVg0mMwaYaqO3LcHVFVamnASAUjSpJa1h1LN6L7eIVAYEGU8tqBXRXRIAFPnDYzY2ULhCgwqrSkH4DEY7A5VOHdd5tSAvnOiJNz7PY="
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/daytona-sandbox-exploit-syncjack-sysbox-root-codeant"
haberDegeri: 52
featured: false
breaking: true
draft: false
---

Yapay zekâ dünyasında otonom ajanların güvenliği tartışılırken, bu alanda hizmet veren Daytona platformunda bir güvenlik açığı ortaya çıktı. CodeAnt AI araştırmacıları, "SyncJack" adını verdikleri bir yöntemle platformun üretim sunucularında tam yetki (root) elde etmeyi başardıklarını duyurdu. Daytona, yapay zekâ şirketlerinin geliştirdikleri ajanları güvenli ve izole bir ortamda (sandbox) test etmeleri ve çalıştırmaları için altyapı sağlıyor.

Araştırmacılar, tek bir ücretli hesap kullanarak platformun paylaşımlı sunucularına ve hatta sekiz adet Nvidia H100 çipine sahip yüksek performanslı bir sunucuya erişebildi. Sorunun kaynağının, farklı müşterilerin çalışma alanlarını birbirinden ayıran "Sysbox" adlı açık kaynaklı yazılımdaki bir hata olduğu belirlendi. Bu hata sayesinde kötü niyetli bir kullanıcı, sistem klasörlerine sahte programlar yerleştirerek sunucunun tüm yetkilerini ele geçirebiliyor.

Elde edilen yetkiyle, aynı sunucu üzerinde çalışan diğer yüzlerce müşterinin verilerine ve yaklaşık yedi haftalık geçmişe sahip şifrelenmemiş ortam değişkenlerine ulaşılabileceği görüldü. CodeAnt ekibi, etik ilkeler gereği bu verilere dokunmadıklarını ve sadece sistemin ne kadar savunmasız olduğunu kanıtlamak için testler yaptıklarını belirtti. Şirket, 26 Eylül'de başladığı testlerin ardından durumu Daytona'ya bildirdi ve açık 5 Ekim tarihinde tamamen kapatıldı.

Bu olay, yapay zekâ modellerinin ve ajanlarının iç güvenliğini ve üzerinde çalıştıkları altyapının durumunu gözler önüne seriyor. Anthropic ve OpenAI gibi devlerin de benzer "sandbox" kaçışları üzerinde çalıştığı biliniyor. Uzmanlar, 5 Ekim'den önce Daytona platformunu kullanan tüm şirketlerin, sistemde kullandıkları şifreleri ve gizli anahtarları (API key, token vb.) derhal güncellemelerini tavsiye ediyor.
