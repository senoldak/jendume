---
lang: tr
title: "Pinecone, PostgreSQL için açık kaynaklı vektör arama eklentisini duyurdu"
description: "Pinecone, PostgreSQL veritabanlarında vektör aramayı doğrudan mümkün kılan yeni bir açık kaynaklı eklenti olan pg_pinecone'u kullanıma sundu."
category: teknoloji
date: 2026-11-29T09:50:53.109Z
esId: "pinecone-releases-open-source-vector-search-extension-for-postgresql"
bolge: "Küresel"
perspektif: "pg_pinecone, yapay zekâ uygulamalarının veritabanı altyapısını basitleştirerek geliştiricilerin yerel PostgreSQL veritabanları üzerinde vektör araması yapabilmesini sağlıyor."
why_matters: "Eklenti, PostgreSQL üzerinde Pinecone hesabı gerektirmeyen, yerel ve hızlı bir vektör arama motoru sunuyor."
key_points:
  - "Harici hesap gerektirmeyen PostgreSQL entegrasyonu"
  - "Arama sırasında filtreleme ile artan performans"
  - "Apache 2.0 lisansı ile açık kaynaklı erişim"
rakamlar:
  - etiket: "İndeks boyutu"
    deger: "136 MB"
  - etiket: "Yanıt süresi"
    deger: "12,3 ms"
  - etiket: "Test veri seti"
    deger: "1 milyon vektör"
kaynakIzi: "v1.BFa4SVjXL9lKrpZF.cjjE4RflTx6ClWq9h5KETDBqXqFhNVRiXpKHvOc8/U5YnUlti3MCYLlmicZJFQY9fQDuBkD5Po0fQnY2Pa0Kwe+MZbQxygKuZ0u9PVsqcJwvBQHr7d2A1VIidevfCWrIJ0jpqoow1KFgsYpYhKpqCgEb2E5PPFc58JYRsgf1ONG3DdO5BGSnzLkDMAobj9mwTFZ+jMeRYHU3I0L4B1o5fFXnXpgnSg0NoywYK1psHB9CCfMvic64Guq3om2x8Yux+cCxlRWUF4TAPOynYg=="
kaynakAdlari:
  - ad: "InfoQ"
    url: "https://www.infoq.com/news/2026/11/pinecone-postgresql-vector/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering"
haberDegeri: 78
featured: false
breaking: false
draft: false
---

Pinecone, PostgreSQL veritabanları için `pg_pinecone` adını verdiği yeni bir açık kaynaklı eklenti geliştirdi. Bu araç, geliştiricilerin mevcut PostgreSQL veritabanları üzerinde, herhangi bir harici Pinecone hesabı gerektirmeden vektör araması yapabilmelerini sağlıyor. Yapay zekâ uygulamalarının temelini oluşturan vektör veritabanları, verilerin hızlı ve anlamlı bir şekilde sorgulanmasını sağlıyor. Mevcut çözümler genellikle arama yaptıktan sonra filtreleme uyguladığı için performans kaybına neden olabiliyordu. Bu yeni eklenti, filtrelemeyi arama sürecinin içine entegre ederek daha verimli ve hızlı sonuçlar alınmasını hedefliyor.

Geliştiriciler, `pg_pinecone` ile verilerini başka bir platforma taşımadan veya karmaşık altyapı değişiklikleri yapmadan vektör arama yeteneklerini mevcut sistemlerine ekleyebiliyor. Proje, Apache 2.0 lisansı ile GitHub üzerinden erişime açıldı. Pinecone, bu eklentiyle geliştiricilere PostgreSQL üzerinde vektör arama esnekliği sunuyor. TensorChord'un VectorChord eklentisi ve Tiger Data'nın pg_vectorsearch çözümü de PostgreSQL için vektör arama performansını artırmayı hedefliyor.

Teknik testlerde, 1 milyon vektör içeren bir veri setinde, geleneksel yöntemlere kıyasla çok daha küçük bir indeks boyutu ve yüksek performanslı yanıt süreleri elde edildiği belirtiliyor. Eklenti, mevcut `pgvector` sütunlarıyla uyumlu çalışıyor ve arama işlemlerini yerel veritabanı içinde gerçekleştiriyor. Bu yaklaşım, özellikle büyük ölçekli ve seçici sorguların yapıldığı yapay zekâ projelerinde gecikme sürelerini azaltmayı ve sistem verimliliğini artırmayı hedefliyor.
