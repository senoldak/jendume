---
lang: tr
title: "Amazon SageMaker AI, AB Yapay Zekâ Yasası uyumluluğu için FLOPs ölçüm aracını duyurdu"
description: "Amazon, büyük dil modellerini özelleştiren kurumların Avrupa Birliği Yapay Zekâ Yasası kurallarına uyum sağlamasını kolaylaştıran açık kaynaklı araç tanıttı."
category: teknoloji
date: 2026-11-30T19:50:52.133Z
esId: "amazon-sagemaker-ai-introduces-flops-tracking-tool-for-eu-ai-act-compliance"
bolge: "Avrupa"
perspektif: "Bu gelişme, şirketlerin yapay zekâ modellerini özelleştirirken yasal yükümlülüklerini ve olası cezai riskleri doğru hesaplamasına yardımcı olarak düzenlemelere uyumu kolaylaştırıyor."
why_matters: "Bu araç, şirketlerin yapay zekâ modellerini özelleştirirken AB düzenlemelerine uyum sağlamasını ve olası yüksek para cezalarından kaçınmasını kolaylaştırıyor."
key_points:
  - "Fine-Tuning FLOPs Meter aracı Amazon SageMaker AI sistemine eklendi."
  - "Avrupa Komisyonu ihlaller için 15 milyon euro veya cironun %3'üne kadar ceza kesebiliyor."
  - "Araç, eğitim sırasında harcanan işlem gücünü otomatik olarak ölçüyor."
rakamlar:
  - etiket: "Varsayılan eşik"
    deger: "3,3×10²² FLOPs"
  - etiket: "Maksimum para cezası"
    deger: "15 milyon euro"
  - etiket: "Ciro oranı cezası"
    deger: "%3"
kaynakIzi: "v1.7X6Y6V3gVe7TDJdt.rIWF00Un0T5HAScSO5XStd6Mgk76f0GcLUbQFKVm0B6UHvX4Q2TWm74p2bazu+v6Sxyolp+F1HvtjNbD/WFgJwi6uC/k0uaog/2u7V12vQHhMh09GFlsQORROndu0Ls7T+Kx3ZC8qdyGAnUILDO4QDpo7+K4OH/IsZKCrERAS2KGDcAIvadQhz+EO9GX50eVsJOzOzu8AFHUk0kytmN+RLhABRB5e8lCMorW8eSIlzW+WxxVHajp8w=="
kaynaklar:
  - ad: "AWS Machine Learning Blog"
    url: "https://aws.amazon.com/blogs/machine-learning/navigating-eu-ai-act-requirements-for-llm-fine-tuning-on-amazon-sagemaker-ai/"
haberDegeri: 70
featured: false
breaking: false
draft: false
---

Büyük dil modellerinin özelleştirilmesi sürecinde şirketlerin yasal sorumlulukları Avrupa Birliği'nin kurallarıyla yeniden şekilleniyor. Yapay zekâ modellerini kendi ihtiyaçlarına göre güncelleyen kurumlar, belirli işlem gücü sınırlarını aştıklarında yasal olarak model sağlayıcısı konumuna gelebiliyor ve yeni yükümlülüklerle karşılaşıyor. Bu durum, eğitim sürecinde harcanan hesaplama miktarının hassas bir şekilde takip edilmesini zorunlu kılıyor.

Amazon SageMaker AI, bu süreci kolaylaştırmak amacıyla açık kaynaklı Fine-Tuning FLOPs Meter aracını entegre etti. Bu sistem, model eğitimi sırasındaki işlem gücünü otomatik olarak ölçerek Avrupa Komisyonu'nun belirlediği eşik değerleriyle karşılaştırıyor. Böylece geliştiriciler, manuel hesaplama yapma zorunluluğundan kurtuluyor ve denetimler için gerekli olan kayıtları düzenli olarak tutabiliyor.

Avrupa Birliği Yapay Zekâ Yasası kapsamında genel amaçlı yapay zekâ sağlayıcılarına yönelik kurallar yürürlüğe girdi. Avrupa Komisyonu, kurallara uymayan kurumlar için küresel yıllık cirolarının %3'üne veya 15 milyon euroya kadar para cezası uygulayabiliyor. Bu durum, şirketlerin model geliştirme süreçlerinde şeffaflık ve uyumluluk sağlamasını kritik hale getiriyor.

Yeni sunulan araç, temel modelin eğitim maliyetinin bilinip bilinmediğine bağlı olarak farklı senaryoları değerlendiriyor. Örneğin, Llama-3-70B gibi modeller üzerinde yapılan özelleştirmelerde belirlenen eşik değerleri aşılıp aşılmadığı otomatik olarak tespit edilebiliyor. Bu sayede kuruluşlar, yasal riskleri önceden görüp gerekli önlemleri alabiliyor.
