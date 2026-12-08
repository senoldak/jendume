---
lang: en
title: "WhatsApp introduces Scam Alert feature to detect suspicious messages on-device"
description: "WhatsApp is rolling out the Scam Alert feature for Android and iOS, using on-device machine learning to detect suspicious messages from unknown numbers."
category: teknoloji
date: 2026-12-08T19:50:54.853Z
esId: "whatsapp-supheli-mesajlari-cihaz-icinde-tarayan-scam-alert-ozelligini-kullanima"
bolge: "Global"
perspektif: "This feature protects users against scam attempts while preserving privacy through local processing, ensuring end-to-end encryption remains intact."
why_matters: "On-device scanning technology provides a critical security layer to block fraud attempts without compromising user privacy."
key_points:
  - "Scam Alert operates using on-device machine learning."
  - "Scanning happens locally without breaking end-to-end encryption."
  - "Users can enable the feature via the Settings menu."
rakamlar:
  - etiket: "Beta version"
    deger: "2.26.34.1"
kaynakIzi: "v1.A9eJxNKWADJ0nIP5.3Sz66R69oraiBeg0fy/Dmd2wbLo/NEGPSp3Io8GMe7MXtvYCe267Ie82qi35eZvGFzsL5MtE09klmxquS0EQv0rUmMLn4gV0mnJ3KRBG4MljcMj1GnCC4Q/gfmzMa0MkKvbWwW9X8hGfbCjefOhzTDJiWdTWIetIst7l8zarzhy79g=="
kaynakAdlari:
  - ad: "Teknoblog"
    url: "https://www.teknoblog.com/whatsapp-scam-alert-ozelligi-android-ve-ios-icin-duyuruldu/"
haberDegeri: 55
featured: false
breaking: false
draft: false
---

WhatsApp has launched the Scam Alert feature on Android and iOS to monitor messages from numbers not saved in contacts. This security tool analyzes messaging patterns frequently associated with fraud directly on the user's phone. When the system detects a suspicious pattern in a message from an unknown sender, it pauses the chat and displays a warning window before the user can respond.

The system utilizes on-device machine learning models to scan for common fraud tactics, such as fake delivery notifications, easy money promises, or urgent payment requests. Upon detecting a suspicious message, a red triangle warning icon appears on the chat screen. Users can view details on why the message was flagged, block the sender, or choose to proceed if they trust the source. This mechanism aims to prevent users from accidentally clicking malicious links or sharing sensitive personal information due to momentary oversight.

Meta emphasizes that this feature operates without compromising the end-to-end encryption architecture. Scam Alert runs entirely on the device's hardware, similar to voice message transcription. Incoming messages are not sent to external servers for analysis; the entire scanning process is completed locally. To ensure security, the company has implemented a verification architecture that prevents the delivery of customized models to specific users. Furthermore, the integrity of the model is verified before app updates, and IP addresses are masked during model updates.

The scope of the bug bounty program has been expanded to allow security researchers to independently verify that the model only scans for fraud patterns. The feature is opt-in, requiring users to enable it via the Settings menu under the Account section. Initially rolling out in English-speaking countries and India, the tool is scheduled to expand to additional languages and regions in the coming period.
