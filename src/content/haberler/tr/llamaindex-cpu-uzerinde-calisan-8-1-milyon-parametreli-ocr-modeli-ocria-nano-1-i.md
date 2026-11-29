---
lang: tr
title: "LlamaIndex, CPU üzerinde çalışan 8,1 milyon parametreli OCR modeli OCRia-nano-1'i duyurdu"
description: "LlamaIndex, grafik işlemciye ihtiyaç duymadan işlemci üzerinde çalışan ve belgeleri işleyebilen yeni OCR modelini kullanıma sundu."
category: teknoloji
date: 2026-11-29T05:50:48.451Z
esId: "llamaindex-launches-ocria-nano-1-an-8-1m-parameter-ocr-model-running-on-cpus"
bolge: "Küresel"
perspektif: "Bu model, pahalı donanım maliyetlerini ortadan kaldırarak büyük belge arşivlerinin sıradan bilgisayarlarda ve tarayıcılarda hızla taranmasını sağlıyor."
why_matters: "Bu model, yapay zekâ tabanlı belge işleme teknolojilerini pahalı donanım gereksinimlerinden arındırarak herkes için erişilebilir kılıyor."
key_points:
  - "8,1 milyon parametre ile sadece CPU üzerinde çalışıyor."
  - "ParseBench-2 testinde 59,2 puan elde etti."
  - "Ticari kullanım yıllık 2 milyon dolar gelir ve fonlama sınırına tabi."
rakamlar:
  - etiket: "Model parametresi"
    deger: "8,1 milyon"
  - etiket: "İşlem süresi"
    deger: "426 ms"
  - etiket: "ParseBench-2 puanı"
    deger: "59,2"
kaynakIzi: "v1.is7KaFZkgEQ2PBMd.jq1vMcvhxjv91S3SEQl7LXJ5k0808Uhlk19bK9zKy3y0MKlkjy5ChBb4KNVZ/kNjQVOv463GAEy88oBkSLFlYVKe9F21MvEgcu84PensTMXqKsP0LmG7LNKjtwWvX8vaC/hVUOUx83h6wTD+uiKrC/uFT4kCbC2iT+851D3JD+2AZBw="
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/11/28/lamaindex-ocria-nano-1-cpu-document-parser/"
haberDegeri: 75
featured: false
breaking: false
draft: false
---

LlamaIndex, büyük belge arşivlerini ucuz ve hızlı bir şekilde işleyebilmek amacıyla geliştirdiği OCRia-nano-1 adlı yeni optik karakter tanıma modelini duyurdu. 8,1 milyon parametreye sahip olan bu hafif sistem, herhangi bir grafik işlemciye (GPU) ihtiyaç duymadan Linux, macOS veya Windows tabanlı herhangi bir işlemci (CPU) üzerinde çalışabiliyor. Model, şirketin açık kaynaklı yerel ayrıştırıcısı LiteParse içinde yer alıyor ve web tarayıcılarında WebAssembly aracılığıyla da çalışabiliyor.

Yapılan testlere göre model, tek bir çekirdek üzerinde sayfa başına ortalama 426 milisaniyede işlem yapabiliyor ve ParseBench-2 testinde 59,2 puan alarak benzer sistemleri geride bırakıyor. Tablo biçimlendirme ve sayfa düzenini yeniden oluşturma konularında öne çıkan sistem, belgeleri Markdown veya JSON formatına dönüştürebiliyor.

Modelin teknik yapısı, tek bir ağ yerine yedi farklı uzman modelin zincirleme çalışmasından oluşuyor. Bunlar arasında metin satırlarını bulan hat dedektörü, dil yönlendiricisi ve çeşitli dilleri tanıyan tanıyıcılar bulunuyor. 6 katmanlı bir transformatör mimarisine sahip olan LayoutNet bileşeni ise tablo ve blok ilişkilerini tahmin ediyor.

LlamaIndex, modelin ağırlıklarını Hugging Face üzerinden açık erişime açtı. Araştırma ve kişisel kullanım için tamamen ücretsiz olan model, ticari kullanımda ise yıllık 2 milyon doların altında geliri ve fonlaması olan kuruluşlar için ücretsiz sunuluyor. Ancak LlamaParse veya LlamaCloud ile rekabet eden ürünler için özel lisans gerekiyor.
