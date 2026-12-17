---
lang: tr
title: "Anthropic ve Arm endüstriyel cihazlar için yapay zekâ standardı geliştiriyor"
description: "Anthropic ve Arm, yapay zekâ ajanlarının farklı üreticilere ait sensör ve robotlarla ortak bir dilde iletişim kurmasını sağlayan standardı genişletiyor."
category: teknoloji
date: 2026-12-17T05:50:49.604Z
esId: "anthropic-and-arm-expand-ai-standard-for-industrial-hardware"
bolge: "Küresel"
perspektif: "Bu standart, yapay zekâ ajanlarının farklı marka cihazlarla ortak bir arayüz üzerinden çalışmasını sağlayarak endüstriyel otomasyonu daha erişilebilir ve yönetilebilir hâle getiriyor."
why_matters: "Bu gelişme, yapay zekâ ajanlarının endüstriyel donanımlarla standart bir arayüz üzerinden güvenli bir şekilde iletişim kurabilmesinin önünü açıyor."
key_points:
  - "Anthropic ve Arm, Model Hardware Standard projesini genişletiyor"
  - "Standart, yapay zekâ ajanlarını farklı üreticilerin robot ve sensörlerine bağlıyor"
  - "Proje hâlâ araştırma ön izlemesi aşamasında"
kaynakIzi: "v1.aFfdagCTVn0tkb8k.lSGMOElAncP2wwDq2auWu+w+Rbz7mjNi4Fjmjb7FWcJfM8ZXRHAlHC+yslbbwYHMwvajrUvhbrL7r48qhk0ZZkS5WSrhzbbDAenE1LfOUYPKXnmJZuNXq86xkZh6eTDpj8u1mvevEEVeHopQ11RGWbdVOGJS0ZoQvzjkxmQ8Qg=="
kaynakAdlari:
  - ad: "Teknoblog"
    url: "https://www.teknoblog.com/anthropic-ve-arm-model-hardware-standard-i-genisletiyor/"
haberDegeri: 66
featured: false
breaking: false
draft: false
---

Anthropic ve Arm, yapay zekâ ajanlarının çeşitli üreticilerden gelen sensör, kamera ve robot gibi donanımlarla tek bir arayüz üzerinden etkileşime girmesini sağlamak amacıyla iş birliği yapıyor. İki şirket, HHMI Janelia Araştırma Kampüsü ile birlikte oluşturdukları Model Hardware Standard (MHS) projesini, tek bir deney düzeneğinden çıkarıp ağ üzerindeki cihaz gruplarını kapsayacak şekilde büyüttü. Bu çalışma, Claude modeline yeni bir özellik eklendiği anlamına gelmiyor; standart hâlâ araştırma ön izlemesi aşamasında ve gelecekte açık kaynak olarak sunulması planlanıyor.

Üretim hatlarında farklı markalara ait cihazları aynı yazılım altyapısıyla çalıştırmak, genellikle cihazların bağlantı yöntemlerindeki farklılıklar nedeniyle zorluk yaratıyor. MHS, her bir cihazın sunduğu işlevleri ortak bir formatta tanımlayarak geliştiricilerin bu teknik uyumsuzluklarla uğraşmasını azaltmayı amaçlıyor. Ajanlar, ekipmanların hangi işlemleri gerçekleştirebildiğini algılayabiliyor ve yetkileri dahilinde bu işlemleri talep edebiliyor. Örneğin, bir kamera bir parçanın görüntüsünü işlediğinde, ajan bu veriyi kullanarak aynı hattaki başka bir cihazdan izinli bir işlem başlatabiliyor.

Projenin kökleri araştırma laboratuvarlarına dayanıyor. Anthropic, Janelia ile yürüttüğü çalışmanın ilk ön izlemesini 27 Ağustos tarihinde paylaşmıştı. O dönemde odak noktası, laboratuvar cihazlarının aynı iş akışında birleştirilmesiydi. Son açıklamalar ise Arm'ın ağ teknolojileri konusundaki katkılarını ve standardın endüstriyel ekipmanlara uyarlanma sürecini detaylandırıyor. Arm'ın Device Connect katkısı, cihazların işlevlerinin tanımlanmasını, ağ üzerinde keşfedilmesini ve erişim izinlerinin yönetilmesini mümkün kılıyor.

Güvenlik ve yetkilendirme süreçleri bu yapının temelini oluşturuyor. Bir sıcaklık sensöründen veri okumak ile bir robotun hareket etmesini sağlamak farklı güvenlik seviyeleri gerektiriyor. Ekipman sahipleri, hangi ajanın sisteme bağlanabileceğini ve hangi komutları çalıştırabileceğini denetleyebiliyor. Donanım ise kendi güvenlik sınırlarını korumaya devam ediyor. Arm'ın geliştirdiği bu yapı, sınırlı işlem gücüne sahip sensörlerin araya ek bir bilgisayar koymadan veri iletmesine de olanak tanıyor.

Farklı şirketler bu standardı benimsemek için çeşitli adımlar atıyor. Arm, AWS'nin Strands Agents araç takımına MHS desteği eklendiğini belirtiyor. Universal Robots bir gösterim yaptı ve PolyScope X yazılımında ajan kontrolünü bir seçenek olarak sunmayı hedefliyor. NXP entegrasyon süreçlerini araştırırken, Oracle da araştırma ön izlemesine dahil oldu. Tesislerde kullanım kararı alınırken cihaz ve yazılım desteğinin yanı sıra, sağlayıcıların takvimleri ve tesisin güvenlik politikalarının ayrı ayrı değerlendirilmesi gerekiyor.
