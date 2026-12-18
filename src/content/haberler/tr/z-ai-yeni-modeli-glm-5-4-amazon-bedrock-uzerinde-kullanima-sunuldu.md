---
lang: tr
title: "Z.ai'ın yeni modeli GLM 5.4 Amazon Bedrock üzerinde kullanıma sunuldu"
description: "Z.ai tarafından geliştirilen GLM 5.4, döngüsel mimarisi ve görsel işleme yetenekleriyle Amazon Bedrock platformuna eklendi."
category: yapay-zeka
date: 2026-12-18T19:51:19.476Z
esId: "z-ai-launches-glm-5-4-model-on-amazon-bedrock"
bolge: "Küresel"
perspektif: "Karmaşık kodlama ve çok adımlı mantıksal görevler, bulut altyapıları üzerinden güvenli ve erişilebilir hale geldi."
why_matters: "Bu model, kodlama ve çok modlu veri işleme yeteneklerini bulut tabanlı güvenli bir altyapıyla birleştirerek, yazılım geliştirme süreçlerini hızlandırıyor."
key_points:
  - "Döngüsel transformatör mimarisi ile 28 katmanlı çift geçişli işleme"
  - "Görsel ve video girdilerini destekleyen yeni nesil yetenekler"
  - "Sıfır operatör erişimi ile veri güvenliği ve gizlilik"
rakamlar:
  - etiket: "Model katman bloğu"
    deger: "28 katman"
  - etiket: "Model sürümü"
    deger: "5.4"
kaynakIzi: "v1.NyVPXOY2a+9Fp10W.IrFexKhjkJGv8q/8+ZXFSMyCrzly9WS2hy35T+17mR8dosJO4r95lnfeea0FE6hhNCPcWYWQQ9d9rL777qK3GDOOWsf4qdwAyicdW6sTkC6/fQxilhxl4F5dv8Mhkeb8XHImt/S5WlZA7kb0K/7WlUojPw5MHRs39zhpDtjH0myP5WI7UCb3GRi4s1xxz0OFJQ=="
kaynaklar:
  - ad: "AWS Machine Learning Blog"
    url: "https://aws.amazon.com/blogs/machine-learning/introducing-glm-5-4-on-amazon-bedrock/"
haberDegeri: 56
featured: false
breaking: false
draft: false
---

Z.ai tarafından geliştirilen GLM 5.4 modeli, Amazon Bedrock platformu üzerinden kullanıma sunuldu. Bu yeni model, özellikle kod yazma ve çok adımlı mantıksal akıl yürütme görevlerinde yüksek performans sunmak üzere tasarlandı. Modelin en dikkat çekici teknik özelliği, "döngüsel transformatör" mimarisi. Bu yapı, 28 katmanlık bir bloğu iki kez çalıştırarak, ikinci geçişte ilk sonucun iyileştirilmesini sağlıyor. Bu yöntem, ağırlıkları kopyalamadan daha hassas sonuçlar elde edilmesine olanak tanıyor. Model, yazılım projelerinin yanı sıra tasarım, oyun ve video gibi alanlarda da üretim yapabilen genelleştirilmiş kodlama yaklaşımını destekliyor.

Önceki sürüm olan GLM 5.3'ten farklı olarak, yeni model artık görsel ve video girdilerini de işleyebiliyor. Kullanıcılar, altyapı yönetimiyle uğraşmadan, doğrudan API üzerinden veya Amazon Bedrock arayüzü üzerinden modele erişebiliyor. Veri güvenliği konusunda ise, platformun sunduğu "sıfır operatör erişimi" sayesinde kullanıcı verileri model eğitimi için kullanılmıyor ve AWS veri sınırları içerisinde kalıyor. Bu durum, kurumsal kullanıcılar için güvenlik katmanı sağlıyor.

Geliştiriciler, Python veya diğer diller üzerinden OpenAI uyumlu API'leri kullanarak bu modeli projelerine entegre edebiliyor. Kodlama asistanları ve otonom ajanlar için tasarlanan model, karmaşık görevleri planlıyor, araçlarla çalışıyor ve test sonuçlarına göre çıktılarını revize ediyor. Model, Amazon Bedrock'un sunduğu çapraz bölge çıkarım profilleri sayesinde dünya genelindeki farklı AWS bölgelerinde kullanılabiliyor.
