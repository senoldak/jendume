---
lang: tr
title: "Allen Institute yeni Olmo modelini Google Cloud altyapısıyla geliştiriyor"
description: "Allen Institute for AI, şeffaflığı ön planda tutan yeni açık kaynaklı dil modelini Google Cloud iş birliğiyle eğitiyor."
category: yapay-zeka
date: 2026-12-10T19:50:54.121Z
esId: "allen-institute-develops-new-olmo-model-using-google-cloud"
bolge: "Küresel"
perspektif: "Bu gelişme, yapay zekâ modellerinin nasıl inşa edildiğini şeffaf kılarak araştırmacıların hataları tespit etmesine ve daha verimli modeller geliştirmesine olanak tanıyor."
why_matters: "Açık kaynaklı modellerin şeffaf geliştirilmesi, yapay zekâ teknolojilerinin daha güvenilir ve denetlenebilir olmasını sağlıyor."
key_points:
  - "72,6 milyar toplam parametre"
  - "14 trilyon token ile eğitim"
  - "Eğitimde %70 daha az hesaplama gücü"
rakamlar:
  - etiket: "Parametre sayısı"
    deger: "72,6 milyar"
  - etiket: "Eğitim süresi"
    deger: "17,8 gün"
  - etiket: "İşlenen veri"
    deger: "14 trilyon token"
  - etiket: "İşlem gücü tasarrufu"
    deger: "%70"
kaynakIzi: "v1.S3BWPNMcFEduWm27.2VqjK8sn42uAX/tFfJEnGrmF9RX43zQJrr/T14MO9oY3xEcmqEnJNnaM30J9K2inmUjJhn4UVvL0z4DUs9ouyT0sxcCTEm0K2KRBd3s8YmxcFlI+4wx+nrJxM0bsr2ZV1dXNLsT7DsOQ/3ynsfZkCainA9PVKiqdT8++yf5XVZJ7IPAvrP9HJ0J0gCZj4PUjHuXnhrbUujX4DAkndqRS7etk9JLwaVzJzPcBLOvA/dYGUX/meZpguzCxd1gWcZgifnb7/4y5j1S2uRhVYGJaARlhyVr5uc8="
kaynaklar:
  - ad: "Hugging Face Blog"
    url: "https://huggingface.co/blog/allenai/google-cloud-neurips"
karmaKaynak: true
kaynakAdlari:
  - ad: "Unite.AI"
    url: "https://www.unite.ai/ai2-previews-next-olmo-model-trained-on-google-cloud-tpus/"
haberDegeri: 63
featured: false
breaking: false
draft: false
---

Allen Institute for AI (Ai2), açık kaynaklı dil modeli serisi Olmo'nun yeni sürümü için hazırlıklarını sürdürüyor. Google Cloud ile yapılan iş birliği kapsamında geliştirilen bu yeni model, yapay zekâ dünyasında şeffaflığı ve verimliliği artırmayı hedefliyor. Model, 3.072 adet Cloud TPU v4 çipi kullanılarak 17,8 günde eğitildi ve bu süreçte 14 trilyon token işlendi.

Bu gelişme, açık kaynaklı yapay zekâ modellerinin geliştirilme süreçlerinin daha erişilebilir ve anlaşılabilir kılınması açısından kritik öneme sahip. Ai2, modelin ağırlıklarını, eğitim verilerini ve kodlarını paylaşarak araştırmacıların modelin nasıl inşa edildiğini incelemesine olanak tanıyor. Bu şeffaflık, kapalı sistemlerde gizli kalan hataların tespit edilmesini ve düzeltilmesini sağlıyor. Teknik açıdan bakıldığında model, 72,6 milyar toplam parametreye sahip bir uzmanlar karışımı mimarisi kullanıyor.

Ancak her bir token için yalnızca 4,1 milyar parametre aktif hale geliyor. Bu yapı, modelin daha az hesaplama gücüyle daha yüksek performans sergilemesine imkân tanıyor. İlk değerlendirmeler, yeni modelin önceki sürümlerden çok daha verimli olduğunu ve eğitim sırasında yaklaşık %70 daha az işlem gücü tükettiğini gösteriyor. Modelin eğitimi, Ai2'nin araştırma uzmanlığı ile Google Cloud'un donanım altyapısının birleşimiyle gerçekleşti.

Eğitim süreci boyunca, donanım ve yazılım yığınının uyumlu çalışması için JAX ve MaxText gibi teknolojilerden yararlanıldı. Şu anda modelin eğitim sonrası süreçleri devam ediyor ve tam sürümün 2027'nin başlarında kullanıma sunulması hedefleniyor. Bu çalışma, büyük ölçekli yapay zekâ modellerinin daha verimli ve şeffaf bir şekilde nasıl eğitilebileceğine dair önemli bir örnek teşkil ediyor.
