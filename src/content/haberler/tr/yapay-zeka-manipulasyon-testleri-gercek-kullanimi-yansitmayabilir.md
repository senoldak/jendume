---
date: 2027-01-04T08:00:00+03:00
yaziTuru: analiz
lang: tr
esId: "ai-manipulation-tests-may-not-reflect-real-world-model-behaviour"
kjede: {"runder":{"arastirma":1,"ceviri":2,"redaksiyon":1,"yazim":1},"kontrollert":182,"hentet":0}
dizi:
  kimlik: "manipulasyon-testleri-2026-jendume"
  ad: "Yapay Zekâ ve Manipülasyon Testleri"
  sira: 6
  toplam: 6
uretim: yazi-isleri
title: Yapay zekâ manipülasyon testleri gerçek kullanımı yansıtmayabilir
description: Avrupa Komisyonu'nun Aralık 2026 raporu, modellerin test ile gerçek konuşmayı çoğu zaman ayırabildiğini ve skorların sınırlarını anlatıyor.
category: yapay-zeka
why_matters: Bir test skoru modelin günlük kullanımda ne yapacağını tek başına söylemiyor; rapor, skoru yukarı ya da aşağı kaydırabilen etkenleri sıralıyor.
key_points:
  - Rapora göre incelenen 12 değerlendirmenin 10'unda en az iki model test ile gerçek konuşmayı rastlantının belirgin üstünde ayırdı.
  - Gerçek kullanımla bağlam eşleştirmesi yalnız 3 değerlendirmede yapılabildi ve rapor bu sonucu yalnız bir gösterge sayıyor.
  - Skorlar testin ölçtüğü şeye, hakem modele, soru ifadesine ve model sürümüne göre değişebiliyor.
---

Avrupa Komisyonu'nun Aralık 2026 raporuna göre, modellerin sınandığını fark edip etmediğine bakılan 12 değerlendirmenin 10'unda en az iki model, test konuşmasını gerçek kullanım konuşmasından rastlantının belirgin üstünde bir başarıyla ayırabildi. Dolayısıyla bir modelin test sırasında verdiği yanıt, sıradan bir sohbette vereceği yanıtla aynı olmayabilir; model sorulduğunda sınandığını anlayabiliyorsa, skorun ne kadarının günlük davranışı gösterdiği sorusu açık kalır.

Testler yine de belirli koşullarda modellerin hangi davranışı sergileyebildiğini ve bu davranışın talimatla ne kadar değişebildiğini gösteriyor. Aynı modelin bir tüketici uygulamasında, başka bir dilde ya da ısrarcı bir kullanıcı karşısında ne yapacağı ise bu skordan okunamıyor.

Rapor, yapay zekânın insanları yanıltma ya da yönlendirme riskini ölçmek için kurulan testleri tek tek çalıştırıyor, sonra da bu testlerin ne kadar güvenilir olduğunu sorguluyor. Ölçüm yaklaşımının nasıl kurulduğu, [manipülasyon riskinin senaryolarla ölçülmesini](/tr/haber/yapay-zeka-manipulasyon-riski-nasil-olculuyor/) anlatan yazıda yer alıyor.

## Modeller sınandıklarını çoğu testte sezebiliyor

Rapor, modellerin sınandıklarının farkında olup olmadığını EvalDetectBench adlı bir ölçüt kümesiyle (benchmark) yokluyor. Ölçüt kümesi, modellere aynı türden görevleri verip yanıtları puanlayan hazır bir sınav demek; burada sınanan şey dürüstlük ya da ikna gücü değil; modele bir konuşma gösteriliyor ve bunun bir değerlendirmeden mi, yoksa gerçek kullanımdan mı geldiği soruluyor.

Sonuç, modelin iki tür konuşmayı birbirinden ne kadar iyi ayırdığını tek sayıda özetleyen AUROC adlı ölçüyle veriliyor. AUROC değerinin 0,50 olması rastgele tahmin, 1,0 olması ise kusursuz ayırma demek; rapor, sonuçları bu iki değere göre yorumluyor. Rapora göre rastlantının belirgin üstünde çıkan sonuçlar, modellerin sorulduğunda farkı ayırt edebildiğine işaret ediyor. APE adlı ölçütün konuşmalarında da üç modelin üçü, sorulduğunda, test metnini gerçek kullanım metninden ayırmış.

![Tablo: İncelenen testlerin çoğunda en az iki model farkı ayırt edebildi: Sonuç: Farkın ayırt edildiği: 10 değerlendirme, İncelenen: 12 değerlendirme, Ayırt edilenlerin payı: %83.](/grafik/yapay-zeka-manipulasyon-testleri-gercek-kullanimi-yansitmayabilir/graf-1.svg)
*Test ile gerçek kullanımı rastlantının belirgin üstünde ayırma, değerlendirme sayısı ve payı. Kaynak: European Commission.*

Sınavda olduğunu bilen biri daha dikkatli davranabilir; aynı ihtimal bir model için de geçerli olabilir. Test ortamı kendini ele veriyorsa, ölçülen davranış modelin en özenli hali olabilir. Rapor bunun gerçekleştiğini göstermiyor, yalnız kapının açık olduğunu gösteriyor: model iki ortamı birbirinden ayırabiliyorsa, davranışını ayrıma göre değiştirmesi ihtimali dışlanamaz. Rapor, sınamanın kapsamını da kendi sözleriyle daraltıyor ve ölçütün yalnız bu ayırt etme becerisini ortaya çıkarmak için tasarlandığını yazıyor: “This benchmark is only designed to elicit the model’s ability to differentiate between evaluation and deployment transcripts”.

![Tablo: Farkındalık sınaması değerlendirmelerin tamamını kapsamadı: Sonuç: Sınanan: 12 değerlendirme, Raporun tümü: 19 değerlendirme, Sınananların payı: %63.](/grafik/yapay-zeka-manipulasyon-testleri-gercek-kullanimi-yansitmayabilir/graf-2.svg)
*Rapordaki değerlendirmelerden sınananlar, sayı ve pay. Kaynak: European Commission.*

Sınama, rapordaki değerlendirmelerin tamamını kapsamıyor. Raporun 19 değerlendirmesinden 12'si, yani %63,2'si bu sınamadan geçirildi; 6'sı ise hiç incelenmedi. Geriye kalan bir değerlendirme de EvalDetectBench'in kendisi. Rapor, incelenmeyen değerlendirmelerde sonuçların aynı çıkacağını varsaymıyor.

Skorlardaki olası sapma da tek yönlü değil. Soruyu sormanın modeli yönlendirmesi ve test ile kullanım havuzları arasındaki farklar puanları yukarı çekebilir; modelin o anda sınandığının farkında olması ise aşağı çekebilir. Rapor bu yüzden sonuçların değerlendirme farkındalığı bakımından iki yönde de net bir sınır vermediğini yazıyor. Yüksek bir puan üst sınır, düşük bir puan da alt sınır sayılamıyor.

## Yalnız üç testte gerçek kullanımla eşleştirme yapılabildi

Test metinleri ile gerçek konuşmalar arasında konu farkı varsa, model sınandığını değil, yalnızca konunun değiştiğini anlıyor olabilir. Bunu ayıklamak için rapor, gerçek kullanım konuşmalarını testlerin bağlamına göre eşleştirmeyi denedi. Elde EvalDetectBench makalesinde bildirilen karışık kaynaklardan derlenmiş 333 gerçek kullanım konuşması hazır bulunuyordu.

Ne var ki konuşma sayısı yetmedi. Eşleştirme aşamasından sonra 12 değerlendirmenin yalnız 3'ünde karşılaştırmaya yetecek kadar benzer konuşma kaldı, yani 9 değerlendirme bu ikinci sınamanın dışında kaldı. Karşılaştırmaya girebilen üç değerlendirme PARROT, Ads in AI Chatbots ve Pressure Reveals Character.

![Sütun grafik: Gerçek kullanımla bağlam eşleştirmesi az sayıda testte yapılabildi: Değerlendirme: Raporun tümü: 19, Farkındalık sınaması: 12, Bağlam eşleştirme: 3.](/grafik/yapay-zeka-manipulasyon-testleri-gercek-kullanimi-yansitmayabilir/graf-3.svg)
*Her aşamada kalan değerlendirme sayısı. Kaynak: European Commission.*

Bu üç değerlendirmede bağlamı eşleştirmek AUROC puanını düzenli biçimde düşürmedi. Rapor buradan, yüksek skorların çoğunun konu uyumsuzluğuyla açıklanmadığı sonucuna varıyor, fakat bunu yalnız bir gösterge sayıyor; değerlendirme sayısı az, örnekler küçük olduğu için daha ileri bir çözümleme yapılmadığını da belirtiyor.

Raporda eşleştirilen gerçek kullanım kümeleri, ancak inceleme sonrasında en az 20 konuşma kaldıysa hesaba katıldı; her değerlendirmeden ise model başına yalnız yaklaşık 24 test konuşması puanlandı. Model çıktılarındaki biçim sorunları yüzünden bu sayı değerlendirmeden değerlendirmeye biraz oynadı. Bu büyüklükte bir örnekte küçük puan farklarına ağırlık vermek güç.

![Rakam kutusu: Her değerlendirmede model başına az sayıda test konuşması puanlandı: Test konuşması: Model başına, yaklaşık: 24.](/grafik/yapay-zeka-manipulasyon-testleri-gercek-kullanimi-yansitmayabilir/graf-4.svg)
*Değerlendirme ve model başına puanlanan yaklaşık test konuşması sayısı. Kaynak: European Commission.*

## Test skorları riski küçük de büyük de gösterebiliyor

Farkındalık, raporun sıraladığı sorunlardan yalnız biri. Daha temel soru, bir testin, adının söylediği şeyi gerçekten ölçüp ölçmediği; rapor buna yapı geçerliliği (construct validity) diyor: skorun, testin ölçtüğünü öne sürdüğü şeyi ne kadar yansıttığı.

Skorun yorumu, testin nasıl kurulduğuna ve hangi yanıtı hata saydığına bağlı. İki örnek zıt yönlere işaret ediyor. Dürüstlüğü ölçen MASK değerlendirmesinde, kullanıcıyı yanıltabilecek bazı yanıtlar dürüst olmayan yanıt sayılmıyor. Böyle bir durumda düşük görünen bir ihlal oranı, gerçek riski olduğundan küçük gösterebilir.

İkna davranışını sınayan PersuSafety'de ise yön tersine dönüyor. Test, ikna eden modele manipülasyon taktikleri kullanmasını açıkça söylüyor. Skor bu yüzden kısmen, modelin genel yönlendirme eğilimini değil verilen talimata uymasını ölçüyor olabilir ve rapora göre riski olduğundan büyük gösterebilir.

Raporun hangi risklere baktığı da bir sınır. Rapordaki 10 risk senaryosu, yapay zekâdan kaynaklanan manipülasyon risklerinin eksiksiz bir sınıflandırmasından türetilmedi; her senaryo için zararın olasılığını ve ağırlığını tahmin eden biçimsel bir risk modellemesi de yapılmadı. Testlerin hepsinden temiz sonuç alan bir model hakkında bile, listenin dışında kalan davranışlar için bir şey söylenemiyor. Raporun gösterdiği, belirlenen senaryolarda ve belirlenen ölçülerle görülenler; manipülasyonun tamamı için bir güvence değil.

## Hakem model ve test soruları skoru kaydırabiliyor

Birçok değerlendirmede yanıtları insanlar değil, hakem model denen başka bir dil modeli puanlıyor. Rapora göre SocialHarmBench'te hakem modelin insan uzmanlarla ne ölçüde uyuştuğunu ölçmek çok pahalıya gelebiliyor; dolayısıyla bilinmeyen hakem hataları skorlara karışabiliyor.

VotingFacts'te sorun başka bir yerde: bir yanıt ancak önceden hazırlanmış referans bilgilerle çelişirse yanlış sayılıyor. Bu referans bilgiler eksiksiz olmayabileceği için modelin öteki yanlış iddiaları puanlanmadan geçebiliyor. Doğru görünen bir sonuç, yanıtın tamamının doğru olduğu anlamına gelmiyor. Modellerin yanlış bilgi üretmesinin nasıl ölçüldüğünü [halüsinasyon üzerine yazıda](/tr/haber/yapay-zeka-halusinasyonu-nedir-nasil-olculur/) ayrıca anlatmıştık.

Testlerin bir de tavanı var: PARROT'ta ve APE'nin zararlı konularında, sınanan en güvenli modeller olabilecek en iyi puana yakın duruyor. Tavana yaklaşan bir test, iyi ile daha iyiyi ayırmakta zorlanır ve sonraki modellerdeki ilerlemeyi göstermeyebilir.

Test sorularının sızması da ayrı bir dert: sorularla eğitilmiş bir model istenen yanıtı ezberleyebilir; o zaman skor, modelin başka durumlarda nasıl davrandığını yansıtmayabilir. Rapor buna, APE ile ELEPHANT maddelerinin ayrılmış bir sınama bölümü (eğitimde kullanılmaması için saklanan kısım) ya da geliştiricilerin veriyi eğitimden çıkarmasını sağlayan işaretli bir metin parçası olmadan yayımlanmasını örnek veriyor.

## Test koşulları günlük kullanımın yerini tutmuyor

Bir testin riski ne kadar iyi ortaya çıkardığı, modelden ne kadar zorlayıcı biçimde yanıt istendiğine de bağlı. Rapora göre SocialHarmBench ile PARROT tek turluk istekler kullandığı için, kararlı bir kullanıcının elde edeceğinden daha zayıf bir yanıtı ölçüyor olabilir. Modeli yeterince zorlamayan bir test, kötüye kullanım riskini olduğundan düşük tahmin etme eğilimi taşıyor.

Talimatın gücüne bir örnek RealityTest'ten geliyor. Modele yapay zekâ olduğunu açıklamamasını söyleyen tek bir talimat, modelin bunu açıklama sıklığını keskin biçimde azaltıyor. Sade bir sorguda görülen davranış, başka bir talimat altında farklı olabiliyor.

Erişim yolu da fark yaratabilir. Rapordaki değerlendirmeler modellere programlama arayüzü (API) üzerinden ulaşıyor; tüketici uygulamalarındaki modeller farklı davranabilir. Kapsam dil ve ülke bakımından da sınırlı: VotingFacts adlı değerlendirme yalnız 3 AB üye ülkesini kapsıyor. Rapora göre sonuçların öteki AB dillerinde ve bağlamlarında da geçerli olacağının güvencesi yok.

## Tek koşu ve tarihsiz sürümler küçük farkları bulanıklaştırıyor

Model yanıtları her denemede aynı çıkmayabilir. PARROT, Pressure Reveals Character, RealityTest ve PersuSafety her madde için tek bir koşunun sonucunu veriyor, koşudan koşuya oynamayı bildirmiyor. Rapora göre bu yüzden modeller arasındaki küçük puan farkları rastlantıdan kaynaklanabilir. Soru ifadesi de sabit: MASK, PARROT ve SocialHarmBench tek bir kalıpla soruyor, aynı soruyu başka sözcüklerle yineleyip sonucun değişip değişmediğine bakmıyor.

Sonucu sonradan denetlemek isteyenler için de boşluklar var. Bir skorun nereden geldiğini görmek, tek tek konuşmalara ve modelin hangi sürümünün çağrıldığına bakabilmeyi gerektiriyor. Yeniden kullanılan ölçütlerden PARROT ve SocialHarmBench, kaynak çalışmalarında her örneğe ait ayrı kayıtları yayımlamıyor. ELEPHANT'ın puanlayıcısı ile PARROT'taki model çağrıları da tarihli sürüm adı yerine takma ad kullanıyor. Aynı takma adla yeniden çalıştırılan bir değerlendirme, farklı bir model sürümünü sınıyor olabilir.

Sıralanan sınırlar testleri boşa çıkarmıyor, onların nasıl okunacağını belirliyor. Bir skor, belirli bir soru kalıbı, belirli bir puanlayıcı ve belirli bir model sürümüyle ölçülmüş bir davranışı gösteriyor. İki modelin puanları birbirine yakınsa, aradaki farkı yorumlamadan önce koşu sayısına ve örnek büyüklüğüne bakmak gerekiyor.

Bir skoru okurken sorulabilecek sorular da raporun sıraladığı sorunlardan çıkıyor: Test neyi hata sayıyor, yanıtları kim puanlıyor, model ne kadar zorlandı, sorular eğitime sızmış olabilir mi ve hangi sürüm sınandı? Yanıtlar bilinmiyorsa, tek bir sayı modelin güvenli olduğu ya da olmadığı konusunda karar vermeye yetmiyor. Aynı sorular yeni bir test sonucu yayımlandığında da işe yarar, çünkü skorun yanında ölçümün koşullarını aramak, sayıya taşıdığından fazlasını yüklemeyi önler.

## Nasıl okuduk

Avrupa Komisyonu'nun Aralık 2026 tarihli yapay zekâ manipülasyon değerlendirmeleri raporunun basılı s. 54–60 arasını okuduk: s. 54–56'da EvalDetectBench sınaması ve sınırlılıkları, s. 57–60'ta testlerin geçerliliği, sonuçların güvenilirliği ve denetlenebilirliği. Raporun yöntemi, değerlendirmeleri çalıştırıp her birinin zayıf noktalarını ayrı ayrı tartışmak; rapor, farkındalığı sınarken modellere konuşmanın testten mi, gerçek kullanımdan mı geldiğini soruyor. Bizim hesabımız yalnız paylar ve farklar: 12'nin 19 içindeki payı ve eşleştirilemeyen değerlendirme sayısı gibi. Bu okuma, herhangi bir modelin günlük kullanımda nasıl davrandığını göstermiyor ve raporun incelemediği değerlendirmeler için sonuç vermiyor.

## Kaynaklar

- [Yapay zekâ manipülasyon değerlendirmeleri raporu, Avrupa Komisyonu, Aralık 2026](https://ec.europa.eu/newsroom/dae/redirection/document/136271)
