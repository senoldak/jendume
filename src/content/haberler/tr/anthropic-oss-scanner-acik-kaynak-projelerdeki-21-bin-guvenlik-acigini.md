---
lang: tr
title: "Anthropic OSS Scanner açık kaynak projelerdeki 21 bin güvenlik açığını yamalattı"
description: "Anthropic'in yapay zekâ destekli güvenlik aracı, açık kaynak kodlardaki binlerce güvenlik açığını tespit ederek geliştiricilerin bunları yamalamasını sağladı."
category: yapay-zeka
date: 2026-12-24T07:50:55.123Z
esId: "anthropic-oss-scanner-patches-21-000-vulnerabilities-in-open-source"
bolge: "Küresel"
perspektif: "Yapay zekânın yazılım güvenliğinde bir denetçi olarak kullanılması, insan hatalarını azaltarak dijital altyapının daha hızlı ve güvenli bir şekilde onarılmasına olanak tanıyor."
why_matters: "Yapay zekâ, yazılım güvenliğinde insan gözünden kaçabilecek açıkları hızla tespit edip çözüm önerisi sunarak dijital ekosistemi daha dayanıklı hale getiriyor."
key_points:
  - "OSS Scanner 21.337 güvenlik açığını yamalattı"
  - "Kritik açıkların düzeltilme süresi 4,7 gün"
  - "Yapay zekâ destekli yamaların başarı oranı %85"
rakamlar:
  - etiket: "Yamalanan açık"
    deger: "21.337"
  - etiket: "Toplam rapor"
    deger: "85.077"
  - etiket: "Düzeltme süresi"
    deger: "4,7 gün"
  - etiket: "API maliyeti"
    deger: "8,7 milyon dolar"
kaynakIzi: "v1.Mt8ioIO2CRVHP8sP./PQpzY5hc36lmoOmWrTDkkWvo4kRBhUev6hmpRJ9KDljVXuFYOBrHcjj6mx9zK+U1LEUSoI+bMs6yXvMK+I6ohnGE0e4a/W8BxSAU+9XOZzMFPEWrHpGKihosynH/si6sdKmTiK5V+A/YRud75P2bL1NjajmmPUpo2yWMN2c"
kaynakAdlari:
  - ad: "TechInside"
    url: "https://www.techinside.com/anthropic-oss-scanner-acik-kaynak-guvenlik-acigi-yama"
haberDegeri: 60
featured: false
breaking: false
draft: false
---

Anthropic, açık kaynaklı yazılım projelerindeki güvenlik açıklarını tespit etmek amacıyla geliştirdiği OSS Scanner aracının ilk performans sonuçlarını açıkladı. Şirketin paylaştığı verilere göre, araca katılan 594 projenin geliştiricileri, tarayıcının tespit ettiği 21.337 güvenlik açığını yamaladı. Ekim ayında kullanıma sunulan bu sistem, Anthropic'in gelişmiş yapay zekâ modellerini kullanarak kod tabanlarını derinlemesine tarıyor ve her bir güvenlik açığı için somut düzeltme önerileri sunuyor.

OSS Scanner, Aralık ayı ortasına kadar toplam 85.077 rapor oluşturdu. Bu raporların 12.253'ü yüksek veya kritik önem derecesine sahip olarak sınıflandırıldı. Yapay zekâ desteği, kritik seviyedeki açıkların kapatılma sürecini hızlandırdı; yüksek ve kritik önemdeki bulgular için ortanca düzeltme süresi 4,7 gün olarak kaydedildi. Şirket, bu hızın, önceki altı aylık manuel raporlama döneminde elde edilen toplam düzeltme sayısına sadece iki hafta içinde ulaştığını vurguluyor.

Araç hataları buluyor ve her bulgu için düzeltme önerisi sunuyor. Raporların %84'ü, ikinci bir yapay zekâ ajanı tarafından denetlenmiş yama önerileriyle birlikte gönderiliyor. Anthropic'in analizine göre, yapay zekâ tarafından önerilen yamaların %85'i yeni bir sorun yaratmadan açığı kapatırken, geliştiricilerin kendi yazdığı yamalarda bu başarı oranı %62 seviyesinde kaldı. Şirket, geliştiricilerin daha karmaşık hataları kendilerinin çözmeyi tercih etmesinin bu farka yol açmış olabileceğini not ediyor.

OSS Scanner'ın API maliyeti toplam 8,7 milyon dolar. Anthropic, aracın API maliyetini toplam 8,7 milyon dolar olarak öngörüyor; bu da rapor başına yaklaşık 79 dolarlık bir maliyete denk geliyor. Geliştiricilerden gelen geri bildirimler doğrultusunda araç güncellenmeye devam ediyor. Yeni sürümle birlikte projeler, bulguları doğrudan gizli GitHub Security Advisories bildirimleri olarak alabiliyor. Ayrıca Anthropic, rapor yükü fazla olan projelerde açıkların çoğu kapanana kadar taramaları geçici olarak duraklatma seçeneği sunarak geliştirici iş akışını korumayı hedefliyor.
