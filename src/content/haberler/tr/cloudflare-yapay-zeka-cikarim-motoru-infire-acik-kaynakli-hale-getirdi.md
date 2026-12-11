---
lang: tr
title: "Cloudflare, yapay zekâ çıkarım motoru Infire'ı açık kaynaklı hale getirdi"
description: "Cloudflare, Rust tabanlı çıkarım motoru Infire'ı araştırmacılar için açık kaynak olarak yayımladı ve kendi projelerinde SGLang ile vLLM'e odaklanacağını duyurdu."
category: teknoloji
date: 2026-12-11T17:50:55.481Z
esId: "cloudflare-open-sources-its-rust-based-ai-inference-engine-infire"
bolge: "Küresel"
perspektif: "Cloudflare, yapay zekâ altyapısında özel çözümlerden topluluk destekli standartlara geçiyor; şirketler artık hızdan ziyade ekosistem uyumuna odaklanıyor."
why_matters: "Şirketlerin özel altyapı geliştirmek yerine topluluk standartlarına yönelmesi, yapay zekâ teknolojilerinin daha hızlı ve uyumlu gelişmesini sağlıyor."
key_points:
  - "Infire, Apache 2.0 lisansı ile açık kaynaklı hale getirildi"
  - "Cloudflare, SGLang ve vLLM gibi topluluk odaklı motorlara geçiş yapıyor"
  - "Infire, SGLang'e göre istemleri %44'e kadar daha hızlı okuyabiliyordu"
rakamlar:
  - etiket: "İstem okuma hızı"
    deger: "%44"
  - etiket: "Yanıt yazma hızı"
    deger: "%14"
kaynakIzi: "v1.sbZ/QRlPoQ9I4Pto.oEk5wt+dYqY5En4bx0BYh01DEWwD3efNmi6mQB04J8Qvg3J5NNCenmmUbwql/3aW4yq0u9P7xU1pSbKvcKDoSdzbrQRrd7WyGkYYqhrqiyCNGf3/hinlzliAtzIO3T5Mshc0HAC6O6ovBGC+wFP4E0Ntl8W2InsNahHb77c+jlRWr7ApxgdMo+17eOe4SpZmzVBuv4vEMZtLFpLv1Wog/KraVrZ5koehqEuvlDwjUhhqWWVtKuXlOiKyoAtUsUvwqCjt9tQ+df0PKCCcrqrOob3XUYignnVfUxRlIXQlUTGx7JuH8VCBBV5Iib44425mof835VSr"
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/cloudflare-open-sources-infire-rust-inference-engine"
  - ad: "Unite.AI"
    url: "https://www.unite.ai/cloudflare-open-sources-infire-as-a-research-reference-implementation/"
haberDegeri: 58
featured: false
breaking: false
draft: false
---

Cloudflare, Rust diliyle geliştirdiği yapay zekâ çıkarım motoru Infire'ı, Apache 2.0 lisansı altında açık kaynaklı olarak yayımladı. Şirket, bu adımı bir ürün lansmanından ziyade, araştırmacılar için bir referans uygulaması olarak tanımlıyor. Infire, başlangıçta grafik işlem birimlerinin (GPU) verimliliğini artırmak ve daha az donanımla daha fazla iş yükü yönetmek amacıyla tasarlanmıştı. Ancak şirket, yeni nesil yapay zekâ modellerine uyum sağlama hızının, topluluk destekli diğer motorların gerisinde kaldığını belirterek, Infire'ı yeni projelerde kullanmayacağını açıkladı.

Cloudflare, yapay zekâ altyapısı yönetimine ilişkin stratejik tercihini güncelledi. Cloudflare, artık kendi özel motorunu geliştirmek yerine, geniş bir geliştirici topluluğuna sahip olan SGLang ve vLLM gibi standartlara odaklanmayı tercih ediyor. Şirket, yapay zekâ ajanlarının çok sayıda işlem çağrısı yaptığı dönemde çıkarım hızından ziyade esnekliğin ve araç ekosisteminin daha önemli olduğunu belirtiyor.

Infire'ın performans testleri belirli senaryolarda şu sonuçları verdi. Şirketin kendi testlerinde Infire, SGLang motoruna kıyasla istemleri (prompts) %44'e kadar daha hızlı okurken, yanıtları %14'e kadar daha hızlı yazabiliyordu. Ayrıca, model çalıştırma sürecini iki aşamaya ayırıp farklı sunucularda işleyerek, en yavaş yanıt sürelerini yaklaşık üç kat düşürmeyi başarmıştı.

Cloudflare, Ağustos 2025'te Workers AI hizmeti üzerinde Llama 3.1 8B modelini çalıştırarak tanıttığı Infire'ın, güncel modelleri destekleme konusunda bir nesil geride kaldığını kabul ediyor. Şirket, Infire'ı güncel tutmak için harcanan çabanın, yeni fikirler ve yapay zekâ ajanları üzerine yapılacak deneylerden zaman çaldığını ifade ediyor. Gelecek dönemde şirket, tarayıcı tabanlı yapay zekâ ajanları ve bu ajanların ihtiyaç duyduğu araçlar üzerinde yoğunlaşmayı hedefliyor.
