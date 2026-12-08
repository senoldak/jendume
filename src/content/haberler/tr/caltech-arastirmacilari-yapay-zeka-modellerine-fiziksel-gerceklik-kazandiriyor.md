---
lang: tr
title: "Caltech araştırmacıları yapay zekâ modellerine fiziksel gerçeklik kazandırıyor"
description: "Caltech ekibi, yapay zekâ modellerinin kamera hareketlerinden bağımsız olarak nesne hareketlerini tutarlı bir şekilde takip etmesini sağlayan yeni bir yöntem geliştirdi."
category: bilim
date: 2026-12-08T21:50:53.808Z
esId: "caltech-researchers-improve-physical-consistency-in-ai-world-models"
bolge: "ABD"
perspektif: "Bu gelişme, robotların ve otonom sistemlerin gerçek dünyayı daha doğru anlamasını sağlayarak, simülasyonların güvenilirliğini artırıyor ve fiziksel dünyadaki karmaşık görevlere hazırlanmalarını kolaylaştırıyor."
why_matters: "Yapay zekâ modelleri fiziksel dünyayı daha doğru simüle ediyor ve robotların karmaşık görevlere hazırlanmasını sağlıyor."
key_points:
  - "DynaTokens mimarisi kamera ve nesne hareketlerini birbirinden ayırıyor."
  - "Sadece 16 ek belirteç ile karmaşık video dinamikleri korunabiliyor."
  - "Yöntem, robotik simülasyonların gerçekçiliğini ve güvenilirliğini artırıyor."
rakamlar:
  - etiket: "Ek belirteç sayısı"
    deger: "16"
  - etiket: "Video karesi belirteç sayısı"
    deger: "1.500"
kaynakIzi: "v1.uECtzIwUe1kuwq3d.unhHC3BUIhukLwHpLgPBp7SHIvXQrfThP+j4jKIl7BZtPl6sW0HiyWLRfhgVP4uysz0jyO2vkD1jGODtamER7RTtb5Q+AOLzq0VSOz7tjnGcxkYx4ax+cPtEf7Qy33oAwNNF"
kaynakAdlari:
  - ad: "TechXplore"
    url: "https://techxplore.com/news/2026-12-ai-worlds.html"
haberDegeri: 59
featured: false
breaking: false
draft: false
---

Yapay zekâ modelleri görüntü üretmenin yanı sıra fiziksel dünyanın kurallarını da anlamaya odaklanıyor. California Institute of Technology (Caltech) araştırmacıları, bu hedefe ulaşmak için "dünya modelleri" (world models) üzerinde önemli bir ilerleme kaydetti. Mevcut yapay zekâ modelleri, bir sahnede kamera hareket ettiğinde nesnelerin hareketini karıştırabiliyor veya nesnelerin yok olmasına neden olabiliyordu. Araştırmacılar bu sorunu çözmek için DynaTokens adını verdikleri bir mimari geliştirdi.

Dünya modelleri, basit bir komutla sıfırdan sahneler oluşturabilen sistemlerdir. Kamera açısı değiştiğinde sahnede hareket etmesi gereken nesneler donabiliyor veya şekil değiştirebiliyor. Örneğin, bir robot cerrahi simülasyonunda kamera hareket ettiğinde, cerrahi aletin veya hastanın organlarının kaybolması kabul edilemez bir hatadır. Caltech ekibi, DynaTokens yöntemiyle kamera hareketini, sahnedeki nesnelerin hareketinden matematiksel olarak ayırmayı başardı.

Araştırmacılar, görüntüdeki her bir parçanın kendi hareketini bağımsız olarak tanımlayabilmesi için "çapraz dikkat" (cross-attention) mekanizmasını kullandı. Sisteme eklenen az sayıda özel belirteç (token), modelin hangi piksellerin kamera hareketine, hangilerinin nesne hareketine ait olduğunu anlamasını sağlıyor. Bu sayede, sadece 16 adet ek belirteç kullanarak, 1.500'den fazla belirteç içeren bir video karesindeki dinamikler başarıyla korunabiliyor.

Bu teknoloji, robotların gerçek dünyada güvenle hareket edebilmesi için gereken simülasyon eğitimlerini daha gerçekçi hale getiriyor. Eğer bir robot, fiziksel dünyanın kurallarını içeren bu modellerle eğitilirse, gerçek dünyadaki görevlerinde çok daha başarılı olabilir. Araştırmanın sonuçları, Aralık ayında düzenlenecek olan NeurIPS 2026 konferansında sunulacak.
