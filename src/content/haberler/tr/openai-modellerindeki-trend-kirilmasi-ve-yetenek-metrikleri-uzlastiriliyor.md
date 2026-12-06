---
lang: tr
title: "OpenAI modellerindeki trend kırılması ve yetenek metrikleri uzlaştırılıyor"
description: "OpenAI model perplexity verilerindeki trend kırılması ile ECI ve MCI gibi yetenek metrikleri arasındaki uyumsuzluğun nedeni açıklandı."
category: bilim
date: 2026-12-06T03:50:53.854Z
esId: "openai-perplexity-trend-break-and-capability-metrics-reconciled"
bolge: "Küresel"
perspektif: "Yapay zekâ modellerinin gelişimini ölçmek için kullanılan metriklerin neden farklı sonuçlar verdiğini anlamak, gelecekteki yetenek artışlarını doğru öngörmeyi sağlıyor."
why_matters: "Farklı yapay zekâ değerlendirme metriklerinin neden farklı sonuçlar verdiğini anlamak, yapay zekâ modellerinin gerçek kapasitesini doğru ölçmeye imkân tanıyor."
key_points:
  - "OpenAI perplexity verilerinde trend kırılması gözlenirken ECI ve MCI metriklerinde görülmüyor"
  - "Model yetenekleri token içi güç ve token arası güç olarak ikiye ayrılıyor"
  - "Basit model her 0,05 log-ppl düşüşü için 10 ECI puanı kazanç öngörüyor"
rakamlar:
  - etiket: "ECI puanı kazancı"
    deger: "10 puan"
  - etiket: "Log-ppl düşüşü"
    deger: "0,05"
  - etiket: "Token artışı"
    deger: "4,2 kat"
kaynakIzi: "v1.GFlST2CjYywohtLR.fszeaE8dzVtX2r6fy9VHO4rNgiHvaGncr6z2vDkvrVgQHNfiFQ1rrG13cgf6aYfsqCVskV9tSGXMLRVyyYd4R3OPKHSyNga5MWvJjBT5pJr23y5a6Szvh0xb7EKOHnebDO7lnCKLfWmkTkVV6qtgU5xu7m7XCqA1xOz4VFg="
kaynaklar:
  - ad: "METR"
    url: "https://metr.org/notes/2026-12-05-possible-explanation-for-trend-break-discrepancies/"
haberDegeri: 54
featured: false
breaking: false
draft: false
---

Yapay zekâ araştırmalarında modellerin gelişimini izlemek için kullanılan farklı metriklerin bazen birbirleriyle çelişmesi araştırmacıları düşündürüyor. OpenAI modellerinin temel log-perplexity verilerinde belirgin bir trend kırılması görülürken, ECI ve MCI gibi genel yetenek ölçütlerinde aynı dönemde benzer bir kırılma göze çarpmıyor. Bu durum, yapay zekâ AR-GE çalışmalarındaki hızlanmayı ölçmeyi zorlaştırıyor.

Araştırmacılar bu uyumsuzluğu açıklamak için model yeteneklerini iki eksene ayırıyor: Token başına yapılan hesaplama kalitesini gösteren eksen ve birden fazla tokeni görevleri tamamlamak için etkin kullanma becerisini gösteren eksen. OpenAI modellerinin zaman içinde bu iki faktörün dengesinde farklılık gösterdiği belirtiliyor. Analize göre, model yeteneklerini tahmin eden basit bir model, taban log-perplexity değerindeki her 0,05'lik düşüş veya tipik çıktı tokenlerindeki her 4,2 kat artış için 10 ECI puanı kazanç öngörüyor. Bu basit modelin ECI sonuçlarını tatmin edici düzeyde yakalayabildiği görülüyor.

Çalışma sırasında rakip geliştiricilerin modelleri de benzer bir metodolojiyle incelendi ve benzer kayıp metriklerinin OpenAI gibi keskin bir trend kırılması göstermediği, trendlerin daha istikrarlı bir seyir izlediği tespit edildi. Sonuç olarak, temel log-perplexity ile tam olarak yakalanamayan çoklu çıktı tokenlerini etkin kullanma becerisindeki gelişmelerin, ajans yetenek metriklerindeki istikrarlı ilerlemeyi açıklayabileceği ifade ediliyor. Ancak bu çalışmanın hızlı bir şekilde yapıldığı ve gelecekte farklı açıklamaların da ortaya çıkabileceği vurgulanıyor.
