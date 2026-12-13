---
lang: tr
title: "Magenta RealTime 3 müzisyenlerle gerçek zamanlı doğaçlama yapıyor"
description: "Google tarafından geliştirilen açık ağırlıklı model Magenta RealTime 3, canlı ses akışlarını dinleyerek müzisyenlere anında eşlik ediyor."
category: yapay-zeka
date: 2026-12-13T21:50:51.136Z
esId: "magenta-realtime-3-improvises-music-alongside-human-performers"
bolge: "Küresel"
perspektif: "Bu yapay zekâ modeli, müzisyenlerin önceden hazırlanmış altyapılara bağlı kalmadan bilgisayarlarıyla doğaçlama yapabilmesini sağlıyor."
why_matters: "Bu model, yapay zekânın sanatçılarla eş zamanlı etkileşime giren yaratıcı bir iş ortağı olabileceğini gösteriyor."
key_points:
  - "Magenta RealTime 3, 2,3 milyar parametreye sahip tek bir model olarak çalışıyor"
  - "Model, ses gecikmesini önlemek için 320 milisaniye ilerisini öngörüyor"
  - "Sistem Apple Silicon işlemcili bilgisayarlarda yerel olarak çalışabiliyor"
rakamlar:
  - etiket: "Parametre"
    deger: "2,3 milyar"
  - etiket: "İşlem penceresi"
    deger: "40 milisaniye"
  - etiket: "Öngörü penceresi"
    deger: "320 milisaniye"
kaynakIzi: "v1.PwLRVkICmaehy3i2.znUgRQ2rnbM7NQTP61WelY+F5tYvJxbDo0b7ED2WNnV1cKmbby9GndZG0pA3cmjD/enUuv5PXQsCwZJQ6fLyEriRWqeoxfTDRmRG344x6j1DPLwyRSnaUNinZadNjZ4/xZxVFBVhRGQ2LQqEdrtcDmGDBaQvUr8wvO7bqATOY34ac/b2xep3D3nL9W9rmtaMPUID"
kaynakAdlari:
  - ad: "DonanımHaber"
    url: "https://www.donanimhaber.com/yapay-zeka-artik-muzisyenlerle-birlikte-dogaclama-yapabiliyor--214151"
haberDegeri: 62
featured: false
breaking: false
draft: false
---

Google, müzisyenlerin canlı performanslarına gerçek zamanlı olarak eşlik edebilen yeni açık ağırlıklı yapay zekâ modeli Magenta RealTime 3'ü tanıttı. Model, herhangi bir canlı ses akışını dinleyerek çalınan müziğin armoni ve ritmindeki değişikliklere uyum sağlayabiliyor. Kullanıcılar enstrümanlarını bilgisayara bağlayabiliyor, mikrofonla melodi mırıldanabiliyor veya dijital ses işleme yazılımlarının çıktısını modele aktarabiliyor. Böylece sanatçılar, önceden hazırlanmış bir altyapıya bağlı kalmadan doğaçlama yapabiliyor.

Magenta RealTime 3, 2,3 milyar parametreli tek bir modelle çalışırken 40 milisaniyelik işlem penceresini koruyor. Önceki sürümde farklı parametrelere sahip iki ayrı model bulunurken, yeni sürüm bu yapıyı tek bir modelde birleştiriyor. Model, ses işleme sürecinde yaşanan gecikmeyi önlemek için gelen sesin 320 milisaniye ilerisine yönelik tahminler yapıyor. Her adımda üreteceği ses karesini son ses karesinden sekiz adım önceki girdiye göre hesaplayan sistem, harici bir metronoma ihtiyaç duyulmadan müzisyenin performansıyla eş zamanlı bir etkileşim kuruyor.

Geliştirme sürecinde Distance-Aware Dropout adı verilen bir yöntem kullanılarak modelin canlı sese daha fazla odaklanması sağlandı. Eğitim sırasında modelin geçmişte ürettiği ses karelerine erişimi belirli olasılıklarla engellenerek müzisyenin performansındaki değişikliklere daha duyarlı olması hedeflendi. Ayrıca model, Apple Silicon işlemcili bilgisayarlarda bulut sunucularına ihtiyaç duymadan doğrudan yerel olarak çalışabiliyor. Açık kaynaklı C++/MLX akış motorunu kullanan sistem; sabit boyutlu kayan pencere KV önbelleği, 8 bit nicemleme ve tek geçişli CFG damıtma tekniklerinden yararlanarak her 40 milisaniyede bir ses karesi işleyebiliyor.

Google, modelin test aşamasında Grammy ödüllü kemancı ve besteci Charles Yang ile çalıştı. Yang'ın doğaçlama performanslarıyla test edilen model, yapılan düzenlemelerle daha karşılıklı bir müzikal etkileşim kuracak şekilde geliştirildi ve Google Zeitgeist etkinliğinde canlı bir performansta kullanıldı. Gelecekteki sürümlerde ise şarkıların uzun vadeli yapısını ve bölümlerini kontrol etmeye yönelik özellikler eklenmesi planlanıyor.
