---
lang: tr
title: "Genmo, robotları kontrol eden 45 milyar parametreli Mochi 2 modelini tanıttı"
description: "Genmo, robotların geleceğini tahmin edip onları gerçek zamanlı yönetebilen yapay zekâ modeli Mochi 2'yi kullanıma sundu."
category: yapay-zeka
date: 2026-12-15T13:51:00.045Z
esId: "genmo-launches-mochi-2-a-45b-parameter-world-model-for-robot-control"
bolge: "Küresel"
perspektif: "Bu gelişme, robotların her görev için ayrı ayrı eğitilme zorunluluğunu ortadan kaldırarak, daha esnek ve genel amaçlı robotik sistemlerin önünü açıyor."
why_matters: "Robotların her görev için ayrı ayrı eğitilme zorunluluğunu ortadan kaldırarak, daha esnek ve genel amaçlı robotik sistemlerin önünü açıyor."
key_points:
  - "45 milyar parametreli dünya modeli"
  - "Sıfır atışlı (zero-shot) robot kontrolü"
  - "MolmoSpaces testinde %59,6 başarı"
rakamlar:
  - etiket: "Parametre sayısı"
    deger: "45 milyar"
  - etiket: "Başarı oranı"
    deger: "%59,6"
  - etiket: "Gereken donanım"
    deger: "NVIDIA B200"
kaynakIzi: "v1.4Sxa6aoHbKA50r7+.bpTS2zR+lKYhvhl0+j2wbWMbsbPBiew6AWMGesPtrl0Lya1CulHIvs4NZGxccPFt/3K2yZlVE/nYe1MUADD2NtOZXnrgLpKMo8E7KAelXLQcNtFnLQUH9FqyzgwbFY6mg/uC0OCXxpCRybagPo8p5g6DEWBys2GWkfoEP2f9Q6k="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/15/genmo-mochi-2-world-model-robot-control/"
haberDegeri: 76
featured: false
breaking: false
draft: false
---

Genmo, robotik dünyasında çığır açabilecek yeni "dünya modeli" Mochi 2'yi tanıttı. 45 milyar parametreye sahip bu model, robotların fiziksel dünyadaki hareketlerini hem simüle edebiliyor hem de onları gerçek zamanlı olarak kontrol edebiliyor. Geleneksel robotik sistemler, genellikle her bir görev için özel olarak eğitilmiş veri setlerine ve karmaşık kodlamalara ihtiyaç duyar. Mochi 2 ise bu engeli aşarak, daha önce görmediği görevleri bile ek bir eğitime gerek kalmadan yerine getirebilen "sıfır atışlı" (zero-shot) bir kontrol yeteneği sunuyor.

Bu gelişme, robotların fabrikalardan ev ortamına kadar geniş bir yelpazede esnek ve genel amaçlı kullanılabilmesini sağlıyor. Mochi 2, 70'ten fazla farklı insan ve robot hareketini içeren kapsamlı video verileriyle eğitildi. Model, bir video difüzyon sistemi olarak çalışıyor; yani geçmiş karelerden yola çıkarak videonun devamını tahmin ediyor ve bu tahminleri robotun motor komutlarına dönüştürüyor. Sistemin özelliklerinden biri, başarısız denemeleri etiketleyerek öğrenme sürecine dahil etmesi. Bu yöntem, robotların karmaşık fiziksel dünyada deneme-yanılma yoluyla çok daha hızlı ve verimli öğrenmesini sağlıyor.

Mochi 2'nin performansı oldukça etkileyici. MolmoSpaces benchmark testlerinde %59,6'lık bir başarı oranı yakalayan model, rakip sistemleri geride bırakıyor. Ancak bu gücün bir bedeli var; sistemin gerçek zamanlı olarak çalışabilmesi için en az bir adet NVIDIA B200 grafik işlemcisine ihtiyaç duyuluyor. 4 B200 kullanıldığında ise gecikme süresi düşerek daha akıcı bir kontrol sağlanabiliyor.

Mochi 2 bir kontrol mekanizmasıdır ve aynı zamanda bir simülatör görevi görüyor. Bir eylem planı verildiğinde, bu eylemin sonucunda robotun nasıl bir duruma geleceğini ve çevrenin nasıl değişeceğini önceden tahmin edebiliyor. Bu yetenek, robotların güvenli bir şekilde eğitilmesini ve karmaşık görevleri yerine getirirken hata payının düşürülmesini sağlıyor. Bu tür modellerin robotik alanındaki standartları belirlemesi ve insansı robotların günlük hayata entegrasyonunu hızlandırması bekleniyor.
