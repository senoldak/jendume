---
lang: tr
title: "Anthropic güvenli ve hızlı yazılım üretimi için Rattle dilini geliştirdi"
description: "Anthropic, yazılımların doğruluğunu matematiksel olarak kanıtlayan ve Rust tabanlı yapılardan daha yüksek derleme hızı sunmayı amaçlayan Rattle dilini duyurdu."
category: teknoloji
date: 2026-12-19T13:51:14.248Z
esId: "anthropic-launches-rattle-programming-language-for-software"
bolge: "Küresel"
perspektif: "Bu yeni programlama dili, yapay zekâ tarafından üretilen kodların güvenilirliğini matematiksel temele oturtarak yazılım geliştirme süreçlerini daha güvenli ve hatasız hale getirmeyi amaçlıyor."
why_matters: "Bu yeni dil, yapay zekâ tarafından yazılan kodların güvenliğini matematiksel olarak kanıtlayarak yazılım geliştirme süreçlerindeki hata oranlarını ortadan kaldırmayı amaçlıyor."
key_points:
  - "Rattle, hata ayıklama derlemelerinde Rust'tan 10 kat daha hızlı olmayı hedefliyor."
  - "Kaynak kodundaki değişimlerin dosya üretimine dönüşme süresi 100 milisaniyenin altında tutulabiliyor."
  - "Lean matematik kütüphanesindeki 230 binden fazla teorem AnTT sistemine aktarıldı."
rakamlar:
  - etiket: "Derleme hızı"
    deger: "10 kat"
  - etiket: "Derleme süresi"
    deger: "100 milisaniye"
  - etiket: "Teorem sayısı"
    deger: "230 bin"
kaynakIzi: "v1.8ylzGsfCfkjpBXrD.VbGmxS3IrkVFeO3TU3Ux0xQnuDwJXAZGCLtrV2ILf0UXfui8ociIYPHGRWB/ntIVRF9KplBhOU5sbLfsv/4CRrhIvvM5wUZWsHVj1nOnSYelrPauMij9/bzCZoMyF+0dlxTPHouv/r/djmg1Z/jU17Gp0qPmQeut9NBsu9n0WznpIlJqyuNzgdq+63MaZGoeSR0q9bK1"
kaynakAdlari:
  - ad: "DonanımHaber"
    url: "https://www.donanimhaber.com/anthropic-kendi-programlama-dilini-tanitti-rust-tan-10-kat-hizli--214416"
haberDegeri: 66
featured: false
breaking: false
draft: false
---

Yapay zekâ alanındaki çalışmalarıyla tanınan Anthropic, yazılımların doğruluğunu matematiksel temelde kanıtlamayı amaçlayan yeni programlama dili Rattle'ı duyurdu. Rust benzeri bir sözdizimine sahip olan bu yeni dil, geliştirilen yazılımları x86 makine koduna kadar doğrulayabiliyor ve hata ayıklama derlemelerinde Rust tabanlı sistemlere kıyasla çok daha yüksek hız sunmayı hedefliyor. Geleneksel programlama dillerinden farklı olarak Rattle, yazılan kodun doğru çalıştığının kesin matematiksel kanıtlarının oluşturulmasına imkân tanıyan bir yapı sunuyor.

Geliştirilen derleyici, programı x86 Linux çalıştırılabilir dosyasına dönüştürürken sürecin her aşamasında programın anlamının korunduğunu kanıtlamaya çalışıyor. Bu işlemler sırasında AnTT adı verilen bağımlı tür teorisi ve kanıt asistanı aktif olarak kullanılıyor. Geliştiriciler fonksiyonların hangi koşullar altında çalışabileceğini ve hangi sonuçları üreteceğini açıkça tanımlayabiliyor, derleyici ise bu koşulların eksiksiz karşılandığını denetliyor. Kaynak kodundaki bir değişikliğin yeni bir çalıştırılabilir dosyaya dönüşmesi 100 milisaniyenin altında tamamlanabiliyor.

Rattle sisteminin sunduğu performans avantajları arasında kendi kendini barındıran derleyici arka ucu da yer alıyor. Anthropic, geliştirdiği bu doğrulama altyapısını test etmek amacıyla Intel ve AMD işlemcilerinde kullanılan x86 mimarisinin yazılımsal bir modelini inşa etti. Hazırlanan bu model üzerinde Linux işletim sistemi başarıyla başlatıldı ve Doom, Python, GCC, Java gibi gerçek yazılımlar çalıştırıldı. AnTT sistemine aktarılan Lean matematik kütüphanesindeki 230 binden fazla teorem doğrulandı.

Proje şu aşamada üretim ortamlarında doğrudan kullanılabilecek olgunluk seviyesine henüz ulaşmış değil. Şirket, GitHub üzerinden paylaştığı yazılımın bir araştırma ön izlemesi olduğunu ve henüz kapsamlı güvenlik denetimlerinden geçirilmediğini açıkça ifade ediyor. Yazılımın mevcut sürümü sadece x86-64 Linux desteği verirken, glibc uyumluluğu ve farklı dillerden geçiş süreçleri geliştirilmeye devam ediyor.
