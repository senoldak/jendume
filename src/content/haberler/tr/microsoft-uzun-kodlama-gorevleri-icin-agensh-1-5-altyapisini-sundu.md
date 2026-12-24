---
lang: tr
title: "Microsoft uzun kodlama görevleri için Agensh 1.5 altyapısını sundu"
description: "Microsoft Research, karmaşık yazılım projelerinde birden fazla kodlama ajanını lider bir yönetici olmadan koordine eden açık kaynaklı Agensh 1.5 altyapısını yayımladı."
category: teknoloji
date: 2026-12-24T15:50:55.482Z
esId: "microsoft-launches-agensh-1-5-multi-agent-framework-for-developers"
bolge: "Küresel"
perspektif: "Bu gelişme, yazılım ekiplerinin tek bir yapay zekâ ajanını uzun süre çalıştırmak yerine birden fazla ajanı eş zamanlı kullanarak bütçeden tasarruf etmesini ve projeleri daha hızlı tamamlamasını sağlıyor."
why_matters: "Geliştiricilere yazılım projelerinde zaman kazanmanın yanı sıra daha düşük token harcamasıyla bütçe avantajı sunuyor."
key_points:
  - "16 yapay zekâ ajanı tek ajanın 96 saatlik işini 4 saatte başardı"
  - "Claude Opus 5.5 ile yapılan testlerde görev başına %43 maliyet tasarrufu sağlandı"
  - "Ajanlar lider bir yönetici olmadan bağımsız alt görevler üstlenerek çalışıyor"
rakamlar:
  - etiket: "Ajan sayısı"
    deger: "16"
  - etiket: "Maliyet tasarrufu"
    deger: "%43"
  - etiket: "En yüksek başarı"
    deger: "%75,7"
kaynakIzi: "v1.30nHdqS3nECE7zmW.8Lcq5bKVKRN+LUXdUTcZ5fs5imNoTyDcgoVyQs+4srTcdKdsRas9eLaelZAAmvVp+xIxu9JSaueKD93AiqPlNzoYsb+n6v+W3C9tJ/KyB4lPFzCBa6TFj1ZwH9HpRPaLxav0rHbMaDdY2KiC9DBwfTmny05prqOBqLbiZs0LkBM/"
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/24/microsoft-agensh-1-5-multi-agent-harness/"
haberDegeri: 71
featured: false
breaking: false
draft: false
---

Microsoft Research, karmaşık ve uzun soluklu yazılım görevlerini yerine getirmek amacıyla geliştirdiği açık kaynaklı altyapı Agensh 1.5 sürümünü yayımladı. Yeni sistem, işlerin hızlandırılmasının yanı sıra işlem maliyetlerinin düşürülmesine odaklanıyor. Yapılan denemelerde toplam 96 saatlik ajan çalışma süresi iki farklı biçimde sınandı: Tek bir ajan 96 saat boyunca çalıştırıldı veya 16 ajan aynı anda 6 saat boyunca görevlendirildi. Zorlu yazılım yeniden inşası testlerinde 16 ajandan oluşan ekip tek başına çalışan ajana kıyasla daha yüksek bir başarı ortalaması yakaladı.

Sistem, merkezî bir lider veya yönlendirici ajan barındırmadan çalışıyor. Ekipteki her bir ajan aynı başlangıç talimatını alıyor, yapabileceği alt görevi seçiyor ve tamamladığı işi ana projeye dahil ediyor. Sürüm 1.5 ile gelen yeniliklerden biri de tamamlanan görevlerin ardından ajanların emekliye ayrılması oldu. İşini bitiren ve bulgularını sunan ajan sistemden çekilerek yerini taze bağlamla gelen yeni bir ajana bırakıyor. Böylece ajanların aynı kod alanında sıkışıp kalması önleniyor.

Claude Opus 5.5 modeliyle yapılan testlerde 16 ajandan oluşan ekip, görev başına 1.472 dolar harcayarak 4 saat içinde %73 başarı oranına ulaştı. Tek bir ajan ise aynı seviyeye 96 saatte ve 2.590 dolar maliyetle gelebildi. Bu durum Claude modeliyle yapılan çalışmalarda %43'lük bir bütçe tasarrufu anlamına geliyor. GPT 6.1 Sol modelinde ise 16 ajanlı sistem başarı oranını artırmasına karşın maliyeti %13 yükseltti.

Sistem Linux ortamında Docker ve cgroup altyapısıyla çalışıyor. Yazılım geliştiriciler projeyi MIT lisansıyla açık kaynak olarak kendi sunucularında veya bulut sistemlerinde test edebiliyor.
