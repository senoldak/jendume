---
lang: en
title: "Google MedGemma 2 models enable offline medical record management"
description: "Google's new medical AI models, MedGemma 2, can run entirely offline on local devices, offering a privacy-focused alternative for managing health records."
category: teknoloji
date: 2026-12-08T07:50:53.510Z
esId: "google-medgemma-2-modelleri-internete-baglanmadan-calisabiliyor"
bolge: "Global"
perspektif: "By eliminating the need to upload sensitive medical records to cloud servers, these offline AI applications protect personal privacy while simplifying health data management."
why_matters: "Enabling medical AI to run offline on local devices protects sensitive patient data from cloud exposure, establishing a new standard for privacy in healthcare technology."
key_points:
  - "MedGemma 2 is available in 4B and 26B variants."
  - "Both models support 128,000 tokens of context."
  - "KinDesk allows offline management of medical records on local devices."
rakamlar:
  - etiket: "Context length"
    deger: "128,000 tokens"
  - etiket: "Model parameters"
    deger: "26 billion"
kaynakIzi: "v1.KTjtANbhyN1YVQQT.tQuBrNbJsKrzPx538H9LVtHG3bfxeeSgBAQQm2v3eS7SZv8BH9ts6J9F3Sl63K9zz2gBMcwXGMQg3YmnVRHBurdKeiC3ZGNdceVXeAngT6cahs9ID/0VXbm83x/4aEBfthsi519oq1WnjKYBLyjj56hWTZoyN0mFuEP+KN7aYMwE80v/MZlP3ZJ+2VOu+xnUWecgNuJZCJiRERzCtQF+cNJLtmhj7vk="
kaynakAdlari:
  - ad: "Tom's Guide"
    url: "https://www.tomsguide.com/ai/forget-uploading-your-medical-records-to-chatgpt-googles-new-ai-can-run-entirely-offline"
haberDegeri: 72
featured: false
breaking: false
draft: false
---

Following the release of medical-focused AI models known as MedGemma 2, developer Ashutosh Shrivastava published a guide for constructing an offline medical record management tool. Named KinDesk, the application processes blood tests, medical scans, and clinical files directly on local hardware without requiring an active internet connection. This delivers a viable alternative for individuals who prefer not to upload sensitive medical history to cloud platforms.

Underpinned by Gemma 4 architecture, MedGemma 2 is issued in two distinct editions: a compact 4B version tailored for mobile and edge hardware, and a 26B mixture-of-experts architecture carrying approximately 4 billion active parameters per token. Both versions have undergone validation supporting 128,000 tokens of context, allowing extensive patient histories to be evaluated in a single workflow. Furthermore, support has been widened to handle medical imaging such as mammograms, ultrasounds, and electrocardiograms.

Regarding the technical implementation, Shrivastava executes the unquantized 26B edition through Ollama paired with a FastAPI backend, an SQLite database, and a React 19 interface inside a lightweight native application. The software handles password-protected PDF files in memory and standardizes 88 prevalent biomarkers while accommodating export protocols. Clinical arithmetic is managed via deterministic Python functions, whereas model-created code runs within an isolated macOS sandbox environment designed to restrict network access and file writing.

Google projects that the full-precision 26B variant demands roughly 58GB of inference memory, whereas the uncompressed smaller edition requires 18GB. A mixed-precision configuration of the compact variant lowers this memory requirement to roughly 4GB to 5GB, rendering offline execution practical on supported smartphones and portable tablets. These variants are distributed across Ollama, Hugging Face, MLX, and llama.cpp platforms.

Google notes that MedGemma 2 requires independent verification prior to any clinical utilization and is not engineered to issue direct diagnoses or treatment instructions to patients. KinDesk is similarly structured for record organization and appointment preparation rather than clinical decisions, ensuring that the software acts strictly as a supporting utility rather than a substitute for human medical professionals.
