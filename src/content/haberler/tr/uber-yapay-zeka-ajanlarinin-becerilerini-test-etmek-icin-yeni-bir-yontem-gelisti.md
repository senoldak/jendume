---
lang: tr
title: "Uber, yapay zekâ ajanlarının becerilerini test etmek için yeni bir yöntem geliştirdi"
description: "Şirket, yapay zekâ ajanlarının görev başarısını artırmak için kullandığı becerileri izole ortamlarda test ederek verimliliği ölçüyor."
category: teknoloji
date: 2026-12-09T11:50:54.108Z
esId: "uber-develops-a-new-method-to-test-the-effectiveness-of-ai-agent-skills"
bolge: "ABD"
perspektif: "Bu yöntem, kurumsal yapay zekâ uygulamalarının güvenilirliğini ve performansını artırarak ajanların hata yapma oranını düşürüyor."
why_matters: "Bu yöntem, kurumsal yapay zekâ uygulamalarının güvenilirliğini ve performansını artırarak ajanların hata yapma oranını düşürüyor."
key_points:
  - "Beceri kullanılan sorgular %87 oranında daha başarılı oldu"
  - "Beceri eksikliği hata oranlarını 6 kat artırdı"
  - "Şirket içi katalogda 5.000'den fazla beceri bulunuyor"
rakamlar:
  - etiket: "Başarı oranı"
    deger: "%87"
  - etiket: "Beceri sayısı"
    deger: "5.000"
  - etiket: "İşlem süresi artışı"
    deger: "%31"
kaynakIzi: "v1.IG2ofLSVaDzUW7EE.WmNWLWpQbwvhZwz3ZjHfLvuNloCm6snGc1088ekg9efuxxWRElHpNX+4cFLDf6t+a8H+lwktVPsrMFh8wMwuHjcfl4YzTcjWT4z+Zxlhr00V0DDKDbBvdhaTwT5CM6Fu+007RSkWA70+G3VKmc5VwmPap1ead2SstUQlMm7pLEuIEOFztu0D/QDKpTgtTWoXB0xWPZJ2LYzQWwcpNQTjeBjv/eRSgjJHbpGEO/RRnIEHLMPKz2vtDzkfPksGVWc1AfJrVA=="
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/12/uber-agent-skills/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 51
featured: false
breaking: false
draft: false
---

Uber mühendislik ekibi, yapay zekâ ajanlarının becerilerinin görev başarısını artırıp artırmadığını ölçmek için sistematik bir test süreci oluşturdu. Şirket, bir becerinin etkili olup olmadığını anlamak için kör test yöntemini kullanıyor. Bu yöntemde, aynı komutlar hem beceri aktifken hem de kapalıyken izole ortamlarda çalıştırılıyor. Ardından bir değerlendirici, hangi çıktının beceri kullanılarak üretildiğini bilmeden iki sonucu karşılaştırarak hangisinin daha başarılı olduğuna karar veriyor. Bu yaklaşım, yapay zekâ modellerinin zamanla değişen doğasına rağmen becerilerin tutarlı bir performans sergileyip sergilemediğini görmeyi sağlıyor.

Bu süreç, kurumsal yapay zekâ uygulamalarının güvenilirliğini artırmayı amaçlıyor. Özellikle karmaşık veri ambarı sorguları gibi görevlerde, beceri kullanımı performansı ciddi oranda artırıyor. Yapılan testlerde, beceri kullanılan sorguların %87 daha başarılı olduğu gözlemlendi. Beceri kullanılmadığında araç çağrıları %13 artıyor, hata oranları altı katına çıkıyor ve işlem süresi %31 uzuyor. Bu veriler, doğru kurgulanmış becerilerin yapay zekâ ajanlarının verimliliğini nasıl doğrudan etkilediğini kanıtlıyor.

Uber, bu süreçleri yönetmek için "aifx" adını verdiği dahili bir komut satırı arayüzü kullanıyor. Bu araç, şirket genelindeki farklı yapay zekâ modelleri ve ajanları için yapılandırma ayarlarını birleştirerek standart bir kurulum sağlıyor. Şirket bünyesinde 5.000'den fazla becerinin bulunduğu ortak bir katalog mevcut ve bunların yaklaşık 100 tanesi "her zaman açık" kategorisinde yer alıyor.

Platform ekibi, temel becerilerdeki her değişikliği kalite ve kullanışlılık açısından gözden geçirirken, ekiplerin kendi iş akışlarını paylaşmalarına da olanak tanıyor. Dağıtılan becerilerin performansı ise OpenTelemetry aracılığıyla takip ediliyor. Bu sayede geliştiriciler, maliyet, gecikme ve hata oranları gibi metrikleri izleyerek hangi becerilerin iyileştirilmesi gerektiğini belirleyebiliyor. Bu sistem, büyük ölçekli kurumsal yapılarda yapay zekâ ajanlarının yönetilebilirliğini ve kalitesini artırıyor.
