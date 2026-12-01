---
lang: tr
title: "DoorDash, yapay zekâ arama maliyetlerini %98 oranında düşüren yeni bir yöntem geliştirdi"
description: "DoorDash mühendisleri, büyük dil modellerinin internet araması yaparken harcadığı maliyeti %98'den fazla azaltan yeni bir mimari geliştirdi."
category: teknoloji
date: 2026-12-01T09:51:04.218Z
esId: "doordash-slashes-ai-search-costs-by-98-with-a-new-gateway-architecture"
bolge: "Küresel"
perspektif: "Bu gelişme, yapay zekâ uygulamalarının ticarileşmesi ve günlük hayata daha fazla entegre olması açısından kritik bir adım; şirketler artık modellerini daha düşük maliyetlerle ve daha yüksek kontrolle çalıştırabilecek."
why_matters: "Yapay zekâ modellerinin internete erişim maliyetini devasa oranda düşürerek, bu teknolojinin daha sürdürülebilir ve erişilebilir olmasını sağlıyor."
key_points:
  - "Arama süreci model API'sinden ayrıldı"
  - "1000 sorgu maliyeti 7,90 dolardan 0,11 dolara düştü"
  - "Gecikme süresi %68 oranında azaldı"
rakamlar:
  - etiket: "Maliyet düşüşü"
    deger: "%98"
  - etiket: "1K sorgu maliyeti"
    deger: "0,11 dolar"
  - etiket: "Gecikme azalması"
    deger: "%68"
kaynakIzi: "v1.tBl5g6LWjqZNkZtQ.7y4xM0Z3hplEfGSKiBbrhqn5TEQH3FOFIF33z689RXpogjL+W+DHkGGaMeNvN4EKpVoerR0DuADQ7/cNxH6PX0BDquCaK0tMJTAjsEVjAseKrXbK4jUAgkhIJRnSyvX7l254ieKxOEBVx4smpBdiC+mIVm3plRj6UIIqxOAmAG5rAb7ISfmKNA=="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/11/30/doordash-decoupled-search-grounding-mcp-gateway/"
haberDegeri: 80
featured: false
breaking: false
draft: false
---

DoorDash mühendisleri, büyük dil modellerinin (LLM) internet araması yaparken harcadığı maliyeti %98'den fazla azaltan yeni bir mimari geliştirdi. Yapay zekâ modelleri genellikle internette arama yaparken, model sağlayıcısının kendi arama altyapısını kullanır. Bu yöntem yüksek maliyetlere yol açıyor ve geliştiricilerin arama sürecini kontrol etmesini zorlaştırıyor. DoorDash'in geliştirdiği "Decoupled Search Grounding" (DSG) adlı sistem, aramayı modelin API'sinden ayırıyor ve Model Context Protocol (MCP) ile çalışan ortak bir ağ geçidine taşıyor.

Bu değişikliğin en çarpıcı sonucu maliyetlerde görülüyor. Yapılan testlerde, 1000 sorgu başına maliyet 7,90 dolardan 0,11 dolara kadar geriledi. Bu, büyük ölçekli uygulamalar için maliyet tasarrufu sağlıyor. Üstelik bu yöntem, sadece maliyeti düşürmekle kalmıyor, aynı zamanda modellerin performansını da koruyor. Şirketin kendi verileri üzerinde yaptığı testlerde, yeni sistemin doğruluk oranının, yerleşik arama yöntemleriyle neredeyse aynı olduğu görüldü.

Sistemin bir diğer önemli avantajı ise "önbellekleme" (caching) yeteneği. Aynı sorular tekrar sorulduğunda sistem, daha önce yapılan aramaları kullanarak yanıtı çok daha hızlı ve ücretsiz bir şekilde sunabiliyor. Bu da hem yanıt süresini (gecikmeyi) %68 oranında azaltıyor hem de sistemin verimliliğini artırıyor. Ayrıca, arama süreci modelin üretim aşamasından ayrıldığı için, yapay zekâ modelleri "sadece cevap ver" gibi talimatlara daha sadık kalabiliyor; yani gereksiz açıklamalardan kaçınıp daha net sonuçlar üretebiliyorlar.

Sistem, yapay zekâ uygulamalarının ticarileşmesi ve günlük hayata entegrasyonu sürecinde kullanılıyor. Şirketler artık modellerini daha düşük maliyetlerle, daha yüksek kontrolle ve daha hızlı bir şekilde çalıştırabilecek. Bu mimari, özellikle yoğun trafik alan ve sürekli güncel bilgiye ihtiyaç duyan yapay zekâ tabanlı servisler için yeni bir standart oluşturma potansiyeline sahip.
