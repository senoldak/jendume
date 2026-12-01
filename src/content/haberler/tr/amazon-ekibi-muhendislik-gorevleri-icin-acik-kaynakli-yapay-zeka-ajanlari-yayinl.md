---
lang: tr
title: "Amazon ekibi mühendislik görevleri için açık kaynaklı yapay zekâ ajanları yayınladı"
description: "Amazon ekibi, günlük yazılım mühendisliği işlerini özerk bir şekilde yürüten Strands Factory adlı açık kaynaklı yapay zekâ mimarisini duyurdu."
category: teknoloji
date: 2026-12-01T21:50:52.612Z
esId: "amazon-team-open-sources-autonomous-engineering-agents-for-software-development"
bolge: "Küresel"
perspektif: "Bu yazılım sistemi, hata ayıklama ve kod gözden geçirme gibi rutin mühendislik görevlerini otomatikleştirerek yazılımcıların daha yaratıcı işlere odaklanmasını sağlıyor."
why_matters: "Yazılım mühendisliği süreçlerini otomatikleştiren bu tür açık kaynaklı araçlar, geliştirme ekiplerinin verimliliğini artırarak hata oranlarını düşürüyor."
key_points:
  - "Strands Factory, yazılım mühendisliği görevleri için açık kaynaklı olarak yayınlandı."
  - "Sistem hata ayıklama, kod düzeltme ve çekme isteği inceleme gibi işleri özerk yapıyor."
  - "Güvenlik için ajan çalışma zamanı ile kabuk ortamı birbirinden ayrıldı."
rakamlar:
  - etiket: "Hacim"
    deger: "40 GiB"
kaynakIzi: "v1.UIumezCuj8te9laJ.cgyIMV0inWCKq7DkVV1n0iLrNBmlQQVSe3hUcvYBiJze9nyofhNvG5TqhUBIwyW0zgwhSOmfOOQiPFlC8+GHKfqmehh8NfRdW5Gb+GvrbWnF1Mm3SfQmJcjlSyHt7wRVzQYq/Ec32YGhID+MLKzMf0qg1MgGe3R+sdYNdI+ktPkfeVwt1CAnWH3/jTUIK7TZ0CY9CGu0SWq/Y12mkcfTpiUL5AldBQEXNoaNz8gc6Up7aZhwmOMcLU5+TxVvSdkmVi+U/uyWGJV61zU="
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/aws-strands-rust-preview/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 76
featured: false
breaking: false
draft: false
---

Amazon'un Strands ekibi, günlük yazılım mühendisliği süreçlerini otomatikleştiren Strands Factory adlı açık kaynaklı bir referans mimari yayınladı. Arron Bailiss ve Murat Kaan Meral tarafından geliştirilen sistem; hata ayıklama, kod düzeltme, çekme isteklerini inceleme ve kod tabanı bakımı gibi görevleri özerk bir şekilde yürütebiliyor. Strands Factory, müşterilerin kendi AWS hesaplarında Amazon Bedrock AgentCore Runtime üzerinde çalışabiliyor.

Yeni mimari, yazılımcılara GitHub, Slack, komut satırı arayüzü ve web arayüzü gibi farklı kanallardan erişim imkânı tanıyor. Oturumlar her bir sorun veya sohbet başlığı için kalıcı tutulurken, ekip hafızası Amazon Bedrock AgentCore Memory kullanılarak yönetiliyor. AWS geliştirici savunucusu Morgan Willis, sistemin bir SDK olarak tasarlandığını ve kodların AWS Lambda dahil olmak üzere istenen herhangi bir yerde çalıştırılabileceğini belirtti.

Sistem güvenliği için ajan çalışma zamanı ile korumalı alan birbirinden ayrılıyor. Kimlik bilgileri ve oturumlar korumalı alanın dışında tutulurken, model tarafından yazılan komutlar kabuk ve kalıcı çalışma alanı içeren güvenli bir sandbox'ta çalıştırılıyor. Bu yapılandırmada 40 gigabaytlık birimler kullanılırken, korumalı alan olmadan ajanın çalışması engelleniyor. GitHub üzerinde ise sistem tıpkı dışarıdan bir katkı veren gibi çalışıyor ve insan onayına tabidir.

Pratikte bu yapı yalnızca basit sohbet görevlerinin ötesine geçerek test yazma, SDK dilleri arasında kod taşıma ve sürüm notları taslağı hazırlama gibi işleri yerine getiriyor. Alt ajanlar taze bir bağlamla başlatılıyor ve orkestratör bu raporları sentezliyor. Proje şu an için deneysel aşamada olup, güvenlik önlemleri özel bir AWS hesabı ve dal korumalarıyla destekleniyor.
