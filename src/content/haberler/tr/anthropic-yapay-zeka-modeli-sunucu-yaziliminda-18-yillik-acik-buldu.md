---
lang: tr
title: "Anthropic yapay zekâ modeli sunucu yazılımında 18 yıllık açık buldu"
description: "Anthropic tarafından geliştirilen henüz yayımlanmamış bir yapay zekâ modeli, sunucu yazılımlarında 2008 yılından bu yana gizlenen kritik bir açığı tespit ederek yama hazırladı."
category: teknoloji
date: 2026-11-30T19:50:52.133Z
esId: "anthropic-ai-model-discovers-18-year-old-flaw-in-server-firmware"
bolge: "Küresel"
perspektif: "Yapay zekâ modellerinin karmaşık ve eski yazılım açıklarını otomatik olarak bulabilmesi, siber güvenlik dünyasında hem savunma hem de saldırı dengelerini kökten değiştiriyor."
why_matters: "Yapay zekâ modellerinin karmaşık ve eski yazılım açıklarını otomatik olarak bulabilmesi, siber güvenlik dünyasında savunma dengelerini kökten değiştiriyor."
key_points:
  - "Anthropic yapay zekâ modeli 2008 tarihli EDK II firmware açığını buldu"
  - "Açık 10 üzerinden 9,5 puanla kritik seviyede değerlendirildi"
  - "Google yapay zekâsı da aynı açığı bağımsız olarak keşfetti"
rakamlar:
  - etiket: "Güvenlik skoru"
    deger: "9,5"
kaynakIzi: "v1.wxBOaoHxHVZui56z.0Dmz2vWXdWEa2/P8ER3mjX3fqYYw9qo9hGD/PPTUS3s0n/uPF9NUO7GI3FnjtyApMFxbZSDMgq6M8A9V/4kZWL1PP0LVcGjo/YDsG6Dnj7VPHAfrip7/MhwQP0T3DcGN/ovrYLMLNV8//4T4Za/16LTZhSbB4d/aqPCXMIl1JFjsrUKHirFINMrlz/LmRYV/tQKNkbPlCvJT+r8F6LCBDBRABkP/QR9mic0nNA2lgHvf//dFY5tJCig6cWtLTD4QsWZlH9Ec9GHvfuEHeksbVaQs6Rq/GhKKj0pVGuD+qV5S5uuuGC0SjQ=="
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/anthropic-ai-model-18-year-old-firmware-flaw-edk-ii"
  - ad: "Unite.AI"
    url: "https://www.unite.ai/anthropic-model-finds-18-year-old-pre-boot-firmware-flaw/"
haberDegeri: 85
featured: false
breaking: true
draft: false
---

Anthropic şirketi tarafından geliştirilen henüz yayımlanmamış bir yapay zekâ modeli, sunucu donanım yazılımlarının temelini oluşturan açık kaynaklı kodda 18 yıllık kritik bir güvenlik açığı tespit etti. CVE-2026-97631 olarak kaydedilen açık, 2008 yılından bu yana birçok sistem güncellemesinden ve güvenlik denetiminden kaçmayı başarmıştı. Yapay zekâ modeli, herhangi bir yönlendirme almadan eylül ayında bu açığı buldu ve ardından yazılım için bir onarım yaması yazdı. Google bünyesindeki yapay zekâ sistemleri de benzer bir sürede aynı açığı bağımsız olarak keşfetti.

Tespit edilen açık, makinelerin ağ üzerinden açılış yaptığı sırada işletim sistemi yüklenmeden önce saldırganların kod çalıştırmasına olanak tanıyor. 10 üzerinden 9,5 puanla değerlendirilen bu kritik açık, sunucu güvenliği açısından büyük risk taşıyor. Açığın ortaya çıkış biçimi, yapay zekâ sistemlerinin kod inceleme ve yazma süreçlerinde ne kadar hızlı ve etkili hale geldiğini gösteriyor. Benzer keşiflerin artması bekleniyor; savunucuların bu açıkları saldırganlardan önce bulup düzeltmesi aciliyet taşıyor.

Onarım yaması ekim ayında ilgili açık kaynak kod tabanına eklendi ancak bu güncellemenin son kullanıcı cihazlarına ve sunuculara ulaşmasının aylar sürmesi bekleniyor. Yamaların yaygınlaşma sürecindeki bu gecikme, güvenlik açıklarının kapatılmasında yeni zorlukları beraberinde getiriyor. Anthropic ve Google, yapay zekâ tarafından tespit edilen açıkların koordine bir şekilde yönetilmesi amacıyla Linux Vakfı bünyesinde kurulan Akrites grubu ile birlikte çalıştı.

Açık bulma işlemlerinin hızı, bu açıkların kapatılma hızını geride bırakıyor. Daha önce de benzer şekilde yapay zekâ modellerinin binlerce olası açığı kısa süre içinde raporladığı açıklanmıştı. Güncellemelerin yaygınlaşma sürecindeki yavaşlık, sistem yöneticilerini ağ izolasyonu gibi geçici önlemler almaya yönlendiriyor.
