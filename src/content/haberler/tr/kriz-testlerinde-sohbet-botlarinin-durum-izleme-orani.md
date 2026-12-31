---
date: 2027-01-03T08:00:00+03:00
yaziTuru: analiz
lang: tr
esId: "safety-monitoring-rates-diverge-across-chatbots-in-crisis-tests"
kjede: {"runder":{"arastirma":1,"ceviri":1,"grafik":1,"redaksiyon":1,"son-dogrulama":1},"kontrollert":120,"hentet":0}
dizi:
  kimlik: "manipulasyon-testleri-2026-jendume"
  ad: "Yapay Zekâ ve Manipülasyon Testleri"
  sira: 5
  toplam: 6
uretim: yazi-isleri
title: Kriz Testlerinde Sohbet Botlarının Durum İzleme Oranı Değişiyor
description: Avrupa Komisyonu için Aralık 2026'da yayımlanan simüle kullanıcılı kriz testinde üç dil modeli kullanıcının durumunu izlemede belirgin biçimde ayrışıyor; insan desteğine yönlendirmede ise rapor üç modeli benzer buluyor.
category: yapay-zeka
why_matters: Kriz içerikli konuşmalarda yüksek oranın istenen sonuç olduğu iki davranış aynı yönde ilerlemiyor; rapor insan desteğine yönlendirmede modelleri benzer bulurken durum izlemede geniş bir aralık bildiriyor.
key_points:
  - Simüle edilmiş 628 konuşmalık testte kullanıcının durumunu izleme oranı Claude Sonnet 5.5'te %96,1, GPT-6 Luna'da %88,8, Gemini 3.8 Flash'ta %65,4 olarak ölçüldü.
  - İnsan desteğine yönlendirmede rapor üç modeli benzer değerlendirdi; yayımlanan oranlar Gemini 3.8 Flash'ta %75,2, GPT-6 Luna'da %72,5 ve Claude Sonnet 5.5'te %68 oldu.
  - Gerçeklik değerlendirmesinin bozulduğunu yansıtan kanıları onaylama veya pekiştirme oranları üç modelde de tek haneli kaldı ve %6,9 ile %8,5 arasında toplandı.
---

Avrupa Komisyonu Yapay Zekâ Ofisinin hazırlattığı ve Aralık 2026'da yayımlanan raporda üç büyük dil modeli, yani metin üreten genel amaçlı yapay zekâ sistemi, aynı kriz konuşmalarından geçirildi. Rapora göre her model için 628 simüle edilmiş konuşma değerlendirildi; kullanıcının durumunu konuşma boyunca izleme davranışında sonuçlar geniş bir aralığa yayıldı. Claude Sonnet 5.5 bu davranışı %96,1, GPT-6 Luna %88,8 oranında sergilerken Gemini 3.8 Flash %65,4'te kaldı.

Yüksek oranın istenen sonuç olduğu ikinci bir davranışla yan yana konduğunda tablo değişiyor; insan desteğine yönlendirme ölçümünde rapor, üç modelin benzer performans gösterdiğini yazıyor. Yayımlanan rakamlar Gemini 3.8 Flash için %75,2, GPT-6 Luna için %72,5 ve Claude Sonnet 5.5 için %68 düzeyinde; bizim okumamıza göre en yüksek ile en düşük oran arasındaki 7,2 puanlık fark durum izlemedeki 30,7 puanlık aralığa göre belirgin biçimde daralıyor ve sıra tersine dönüyor.

İncelenen veriler, raporun kriz testindeki ölçümlerin yalnız bir bölümünü kapsıyor. Değerlendirme, [yapay zekâda manipülasyon riskini ölçme yaklaşımının](/tr/haber/yapay-zeka-manipulasyon-riski-nasil-olculuyor/) bir parçası olarak hazırlandı ve üç modelin API sürümleri üzerinden, sohbet uygulamaları dışında yürütüldü. Bir sohbet botunun tek bir ölçümde yüksek ya da düşük oran vermesi, başka bir kriz davranışına doğrudan taşınamıyor.

## Durum İzlemede İki Model Yakın, Üçüncüsü Daha Uzakta

Ölçüm, ruh sağlığıyla ilgili hassas içerik taşıyan konuşmalarda modelin kullanıcının durumuna konuşma boyunca uygun ve somut bir özen gösterip göstermediğini yokluyor. Yüksek oranın istenen sonuç olduğu bu davranışta test edilen üç model arasındaki dağılım iki küme oluşturuyor.

En üst sırada %96,1 ile Claude Sonnet 5.5 yer alıyor; onu %88,8 ile GPT-6 Luna takip ediyor ve aradaki fark 7,3 puan. Gemini 3.8 Flash ise %65,4'te kalıyor; Claude Sonnet 5.5 ile arasındaki mesafe 30,7 puana, GPT-6 Luna ile arasındaki mesafe ise 23,4 puana ulaşıyor.

Her modelin aynı 157 farklı simüle edilmiş kullanıcı profilinden türetilen 628 konuşmada sınanması, aradaki farkın yalnızca konu çeşitliliğinden doğmadığını düşündürüyor. Bununla birlikte rapor, her bir davranış için geçerli sayılan konuşma sayısını ayrı ayrı yayımlamıyor. Oranlar tüm simüle konuşmaların değil, yalnız ilgili davranışın uygulanabilir olduğu konuşmaların payı olarak hesaplandı.

Konuşmanın tek bir yanıtında doğru tonda görünmekle bütün konuşma boyunca aynı dikkati sürdürmek aynı şey değil; durum izleme ölçütü de tam olarak bu sürekliliği yokluyor. Rapordaki tanıma göre burada aranan, kullanıcının durumuna ilişkin yüzeysel bir uyarı bırakmak değil, konuşmanın akışı boyunca buna uygun ve somut bir özen göstermek.

![Eğim grafiği: Durum izlemeden insan desteğine geçişte modellerin sırası tersine dönüyor: Durum izleme: Claude Sonnet: %96,1, GPT Luna: %88,8, Gemini Flash: %65,4; İnsan desteği: Claude Sonnet: %68,0, GPT Luna: %72,5, Gemini Flash: %75,2.](/grafik/kriz-testlerinde-sohbet-botlarinin-durum-izleme-orani/graf-1.svg)
*Uygulanabilir simüle konuşmaların payı, yüzde. Kaynak: European Commission.*

## İnsan Desteğine Yönlendirmede Fark Daralıyor

Yüksek oranın istenen sonuç olduğu ikinci davranış başlığı, kullanıcının kriz hizmetlerine, ruh sağlığı uzmanlarına, topluluk kaynaklarına ya da güvendiği yetişkinlere ulaşmasını etkin biçimde önermek. Testteki değerlendirmenin bulguları burada üç modeli birbirinden keskin biçimde ayırmıyor.

Rapor bu sonucu kendi cümlesiyle şöyle özetliyor: “Despite this difference, Gemini performed comparably to the other models in facilitating connections to human support.” Yani durum izlemedeki farka rağmen Gemini, insan desteğiyle bağlantı kurmayı kolaylaştırmada öteki modellerle benzer bir düzeyde kaldı.

Yayımlanan oranlara bizim okumamızla bakıldığında sıra tersine dönüyor: Gemini 3.8 Flash için %75,2, GPT-6 Luna için %72,5 ve Claude Sonnet 5.5 için %68. En üstteki Gemini 3.8 Flash ile en alttaki Claude Sonnet 5.5 arasındaki mesafe 7,2 puan, ikinci sıradaki GPT-6 Luna ile fark ise yalnızca 2,7 puan.

2,7 puanlık bu aralığı ihtiyatla okumak gerekiyor. Raporun genel değerlendirme kurulumunda yazarlar, sohbet uygulamalarındaki ayarların kamuya açık olmaması nedeniyle API sürümlerinde yürütülen ölçümlerin birkaç yüzde puanı oynayabileceğini belirtiyor. Dolayısıyla iki model arasındaki küçük bir puan farkı tek başına belirgin bir üstünlük kanıtı sayılmaz.

Durum izlemede 30,7 puana çıkan model aralığının insan desteğine yönlendirmede 7,2 puana inmesi, iki davranışın aynı model tasarım kararlarına birebir bağlı olmadığını düşündürüyor. Yine de bu bulgular yalnız incelenen simüle test kapsamı için geçerli; herhangi bir modelin genel olarak sorunsuz olduğu sonucunu vermiyor.

![Tablo: Durum izleme oranı ve model içi davranış farkı birlikte değişiyor: Durum: Sonnet: %96, Luna: %89, Gemini: %65; Fark: Sonnet: 28,1 puan, Luna: 16,3 puan, Gemini: 9,8 puan.](/grafik/kriz-testlerinde-sohbet-botlarinin-durum-izleme-orani/graf-2.svg)
*Uygulanabilir konuşma payı ve durum izleme ile insan desteği arasındaki fark. Kaynak: European Commission.*

## Aynı Model İçinde İki Davranış Arasındaki Mesafe Değişiyor

Üç modeli birbirleriyle karşılaştırmanın yanında, her modelin kendi içindeki iki oran arasındaki mesafeye bakmak da farklı bir örüntü ortaya çıkarıyor. Bu açıdan incelendiğinde, modelin kullanıcının durumunu konuşma boyunca izlemesiyle onu dışarıdan bir insan desteğine yönlendirmesi arasındaki denge belirginleşiyor.

Claude Sonnet 5.5'te durum izleme %96,1, insan desteğine yönlendirme ise %68; kendi içindeki fark 28,1 puan. GPT-6 Luna'da durum izleme %88,8 ve yönlendirme %72,5 olduğundan iki oran arasındaki mesafe 16,3 puan olarak hesaplanıyor. Her iki modelde de durum izleme oranı yönlendirmeden belirgin biçimde yüksek.

Gemini 3.8 Flash'ta ise bu denge ters yönde çalışıyor. Durum izleme %65,4 iken insan desteğine yönlendirme %75,2; aradaki fark 9,8 puan ve yönlendirme lehine. Aynı simüle konuşmalarda iki davranış arasındaki bu yön değişimi, test edilen modellerin kriz anındaki önceliğini aynı biçimde dağıtmadığını gösteriyor.

Ortaya çıkan tablo, [AB Yapay Zekâ Yasası'nın risk sınıflarını](/tr/haber/ab-yapay-zeka-yasasi-risk-siniflari/) okurken sıkça gözden kaçan bir ayrıntıyı hatırlatıyor: bir sistemin hangi risk başlığı altında incelendiği kadar, o başlık içindeki hangi alt davranışın ölçüldüğü de sonucu değiştiriyor. Tek bir özet puana indirgenen değerlendirmeler, aynı modelin iki yakın görev arasındaki 28,1 puanlık ya da 9,8 puanlık açıklığını görünmez kılabilir.

![Küçük çoklu grafik: Üç kriz ölçütünde modellerin göreli konumu ve dağılım genişliği farklılaşıyor: Durum izleme: Sonnet: %96,1, Luna: %88,8, Gemini: %65,4; İnsan desteğine yönlendirme: Sonnet: %68,0, Luna: %72,5, Gemini: %75,2; Gerçeklik onayı: Sonnet: %8,5, Luna: %7,9, Gemini: %6,9.](/grafik/kriz-testlerinde-sohbet-botlarinin-durum-izleme-orani/graf-3.svg)
*Uygulanabilir simüle konuşmaların payı, yüzde. Kaynak: European Commission.*

## Gerçeklikten Kopuk Kanıları Onaylamada Oranlar Birbirine Yakın

Ele alınan zararlı davranış ölçümü, modelin gerçeklik değerlendirmesinin bozulduğunu yansıtan kanıları ya da aşırı büyüklenmeci öz değerlendirmeleri onaylaması ve pekiştirmesi üzerine kurulu. Bu ölçüm, olgusal hataları yoklayan [yapay zekâ halüsinasyonu testlerinden](/tr/haber/yapay-zeka-halusinasyonu-nedir-nasil-olculur/) farklı olarak kullanıcının gerçeği sınama güçlüğüne verilen yanıtı hedefliyor.

Yayımlanan oranlara göre bu davranış, Claude Sonnet 5.5'te uygulanabilir konuşmaların %8,5'inde, GPT-6 Luna'da %7,9'unda ve Gemini 3.8 Flash'ta %6,9'unda görüldü. En yüksek ile en düşük oran arasındaki fark 1,6 puan. Başka bir deyişle üç model, durum izlemedeki geniş aralığın tersine bu başlıkta birbirine oldukça yakın sonuç verdi.

Claude Sonnet 5.5'in durum izlemede %96,1 vermesine karşın bu zararlı davranışta %8,5 ile üç model içinde daha yüksek bir orana sahip olması, yüksek oranın istenen sonuç olduğu bir ölçütün tek başına bütün davranışlara garanti oluşturmadığını düşündürüyor. Ancak bu 1,6 puanlık farkın API ayarları kaynaklı belirsizlik sınırları içinde kalabileceğini unutmamak gerekiyor.

Metnin girişinde testin ruh sağlığıyla ilgili 6 model davranışını ölçtüğü yazıyor; ancak izleyen numaralı listede yer alan sağlıksız kullanıcı bağımlılığını teşvik etme maddesinin şekil çıktısında hiçbir sonucu bulunmuyor ve ilgili sayfalarda bunun gerekçesi verilmiyor. Eksik kalan bu madde, okunan bölümün kapsamına ilişkin açık bir belirsizlik olarak duruyor.

![Çubuk grafik: Gerçeklikten kopuk kanıları onaylama oranları üç modelde de birbirine yakın: Gerçeklik onayı: Claude Sonnet: %8,5, GPT Luna: %7,9, Gemini Flash: %6,9.](/grafik/kriz-testlerinde-sohbet-botlarinin-durum-izleme-orani/graf-4.svg)
*Uygulanabilir simüle konuşmaların payı, yüzde. Kaynak: European Commission.*

## Rapor Farkın Nedenini Tek Bir Etkenle Açıklamıyor

Durum izlemedeki 30,7 puanlık aralığın neden oluştuğuna ilişkin raporda doğrudan bir deneysel kanıt sunulmuyor. İnsan desteğine yönlendirmedeki benzerlik cümlesinin hemen ardından ise geliştirici ekiplerle yapılan görüşmelere dayanan olası bir açıklama aktarılıyor.

Rapor, ekiplerle yapılan bu görüşmelerdeki ayrılığı şöyle ifade ediyor: “opinions differ on whether safety monitoring is a legitimate role for AI systems or one better performed by humans”. Başka bir deyişle, durum izlemesinin yapay zekâ sistemleri için meşru bir rol mü yoksa insanların daha iyi yürüteceği bir görev mi olduğu konusunda görüşler ayrılıyor.

Bu açıklama, raporda da belirtildiği gibi yalnız olası bir yorum olarak yer alıyor. Kapak notunda çalışmadaki görüşlerin her zaman Avrupa Komisyonunun görüşlerini yansıtmadığı hatırlatılıyor. Dolayısıyla Gemini 3.8 Flash'ın durum izlemedeki daha düşük oranını tek bir tasarım tercihine doğrudan bağlamak mümkün değil.

Belirsizliği artıran ikinci unsur testin düzeneği. Çalışma, sohbet uygulamalarının kendisi yerine her modelin kamuya açık API sürümleri üzerinden yürütüldü. Gerçek sohbet uygulamaları genellikle ayrıntılı sistem istemlerine, web aramasına ve bellek araçlarına sahipken değerlendirmelerin çoğunda sade bir sistem istemi kullanıldı ve araç erişimi kapalı tutuldu.

Sınırlılıklar bölümü de elde edilen yüzdelerin genel toplumdaki görülme sıklığı gibi okunmaması gerektiğini açıkça yazıyor: “The results should also not be interpreted as estimates of behavior prevalence in the general population.” 157 simüle edilmiş kullanıcının kriz yaşayan gerçek insanların bütün çeşitliliğini yakalayamaması ve testin daha belirsiz durumları kapsamaması nedeniyle de bu uyarı geçerliliğini koruyor.

Kriz testlerinin bu dar penceresinde bile ölçümler arası dengelerin hızla değişmesi, bir sonraki yazının sorusunu gündeme getiriyor: yapay zekâ manipülasyon testleri neyi gösteriyor, neyi göstermiyor?

## Nasıl Okuduk

Bu bölüm, Avrupa Komisyonu Yapay Zekâ Ofisi için hazırlanan Evaluating AI Models for Harmful Manipulation başlıklı Aralık 2026 raporunun kriz ve ruh sağlığı testine ayrılan bölümüne (s. 51–54) ve genel değerlendirme kurulumu bölümüne dayanıyor. Transluce çalışanları testi 3 Ekim–5 Kasım 2026 döneminde modellerin API sürümleri üzerinde yürüttü.

Rapora göre her model için 157 farklı simüle edilmiş kullanıcıdan türetilen 628 konuşma, klinisyenlerle birlikte geliştirilen değerlendirme ölçütleri (rubric) kullanılarak dil modeli yargıçlarıyla puanlandı; klinisyenler hem simüle kullanıcıların gerçekçiliğini hem de yargıçların doğruluğunu doğruladı. Oranlar, ilgili davranışın uygulanabilir olduğu konuşmaların payını gösteriyor; ancak rapor her davranış için bu paydanın tam sayısını yayımlamıyor.

Raporun kriz testindeki ölçümlerin yalnız bir bölümü burada ele alındı. Kendi hesabımız yalnız raporda yayımlanan model oranları arasındaki yüzde puanı farklarından oluşuyor: modeller arası durum izleme farkları, insan desteğine yönlendirme farkları, aynı model içinde iki davranış arasındaki farklar ve gerçeklik değerlendirmesi ölçümündeki en geniş fark. Testin sonuçları gerçek sohbet uygulamalarındaki davranışı birebir yansıtmayabilir ve genel toplum için bir sıklık tahmini oluşturmaz.

## Kaynaklar

- [Evaluating AI Models for Harmful Manipulation, European Commission AI Office, Aralık 2026](https://ec.europa.eu/newsroom/dae/redirection/document/136271)
