---
lang: tr
title: "Google MedGemma 2 modelleri internete bağlanmadan çalışabiliyor"
description: "Google'ın yeni tıp odaklı yapay zekâ modelleri MedGemma 2, gizliliğe önem veren kullanıcılar için internet bağlantısına ihtiyaç duymadan yerel cihazlarda çalışabiliyor."
category: teknoloji
date: 2026-12-08T07:50:53.510Z
esId: "google-medgemma-2-models-enable-offline-medical-record-management"
bolge: "Küresel"
perspektif: "Hassas sağlık verilerinin bulut sunucularına yüklenme zorunluluğunu ortadan kaldıran bu çevrim dışı yapay zekâ uygulamaları, kişisel gizliliği korurken sağlık kayıtlarının yönetimini kolaylaştırıyor."
why_matters: "Hassas sağlık verilerinin buluta gönderilmeden yerel cihazlarda işlenmesini sağlayan bu modeller, kişisel gizliliği koruyarak yapay zekânın tıbbi alanda güvenli kullanımına yeni bir yaklaşım getiriyor."
key_points:
  - "MedGemma 2, 4B ve 26B olmak üzere iki farklı model seçeneğiyle sunuluyor."
  - "Modeller 128.000 token bağlam uzunluğunu destekliyor."
  - "KinDesk uygulaması tıbbi kayıtları internet bağlantısı olmadan yerel olarak yönetiyor."
rakamlar:
  - etiket: "Bağlam uzunluğu"
    deger: "128.000 token"
  - etiket: "Model parametresi"
    deger: "26 milyar"
kaynakIzi: "v1.KTjtANbhyN1YVQQT.tQuBrNbJsKrzPx538H9LVtHG3bfxeeSgBAQQm2v3eS7SZv8BH9ts6J9F3Sl63K9zz2gBMcwXGMQg3YmnVRHBurdKeiC3ZGNdceVXeAngT6cahs9ID/0VXbm83x/4aEBfthsi519oq1WnjKYBLyjj56hWTZoyN0mFuEP+KN7aYMwE80v/MZlP3ZJ+2VOu+xnUWecgNuJZCJiRERzCtQF+cNJLtmhj7vk="
kaynakAdlari:
  - ad: "Tom's Guide"
    url: "https://www.tomsguide.com/ai/forget-uploading-your-medical-records-to-chatgpt-googles-new-ai-can-run-entirely-offline"
haberDegeri: 72
featured: false
breaking: false
draft: false
---

Google, tıp alanına odaklanan yeni yapay zekâ modelleri MedGemma 2'yi duyurmasının ardından geliştiricilere yönelik yeni bir çevrim dışı uygulama rehberi sundu. Geliştirici Ashutosh Shrivastava tarafından hazırlanan KinDesk adlı uygulama, sağlık verilerini buluta göndermeden tamamen yerel cihazlarda yönetmeye imkân tanıyor. Bu uygulama, tıbbi kayıtlarını ChatGPT veya Claude gibi bulut tabanlı sistemlere yüklemek istemeyen kullanıcılar tarafından kullanılabiliyor.

Gemma 2 altyapısıyla geliştirilen MedGemma 2, iki farklı boyutta kullanıcı karşısına çıkıyor. Bunlardan ilki mobil ve uç cihazlar için tasarlanan küçük 4B modelidir; diğeri ise token başına yaklaşık 4 milyar aktif parametre içeren 26B uzman karışımı modelidir. Her iki model de 128.000 token bağlam uzunluğuyla doğrulanmış durumda ve bu sayede geniş hasta geçmişlerinin tek seferde işlenmesine olanak tanıyor. Ayrıca sistem; mamografi, ultrason ve elektrokardiyogram gibi tıbbi görüntüleme formatlarını destekliyor.

Teknik altyapı tarafında Shrivastava, 26B modelini Ollama üzerinden çalıştırarak FastAPI arka ucu, SQLite veritabanı ve React 19 arayüzüyle birleştirdi. Uygulama, şifreli PDF'leri bellekte çözebiliyor ve 88 yaygın biyobelirteci standart hale getirebiliyor. Klinik hesaplamalar deterministik Python fonksiyonlarıyla yürütülürken, model tarafından üretilen kodlar ise ağ erişimini engelleyen güvenli bir macOS ortamında çalıştırılıyor.

Google'ın paylaştığı verilere göre, tam hassasiyetli 26B modelinin çalışması için yaklaşık 58GB çıkarım belleği gerekiyor. Küçük modelin sıkıştırılmamış versiyonu 18GB gerektirirken, karma hassasiyetli yapı bu ihtiyacı 4GB ile 5GB aralığına düşürüyor ve akıllı telefonlarla tabletlerde çevrim dışı kullanıma imkân tanıyor. Modeller Ollama, Hugging Face, MLX ve llama.cpp üzerinden erişilebiliyor.

Google ve geliştiriciler, bu araçların klinik karar alma süreçleri veya doğrudan teşhis için kullanılmadığını, yalnızca kayıt düzenleme ve randevu hazırlığı amacı taşıdığını özellikle vurguluyor. Yapay zekâ sistemleri insan doktorların yerini alamazken, MedGemma 2 kullanıcıların verileri üzerinde tam kontrol sahibi olmasını sağlayan güvenli bir alternatif sunuyor.
