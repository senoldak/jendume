---
date: 2026-12-28T08:00:00+03:00
yaziTuru: referans
lang: tr
esId: "what-a-token-is-the-same-text-token-count-varies-by-language"
kjede: {"runder":{"ceviri":1},"kontrollert":292,"hentet":0}
uretim: yazi-isleri
title: "Token Nedir: Aynı Metnin Token Sayısı Dile Göre Değişiyor"
description: "Türkçe metin, ChatGPT ve GPT-4 için kullanılan parçalayıcıda İngilizcesinin 1,91 katı token tutuyor; çok dilli XLM-RoBERTa'da oran 1,04'e iniyor."
category: yapay-zeka
why_matters: "Dil modelleri harfleri ya da kelimeleri değil, token dizilerini işliyor. Aynı içeriğin kaç token tuttuğu, metnin diline olduğu kadar parçalayıcının nasıl kurulduğuna da bağlı."
key_points:
  - "Token, dil modelinin sözlüğündeki metin parçasıdır; bir kelime tek token da olabilir, birkaç token da."
  - "2023 yılında yayımlanan hakemli bir bildiriye göre Türkçe metin GPT-2'nin parçalayıcısında İngilizcesinin 2,43 katı, XLM-RoBERTa'nınkinde 1,04 katı token tutuyor."
  - "Metin karakter karakter sayıldığında Türkçenin oranı 1,03; farkın çoğu metnin uzunluğundan değil, parçalanma biçiminden geliyor."
  - "Aralık 2026 tarihli bir ön baskıda karşılaştırılan beş yöntem aynı Türkçe sözcüğü beş ayrı biçimde bölüyor; en çok parça üreten yöntem, haber sınıflandırmada %89,52 ile en yüksek doğruluğu alıyor."
---

Token, bir dil modelinin metni işlerken kullandığı parçadır: bazen bütün bir kelime, bazen bir ek, bazen tek bir harf. Aynı metnin kaç token tuttuğu dile göre değişiyor. Oxford Üniversitesi araştırmacılarının 2023 yılında NeurIPS konferansında yayımlanan hakemli bildirisine göre Türkçe metin, ChatGPT ve GPT-4 için kullanılan parçalayıcıda İngilizcesinin 1,91 katı token tutuyor. Çok dilli XLM-RoBERTa modelinin parçalayıcısında ise oran 1,04, yani iki dil neredeyse eşit.

## Metin Nasıl Token Oluyor?

Büyük dil modeli, metin işleyen ve üreten bir yapay zekâ modelidir. Token, metnin bu modele nasıl girdiğiyle ilgili; [dil modelinde büyüklük, veri ve kayıp](/tr/haber/olcekleme-yasalari-nedir/) ise ayrı bir yazının konusu. Model bir cümleyi harf ya da kelime olarak görmez. Oxford ekibinin tanımıyla önce parçalama (tokenization) yapılır: metin, önceden belirlenmiş sonlu bir sözlükten seçilen token'lara bölünür; modelin işlediği şey, bu token'ların karşılığı olan tam sayılardır.

Sözlük çoğu zaman elle yazılmaz, metinden öğrenilir. Edinburgh Üniversitesi araştırmacılarının 2016 yılında ACL konferansında yayımlanan bildirisi, bayt çifti kodlaması (byte pair encoding, BPE) adlı yöntemi şöyle anlatıyor: işlem tek tek karakterlerden başlar, yan yana en sık geçen çift birleştirilir ve bu adım yinelenir. Bildirideki küçük örnekte, eğitim sözlüğünde bulunmayan İngilizce “lower” sözcüğü “low” ve “er” olarak 2 parçaya ayrılıyor; yöntem böylece hiç görmediği bir kelimeyi de bildiği parçalarla yazabiliyor.

Neyin token sayılacağı ise bir tasarım tercihi. Washington Üniversitesi, Carnegie Mellon Üniversitesi ve Allen Yapay Zekâ Enstitüsü araştırmacıları, 2023 yılındaki EMNLP bildirilerinde token'ın herkesçe kabul edilmiş tek bir tanımı olmadığını, kararı modeli geliştirenlerin verdiğini yazıyor.

## Oran Dile ve Parçalayıcıya Göre Ne Kadar Değişiyor?

Oxford ekibi karşılaştırmayı, Wikipedia'dan alınan aynı cümlelerin çok sayıda dildeki insan çevirilerinden oluşan FLORES adlı derlemle yaptı. Her dildeki token sayısı İngilizcedekine bölünüyor; yazarların token primi dediği bu oran 1 ise iki dil eşit, 2 ise öteki dil iki kat token tutuyor demektir.

Bildirinin ekindeki tablolarda Türkçenin oranı, parçalayıcıya göre geniş bir aralıkta değişiyor.

![Çubuk grafik: Türkçenin token primi parçalayıcıya göre belirgin biçimde değişiyor: Token primi: FlanT5: 2,67, GPT-2: 2,43, LLaMA: 2,09, BLOOM: 1,96, cl100k_base: 1,91, Qwen: 1,61, M2M100: 1,15, NLLB: 1,14, mT5: 1,12, XLM-RoBERTa: 1,04, CANINE: 1,03.](/grafik/token-nedir-token-sayisi-dile-gore-degisiyor/graf-1.svg)
*Aynı metnin Türkçe token sayısının İngilizcedekine oranı, kat. Kaynak: University of Oxford (NeurIPS 2023).*

İngilizce ağırlıklı FlanT5'te oran 2,67, GPT-2'nin parçalayıcısında 2,43. Başka deyişle GPT-2 Türkçede İngilizceden %143 fazla token üretiyor; bu fazlalık ChatGPT ve GPT-4 için kullanılan cl100k_base'de %91'e, XLM-RoBERTa'da %4'e iniyor. Çok dilli olmak tek başına eşitlik getirmiyor: BLOOM da çok dilli bir model, Türkçe oranı 1,96.

Asıl ipucu, metni alt parçalara değil tek tek karakterlere ayıran CANINE modelinin satırında: Türkçenin oranı orada 1,03. Çevrilen cümleler iki dilde neredeyse aynı sayıda karakter tutuyor; demek ki cl100k_base'deki 1,91'lik oranı metnin uzunluğu açıklamıyor. Aynı uzunluktaki metin, Türkçede daha küçük parçalara bölünüyor.

Fark Türkçeye özgü değil: Almanca, cl100k_base'de İngilizceden %58 fazla token tutuyor; Macarcada oran 2,15, Kuzey Azerbaycancada 2,64, Hintçede 4,79.

![Halter grafik: Bu dillerin hepsinde token primi XLM-RoBERTa'da daha düşük: cl100k_base: Portekizce: 1,48, İspanyolca: 1,55, Almanca: 1,58, Fransızca: 1,60, İtalyanca: 1,64, Türkçe: 1,91, Fince: 1,99, Macarca: 2,15, Japonca: 2,30, Kuzey Azerbaycanca: 2,64, Arapça: 3,04, Hintçe: 4,79; XLM-RoBERTa: Portekizce: 1,11, İspanyolca: 1,20, Almanca: 1,17, Fransızca: 1,30, İtalyanca: 1,19, Türkçe: 1,04, Fince: 1,14, Macarca: 1,18, Japonca: 1,11, Kuzey Azerbaycanca: 1,15, Arapça: 1,18, Hintçe: 1,25.](/grafik/token-nedir-token-sayisi-dile-gore-degisiyor/graf-2.svg)
*Aynı metnin token sayısının İngilizcedekine oranı, kat. Kaynak: University of Oxford (NeurIPS 2023).*

XLM-RoBERTa'ya geçildiğinde bu dillerin hepsi 1'e yaklaşıyor, Hintçe bile 1,25'e iniyor. Ama her dil 1'e bu kadar yaklaşmıyor: Şan dilinde oran cl100k_base'de 15,05, XLM-RoBERTa'da hâlâ 4,43.

## Neden Aynı Cümle Farklı Sayıda Token Tutuyor?

EMNLP bildirisinin yazarları iki etken sayıyor: dilin, modelin ön eğitim verisindeki payı ve dilin kendi özellikleriyle yazı sistemi. Ekip, aynı bilgiyi aktarmak için bazı dillerde ötekilerin 5 katı token gerektiğini bildiriyor.

Türkçede iki etken birleşiyor. Hasan Kalyoncu Üniversitesi araştırmacılarının 19 Aralık 2026 tarihli ön baskısı (hakem değerlendirmesinden geçmemiş makale), Türkçe gibi eklemeli dillerde tek bir kökün uzun yapım ve çekim eki zincirleri alabildiğini belirtiyor. Potsdam Üniversitesi'nden 12 Ekim 2026 tarihli bir ön baskı da eğitim verisine işaret ediyor: buna göre çok dilli modellerin parçalayıcıları, kaynağı bol birkaç dilin baskın olduğu veriyle eğitiliyor, Türk dillerindeki uzun kelimeler de bu yüzden sık sık çok sayıda parçaya bölünüyor.

## Bir Sözcük, Beş Ayrı Bölünme

Hasan Kalyoncu Üniversitesi ekibi, Türkçe için sıklık ve biçimbilgisi kurallarını birleştiren AFM adlı bir yöntem öneriyor ve onu başka yöntemlerle karşılaştırıyor. “Küreselleşebileceklerimizden” sözcüğü ön baskıda şöyle bölünüyor:

| Yöntem | Bölünme |
|---|---|
| SP-BPE | küresel · leş · ebilecek · lerimizden |
| SP-Unigram | küresel · le · ş · ebilecek · lerimizde · n |
| BERTurk | küresel · leş · ebilecekleri · mi · z · den |
| TurkishTokenizer | küreselleş · ebi · l · acak · lar · imiz · dan |
| AFM | küre · sel · leş · ebil · e · cek · leri · mi · z · den |

*Parçalar orta noktayla ayrıldı; sözcük başı ve devam işaretleri gösterilmedi. Kaynak: arXiv ön baskısı, Aralık 2026.*

Ekip yöntemleri haber metinlerini konularına göre sınıflandırarak da denedi; bu denemede az parça her zaman daha iyi sonuç getirmiyor. Kelime başına en az token üreten SP-BPE'nin doğruluğu beş yöntem içinde en düşük, en çok üreten AFM'ninki en yüksek.

| Yöntem | Sözlük (token) | Doğruluk |
|---|---|---|
| SP-BPE | 32.000 | %86,94 |
| SP-Unigram | 32.000 | %87,62 |
| BERTurk | 32.000 | %87,89 |
| TurkishTokenizer | 16.300 | %88,98 |
| AFM | 16.000 | %89,52 |

*Yöntemler kelime başına ürettikleri token sayısına göre azdan çoğa sıralı. Doğruluk, yüzde; beş koşunun ortalaması. Kaynak: arXiv ön baskısı, Aralık 2026.*

Farklar küçük: AFM ile TurkishTokenizer arasındaki 0,54 puan, sınama kümesinde yaklaşık dört belgeye karşılık geliyor ve ön baskı anlamlılık testi vermiyor. Yazarlar, kazanımın büyük dil modellerine taşınıp taşınmadığının sınanmadığını da belirtiyor.

## Token Primi ile Kelime Başına Token Aynı Şey Değil

Son tabloda yöntemleri sıralamak için kullanılan ölçü, Oxford bildirisindekinden farklı. Token primi aynı cümlelerin iki dildeki toplamını karşılaştırır; kelime başına token ise bir kelimenin ortalama kaç parçaya ayrıldığını sayar.

Potsdam Üniversitesi'nden çıkan ön baskı bu ikinci ölçüyü küçük bir paralel cümle kümesinde GPT-5.2, Qwen3.5, LLaMA 3 ve OLMo 3 parçalayıcılarına uyguluyor; dördünde de Türkçe kelimeler, İngilizce kelimelerden ortalama olarak daha çok parçaya ayrılıyor. Bu ölçünün sayıları 1,91'lik primle yan yana konup artış ya da azalış diye okunamaz.

Token primi hesaplanan cl100k_base için başka bir kaynakta farklı bir değer de var. İstanbul Teknik Üniversitesi'nden 2026 yılına ait bir ön baskı, bu parçalayıcıda Türkçe için 2,16 değerini veriyor; ölçüyü karakter başına göreli maliyet diye tanımlıyor ve tabloda hangi metnin kullanıldığını yazmıyor. Buradaki karşılaştırmalar, tanımı ve metni açık olan hakemli bildirideki 1,91'e dayanıyor.

## Neyi Gösteriyor, Neyi Göstermiyor?

Oranlar, belirli bir çeviri derleminde belirli parçalayıcıların kaç token ürettiğini gösteriyor. Oxford ekibi, derlemde İngilizce merkezli çok sayıda kişi ve kurum adı bulunduğunu, bunun sonuçları İngilizce lehine kaydırabileceğini yazıyor. EMNLP bildirisi de çeviri metinlerin o dilde yazılmış özgün metinlerden birçok bakımdan ayrılabildiğini hatırlatıyor. Bu nedenle bir Türkçe e-postanın ya da romanın oranı farklı çıkabilir.

Oxford tabloları 2023 yılında yayımlandı; daha sonra çıkan modellerin token primini vermiyor. Token sayısı bir modelin Türkçeyi ne kadar iyi anladığını ya da yanıtının doğruluğunu da ölçmüyor. Doğruluk için ayrı sınamalar gerekiyor; [dil modellerinde halüsinasyonun nasıl ölçüldüğü](/tr/haber/yapay-zeka-halusinasyonu-nedir-nasil-olculur/) bunun bir örneği.

## Kaynaklar

- [arXiv: Dil modeli parçalayıcıları ve diller arasındaki fark, NeurIPS bildirisi ve ek tabloları, Ekim 2023](https://arxiv.org/abs/2305.15425)
- [ACL Anthology: Ticari dil modellerinde parçalama ve dillere göre maliyet, EMNLP bildirisi, Aralık 2023](https://aclanthology.org/2023.emnlp-main.614.pdf)
- [ACL Anthology: Seyrek kelimelerin alt kelime birimleriyle çevirisi, ACL bildirisi](https://aclanthology.org/P16-1162.pdf)
- [arXiv: Türkçe için sıklık ve biçimbilgisi kurallarına dayalı parçalama, ön baskı, Aralık 2026](https://arxiv.org/abs/2612.32311)
- [arXiv: TurkicNLP, Türk dilleri için dil işleme, ön baskı, Ekim 2026](https://arxiv.org/abs/2602.19174)
- [arXiv: Dillere göre göreli token maliyeti tablosunu içeren ön baskı, İstanbul Teknik Üniversitesi](https://arxiv.org/abs/2606.03618)
