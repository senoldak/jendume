---
date: 2026-12-28T08:00:00+03:00
yaziTuru: referans
lang: tr
esId: "what-an-ai-watermark-is-signed-metadata-and-an-invisible-mark"
kjede: {"runder":{},"kontrollert":152,"hentet":0}
uretim: yazi-isleri
title: "Yapay zekâ filigranı nedir: imzalı meta veri ve görünmez işaret"
description: "AB'nin davranış kuralları yapay zekâ çıktısı için en az iki işaret katmanı öngörüyor; düz metinde tek başına filigran yetiyor, ama kurallar bu filigranın daha az güvenilir olabileceğini kabul ediyor."
category: perspektif
why_matters: "AB'de 2 Ağustos 2026'dan beri uygulanan hükme göre yapay zekâ çıktısı makinece okunur biçimde işaretlenmeli ve yapay olarak üretildiği tespit edilebilmeli. Hangi katmanın neyi taşıdığını bilmek, bir tespit sonucunun ne kadar şey söylediğini de gösteriyor."
key_points:
  - "AB'nin Haziran 2026'da yayımlanan davranış kuralları, yapay zekâ çıktısının en az iki makinece okunur katmanla işaretlenmesini öngörüyor: dijital olarak imzalanmış meta veri ve görünmez filigran."
  - "Düz metin meta veri taşıyamadığı için metinde filigran tek başına yeterli sayılıyor; 200 token'dan (dil modelinin metni böldüğü birim) uzun metinde filigran uygulanması yine de zorunlu."
  - "Yapay Zekâ Yasası'nın şeffaflık yükümlülüklerinde para cezası 15 milyon euroya ya da önceki mali yılın dünya genelindeki toplam cirosunun %3'üne kadar çıkabiliyor."
  - "2023'te yayımlanan hakemli bir bildiride, token'ların %30'u değiştirildiğinde filigran tespitinin AUC değeri 0,998'den 0,954'e iniyor."
---

Yapay zekâ filigranı, üretilen içeriğe insanların algılayamayacağı ve içerik değiştirildikten sonra da geri okunabilecek biçimde gömülen bir işaret. Avrupa Birliği (AB), yapay zekâyla üretilen bir görüntünün ya da metnin tanınabilmesi için üreticilerden içeriği işaretlemelerini istiyor; Haziran 2026'da yayımlanan Yapay Zekâ Üretimi İçerik Şeffaflığı Davranış Kuralları bunun için en az iki katman öngörüyor: dijital olarak imzalanmış meta veri ve görünmez filigran. Düz metin meta veri taşıyamadığından orada filigran tek başına yeterli sayılıyor, ama kural metni bu filigranın daha az güvenilir olabileceğini kabul ediyor.

## Yasa ne istiyor?

[Yapay Zekâ Yasası](/tr/haber/ab-yapay-zeka-yasasi-risk-siniflari/), ses, görüntü, video ya da metin üreten yapay zekâ sistemlerinin sağlayıcılarından çıktının makinece okunur biçimde işaretlenmesini ve yapay olarak üretildiğinin tespit edilebilmesini istiyor. Avrupa Komisyonunun sıkça sorulan sorular sayfasına göre bu şeffaflık hükmü 2 Ağustos 2026'dan beri uygulanıyor. Bu tarihten önce piyasaya sürülmüş sistemlere yalnız işaretleme ve tespit yükümlülüğünde bir geçiş süresi tanınmış; onların sağlayıcıları bu yükümlülüğe 2 Aralık 2026'dan itibaren uymak zorunda.

Yasanın bu hükmüne nasıl uyulacağını tarif eden davranış kurallarını, Yapay Zekâ Ofisinin yürüttüğü süreçte bağımsız uzmanlar hazırladı. Komisyona göre kurallara katılmak gönüllü, şeffaflık yükümlülükleri ise yasal zorunluluk. Komisyon ve Yapay Zekâ Kurulu da kuralları, yükümlülüklere uyumu göstermek için yeterli bir gönüllü araç olarak onayladı. Komisyonun aynı sayfasına göre şeffaflık yükümlülüklerinin ihlalinde para cezası 15 milyon euroya ya da önceki mali yılın dünya genelindeki toplam cirosunun %3'üne kadar çıkabiliyor.

## İçerik hangi katmanlarla işaretleniyor?

İlk katman meta veri, yani dosyanın içeriğiyle birlikte taşınan açıklayıcı kayıt. Davranış kurallarına göre kaydedilen bütün bilgi dijital olarak imzalanıyor ve zaman bilgisi bulunan sistemlerde zaman damgası taşıyor; imza, kayıtla oynandığında bunun fark edilmesini sağlayacak biçimde atılıyor.

İkinci katman, imzalı meta veriyi tamamlayan görünmez filigran. ABD Ulusal Standartlar ve Teknoloji Enstitüsü (NIST), Kasım 2024 tarihli sentetik içerik belgesinde dijital filigranı, çıkarılmasını zorlaştırmak için görüntüye, metne, sese ya da videoya bilgi gömmek diye tarif ediyor.

Üçüncü bir katman isteğe bağlı: parmak izi çıkarma ya da üretilen içeriğin kaydını tutma. Kuralları imzalayan sağlayıcılar bunu ek bir önlem olarak uygulayabiliyor, ama kurallar yalnız parmak izine ya da kayda dayanmayı yasanın kalite gerekliliklerini karşılamak için yeterli saymıyor.

## Neden tek katman yetmiyor?

Davranış kurallarının gerekçe bölümüne göre çoğu durumda, özellikle internette yayılabilen içerikte, hiçbir işaretleme tekniği yasanın dört gerekliliğini, yani etkililik, birlikte çalışabilirlik, sağlamlık ve güvenilirliği, tek başına karşılamıyor. NIST belgesi de aynı noktaya varıyor: belgeye göre tekniklerin hiçbiri kendi başına kapsamlı bir çözüm sunmuyor, değerleri kullanım alanına ve uygulamaya bağlı.

Katmanların birbirini nasıl tamamladığını NIST bir görüntü örneğiyle anlatıyor. Belgeye göre dosyaya kaydedilen meta veri, dosya paylaşıldığında, örneğin sosyal medya platformlarında, çoğu zaman tamamen silinebiliyor. Bu yüzden görüntüye, platformdan platforma geçerken silinmesi zor, gizli ve sağlam bir filigran gömmek, üstüne de, erişebilenlere ek bilgi veren imzalı bir meta veri eklemek yararlı olabilir.

Serbest metinde bu ikili yapı kurulamıyor. Kuralların sözlüğü serbest metni, çevresinde hiçbir yapı, şema ya da taşıyıcı dosya biçimi bulunmayan ham karakter dizisi olarak tanımlıyor. Kurallara göre böyle bir metin meta veri taşıyamadığı için tek katman, yani filigran, yasaya uyum için yeterli sayılıyor. 200 token'dan (dil modelinin metni böldüğü birim) uzun serbest metinde filigran uygulanması yine de zorunlu; kurallar, bu filigranın çok uzun metindeki filigrana göre daha az güvenilir olabileceğini de belirtiyor. Sözlükte 200 token'ın altındaki metin çok kısa metin sayılıyor.

## Metin filigranı nasıl çalışır?

NIST'e göre metin filigranlarının çoğu, modelin bir sonraki token'ı seçme olasılıklarını önceki birkaç sözcüğe bağlı olarak hafifçe kaydırıyor. Bir metin filigranı, 2023'te Uluslararası Makine Öğrenmesi Konferansı'nda (ICML) yayımlanan hakemli bir bildiride anlatılıyor. Yazarlara göre filigran, sentetik metnin yalnız 25 token'lık bir diziden bile tespit edilmesini sağlıyor; filigranın en katı biçimi için yaptıkları basit hesapta da 16 ya da daha fazla token'lık her filigranlı dizinin yakalanacağını bildiriyorlar. Deneylerde, rastgele örneklemeyle üretilen metinlerin %98,4'ü belirlenen tespit eşiğiyle yakalandı.

![Tablo: Kuralların metin eşiği ve bildirideki iki token uzunluğu: Token: AB kuralları: filigran zorunlu: 200, Bildiri: en kısa tespit: 25, Bildiri: katı filigran: 16.](/grafik/yapay-zeka-filigrani-nedir-imzali-meta-veri/graf-1.svg)
*Token sayısı, eşik ya da en kısa tespit edilebilen dizi. Kaynak: European Commission (AI Office), Code of Practice on Transparency of AI-Generated Content, Proceedings of the 40th International Conference on Machine Learning (ICML 2023), PMLR 202.*

Bildiri, filigranın değişiklikler karşısında ne kadar zayıfladığını da ölçüyor. Tespit başarısının ölçüsü, sıfır ile bir arasında değer alan AUC; saldırıya uğramamış metinde bu değer 0,998. Metindeki token'ların %30'u değiştirildiğinde AUC 0,954'e, %50'si değiştirildiğinde 0,838'e iniyor. Yazarlara göre belirgin zayıflama ancak değişiklik %30'a ulaştığında görülüyor.

![Sütun grafik: Token değişikliği arttıkça filigran tespiti zayıflıyor: AUC: Saldırısız: 0,998, %30 değişiklik: 0,954, %50 değişiklik: 0,838.](/grafik/yapay-zeka-filigrani-nedir-imzali-meta-veri/graf-2.svg)
*Değiştirilen token payına göre tespit başarısı, AUC. Kaynak: Proceedings of the 40th International Conference on Machine Learning (ICML 2023), PMLR 202.*

NIST belgesi [metin filigranının sonradan yapılan değişiklikler karşısındaki dayanıklılığı](/tr/haber/openai-nin-metin-filigrani-teknolojisi-basit-duzenlemeler-karsisinda-yetersiz-ka/) için daha genel bir sınır çiziyor: belgeye göre birden çok kuramsal sonuç, her metin filigranı yönteminin ilke olarak bilinçli değişikliklerle aşılabileceğini gösteriyor.

## Tespit neye bakarak yapılıyor?

İşaretin bir anlamı olması için okunabilmesi gerekiyor; davranış kurallarına göre kuralları imzalayan sağlayıcılar tespit çözümünü ücretsiz sunacak. Serbest metin filigranının tespit araçlarına erişim ise bu araçların güvenilirliği ve sağlamlığı daha düşük olduğu ölçüde kısıtlanabilecek.

Kurallara göre tespit sonucu, teknik olarak mümkün olduğu ölçüde meta veri işaretine mi, filigrana mı, adli tespite mi yoksa başka bir tekniğe mi dayandığını da belirtecek. İşaret aramadan içeriğin kendisinde iz arayan adli tespit yöntemleri, kuralların yayımlandığı tarihte yasanın kalite gerekliliklerini karşılayacak olgunlukta görülmüyordu. Kuralları imzalayanlar, tespit araçları için birlikte çalışabilirlik çözümünü 2 Şubat 2027'ye kadar oluşturacak.

Komisyonun sıkça sorulan sorular sayfası bir ayrım daha yapıyor: yapay zekâ sistemini mesleki etkinliğinde kullanarak derin sahte (deepfake) içerik yayanlar, açıklama yükümlülüklerini yerine getirirken sağlayıcının içeriğe gömdüğü makinece okunur işaretle yetinemiyor.

## Neyi gösteriyor, neyi göstermiyor?

İşaretleme, sağlayıcı işareti koyduğu ve işaret silinmediği sürece içeriğin yapay zekâyla üretildiğini gösterebiliyor. Bir içeriğin işaretsiz olması, insan elinden çıktığı anlamına gelmiyor: meta veri paylaşımda silinebiliyor, metin filigranı değişikliklerle zayıflıyor ve kuralların yayımlandığı tarihte işaretten bağımsız tespit yöntemleri yeterince olgun sayılmıyordu.

Bildirideki rakamlar tek bir yöntemin, belirli bir model ve belirli saldırı koşullarında ölçülmüş sonuçları; başka filigranlara ya da başka modellere aynen taşınamaz. Davranış kuralları da yasaya nasıl uyulacağını tarif eden gönüllü bir metin; hangi sağlayıcının kuralları imzaladığını ve tespit araçlarının uygulamada nasıl çalıştığını göstermiyor.

## Kaynaklar

- [Avrupa Komisyonu: Yapay Zekâ Üretimi İçerik Şeffaflığı Davranış Kuralları, nihai metin, Haziran 2026](https://ec.europa.eu/newsroom/dae/redirection/document/129555)
- [Avrupa Komisyonu: Davranış kuralları politika sayfası](https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content)
- [Avrupa Komisyonu: Yapay Zekâ Yasası şeffaflık yükümlülükleri, sıkça sorulan sorular](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act)
- [NIST: Sentetik içeriğin risklerini azaltmak, dijital içerik şeffaflığına teknik yaklaşımlar, Kasım 2024](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-4.pdf)
- [ICML'de 2023'te yayımlanan hakemli bildiri: dil modeli metnine filigran](https://proceedings.mlr.press/v202/kirchenbauer23a/kirchenbauer23a.pdf)
