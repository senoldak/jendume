---
lang: tr
title: "Base Labs, Inkling 2 Small modelini daha verimli kılan Nibbling sürümünü çıkardı"
description: "Base Labs, Thinking Machines'in Inkling 2 Small modelini optimize ederek çıktı token sayısını %35 azaltan Nibbling sürümünü yayımladı."
category: yapay-zeka
date: 2026-12-16T03:50:51.217Z
esId: "base-labs-launches-nibbling-to-improve-inkling-2-small-model"
bolge: "Küresel"
perspektif: "Yapay zekâ modellerinin çıktı uzunluğunu optimize etmek, işlem maliyetlerini düşürerek modellerin daha sürdürülebilir ve hızlı çalışmasını sağlıyor."
why_matters: "Yapay zekâ modellerinin çıktı uzunluğunu optimize etmek, işlem maliyetlerini düşürerek modellerin daha sürdürülebilir ve hızlı çalışmasını sağlıyor."
key_points:
  - "Çıktı token sayısı %35 oranında azaldı"
  - "15 farklı testte 44,5 skor elde edildi"
  - "Eğitim için 13.698 görev denetlendi"
rakamlar:
  - etiket: "Çıktı azalması"
    deger: "%35"
  - etiket: "Test skoru"
    deger: "44,5"
  - etiket: "Aktif parametre"
    deger: "17 milyar"
  - etiket: "Denetlenen görev"
    deger: "13.698"
kaynakIzi: "v1.1VPeAoC7WeMFA+jD.h6UfevCOlcMPx5U6ZeGsI5d4euZcPcZK2V5uQRAW4O0/X9OlE81MTjGMD5u5clBfXa9z/Dd40IcFNgJwuq7zLBQm0rIqt0uBVq1hsnhJ60tQ81AbLNVQAJSatauWzbu9EOwVXkUcXyC2TYvwfZ4IsBugdjXp1JBmIO9X0oLsRxv9Kq3lCL7D2V2+7pFG9A=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/15/base-labs-nibbling-inkling-2-small-post-trained-model/"
haberDegeri: 50
featured: false
breaking: false
draft: false
---

Base Labs, Thinking Machines tarafından geliştirilen Inkling 2 Small modelinin "Nibbling" adlı yeni bir sürümünü yayımladı. Bu çalışma, yeni bir doğruluk rekoru kırmaktan ziyade, modelin işlem verimliliğini artırmaya odaklanıyor. Yapay zekâ modellerinin uzun yanıtlar üretmesi hem zaman hem de işlem gücü açısından yüksek maliyetler doğurabiliyor. Nibbling, temel modelin yeteneklerini korurken çıktı üretiminde daha az "token" kullanarak bu maliyetleri düşürmeyi amaçlıyor.

Model, daha önce eğitilmediği 15 farklı genel testte temel modelin 45,0 puanına karşılık 44,5 puan alırken, çıktı token sayısını %35 oranında azalttı. 594 milyar toplam parametreye ve 17 milyar aktif parametreye sahip olan model, yüksek verimlilik sunuyor. Eğitim süreci iki aşamalı bir yöntemle gerçekleştirildi. İlk aşamada yazılım mühendisliği, bilgi işleme ve bilimsel akıl yürütme alanlarında uzmanlaşmış üç farklı öğretmen model, pekiştirmeli öğrenme yöntemiyle eğitildi. İkinci aşamada ise "çoklu öğretmen politikasıyla damıtma" (MOPD) yöntemiyle bu bilgiler tek bir öğrenci modele aktarıldı. Bu süreçte her bir eğitim çalışması için 400 adede kadar B200 çipi kullanıldı.

Base Labs, eğitim verilerinin kalitesini artırmak için titiz bir denetim süreci yürüttü. Yazılım geliştirme alanında incelenen 13.698 görevden sadece 1.568'i, yani %11,4'lük kısmı, modelin eğitimi için uygun bulunarak sisteme dahil edildi. Bu denetim, LLM yargıçlarının yönlendirme saldırılarına karşı savunmasız olması veya "tamam" yanıtını kabul etmesi gibi sorunları engellemek amacıyla yapıldı. Ayrıca ekip, modelin performansını ölçmek için nedensel grafik keşfi ve parametrik CAD gibi 6 farklı ortam oluşturdu. Bu çalışma, modellerin daha zeki, daha kaynak dostu ve daha verimli hale getirilmesi konusundaki güncel eğilimi yansıtıyor. Nibbling, yüksek çaba modunda öğretmen modellerinin performansına oldukça yakın sonuçlar vererek, 74,7'lik skora karşılık 74,0 puan elde etmeyi başardı.
