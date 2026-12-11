---
lang: tr
title: "Zyphra, kodlama ve ajan görevleri için ZAYA1.5-8B-Diffusion modelini yayımladı"
description: "Zyphra, tek bir geçişte metin üretip doğrulayabilen ve işlem hızını 2,1 kata kadar artıran yeni açık ağırlıklı modelini kullanıma sundu."
category: yapay-zeka
date: 2026-12-11T13:50:51.998Z
esId: "zyphra-releases-zaya1-5-8b-diffusion-for-faster-coding-and-agentic"
bolge: "Küresel"
perspektif: "Bu gelişme, otonom ajanların ve kodlama araçlarının daha hızlı çalışmasını sağlayarak geliştiricilerin iş akışlarını önemli ölçüde hızlandırıyor."
why_matters: "Bu gelişme, otonom ajanların ve kodlama araçlarının daha hızlı çalışmasını sağlayarak geliştiricilerin iş akışlarını önemli ölçüde hızlandırıyor."
key_points:
  - "1,3 milyar aktif parametre (MoE)"
  - "2,1 kata kadar daha hızlı kod çözme"
  - "Apache 2.0 lisansıyla açık erişim"
rakamlar:
  - etiket: "Aktif parametre"
    deger: "1,3 milyar"
  - etiket: "Hız artışı"
    deger: "2,1 kat"
  - etiket: "SWE-bench skoru"
    deger: "%61,1"
kaynakIzi: "v1.FqXcarowKcUYO8UH.QmhrAyZGRmxixCuAfulFUyuewqn4qDmhaL6VvNdXSHzAWD4oXaPN4IwjeEq3KmLAFAtdiAYobMah6SPV9XbcNU4/goIZyC1iTFqEI/ZhdcTi1QQG3ADYkMl+GJF9xC6vA2vDM6yEc49ty2WmzukYxIuotbONCKAewV47Vg=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/11/zyphra-zaya1-5-8b-diffusion-release/"
haberDegeri: 60
featured: false
breaking: false
draft: false
---

Zyphra, kodlama ve otonom ajan görevleri için tasarlanan yeni açık ağırlıklı modeli ZAYA1.5-8B-Diffusion'ı kullanıma sundu. Bu model, "kendi kendine spekülatif difüzyon" (self-speculative diffusion) adı verilen yeni bir yöntemle çalışıyor. Geleneksel modellerde bir metni üretmek için genellikle küçük bir taslak model ve büyük bir hedef model birlikte kullanılır. Ancak bu yeni mimari, her iki rolü de tek bir ağ içinde birleştirerek işlem hızını 2,1 kata kadar artırıyor.

Model, toplamda 8,8 milyar parametreye sahip olsa da, işlem sırasında yalnızca 1,3 milyar parametreyi aktif olarak kullanıyor. Bu "uzmanların karışımı" (Mixture-of-Experts) yapısı, modelin hem hafif kalmasını hem de yüksek performans göstermesini sağlıyor. Yapılan testlerde, modelin metin üretme hızının, standart yöntemlere kıyasla 2,1 kata kadar daha hızlı olduğu gözlemlendi. Bu durum, özellikle karmaşık kodlama projelerinde veya uzun süreli ajan döngülerinde geliştiriciler için zaman tasarrufu sağlıyor.

Geliştiriciler için en önemli avantajlardan biri, ayrı bir taslak model çalıştırma zorunluluğunun ortadan kalkmasıdır. Model, tek bir ileri geçişte (forward pass) hem metin taslaklarını oluşturuyor hem de bunları doğruluyor. Apache 2.0 lisansıyla yayımlanan ZAYA1.5-8B-Diffusion, vLLM desteğiyle NVIDIA Blackwell, H200 ve AMD Instinct MI355X gibi modern donanımlarda doğrudan çalışabiliyor.

Performans açısından bakıldığında, model SWE-bench Verified testinde %61,1'lik bir başarı oranı yakalayarak kendi sınıfındaki birçok rakibini geride bırakıyor. Model, 16 farklı kodlama, ajan ve akıl yürütme değerlendirmesinde ortalama %49,5 başarı sergiliyor. Zyphra, modelin eğitiminde herhangi bir veri satıcısı kullanmadığını ve tamamen açık kaynaklı veya kendi ürettiği sentetik verilerle eğitildiğini belirtiyor. Model, teknik iş akışlarında verimliliği artırıyor ve daha hızlı otonom ajanların geliştirilmesini sağlıyor.
