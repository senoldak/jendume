---
lang: tr
title: "MatMul-free LM mimarisi enerji tüketimini %96 düşürüyor"
description: "Araştırmacılar, dil modellerindeki matris çarpımı işlemini ortadan kaldırarak enerji tüketimini %96'dan fazla azaltan yeni bir yaklaşım geliştirdi."
category: bilim
date: 2026-12-21T11:50:56.615Z
esId: "matmul-free-lm-architecture-cuts-ai-energy-consumption-by-96-percent"
bolge: "Küresel"
perspektif: "Bu yeni mimari, yapay zekâ modellerinin akıllı telefonlar gibi taşınabilir cihazlarda tek şarjla çalışabilmesini sağlayarak veri merkezlerine olan bağımlılığı azaltıyor."
why_matters: "Yapay zekâ modellerinin enerji tüketimini radikal ölçüde azaltarak mobil cihazlarda çalışmasını ve veri merkezleri üzerindeki baskıyı hafifletmesini sağlar."
key_points:
  - "Enerji tüketimi %96'dan fazla azaldı"
  - "Model 2,5 watt güçle saniyede 100 kelime üretiyor"
  - "370 milyon, 1,3 milyar ve 2,7 milyar parametreli üç model geliştirildi"
rakamlar:
  - etiket: "Enerji düşüşü"
    deger: "%96"
  - etiket: "Güç tüketimi"
    deger: "2,5 watt"
  - etiket: "Parametre sayıları"
    deger: "2,7 milyar"
kaynakIzi: "v1.d9WJks29lXrecQVC.yuOMdnzg21f64Yx9OGo3vQFIgScsHtKJOYRUg+b00asTimRXy7YOtjktay99kLt24uoYTGm3OprUIJVfPs6IGIzyZ+GEXz6Dbjc12koaWJ/UrfGWd4dmVQTxIYNnWYCWECW1mynr560Db9+adXzhZERsQmzQdbyhOvNSmYQeldzTqNLXK+QTh10upqnOXKmgbi2Tef1sCg=="
kaynakAdlari:
  - ad: "DonanımHaber"
    url: "https://www.donanimhaber.com/yapay-zeka-modellerinde-enerji-tuketimini-yuzde-96-azaltan-yontem--214459"
haberDegeri: 80
featured: false
breaking: false
draft: false
---

Yapay zekâ modellerinin özellikle büyük ölçekte ciddi enerji tüketimine neden olması, bilim insanlarını yeni yöntemler aramaya yöneltti. Geleneksel büyük dil modellerinin yapı taşını oluşturan matris çarpımı işlemini devre dışı bırakan alternatif bir dil modeli mimarisi tasarlandı. Bu özgün yaklaşım, performans seviyesinden büyük ölçüde ödün vermeden enerji tüketimini %96'dan fazla aşağı çekmeyi başarıyor. Klasik büyük dil modelleri metin üretimi sırasında yoğun bir şekilde matris çarpımı hesaplamalarından yararlanıyor ve her yeni öğe için donanım üzerinde ağır bir yük oluşturuyor.

Araştırma ekibi MatMul-free LM adını verdikleri bu yöntemle söz konusu bağımlılığı tamamen ortadan kaldırmayı amaçlıyor. Matris çarpımları yerine toplama ile çıkarma gibi çok daha temel matematiksel adımlara odaklanan sistem, model ağırlıklarını yalnızca -1, 0 ve +1 olmak üzere üç farklı değerle kısıtlıyor. Bu sayede donanımın yerine getirmesi gereken matematiksel süreçlerin karmaşıklığı epey hafifliyor. Geliştirilen model, geleneksel çarpma işlemlerine gerek duyulmadan çok daha sade bir hesaplama düzeniyle faaliyet gösteriyor.

Ekip yalnızca matris çarpımını değiştirmekle kalmayıp farklı veriler arasındaki ilişkileri yorumlayan standart öz-dikkat mekanizmasının yerine MLGRU adı verilen yinelemeli bir yapı entegre etti. Bu yeni yapı, modelin geçmişte işlediği bilgilerin kısa bir dökümünü tutarak yeni veriler geldikçe bu dökümü tazeliyor. Böylece sistem, klasik dikkat mekanizmasının tetiklediği yoğun hesaplama adımlarına ihtiyaç duymadan önceki verilerle yeni girdiler arasında bağ kurabiliyor.

Söz konusu mimarinin sunduğu en büyük avantajlardan biri klasik grafik işlemcilerine bağımlı kalmadan çalışabilmesi olarak öne çıkıyor. Geliştirilen modellerin test edilmesinde Intel şirketinin insan beyin yapısından esinlenerek tasarladığı Loihi 2 nöromorfik çiplerinden yararlanıldı. Ekip lideri Jason Eshraghian, insan beyninin dil üretirken devasa veri merkezlerine gereksinim duymamasından ilham aldıklarını söyledi. Açıklanan detaylara göre yeni model, saniyede yaklaşık 100 kelime çıktısı verebilmek için yalnızca 2,5 watt elektrik gücüne ihtiyaç duyuyor.

Enerji tasarrufunun yanı sıra bellek ihtiyaçlarında da belirgin bir azalma kaydedildi. Matris çarpımı gereksiniminin kalkması, modelin verileri çok daha derli toplu bir alanda saklamasına olanak tanıyor ve bellek maliyetini aşağı çekiyor. Yapılan test ölçümleri yeni mimarinin klasik büyük dil modellerine oldukça yakın sonuçlar ortaya koyabildiğini kanıtlıyor. Araştırma kapsamında sırasıyla 370 milyon, 1,3 milyar ve 2,7 milyar parametreye sahip üç farklı model kamuoyuna tanıtıldı.
