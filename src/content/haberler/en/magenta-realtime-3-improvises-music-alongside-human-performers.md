---
lang: en
title: "Magenta RealTime 3 improvises music alongside human performers"
description: "Google has introduced Magenta RealTime 3, an open-weight model that listens to live audio streams and accompanies musicians in real time."
category: yapay-zeka
date: 2026-12-13T21:50:51.136Z
esId: "magenta-realtime-3-muzisyenlerle-gercek-zamanli-dogaclama-yapiyor"
bolge: "Global"
perspektif: "This artificial intelligence model transforms the creative process by allowing musicians to improvise directly with their computers without relying on pre-recorded tracks."
why_matters: "This model demonstrates that artificial intelligence acts as a creative partner that interacts synchronously with artists rather than as a static tool."
key_points:
  - "Magenta RealTime 3 features 2.3 billion parameters in a single model"
  - "The model predicts 320 milliseconds ahead to reduce audio latency"
  - "The system runs locally on Apple Silicon computers"
rakamlar:
  - etiket: "Parameters"
    deger: "2.3 billion"
  - etiket: "Processing window"
    deger: "40 milliseconds"
  - etiket: "Prediction window"
    deger: "320 milliseconds"
kaynakIzi: "v1.PwLRVkICmaehy3i2.znUgRQ2rnbM7NQTP61WelY+F5tYvJxbDo0b7ED2WNnV1cKmbby9GndZG0pA3cmjD/enUuv5PXQsCwZJQ6fLyEriRWqeoxfTDRmRG344x6j1DPLwyRSnaUNinZadNjZ4/xZxVFBVhRGQ2LQqEdrtcDmGDBaQvUr8wvO7bqATOY34ac/b2xep3D3nL9W9rmtaMPUID"
kaynakAdlari:
  - ad: "DonanımHaber"
    url: "https://www.donanimhaber.com/yapay-zeka-artik-muzisyenlerle-birlikte-dogaclama-yapabiliyor--214151"
haberDegeri: 62
featured: false
breaking: false
draft: false
---

Google has launched Magenta RealTime 3, a new open-weight artificial intelligence model capable of accompanying musicians during live performances. The model listens to any live audio stream and adapts to changes in the harmony and rhythm of the music. Users can connect instruments to their computers, hum melodies through a microphone, or feed digital audio workstation outputs directly into the model, allowing artists to improvise freely without pre-arranged backing tracks.

Magenta RealTime 3 operates as a single model with 2.3 billion parameters while maintaining a 40-millisecond processing window. Unlike previous versions that utilized two separate models, the new version consolidates this architecture. To overcome latency issues in audio processing, the model makes predictions 320 milliseconds ahead of the incoming sound. By calculating each audio frame based on inputs from eight steps prior, the system synchronizes with the musician's performance without requiring an external metronome.

During development, a technique called Distance-Aware Dropout was used to ensure the model focuses more on live audio input rather than just its own previous outputs by restricting access to past generated frames during training. Additionally, the model can run locally on Apple Silicon computers without needing cloud servers. Utilizing the open-source C++/MLX streaming engine, the system leverages techniques such as fixed-size sliding window KV cache, 8-bit quantization, and single-pass CFG distillation to process an audio frame every 40 milliseconds.

Google collaborated with Grammy-winning violinist and composer Charles Yang during the model's testing phase. Tested through Yang's improvisational performances, the model was refined to establish a more reciprocal musical interaction and was featured in a live performance at the Google Zeitgeist event. Future versions plan to include features for controlling the long-term structure and sections of songs.
