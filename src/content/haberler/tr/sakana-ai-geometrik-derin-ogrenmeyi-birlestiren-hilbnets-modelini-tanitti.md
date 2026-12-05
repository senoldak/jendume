---
lang: tr
title: "Sakana AI geometrik derin öğrenmeyi birleştiren HilbNets modelini tanıttı"
description: "Sakana AI, Pensilvanya, Northeastern, Harvard ve Brown üniversiteleriyle ortaklaşa geliştirdiği HilbNets adlı geometrik derin öğrenme çerçevesini duyurdu."
category: bilim
date: 2026-12-05T17:50:53.100Z
esId: "sakana-ai-introduces-hilbnets-to-unify-geometric-deep-learning"
bolge: "Küresel"
perspektif: "Bu yeni çerçeve, farklı geometrik derin öğrenme yaklaşımlarını tek bir çatı altında toplayarak karmaşık veri analizlerinde önemli bir standart sunuyor ve gelecekteki yapay zekâ mimarilerine zemin hazırlıyor."
why_matters: "Farklı geometrik derin öğrenme yaklaşımlarını birleştiren bu çerçeve, karmaşık veri analizlerini standartlaştırıyor."
key_points:
  - "HilbNets, uzaydaki her noktanın tam bir fonksiyon taşımasını sağlıyor."
  - "METR-LA veri setinde hatayı %14,5 oranında azalttı."
  - "Kodlar MIT lisansıyla açık kaynak olarak yayımlandı."
rakamlar:
  - etiket: "Parametre aralığı"
    deger: "5.756 - 190.268"
  - etiket: "METR-LA hata azaltma"
    deger: "%14,5"
kaynakIzi: "v1.oKBd08F0Ca3GpnmD.t0fYD/1VKkm7dNDEe/lCEH6Iy6cOYw8hxCHhabNg/6cPpQvmgXyAJ9wc+L0LwhDlRlwvELw35Oj/8MN/cLdfFGwbdU67po0KYZJ5ke2t1tQo5nTj6Y5mw79qSr/NIjVu/hSsvj2oMbYW7mxNpOLE7AHVeQT1+gVXmWWplrxwAzGIr+jNc1I2QHs5bDQb"
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/05/sakana-ai-hilbnets-geometric-deep-learning-framework/"
haberDegeri: 85
featured: false
breaking: false
draft: false
---

Sakana AI, bir NeurIPS 2026 Spotlight bildirisi olan HilbNets'i duyurdu. Pensilvanya Üniversitesi, Northeastern Üniversitesi, Harvard ve Brown ile ortak yürütülen çalışma, NeurIPS 2026 Spotlight bildirisi olarak kabul edildi. Araştırma, Pensilvanya Üniversitesi, Northeastern, Harvard ve Brown ile ortak yürütüldü.

HilbNets, uzaydaki her noktanın yalnızca bir vektör değil, tüm bir fonksiyon taşımasına olanak tanıyan Hilbert demetlerini temel alıyor. Bu yaklaşım sayesinde grafik konvolüsyonel ağlar, demet sinir ağları ve uzay-zaman ağları gibi farklı mimariler tek bir çatı altında birleşiyor. Klasik yaklaşımlardan farklı olarak sistem, verileri doğrudan karşılaştırmak yerine önce komşu çerçeveye taşıyor ve ardından kıyaslıyor.

Sistem üç aşamada kuruluyor: tüm alan üzerinde sürekli bir filtre tanımlamak, Hilbert demet Laplacian matrisini oluşturmak ve her sinyali koordinatlara indirgemek. Python 3.11 ve PyTorch 2.2.2 üzerinde çalışan sistemin test edilen versiyonlarının parametre sayıları 5.756 ile 190.268 arasında değişiyor. Kodlar MIT lisansıyla açık kaynak olarak paylaşılıyor.

Sistem, trafik tahmin verilerinde kontrollü testlerden geçirildi. METR-LA veri setinde 60 dakikalık sürede 3,938 MAE skoru yakalayan sistem, öğrenilmiş hizalama sayesinde hatayı %14,5 oranında düşürmeyi başardı. PEMS-BAY veri setinde ise 60 dakikalık sürede %10,8 oranında düşüş sağlandı.

Araştırma ekibi, HilbNets çalışmasını geometrik derin öğrenmede ilk adım olarak konumlandırıyor. Uzmanlar, ilerleyen süreçte benzer yaklaşımların transformatör mimarilerine de uyarlanabileceğini öngörüyor.
