---
lang: tr
title: "Grafana Labs sistem gözlemi ve ajan denetimi için açık modellerini yayımladı"
description: "Grafana Labs, sistem verilerini analiz eden ve yapay zekâ ajanlarının görev başarısını denetleyen iki yeni açık ağırlıklı model ailesini kullanıma sundu."
category: teknoloji
date: 2026-12-10T19:50:54.121Z
esId: "grafana-labs-releases-open-weight-models-for-system-observability"
bolge: "Küresel"
perspektif: "Bu modeller, kurumların verilerini dışarıya çıkarmadan yapay zekâ ajanlarını denetlemelerini ve sistem hatalarını daha hızlı çözmelerini sağlayarak güvenliği ve operasyonel verimliliği artırıyor."
why_matters: "Bu modeller, kurumların verilerini dışarıya çıkarmadan yapay zekâ ajanlarını denetlemelerini ve sistem hatalarını daha hızlı çözmelerini sağlayarak güvenliği ve operasyonel verimliliği artırıyor."
key_points:
  - "O11y-1 Flash, 64 görevden 52'sini başarıyla tamamladı"
  - "Gavel-1, iç testlerde 100 üzerinden 88 puan aldı"
  - "Gavel-1, değerlendirme süresini 4,5 saniyeden 1,1 saniyeye indirdi"
rakamlar:
  - etiket: "O11y-1 başarı oranı"
    deger: "52/64"
  - etiket: "Gavel-1 test puanı"
    deger: "88/100"
  - etiket: "Değerlendirme süresi"
    deger: "1,1 saniye"
kaynakIzi: "v1.KLqCyD0CGa4i2yLE.lvO/2/PQloEBvlM/tJaSUhl/G31D4ti2+yAGWNTg4LTrz3TveS7AaNlGEPU1325yybr5lhUzT4zzqQ1kosO01kBzCnzJsfq2lEieshZNr3KActruCvQVtrJKS7isJRmUbH2JiXZ11bFvVYb27eA7ZpEO0HFKyPgFXHN1"
kaynakAdlari:
  - ad: "Unite.AI"
    url: "https://www.unite.ai/grafana-open-weight-observability-agent-evaluation-models/"
haberDegeri: 57
featured: false
breaking: false
draft: false
---

Grafana Labs, sistemlerin çalışma verilerini analiz etmek ve yapay zekâ ajanlarının görevlerini doğru yapıp yapmadığını denetlemek için geliştirilen iki yeni açık ağırlıklı model ailesini kullanıma sundu. O11y-1 Flash ve Gavel-1 olarak adlandırılan bu modeller, kurumların verilerini dışarıya göndermeden kendi altyapıları üzerinde çalıştırmalarına olanak tanıyor. Kurumlar, bu modelleri kendi altyapılarında çalıştırarak hassas operasyonel verilerinin gizliliğini koruyor.

O11y-1 Flash modeli, sistem günlüklerini, metriklerini ve izleme verilerini sorgulamak üzere tasarlandı. Qwen3.8-27B modelinin özelleştirilmiş bir versiyonu olan bu araç, 11.976 örnekten oluşan bir veri setiyle eğitildi ve Apache 2.0 lisansıyla sunuluyor. Ekipler, bu modeli açık kaynaklı Grafana MCP sunucusu aracılığıyla kendi araçlarına ve veri kaynaklarına bağlayabiliyor. Model, yapılan testlerde 64 görevden 52'sini başarıyla tamamlayarak önceki sürümlere göre daha tutarlı sonuçlar verdiğini gösterdi.

Diğer taraftan Gavel-1, yapay zekâ ajanlarının gerçekleştirdiği işlemlerin doğruluğunu kontrol eden bir denetçi görevi görüyor. Bir ajanın bir görevi tamamladığını iddia etmesi ile sistemin gerçek durumu arasındaki uyumsuzlukları tespit edebilen bu model, Gavel-1 Flash ve Gavel-1 Nano gibi daha küçük versiyonlarla da destekleniyor. Şirketin iç testlerinde Gavel-1, 100 üzerinden 88 puan alarak önceki modelin 66 puanlık performansını geride bıraktı. Ayrıca değerlendirme süresi, 4,5 saniyeden 1,1 saniyeye indi.

Bu modellerin en önemli özelliği, yapay zekâ ajanlarının performansını değerlendirme sürecini, verilerin işlendiği süreçten ayırmasıdır. Ekipler, düşük güvenilirlikli sonuçları insan denetimine yönlendirerek modelin hata yapma payını minimize edebiliyor. Kendi altyapısında çalışabilen bu araçlar, karmaşık sistemlerde yapay zekânın güvenilirliğini artırıyor ve operasyonel hataların azaltılmasına yardımcı oluyor. Bu yerel dağıtım yeteneği, ekiplerin verilerini kendi ortamlarında tutarak üretim süreçlerine geçmeden önce karşılaştırmalı analiz yapmalarına olanak tanıyor.
