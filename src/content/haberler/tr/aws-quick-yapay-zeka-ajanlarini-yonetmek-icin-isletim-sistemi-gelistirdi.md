---
lang: tr
title: "AWS Quick, yapay zekâ ajanlarını yönetmek için işletim sistemi geliştirdi"
description: "Yapay zekâ ajanlarının kesintisiz ve kararlı çalışmasını sağlayan yeni bir işletim sistemi katmanı geliştirildi."
category: yapay-zeka
date: 2026-12-07T19:50:54.691Z
esId: "aws-quick-introduces-an-operating-system-for-managing-ai-agents"
bolge: "Küresel"
perspektif: "Yapay zekâ ajanları, uzun süreli ve karmaşık işleri tıpkı bir bilgisayar programı gibi güvenilir şekilde yönetebiliyor."
why_matters: "Yapay zekâ ajanlarının uzun süreli ve karmaşık görevleri, kullanıcı müdahalesi olmadan kesintisiz bir şekilde yönetebilmesine olanak tanıyor."
key_points:
  - "Ajanlar için işletim sistemi katmanı geliştirildi"
  - "DRACO testinde 82,2 puan alındı"
  - "Teknoloji açık kaynak olarak paylaşıldı"
rakamlar:
  - etiket: "DRACO puanı"
    deger: "82,2"
kaynakIzi: "v1.86hnZXSnxiYYgqan.05Bb5KS/5gFKM0n6LCQW6ERqG2J8OxQEzk2ih5t2bSCNRwZcgLGgZXWb/sKJ9q6JG8aPCyL8t9dh8S9m1262vIF09GBmYjCqhQU4gryz/gHfF8QkZHKw7UcgpGnXiV+iK7WGLhWSp43jNa7xbVr+0SCTDeKxROX68XxeX7Qsfw3H9WDCjOxo8SN+XvbtgttrCmyMTKy/U/77uvVEtRY1hQ=="
kaynaklar:
  - ad: "AWS Machine Learning Blog"
    url: "https://aws.amazon.com/blogs/machine-learning/agentic-os-how-aws-quick-runs-and-coordinates-agents/"
haberDegeri: 57
featured: false
breaking: false
draft: false
---

Yapay zekâ ajanları, karmaşık görevleri yerine getirmek için giderek daha fazla kullanılıyor. Ancak bu ajanların bilgisayar programları gibi kararlı ve sürekli çalışması büyük bir zorluktu. AWS Quick, bu sorunu çözmek için "ajan işletim sistemi" (agentic OS) adını verdiği yeni bir katman geliştirdi. Bu sistem, tıpkı geleneksel işletim sistemlerinin bilgisayardaki programları yönetmesi gibi, yapay zekâ ajanlarının görevlerini, çalışma süreçlerini ve birbirleriyle olan iletişimlerini düzenliyor.

Ajanlar uzun süre çalışabiliyor ve bu süreçte süreklilik sağlanıyor. Kullanıcı bilgisayarını kapatsa bile, arka planda çalışan bir ajan işine devam edebiliyor. Eğer bir ajan bir işlem sırasında hata verirse veya takılırsa, bu durum diğer ajanları etkilemiyor. Sistem, "koordinatör" adı verilen deterministik bir yapı sayesinde, hangi ajanın hangi görevi üstleneceğine karar veriyor ve kaynakları verimli bir şekilde dağıtıyor.

Sistemin yeteneklerini göstermek için geliştirilen "derin araştırma" (deep research) özelliği, karmaşık soruları parçalara bölerek paralel araştırmalar yapabiliyor. Bu yeni yapı üzerinde test edilen sistem, DRACO adlı halka açık derin araştırma kıyaslama testinde 82,2 puan alarak lider konuma yerleşti.

Daha önce bu tür ajan sistemleri genellikle bağımsız ve birbirinden kopuk çalışıyordu. Yeni işletim sistemi yaklaşımı, ajanların birbiriyle konuşmasını, görevleri devretmesini ve kullanıcıdan onay beklerken diğer işlerin aksamamasını sağlıyor. Bu teknoloji, açık kaynak olarak "Strands Agents and AI Functions" kapsamında paylaşıldı. Böylece geliştiriciler, kendi ajanlarını bu işletim sistemi üzerinde çalıştırarak daha güvenilir ve kesintisiz yapay zekâ uygulamaları oluşturabilecek.
