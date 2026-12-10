---
lang: tr
title: "Lava Security yapay zekâ bulut platformu RunPod sisteminde güvenlik açığı buldu"
description: "Araştırmacılar, RunPod platformunda binlerce müşterinin verilerini riske atabilecek kritik bir güvenlik açığı tespit etti ve şirket açığı kapattı."
category: teknoloji
date: 2026-12-10T15:50:55.381Z
esId: "lava-security-discovers-critical-security-vulnerability-in-runpod"
bolge: "Küresel"
perspektif: "Yapay zekâ modellerini eğiten altyapıların güvenliği, milyonlarca kullanıcının verilerinin korunması açısından temel bir gerekliliktir."
why_matters: "Yapay zekâ altyapılarındaki güvenlik açıkları, hassas verilerin korunması ve sistem güvenilirliği açısından çeşitli riskler barındırır."
key_points:
  - "RunPod platformunda kiracılar arası izolasyon açığı bulundu"
  - "Açık yüzlerce terabaytlık veriyi riske attı"
  - "Şirket açığın fark edilmesinin ardından güvenlik önlemlerini devreye soktu"
rakamlar:
  - etiket: "Veri kapasitesi"
    deger: "164 TB"
  - etiket: "Müşteri dizini"
    deger: "826"
kaynakIzi: "v1.ehJCllsMXyyBG8pL.DOtETyVIOtNDc5nk2eyZhXFix+ACQYP7y3MgHXt09qb8ZD0CvqEoYQbG7uBcib+3uhMkFRZry6w8QbhZpWw9Gjdt+FxqPmiKndGtuX2EBy5VI7SLaxqq4rXDxP2XSF7Tl4bm3AxUlGwcbb7ljy5TWmbcxEbG4CVLukA="
kaynakAdlari:
  - ad: "The Next Web"
    url: "https://thenextweb.com/news/runpod-vulnerability-lava-security-164-tb-data"
haberDegeri: 52
featured: false
breaking: false
draft: false
---

Yapay zekâ altyapılarının hızla büyümesi yeni güvenlik sorunlarını beraberinde getirirken, Lava Security tarafından yürütülen yeni bir araştırma bir riski ortaya çıkardı. Araştırmacılar, yapay zekâ geliştiricilerine bulut tabanlı GPU hizmeti sunan RunPod platformunda kritik bir açık tespit etti. Tespit edilen açık, kötü niyetli kişilerin kiralık bir sanal ortamdan ana altyapıya geçiş yaparak diğer müşterilerin verilerine erişmesine imkân tanıyabilecek düzeydeydi.

Araştırma sürecinde, platformun dağıtım ortamındaki bir zafiyet sayesinde sanal makine üzerinde tam yetki elde edildi. Bu aşamadan sonra, yüzlerce farklı müşteri klasörünü içeren paylaşımlı bir depolama sistemine ulaşıldı. Söz konusu depolama alanında terabaytlarca veri bulunduğu ve izinlerin diğer kullanıcıların dosyalarına erişim sağlayabildiği görüldü. RunPod, dünya genelinde binlerce geliştiricinin yapay zekâ modellerini eğitmek ve çalıştırmak için tercih ettiği bir bulut platformu konumundadır.

Elde edilen yetkilerle yapılan incelemelerde, şirket içi operasyonlara ait bazı kimlik bilgilerinin ve anahtar dosyalarının da risk altında olabileceği belirlendi. Araştırmacılar durumu derhal platform yetkililerine bildirdi. Şirket, bildirim sonrasında hızlı bir şekilde müdahale ederek meta veri erişimini engelledi ve ilgili hesapları güvence altına aldı. Yapılan incelemelerde, araştırmacılar dışında herhangi bir yetkisiz erişim iznine rastlanmadığı ifade edildi.

Bu tür güvenlik olayları, yapay zekâ iş yüklerini barındıran bulut altyapılarının dikkatli bir şekilde korunması gerektiğini gösteriyor. Paylaşımlı sistemlerin izolasyonu, veri sızıntılarını önlemek için büyük bir gerekliliktir. Uzmanlar, yapay zekâ altyapı sağlayıcılarının güvenlik duvarlarını sürekli olarak güncellemeleri gerektiğini belirtiyor.
