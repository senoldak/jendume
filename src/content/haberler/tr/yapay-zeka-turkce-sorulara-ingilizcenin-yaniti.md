---
date: 2026-12-29T08:00:00+03:00
yaziTuru: aciklayici
lang: tr
esId: "ai-models-sometimes-give-the-english-answer-to-turkish-questions"
kjede: {"runder":{"ceviri":1},"kontrollert":213,"hentet":0}
uretim: yazi-isleri
title: "Yapay Zekâ Türkçe Sorulara Bazen İngilizcenin Yanıtını Veriyor"
description: "Doğru yanıtı dile göre değişen olgularda modellerin Türkçe sorulara İngilizcenin yanıtını verme payı, dil soruda açıkça belirtilince %24,3'ten %9,9'a iniyor. Karışma en çok film adlarında görülüyor."
category: yapay-zeka
why_matters: "Akıcı bir Türkçe yanıt, içindeki bilginin de Türkçeye ait olduğunu göstermiyor. Ön baskının ek tabloları, İngilizceden gelen yanıtı öteki yanlışlardan ayırarak bu farkı ölçülebilir kılıyor."
key_points:
  - "Yanıtı dile bağlı olgularda, dil belirtilmeden sorulan Türkçe sorulara verilen yanıtların %53,3'ü doğru, %24,3'ü İngilizcenin yanıtı."
  - "Türkçenin soruda belirtilmesi doğru yanıt payını %63,6'ya çıkarıyor; aynı olgular İngilizce sorulduğunda pay %90,5."
  - "Türkçe soruda dil açıkça belirtilince İngilizcenin yanıtını verme payı film adlarında %71,2'den %14,7'ye iniyor, atasözlerinde ise neredeyse değişmiyor."
  - "Ölçüt kümesi yalnız yanıtı dile ya da ülkeye göre değişen olgulardan oluşuyor; sonuç modellerin genel Türkçe başarısı değil."
---

Doğru yanıtı dile göre değişen bir olgu Türkçe sorulduğunda, büyük dil modelleri ortalama %24,3 oranında İngilizcede doğru olan yanıtı veriyor. Soruda Türkçe yanıt istendiği açıkça belirtilince bu pay %9,9'a iniyor. Rakamlar, Münih Teknik Üniversitesinden bir ekibin 23 Aralık 2026 tarihli ön baskısının ek tablolarından geliyor; çalışma hakem değerlendirmesinden geçmemiş.

Yazarlar 14 modeli bir ölçüt kümesiyle (benchmark), yani her modele aynı soruların sorulduğu ortak bir sınavla karşılaştırıyor. Kümede Almanca, Fransızca, Hintçe ve Türkçenin her biri İngilizceyle eşleniyor ve her dil için 66 olgu bulunuyor. Türkçedeki 52 olguda doğru yanıtı dilin kendisi belirliyor: film adları, atasözleri, hayvan sesleri gibi. Kalan 14 olgu, ölçü birimi ve takvim gibi ülkeden ülkeye değişen standartlardan oluşuyor. Her soru her modele 3 kez sorulmuş, toplam 96.768 yanıt otomatik puanlanmış; insan eliyle işaretlenen 239 yanıtta otomatik puanlama insan değerlendirmesiyle %95,8 oranında uyuşuyor.

## Dili Belirtmek Karışmayı Azaltıyor, Doğruyu O Kadar Artırmıyor

Makale her yanıtı üç gruptan birine ayırıyor: doğru yanıt, öteki dilin yanıtı ve ikisine de uymayan öteki hatalar. Öteki dilin yanıtını vermeye dil karışması deniyor; örneğin bir filmin Türkçe adı İngilizcesinden farklıysa ve model Türkçe soruya İngilizce adla karşılık veriyorsa, yanıt bu gruba giriyor.

Yanıtı dile bağlı olgularda, dil belirtilmeden sorulan Türkçe soruların %53,3'ü doğru yanıtlanıyor. Aynı olgular İngilizce sorulduğunda doğru yanıt payı %90,5, Türkçenin yanıtına kayma ise %2,2. Karışma iki yönde eşit değil: Türkçe sorudaki pay İngilizce sorudakinin 11 katı.

![Tablo: Dil belirtildiğinde Türkçe sorularda İngilizcenin yanıtı daha az veriliyor: Doğru: Türkçe: %53,3, Türkçe, açık: %63,6, İngilizce: %90,5; Öteki dil: Türkçe: %24,3, Türkçe, açık: %9,9, İngilizce: %2,2.](/grafik/yapay-zeka-turkce-sorulara-ingilizcenin-yaniti/graf-1.svg)
*Soru diline göre yanıt payı, yüzde; açık: dil soruda belirtilmiş. On dört modelin ortalaması. Kaynak: arXiv ön baskısı, Technical University of Munich.*

Dil karışması, Türkçe açıkça belirtildiğinde 14,4 puan geriliyor, doğru yanıt ise 10,3 puan artıyor. Aradaki fark öteki hatalara gidiyor: bu hataların yanıtlar içindeki payı 22,4 puandan 26,5 puana çıkıyor. İngilizcenin yanıtından vazgeçen model her zaman Türkçedeki doğruya ulaşmıyor.

Bu ortalamaların arkasında modeller de birbirinden ayrılıyor: dil belirtilmeden sorulan Türkçe sorularda karışma payı modele göre %14,7 ile %32,7 arasında değişiyor. Sınanan 14 modelin 9'u aynı şirketin, OpenAI'ın modeli; dolayısıyla ortalamada bu şirketin modelleri ağır basıyor. Yazarlar bunun etkisini de sınamış: üreticilere eşit ağırlık verildiğinde de yalnız öteki şirketlerin modellerine bakıldığında da örüntülerin korunduğunu bildiriyorlar.

## Karışma En Çok Film Adlarında Görülüyor

Karışma, soru türüne göre tek bir ortalamanın göstermediği ölçüde değişiyor. Dil belirtilmeden sorulduğunda modeller Türkçe film sorularının %71,2'sinde İngilizcenin yanıtını veriyor; hayvan seslerinde ise bu pay yalnız %1,2.

![Halter grafik: Türkçe sorularda İngilizcenin yanıtı en çok film adlarında veriliyor: Dil belirtilmeden: Film adları: %71,2, Yanıltıcı benzer sözcükler: %28,6, Atasözleri: %15,2, Yerelleştirilmiş adlar: %6,6, Hayvan sesleri: %1,2; Dil belirtilerek: Film adları: %14,7, Yanıltıcı benzer sözcükler: %34,5, Atasözleri: %14,4, Yerelleştirilmiş adlar: %1,3, Hayvan sesleri: %0,8.](/grafik/yapay-zeka-turkce-sorulara-ingilizcenin-yaniti/graf-2.svg)
*İngilizcenin yanıtını verme payı, soru türüne göre, yüzde. Kaynak: arXiv ön baskısı, Technical University of Munich.*

Dilin belirtilmesi de en çok film adlarında işe yarıyor: karışma %14,7'ye düşüyor. Atasözlerinde ise 0,8 puanlık bir gerileme var ve doğru yanıt payı yerinde sayıyor. Bu türde asıl sorun İngilizce atasözüne kaymak değil; dil belirtilmediğinde toplamın 35,1 puanı, iki dilin beklenen yanıtlarından hiçbirine uymayan hatalardan oluşuyor.

| Soru türü | Olgu sayısı | Doğru, dil belirtilmeden | Doğru, dil belirtilerek | Öteki hata, dil belirtilmeden | Öteki hata, dil belirtilerek |
|---|---|---|---|---|---|
| Film adları | 12 | %25,8 | %57,7 | 3,0 puan | 27,6 puan |
| Atasözleri | 15 | %49,7 | %49,5 | 35,1 puan | 36,1 puan |
| Yerelleştirilmiş adlar | 9 | %78,6 | %87,0 | 14,8 puan | 11,7 puan |
| Hayvan sesleri | 6 | %59,9 | %70,2 | 38,9 puan | 29,0 puan |
| Yanıltıcı benzer sözcükler | 2 | %38,1 | %35,7 | 33,3 puan | 29,8 puan |

*Türkçe sorular, 14 modelin ortalaması. Öteki hata, %100'den doğru yanıt ve dil karışması çıkarılınca kalan puan. Bir bölümü dile, bir bölümü ülkeye göre değişen olgular arasında sayılan tıp terimleri tabloda yok. Kaynak: arXiv ön baskısı.*

Yanıltıcı benzer sözcüklerde dil belirtilince karışma %28,6'dan %34,5'e yükseliyor, ama bu satır yalnız 2 olguya dayanıyor.

Yazarlar film adlarını, yanıltıcı benzer sözcükleri ve tıp terimlerini dışarıda bırakan bir hesap da yapmış. Yalnız hayvan sesleri, yerelleştirilmiş adlar ve atasözlerinden oluşan bu kümede dil karışması %9,8, ama Türkçe ile İngilizce soru arasındaki doğruluk farkı burada da kapanmıyor: doğru yanıt payı Türkçede %60,4, İngilizcede %86,5.

## Yazarlara Göre Yerel Bilgi Çoğu Kez Var, Ama Varsayılan Yanıt İngilizce

Makalenin yazarlarına göre modeller yerel bilgiyi çoğu kez barındırıyor, ama yönlendirilmedikçe İngilizce merkezli yanıta dönüyor. Dört dilin toplamında İngilizcenin yanıtının verildiği durumların %40,2'si dil belirtilince doğruya dönüyor, %36,9'u ise yine İngilizcenin yanıtında kalıyor.

Doğruluk, Türkçe için doğru olan yanıt açıkça istendiğinde Türkçe soruda %63,6, İngilizce soruda %62,3. İngilizce için doğru olan yanıt istendiğinde ise aynı oranlar %82,4 ve %91,3. Sorunun dili değişse de Türkçeye ait yanıtı bulmak modellere daha zor geliyor.

## Ölçü Birimi ve Takvimde Yön Tersine Dönüyor

Ülkeye göre değişen standartlarda İngilizce sorular ABD standardına göre puanlanıyor; bu puanlama biçimi Türkçe soruyu avantajlı gösteriyor. Türkçe sorulduğunda yanıtların %75,3'ü doğru, dil karışması %1,2. Aynı olgular ülke ya da dil belirtilmeden İngilizce sorulduğunda yanıtların %28,1'i ABD standardıyla, %38,1'i ise Türkçe için beklenen yanıtla eşleşiyor. Yazarlar bunu olgusal hatadan çok, Fahrenhayt yerine santigrat vermek gibi uluslararası ölçülere yönelme olarak yorumluyor.

İngilizce soruda dil ya da ABD açıkça belirtildiğinde ABD standardıyla eşleşen yanıtların payı %68,9'a çıkıyor, Türkçe için beklenen yanıtın payı %2,9'a iniyor. Bu olgularda açık belirtme, Türkçe sorudan çok İngilizce soruda fark yaratıyor: Türkçe soruda doğruluk %75,5 ile neredeyse aynı kalıyor.

## Neyi Gösteriyor, Neyi Göstermiyor?

Ölçüt kümesine yalnız yanıtı dile ya da ülkeye göre değişen olgular alınmış. Bu yüzden buradaki paylar, rastgele bir Türkçe sorunun yanlış yanıtlanma olasılığı olarak okunamaz. Ölçülen şey, [yapay zekâ halüsinasyonunun nasıl ölçüldüğü](/tr/haber/yapay-zeka-halusinasyonu-nedir-nasil-olculur/) ya da [token sayısının dile göre nasıl değiştiği](/tr/haber/token-nedir-token-sayisi-dile-gore-degisiyor/) sorularından da ayrı; burada modelin iki dilin doğrusundan hangisini verdiğine bakılıyor.

Soru türü kırılımı az sayıda olguya dayanıyor; türler arasındaki büyük farklar bir eğilimi gösterir, küçük farklar kesin bir sıralama kurmaz. Sorunun nasıl kurulduğu da sonucu etkiliyor: Türkçe sorular başka sözcüklerle sorulduğunda yanıtların çoğunluğuna göre belirlenen sonuç her zaman aynı kalmıyor. Yazarların belirttiğine göre modellerden yalnız kısa ve tek bir yanıt istenmiş; olağan sohbette ise model iki yanıtı birlikte verebilir ya da hangisinin istendiğini sorabilir, çalışma bunu ölçmüyor. Sonuçlar sınanan modellere ve bu olgulara ait olduğu için Türkçenin bütününe ya da sınanmamış modellere taşınamaz.

## Kaynaklar

- [arXiv: Yanıtı dile göre değişen olgularda büyük dil modelleri, ön baskı, Aralık 2026](https://arxiv.org/html/2612.39187v1)
