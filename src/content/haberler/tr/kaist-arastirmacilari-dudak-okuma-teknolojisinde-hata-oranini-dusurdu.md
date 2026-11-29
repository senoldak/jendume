---
lang: tr
title: "KAIST araştırmacıları dudak okuma teknolojisinde hata oranını düşürdü"
description: "Geliştirilen difüzyon tabanlı model, dudak hareketlerini analiz ederken hata oranını azaltıyor."
category: bilim
date: 2026-11-29T17:50:54.910Z
esId: "kaist-researchers-reduce-error-rates-in-lip-reading-technology"
bolge: "Güney Kore"
perspektif: "Bu yapay zekâ gelişmesi, işitme engelli bireyler için iletişimi kolaylaştırmanın yanı sıra güvenlik ve gözetim teknolojilerinde çığır açabilir."
why_matters: "Bu gelişme, görsel konuşma tanıma sistemlerinin doğruluğunu artırarak iletişim teknolojilerinde yeni bir dönemin kapısını aralıyor."
key_points:
  - "DLLM-VSR sistemi video dizisinin tamamını değerlendiriyor."
  - "Dream-7B adlı 7 milyar parametreli dil modeli kullanıldı."
  - "LRS3 veri setinde hata oranı %19,4 seviyesine geriledi."
rakamlar:
  - etiket: "Parametre"
    deger: "7 milyar"
  - etiket: "Veri seti süresi"
    deger: "433 saat"
  - etiket: "Hata oranı"
    deger: "%19,4"
  - etiket: "Zorlu veri seti hata oranı"
    deger: "%39,9"
kaynakIzi: "v1.rnTuhqQngTlKFbKg.8NakmhUDODLrHscC9JRpCH/8xUdpTdx0DKQ+gs0Dzvm8eLJkNa9oMWeGAgVRgt8n1zostYXR0cCKYF9egRZU3DZfBWz8TFGFnWoDQZZnytpHa/2Z2+iVF74j3wZym1QIdN6U2il8tH72U/LXb5hVMScZaHsU9bTavnx+0zVcfLRBQNgtWbxnxe9lO2nhC8zjPrCR"
kaynakAdlari:
  - ad: "DonanımHaber"
    url: "https://www.donanimhaber.com/yapay-zeka-destekli-dudak-okuma-teknolojisinde-yeni-bir-rekor--213540"
haberDegeri: 78
featured: false
breaking: false
draft: false
---

Güney Kore'deki KAIST araştırmacıları, yapay zekâ destekli dudak okuma teknolojisi geliştirdi. Geleneksel sistemlerin yaşadığı visem benzerliği sorununu aşmak için difüzyon tabanlı bir model geliştiren ekip, hata oranını aşağı çekti. Dudak okuma teknolojilerinde farklı konuşma seslerinin görsel olarak birbirine benzemesi uzun süredir temel bir engel teşkil ediyordu. İngilizcede yaklaşık 40 ila 44 fonem bulunurken bunların yalnızca 10 ila 15 visem grubuna karşılık gelmesi, ağız hareketlerinin tek başına anlaşılmasını zorlaştırıyordu.

Mevcut sistemlerin kullandığı otoregresif kod çözme yöntemi ise hataların cümle boyunca birikmesine neden oluyordu. KAIST tarafından geliştirilen DLLM-VSR sistemi, video dizisinin tamamını değerlendirerek bu zorunluluğu ortadan kaldırıyor. Sistem, yüksek güven düzeyine sahip kelimeleri belirleyip belirsiz alanları geçici olarak boş bırakıyor ve ardından anlamsal ilişkileri inceleyerek eksik bölümleri tamamlıyor. Araştırmacılar, görsel kodlayıcıları 7 milyar parametreye sahip Dream-7B adlı büyük dil modeliyle birleştirdi.

TED ve TEDx konuşmalarından elde edilen 433 saatlik LRS3 veri seti üzerinde yapılan değerlendirmelerde, geleneksel sistem %24,9 hata oranı kaydederken difüzyon tabanlı yaklaşım bu oranı %21,9'a düşürdü. Daha güçlü bir görsel kodlayıcı ile oran %19,4 seviyesine geriledi. Bununla birlikte yetersiz aydınlatma ve kötü kamera açıları gibi etkenler performansı düşürürken, WildVSR veri setinde hata oranı %39,9'a yükseldi. Ayrıca yüksek işlem gücü gereksinimi ve veri gizliliği riskleri de teknolojinin sınırlamaları arasında yer alıyor.
