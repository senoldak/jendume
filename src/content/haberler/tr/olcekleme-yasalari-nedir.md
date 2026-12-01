---
date: 2026-12-03T08:00:00+03:00
yaziTuru: referans
lang: tr
esId: "scaling-laws-how-model-size-data-and-compute-shape-loss"
kjede: {"runder":{"grafik":1,"redaksiyon":2},"kontrollert":169,"hentet":0}
uretim: yazi-isleri
title: "Ölçekleme yasaları nedir: dil modelinde büyüklük, veri ve kayıp"
description: "Mart 2022 tarihli makalenin aktarımına göre Ocak 2020 tarihli makale, hesaplama 10 kat artınca modeli 5,5 kat, veriyi 1,8 kat büyütmeyi öneriyordu; Mart 2022 tarihli makale ise ikisinin eşit büyümesi gerektiğini bildirdi. Nisan 2024 tarihli yeniden üretim denemesi, ikinci makalenin bir yöntemindeki tahminleri sorguladı."
category: yapay-zeka
why_matters: "Ölçekleme yasaları, sınırlı bir hesaplama bütçesinin model büyüklüğü ile eğitim verisi arasında nasıl bölüneceği sorusuna sayısal cevap verir. Aynı soruya iki makale farklı oranlar buldu ve bu fark, daha küçük ama çok daha fazla veriyle eğitilen bir modelle sınandı."
key_points:
  - "Ocak 2020 tarihli makaleye göre parametre sayısı iki katına çıktığında kayıp 0,95 katına iniyor; kayıp model büyüklüğü, veri ve hesaplamayla kuvvet yasası biçiminde değişiyor."
  - "Mart 2022 tarihli makale 400'den fazla modeli eğiterek model büyüklüğü ile eğitim verisinin eşit büyütülmesi gerektiğini bildirdi."
  - "Mart 2022 tarihli makalede eğitilen 70 milyar parametreli Chinchilla, MMLU ölçüt kümesinde %67,6 doğruluğa ulaştı; 280 milyar parametreli Gopher'da bu değer %60,0, fark 7,6 puan."
  - "Nisan 2024 tarihli yeniden üretim denemesinin yazarları, kendi güven aralıklarının Mart 2022 tarihli makalede raporlanandan yaklaşık 50 kat geniş olduğunu bildiriyor."
---

Bir dil modelini büyütmek, ona daha çok veri vermek ya da daha çok hesaplama harcamak başarımını belirli bir kurala göre değiştiriyor; bu değişim rastgele değil. Ocak 2020'de yayımlanan bir makaleye göre modelin kaybı, yani eğitimde küçültülmeye çalışılan hata ölçüsü, bu üç girdiyle kuvvet yasası biçiminde düşüyor: parametre sayısı iki katına çıktığında kayıp 0,95 katına iniyor. Ölçekleme yasası denen ilişki budur.

Asıl soru, sınırlı bir bütçenin nasıl bölüneceği. Mart 2022 tarihli bir makalenin aktarımına göre ilk makale, hesaplama 10 kat arttığında modeli 5,5 kat, eğitim verisini yalnız 1,8 kat büyütmeyi öneriyordu; ikinci makale ise model büyüklüğü ile verinin eşit büyümesi gerektiğini bildirdi. Nisan 2024'te yayımlanan bir yeniden üretim denemesi de bu ikinci makalenin tahminlerinden birini sorguladı.

Üç makale de arXiv'de ön baskı olarak, yani hakem değerlendirmesinden geçmeden paylaşılan makale sürümü olarak yayımlandı. Aşağıda aktarılan bulgular yazarlarına aittir.

## Ölçekleme yasası neyi ölçüyor?

Ocak 2020 tarihli makalenin yazarlarına göre kayıp; model büyüklüğü, veri kümesinin büyüklüğü ve eğitimde harcanan hesaplamayla kuvvet yasası biçiminde ölçekleniyor ve bazı eğilimler yedi büyüklük mertebesinden fazlasına yayılıyor. Kuvvet yasasında bir girdi her seferinde aynı oranda büyüdüğünde kayıp da her seferinde sabit bir oranda küçülür; bu oranı bir üs belirler.

Makalede parametre sayısının üssü 0,076; parametre sayısı iki katına çıktığında kaybın 0,95 katına inmesi bu üsten geliyor. Veri kümesi büyüklüğü için üs 0,095, hesaplama için 0,050. Üslerin küçük olması, kaybı biraz düşürmek için girdiyi çok büyütmek gerektiği anlamına geliyor.

Burada model büyüklüğü, gömme katmanı dışındaki parametrelerin sayısıdır. Yazarlar 768 ile 1,5 milyar parametre arasındaki modelleri, farklı büyüklükteki veri kümeleriyle sınadı.

## İlk makale: bütçe büyüyünce önce model

İlk makalenin önerisi, büyük modellerin örnek başına daha verimli öğrendiği bulgusuna dayanıyor. Yazarlara göre hesaplama açısından en verimli eğitim, çok büyük modelleri görece az veriyle eğitip eğitimi model yakınsamadan çok önce durdurmaktır.

Bu makalede en iyi model büyüklüğü hesaplamanın 0,73 üssüyle büyüyor, veri ihtiyacı ise 0,27 üssüyle çok daha yavaş artıyor. Yazarlar aşırı öğrenme için de benzer bir kural veriyor: model 8 kat büyüdüğünde aşırı öğrenmenin kaybı yükseltmesini önlemek için veriyi kabaca 5 kat artırmak yetiyor.

![Nokta grafik: İkinci makalede veri üssü model üssünü geçti: Veri üssü: İlk makale: 0,27, Eş hesaplama: 0,51; Model üssü: İlk makale: 0,73, Eş hesaplama: 0,49.](/grafik/olcekleme-yasalari-nedir/graf-1.svg)
*Hesaplama bütçesi büyüdükçe en uygun model büyüklüğünün ve token sayısının büyüme üssü. Kaynak: arXiv (Training Compute-Optimal Large Language Models, 2203.15556v1).*

## İkinci makale: model ve veri birlikte büyümeli

İkinci makale aynı soruyu doğrudan soruyor: belirli bir hesaplama bütçesinde en uygun model büyüklüğü ve token sayısı ne olmalı? Token, modelin işlediği metin parçasıdır. Yazarlar bu soru için 70 milyon ile 16 milyarı aşan parametre arasında 400'den fazla dil modelini farklı miktarlarda veriyle eğitti. Sonucu üç ayrı yöntemle hesapladılar ve üçü de birbirine yakın çıktı:

| Yöntem | Model üssü | Veri üssü |
|---|---|---|
| İlk makale | 0,73 | 0,27 |
| Eğitim eğrilerinin en düşük noktası | 0,50 | 0,50 |
| Eş hesaplama (IsoFLOP) profilleri | 0,49 | 0,51 |
| Kaybın parametrik modeli | 0,46 | 0,54 |

*Hesaplama bütçesi büyüdükçe en uygun model büyüklüğünün ve token sayısının büyüme üssü. Kaynak: Mart 2022 ön baskısı.*

Yazarlara göre hesaplama açısından en uygun eğitimde model büyüklüğü ile token sayısı eşit ölçeklenmeli, yani model büyüklüğü her iki katına çıktığında eğitim tokenlerinin sayısı da iki katına çıkmalı.

Makaledeki bir tablo bu kuralı, 1 trilyon parametreli bir model de içinde olmak üzere farklı model büyüklükleri için hesaplıyor. Yazarlara göre eldeki bütçe Gopher'ı eğitmek için harcanan hesaplamanın 250 katından fazla olmadıkça 1 trilyon parametreli bir modelin en uygun model olması olası değil.

## Gopher ve Chinchilla: kural bir modelle sınanıyor

Makale kuralı bir modelle de sınıyor. Yazarlara göre Gopher'ı eğitmek için kullanılan bütçede en uygun model 4 kat küçük olmalı ve 4 kat fazla tokenle eğitilmeliydi; bu bütçe için en uygun büyüklüğün 40 milyar ile 70 milyar parametre arasında olduğunu bildiriyorlar. Gopher 280 milyar parametreye sahipken makalede eğitilen Chinchilla 70 milyar parametreli.

![Çubuk grafik: Daha küçük Chinchilla MMLU'da Gopher'dan yüksek doğruluk aldı: MMLU doğruluğu: Gopher: %60,0, Chinchilla: %67,6.](/grafik/olcekleme-yasalari-nedir/graf-2.svg)
*MMLU ortalama doğruluğu, yüzde. Kaynak: arXiv (Training Compute-Optimal Large Language Models, 2203.15556v1).*

Fark ölçüt kümesinde de görülüyor. Ölçüt kümesi (benchmark), modellerin aynı sorular üzerinde karşılaştırıldığı sınav setidir; sitede [yapay zekâ halüsinasyonunun nasıl ölçüldüğü](/tr/haber/yapay-zeka-halusinasyonu-nedir-nasil-olculur/) de ayrıca anlatıldı. MMLU'da Gopher'ın ortalama doğruluğu %60,0, Chinchilla'nınki %67,6; aradaki fark 7,6 puan.

## Neden modeller az veriyle eğitilmişti?

İkinci makalenin yazarlarına göre dönemin büyük dil modelleri belirgin biçimde az eğitilmişti. Yazarlar bunu, eğitim verisi sabit tutulurken dil modellerini büyütmeye odaklanılmasına bağlıyor.

## Nisan 2024: tahminlerden birine itiraz

Nisan 2024'te yayımlanan ön baskı, ikinci makalenin üçüncü yöntemini, yani kaybın parametrik modelini yeniden kurmayı deniyor. Yazarlar makalenin bir şeklinden veri noktalarını çıkarıp modeli bu verilere yeniden uydurdu. Bildirdiklerine göre raporlanan tahminler ilk iki yöntemle tutarsız, çıkarılan veriye uymuyor ve güven aralıkları akla yatkın olmayacak kadar dar.

| Katsayı | Mart 2022 tahmini | Nisan 2024 tahmini |
|---|---|---|
| Model terimi üssü (α) | 0,3392 | 0,3478 |
| Veri terimi üssü (β) | 0,2849 | 0,3658 |
| Model büyüme üssü (a) | 0,454 | 0,5126 |

*Kaybın parametrik modelinin katsayıları. Kaynak: Nisan 2024 ön baskısı.*

Mart 2022 tarihli makale formülü yuvarlanmış biçimde yayımlamıştı: model terimi üssü 0,34, veri terimi üssü 0,28. Nisan 2024 ön baskısının yazarlarına göre 0,28 değerini kullanmak, tipik bir veri kümesi büyüklüğünde yaklaşık %13'lük pozitif sapma getiriyor.

![Halter grafik: Yeniden üretimde en çok veri terimi üssü değişti: Mart 2022: Model terimi üssü: 0,3392, Veri terimi üssü: 0,2849, Model büyüme üssü: 0,4540; Nisan 2024: Model terimi üssü: 0,3478, Veri terimi üssü: 0,3658, Model büyüme üssü: 0,5126.](/grafik/olcekleme-yasalari-nedir/graf-3.svg)
*Kaybın parametrik modelinin katsayıları. Kaynak: arXiv (Chinchilla Scaling: A replication attempt, 2404.10102v2).*

Yazarların verilere yeniden oturttuğu model, bir hata ölçüsü olan Huber kaybıyla ölçüldüğünde değerlerin %98'inde Mart 2022 tahmininin medyanından daha küçük sonuç veriyor ve gözlemlerin %90'ında daha düşük kayıp elde ediyor.

Güven aralıklarında da ayrılık büyük. İkinci makale model büyüme üssü için 0,454 ile 0,455 arasında bir güven aralığı bildirmişti; yeniden üretimde ise bu üssün standart hatası 0,018 ve güven aralığı yaklaşık 50 kat daha geniş. Yazarlara göre ikinci makalede yapıldığını tahmin ettikleri deney sayısıyla bu kadar dar bir aralık elde edilemez.

Ayrılık, parametre başına düşen token sayısı gibi pratik bir oranda da görünüyor. Nisan 2024 ön baskısının yazarlarına göre ikinci makalenin yayımlanan katsayılarından türetilen kural, Chinchilla'nın eğitiminde fiilen kullanılan orandan farklı bir oran öneriyor; kendi oturttukları model ise Chinchilla'nın eğitimindekiyle uyumlu bir en uygun değer gösteriyor.

## Neyi gösteriyor, neyi göstermiyor?

Ölçekleme kuralları, kaybın model büyüklüğü, veri ve hesaplamayla nasıl değiştiğini anlatıyor. Modellerin belirli işlerdeki başarımından burada yalnız MMLU sonucu aktarıldı ve bu sonuç, tek bir ölçüt kümesindeki tek bir karşılaştırmadır.

Kurallar makalelerin sınadığı aralıklardan çıkarıldı. Trilyon parametreli model için söylenenler bulunan üslerden yapılan bir projeksiyon; makalede böyle bir model eğitilmiş değil. Nisan 2024 denemesi de yeni modeller eğitmiyor: ikinci makalenin bir şeklinden çıkarılan verileri yeniden inceliyor ve yalnız üçüncü yöntemi sorguluyor. Eşit büyüme bulgusu ilk iki yöntemde de aynı yönde çıkmıştı.

Makaleler hesaplamayı bir eğitim bütçesi olarak ele alıyor; bu bütçenin nasıl karşılandığı, örneğin [veri merkezi kararları](/tr/haber/queensland-anthropic-veri-merkezi-kararini-2027-yilina-erteledi/), ölçekleme yasalarının konusu değil.

## Kaynaklar

- [arXiv: Scaling Laws for Neural Language Models, ön baskı, Ocak 2020](https://arxiv.org/abs/2001.08361)
- [arXiv: Training Compute-Optimal Large Language Models, ön baskı, Mart 2022](https://arxiv.org/abs/2203.15556)
- [arXiv: Chinchilla Scaling: A replication attempt, ön baskı, Nisan 2024](https://arxiv.org/abs/2404.10102)
