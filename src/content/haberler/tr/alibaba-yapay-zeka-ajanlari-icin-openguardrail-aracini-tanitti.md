---
lang: tr
title: "Alibaba yapay zekâ ajanları için OpenGuardrail aracını tanıttı"
description: "Alibaba, yapay zekâ ajanlarının riskli eylemlerini denetleyen ve Apache 2.0 lisansıyla sunulan OpenGuardrail hizmetini açık kaynak olarak yayımladı."
category: teknoloji
date: 2026-12-16T03:50:51.217Z
esId: "alibaba-releases-openguardrail-as-an-open-source-tool-for-ai-agents"
bolge: "Küresel"
perspektif: "Bu araç, yapay zekâ ajanlarının sistemlerde yapabileceği hatalı veya tehlikeli değişikliklerin önüne geçerek güvenliği artırıyor."
why_matters: "Bu araç, yapay zekâ ajanlarının üretim ortamlarında yapabileceği kontrolsüz değişiklikleri önleyerek güvenliği sağlıyor."
key_points:
  - "Alibaba OpenGuardrail Apache 2.0 lisansıyla açık kaynak olarak yayımlandı"
  - "Sistem riskli ajan eylemlerini kanıta dayalı olarak onaylıyor veya reddediyor"
  - "Yazılım Linux ve macOS üzerinde SQLite veya PostgreSQL ile çalışabiliyor"
rakamlar:
  - etiket: "Lisans"
    deger: "Apache 2.0"
  - etiket: "Varsayılan süre"
    deger: "3.600 saniye"
kaynakIzi: "v1.bJgQQWD0nbFsWxnm.Cl1m6Mld66KDLb1CiY+lN65j+ZlrHR5t2qt87s0dojAb5N6bRxKp7J8ZGiIYY5JYihVntrAVXer7oVt5x35VLsYH6n33r60qAgkD5qwTUkw0YGC2UP90atgESmzUy70VQYckXx3Z0olnU4by7a+NkFcz+piAvcTQ/ws1F5jcMxGU0Q=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/15/alibaba-openguardrail-ai-agent-guardrails/"
haberDegeri: 62
featured: false
breaking: false
draft: false
---

Alibaba, yapay zekâ ajanlarının riskli eylemlerini kontrol etmek amacıyla geliştirilen OpenGuardrail aracını açık kaynak kodlu olarak erişime açtı. Apache 2.0 lisansıyla yayımlanan bu kendi kendine barındırılan servis, ajanların sunduğu kanıtları değerlendirerek izin verme veya reddetme kararı alıyor. Dosya silme veya veritabanı değiştirme gibi kritik işlemlerden önce bu kararlar denetleniyor ve güvenlik önlemleri artırılıyor.

Sistem, metin üretmek veya prompt filtrelemek yerine doğrudan gerçek sistemleri çalıştıran ajanların eylemlerini inceliyor. Değerlendirme süreci, ekiplerin kuralları belirlemesi, sunucunun bağlamı dondurması, ajanların kanıt sunması ve kararın uygulanması olmak üzere dört aşamada gerçekleşiyor. Alibaba, bu aracı şirket içinde ilk üretim sürümlerini gözden geçirmek için kullandığını belirtiyor ve yazılımın halka açık sürümü bir geliştirme önizlemesi olarak sunuluyor.

Linux ve macOS işletim sistemlerinde çalışabilen yazılım, SQLite veya PostgreSQL veri tabanlarını destekliyor ve özel bir grafik işlemci gereksinimi barındırmıyor. Yapılan değerlendirmelerde yalnızca başarılı sonuçlar onay alırken, engellenen veya bilinmeyen durumlar doğrudan reddediliyor. Araç ayrıca Claude Code ve Cline gibi istemciler için yerel stdio sunucularını sarmalayan bir aracı proxy yapısı da içeriyor.

Bu gelişme, otonom yapay zekâ ajanlarının üretim ortamlarında daha güvenli çalışabilmesini sağlıyor. Aracın sunduğu kararlar tam bağımsız argümanlara, dondurulmuş politikalara ve belirli bir süre sonrasında sona eren yetkilere dayanıyor. Geliştiriciler projeyi GitHub üzerinden inceleyebiliyor ve test edebiliyor.
