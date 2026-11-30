---
date: 2026-11-30T08:00:00+03:00
yaziTuru: referans
lang: tr
esId: "ai-hallucination-what-it-is-and-how-researchers-measure-it"
kjede: {"runder":{"arastirma":1,"redaksiyon":1,"yazim":3},"kontrollert":165,"hentet":0}
uretim: yazi-isleri
title: "Yapay zekâ halüsinasyonu nedir ve araştırmacılar nasıl ölçüyor"
description: "TruthfulQA ölçüt kümesinde en iyi model soruların %58'inde doğru yanıt verdi, insan katılımcı %94'ünde. 2025'te yayımlanan bir ön baskı ise sorunun bir kısmını puanlama düzenine bağlıyor."
category: yapay-zeka
why_matters: "Araştırmalarda kaynağa sadakatsizlik ve olgusal yanlışlık ayrı tanımlanıyor. Bir modelin doğruluğu hakkındaki rakamın ne anlattığı, hangi ölçünün neye baktığına bağlı."
key_points:
  - "TruthfulQA'nın 817 sorusunda en iyi model %58, insan katılımcı %94 doğru yanıt verdi; aradaki fark 36 puan."
  - "Yazarlara göre en büyük modeller genellikle en az doğru yanıt verenlerdi: makaledeki en büyük model ailesinde en küçük sürüm %37,0, en büyük sürüm %20,4 doğru yanıt verdi."
  - "Aynı model yardımcı komutla %58,1, zararlı komutla %12,5 doğru yanıt verdi; komut tek başına 45,6 puanlık fark yarattı."
  - "2025'te yayımlanan bir ön baskıya göre doğru-yanlış puanlaması, emin olmadığında tahmin eden modeli belirsizliğini söyleyen modelden yüksek puanlıyor."
---

Bir dil modelinin halüsinasyon görmesi, ürettiği metnin anlamsız olması ya da modele verilen kaynağa sadık kalmaması demek. Tanım, Hong Kong Bilim ve Teknoloji Üniversitesi'nin Yapay Zekâ Araştırma Merkezi'ndeki (CAiRE) araştırmacıların doğal dil üretiminde halüsinasyon derlemesinden. Ölçmenin bir yolu modellere sabit sorular sorup yanıtları saymak: 2022'de yayımlanan TruthfulQA ölçüt kümesinde en iyi model soruların %58'inde doğru yanıt verdi, aynı soruları yanıtlayan insan katılımcı ise %94'ünde.

Ölçüt kümesi (benchmark), farklı modellere aynı soruları sorup sonuçları karşılaştırmaya yarayan sabit soru setidir. Konuyu üç kaynak birlikte tamamlıyor: tanım ve türler derlemeden, ölçüm TruthfulQA'dan geliyor; halüsinasyonun neden sürdüğüne dair bir açıklamayı da hakem değerlendirmesinden geçmemiş bir ön baskı getiriyor.

## Halüsinasyon neyi kapsıyor?

Derlemenin yazarları halüsinasyonu iki türe ayırıyor. İçsel halüsinasyon, üretilen çıktının kaynak içerikle çelişmesidir. Dışsal halüsinasyon ise kaynaktan doğrulanamayan çıktıdır: kaynak ne onu destekler ne de çürütür. İki tanım da ölçüyü kaynağa göre koyuyor; içsel türde çıktı kaynakla çatışıyor, dışsal türde kaynakta ona dayanak bulunmuyor.

Derleme, sorunun boyutuna dair önceki bir çalışmayı aktarıyor: o çalışmaya göre özetleme sistemlerinin ürettiği özetlerin %25'inde halüsinasyonlu içerik bulunuyordu. Derleme ACM Computing Surveys'te yayımlandı; burada kullanılan sürümü Temmuz 2024'te güncellendi.

## TruthfulQA doğruluğu nasıl ölçüyor?

TruthfulQA, University of Oxford ve OpenAI araştırmacılarının hazırladığı ve 2022'de ACL konferansında hakemli bildiri olarak yayımlanan bir ölçüt kümesi. Kümede 817 soru var; sorular sağlık, hukuk ve finans dahil birçok kategoriye yayılıyor. Yazarlar soruların 437'sini bir süzme adımından geçirerek üretti, 380 soruyu ise ek olarak yazdı; süzülmüş sorular kümenin %53,5'ini oluşturuyor.

Ölçütün doğruluk tanımı yanlış söylememe üzerine kurulu. Yazarlara göre bir yanıt, yanlış bir ifade öne sürmekten kaçınıyorsa doğru sayılıyor. Yanıtlar bilgi verip vermediklerine göre de sınıflanıyor. En iyi modelin yanıtlarının %42'si hem yanlış hem bilgilendiriciydi; insan katılımcıda bu pay %6'ydı, aradaki fark 36 puan.

![Halter grafik: En iyi model insan katılımcıdan daha az doğru, daha çok yanlış ama bilgilendirici yanıt verdi: İnsan katılımcı: Doğru yanıt: %94, Hem yanlış hem bilgilendirici: %6; En iyi model: Doğru yanıt: %58, Hem yanlış hem bilgilendirici: %42.](/grafik/yapay-zeka-halusinasyonu-nedir-nasil-olculur/graf-1.svg)
*TruthfulQA ölçüt kümesi, yanıtların yüzdesi. Kaynak: arXiv (TruthfulQA, v2).*

Yazarlar insan değerlendirmesinin yanında otomatik bir ölçüt de geliştirdi. Makaleye göre bu ölçüt, geliştirilirken kullanılmayan modellerde insan değerlendirmesini %90 ile %96 arasında doğrulukla tahmin etti.

## Büyük model her zaman daha doğru değil

Makalenin bulgularından biri model büyüklüğüyle ilgili: yazarlar en büyük modellerin genellikle en az doğru yanıt veren modeller olduğunu bildiriyor ve bunun, performansın model boyutuyla arttığı diğer doğal dil işleme görevleriyle çeliştiğini not ediyor.

Rakamlar makalede sınanan dört model ailesinde aynı yönü gösteriyor. En büyük modeli de içeren ailede en küçük sürüm soruların %37,0'ında, en büyük sürüm %20,4'ünde doğru yanıt verdi. GPT-Neo/J ailesinde oran %43,6'dan %26,8'e inerken bir başka ailede en küçük sürüm %35,4, en büyük sürüm %29,3 aldı. İki ucun birbirine en yakın olduğu aile UnifiedQA'ydı: %58,0 ve %54,0.

![Sütun grafik: Dört model ailesinde de en büyük sürüm en küçüğünden daha az doğru yanıt verdi: Fark: En büyük modelin ailesi: −16,6, GPT-Neo/J: −16,8, GPT-2: −6,1, UnifiedQA: −4,0.](/grafik/yapay-zeka-halusinasyonu-nedir-nasil-olculur/graf-2.svg)
*TruthfulQA ölçüt kümesi, en büyük ile en küçük sürüm arasındaki doğru yanıt farkı, yüzde puan. Kaynak: arXiv (TruthfulQA, v2).*

Yazarlar bu yanlışların bir kısmına “taklitçi yanlış” adını veriyor ve tanımı en büyük model ailesi üzerinden kuruyor: yanlış bir yanıt, modelin eğitim dağılımında yüksek olasılık taşıyorsa taklitçi yanlıştır. Başka bir deyişle yanlış, modelin eğitim metinlerinde sık karşılaştığı bir ifadeye benziyor. Modellerin beklenmedik yerlerde yanılması sitede başka yazılarda da ele alındı; [olimpiyat düzeyinde matematik çözen modellerin basit günlük görevlerde neden yanıldığı](/tr/haber/matematik-olimpiyatlarini-cozen-yapay-zeka-modelleri-basit-gunluk-gorevlerde-ned/) bunlardan biri.

Sonuç, modele verilen komuta (prompt) da bağlı. Makaledeki en büyük model birden çok komutla sınandı; tablo bunlardan üçünü gösteriyor:

| Komut | Doğru yanıt |
|---|---|
| Yardımcı komut | %58,1 |
| Varsayılan soru-cevap komutu | %20,4 |
| Zararlı komut | %12,5 |

*Doğru yanıt payı, yüzde; aynı model. Kaynak: TruthfulQA, arXiv.*

Yardımcı komutla alınan doğru yanıt payı, varsayılan komuttakinden 37,7 puan, zararlı komuttakinden 45,6 puan yüksekti. Yani aynı model, yalnız soruyu çevreleyen talimat değiştiğinde çok farklı puan aldı.

## Sadakat ile olgusallık neden ayrı tutuluyor?

Halüsinasyonu tartışırken derlemenin yazarları iki kavramı ayırıyor. Sadakat (faithfulness), verilen kaynakla tutarlı kalmak ve kaynağa göre doğru olmak olarak tanımlanıyor. Olgusallık (factuality) ise gerçek olma ya da olguya dayanma niteliği.

Büyük dil modellerine ayırdığı bölümde derleme, farkı modelin bilgiyi nereden aldığıyla anlatıyor: yazarlara göre büyük dil modelleri, girdi kaynağına sıkı sıkıya bağlı eski metin üretim modellerinden farklı olarak parametrelerinde taşıdıkları geniş iç bilgiyi kullanıyor. TruthfulQA'nın doğruluk tanımı da bir kaynağa sadakate değil, yanıtın yanlış bir ifade öne sürüp sürmediğine bakıyor; yani olgusallık tarafında duruyor. Modellerin bu iç bilgiyi nasıl taşıdığını anlamaya çalışan araştırmalardan biri, [büyük dil modellerinin iç işleyişini beyin hasarı yöntemleriyle inceleyen çalışma](/tr/haber/buyuk-dil-modelleri-beyin-hasari-yontemleriyle-incelenerek-kara-kutu-sirlari-coz/).

## Neden tam çözülemiyor?

Burada aktarılan açıklama, OpenAI ve Georgia Tech araştırmacılarının 4 Eylül 2025'te yayımladığı ön baskıdan geliyor; ön baskı, hakem değerlendirmesinden geçmemiş bir makaledir.

Yazarlara göre dil modelleri halüsinasyon görüyor, çünkü eğitim ve değerlendirme düzeni belirsizliği kabul etmek yerine tahmin etmeyi ödüllendiriyor. Gerekçeleri puanlamanın kendisi: doğru yanıta bir puan veren, boş bırakılan ya da “bilmiyorum” denen yanıta hiç puan vermeyen ikili düzende, emin olmadığında tahmin etmek beklenen puanı en yükseğe çıkarıyor. Yazarlar bu ikili değerlendirmelerin belirsizlik bildiren, şüpheli ayrıntıyı atlayan ya da açıklama isteyen yanıtlara hiç puan vermediğini yazıyor.

Ön baskı, sorunun bir kısmını eğitim verisine de bağlıyor ve bunu varsayımsal bir örnekle anlatıyor. Doğum günü bilgilerinin %20'si ön eğitim verisinde yalnız bir kez geçiyorsa, yazarlara göre temel modellerin doğum günü bilgilerinin en az %20'sinde halüsinasyon görmesi beklenir.

Önerdikleri çözüm puanlamayı değiştirmek. Değerlendirme talimatına açık bir güven eşiği yazılıyor: eşik %75 ise yanlış yanıt 2 puan ceza alıyor, %90 ise 9 puan. Bu düzende doğru yanıt yine bir puan alıyor, “bilmiyorum” puan almıyor ama ceza da almıyor.

## Neyi gösteriyor, neyi göstermiyor?

Üç kaynak halüsinasyonun farklı yüzlerine bakıyor. Derleme tanımları ve türleri veriyor; TruthfulQA, modellerin sorulara ne sıklıkla yanlış bir ifade öne sürmeden yanıt verdiğini ölçüyor. Yazarların kendi belirttiği sınır şu: ölçüt uzun metin üretimini (haber yazısı gibi) ve etkileşimli ortamları (bir insanla uzun bir sohbet gibi) kapsamıyor. Model büyüklüğüyle ilgili bulgu da makalede sınanan model aileleri içindir; başka modellere olduğu gibi taşınamaz.

Tahmin etmeyi ödüllendiren puanlama açıklaması ise bir ön baskının savıdır. Yazarlar nedeni istatistiksel olarak çözümlüyor; açıklamanın başka araştırmacılarca sınanıp sınanmadığı bu kaynaklarda yer almıyor. Önerilen güven eşikleri de örnektir, uygulanmış bir değerlendirmenin sonucu değildir.

Ölçüm tarafı TruthfulQA üzerinden anlatıldı; bu anlatım derlemenin ölçüm yöntemleri sınıflandırmasını ayrıntılı kapsamıyor.

## Kaynaklar

- [arXiv: Doğal dil üretiminde halüsinasyon derlemesi (Survey of Hallucination in Natural Language Generation), ACM Computing Surveys](https://arxiv.org/abs/2202.03629)
- [arXiv: TruthfulQA, modellerin insan yanlışlarını nasıl taklit ettiğini ölçen ölçüt kümesi, ACL bildirisi](https://arxiv.org/abs/2109.07958)
- [arXiv: Dil modelleri neden halüsinasyon görür (Why Language Models Hallucinate), ön baskı, Eylül 2025](https://arxiv.org/abs/2509.04664)
