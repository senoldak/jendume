---
lang: tr
title: "Liquid AI, test zamanı eğitimini hızlandıran ParaTTT algoritmasını geliştirdi"
description: "Liquid AI, yapay zekâ modellerinin öğrenme sürecini hızlandıran yeni bir yöntem olan ParaTTT'yi tanıttı. Bu teknoloji, modellerin daha hızlı eğitilmesini sağlarken bellek performansını artırıyor."
category: yapay-zeka
date: 2026-12-19T09:50:58.424Z
esId: "liquid-ai-launches-parattt-to-accelerate-test-time-training"
bolge: "Küresel"
perspektif: "Yapay zekâ modellerinin daha hızlı eğitilmesi, geliştirme maliyetlerini düşürürken daha karmaşık verilerin işlenmesini kolaylaştırıyor. Bu gelişme, modellerin daha verimli ve erişilebilir hale gelmesine katkı sağlıyor."
why_matters: "Yapay zekâ modellerinin daha hızlı eğitilmesi, geliştirme maliyetlerini düşürürken daha karmaşık verilerin işlenmesini kolaylaştırıyor."
key_points:
  - "Eğitim hızı 7,3 kat arttı"
  - "340M ve 1,3B parametreli modeller"
  - "AMD MI325X GPU üzerinde test edildi"
rakamlar:
  - etiket: "Eğitim hızı artışı"
    deger: "7,3 kat"
  - etiket: "Model boyutu"
    deger: "340 milyon ve 1,3 milyar"
  - etiket: "SWDE skoru (340M)"
    deger: "%41,9"
kaynakIzi: "v1.H2tGH6v/0ZxWtVfq.zw9jzkHhAW/g4XlVsMoVK7OpCu7nd9DhcsxTGuNKHv28v9C2j1aMhahpThJ6H+3lu7mW+obYkB0G3qcg122pv16Wc69P0ga/kNwuUTywY3mekHWpLtl+zGClWNmb9BVAN/KImQ/Us+iA9NxaWAtjjhDLAUn0rXVk+gJG+DxmdAzQTrItljY="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/19/liquid-ai-parattt-parallel-test-time-training/"
haberDegeri: 69
featured: false
breaking: false
draft: false
---

Yapay zekâ modellerinde öğrenme kapasitesi ile eğitim hızı arasındaki denge, geliştiriciler için bir zorluk oluşturuyor. Liquid AI, bu dengeyi yeniden tanımlayan ParaTTT adlı yeni bir paralel eğitim algoritmasını kullanıma sundu. Geleneksel olarak, test zamanı eğitimi (TTT) katmanları, her bir veri parçası işlenirken ağırlıklarını güncellediği için oldukça yavaş çalışıyordu. ParaTTT, bu süreci paralel hale getirerek eğitim hızını artırıyor.

ParaTTT'nin temel yeniliği, bellek güncellemelerini tahmin edip bunları iki aşamalı bir döngüde iyileştirmesidir. Bu yöntem, her bir belirtecin (token) işlenmesi sırasında gerçekleşen ardışık güncellemelerin yarattığı darboğazı ortadan kaldırıyor. Araştırmacılar, bu yaklaşımın özellikle 340 milyon ve 1,3 milyar parametreli modellerde, önceki yöntemlere kıyasla 7,3 kat daha hızlı eğitim performansı sunduğunu belirtiyor. Bu hız artışı, modellerin daha kısa sürede daha fazla veriyle eğitilmesine olanak tanıyor.

Performans testlerinde ParaTTT, Gated DeltaNet ve Mamba-2 gibi benzer mimarilere sahip modelleri geride bırakmayı başardı. Özellikle web sayfalarından veri çıkarma (SWDE) ve FDA belgeleri üzerindeki testlerde, ParaTTT daha yüksek doğruluk oranları sergiledi. Ancak, modellerin bilgiyi geri çağırma yeteneği konusunda hâlâ geleneksel Transformer mimarilerinin gerisinde kaldığı gözlemleniyor. Yine de bu çalışma, yinelemeli modellerin verimliliğini artırmak adına önemli bir adım olarak görülüyor.

ParaTTT, AMD MI325X grafik işlem birimleri üzerinde optimize edildi ve açık kaynaklı olarak paylaşıldı. Geliştiriciler, bu yeni katman yapısını kendi projelerine entegre ederek, bellek yoğunluklu görevlerde daha hızlı sonuçlar alabilirler. Bu gelişme, yapay zekâ modellerinin sadece daha zeki değil, aynı zamanda daha hızlı ve kaynak açısından daha verimli hale getirilmesi yolunda atılmış somut bir adımdır.
