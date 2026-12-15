---
lang: tr
title: "Perplexity, güçlü ve ekonomik modelleri birleştirerek verimliliği artırdı"
description: "Perplexity, karmaşık görevlerde güçlü bir yapay zekâ modelinin alt görevleri daha düşük maliyetli bir modele devretmesinin, otomatik yönlendiricilerden daha iyi sonuç verdiğini ortaya koydu."
category: yapay-zeka
date: 2026-12-15T11:50:54.824Z
esId: "perplexity-improves-agent-task-efficiency-by-pairing-strong-and-cheap"
bolge: "Küresel"
perspektif: "Bu yöntem, şirketlerin yapay zekâ operasyonlarında performansı koruyup maliyetleri yarı yarıya düşürmesine olanak tanıyor."
why_matters: "Bu gelişme, yapay zekâ uygulamalarının maliyetini düşürürken performansın korunabileceğini kanıtlayarak şirketlerin daha verimli sistemler kurmasına yardımcı oluyor."
key_points:
  - "Güçlü ve ekonomik model eşleşmesi, maliyeti yarı yarıya düşürdü"
  - "Test edilen ikili, otomatik yönlendiricilerden daha yüksek başarı sağladı"
  - "Hiyerarşik model yapısında doğru yönetici seçimi başarıyı doğrudan etkiliyor"
rakamlar:
  - etiket: "Başarı oranı"
    deger: "%53,1"
  - etiket: "Görev başı maliyet"
    deger: "3,32 dolar"
  - etiket: "Test edilen görev"
    deger: "158"
kaynakIzi: "v1.gnJJ3AiD3Wmwm1Z5.cXw8soHmTslxvOQBJhT3bQQwYv1hrrCfnIIVVxenhs0AKTfMyldXIi8T5Ms4e5ufXN2KkCo3B7H8RrFkeNBECBl+K+dwk75VH8iXPGEXjB612Ptjm8xwFZ9dsQkxB33+2w2o17NmkmVsaJTD9RC8cR5wVf9fSfiYBnOnOT6gVwZNXeTLncter1QUeOJxYWN/cydNWjrZH1+kScUGJ/1Ql/f3yKBGrhDUMg=="
kaynakAdlari:
  - ad: "The Decoder"
    url: "https://the-decoder.com/perplexity-says-pairing-a-strong-ai-with-a-cheap-one-beats-automatic-model-routers-on-agent-tasks/"
haberDegeri: 59
featured: false
breaking: false
draft: false
---

Perplexity, yapay zekâ ajanlarının karmaşık görevleri yerine getirirken nasıl daha verimli çalışabileceğine dair bir test gerçekleştirdi. Şirket, güçlü bir ana modelin, alt görevleri daha düşük maliyetli bir modele devretmesinin, mevcut otomatik yönlendirici sistemlerden daha başarılı sonuçlar verdiğini ortaya koydu. Bu yaklaşım, yapay zekâ uygulamalarının maliyetini düşürmek ve performansını optimize etmek isteyen geliştiricilere yönelik bir yöntem ortaya koyuyor.

Test kapsamında, Gemini 4 Neon modeli ana model olarak kullanıldı ve alt görevler Deepseek V4.1-Flash modeline devredildi. Bu ikili, toplam 158 görev üzerinde yapılan değerlendirmelerde %53,1 başarı oranına ulaştı ve görev başına 3,32 dolar maliyetle çalıştı. Karşılaştırma yapmak gerekirse, piyasadaki otomatik yönlendiricilerden OpenRouter'ın sistemi aynı modellerle %41,4 başarı oranında kaldı ve görev başına 7,06 dolar maliyet çıkardı. TypeSafe'in Jev yönlendiricisi ise %40,9 başarı oranıyla 6,94 dolara mal oldu.

Gemini 4 Neon tek başına kullanıldığında %53 başarı oranına ulaşsa da, maliyeti 6,32 dolar seviyesindeydi. Bu durum, doğru model eşleşmesinin hem performansı koruduğunu hem de maliyeti neredeyse yarı yarıya düşürdüğünü gösteriyor. Araştırmanın bir diğer bulgusu ise rollerin değiştirilmesiyle ortaya çıktı. Güçlü modelin yönetici, ucuz modelin yardımcı olduğu senaryo yerine, ucuz modelin yönetici olduğu durumda başarı oranı %33,5 seviyesine geriledi.

Bu sonuçlar, yapay zekâ ajanlarının mimarisinde hiyerarşinin ve model seçiminin etkisini ortaya koyuyor. Sektörde Anthropic gibi kuruluşlar tek bir ana ajan kullanılmasını önerirken, bu test sonuçları çoklu model yapılarının doğru kurgulandığında avantaj sağlayabileceğini gösteriyor. Şirket, Kasım ayından bu yana farklı sağlayıcılardan gelen modellere bağlanan Orchestrator adlı bir yönlendirme ürünü sunarak bu alandaki çalışmalarını sürdürüyor.
