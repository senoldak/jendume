---
lang: en
title: "Meta researchers generate images and sound from brain scans"
description: "Meta FAIR team published an experiment that produces approximate images and sound from fMRI scans of individuals watching films."
category: bilim
date: 2026-12-13T21:50:51.136Z
esId: "meta-arastirmacilari-beyin-taramalarindan-goruntu-ve-ses-uretti"
bolge: "Global"
perspektif: "This development marks a new step in neuroscience research regarding how human brain signals can be decoded using artificial intelligence models."
why_matters: "This development marks a new step in neuroscience research regarding how human brain signals can be decoded using artificial intelligence models."
key_points:
  - "Brain Perception Decoder generated images and sound from fMRI data"
  - "Study used scan records from four volunteers"
  - "Total recording time reached approximately 262 hours"
rakamlar:
  - etiket: "Recording time"
    deger: "262 hours"
  - etiket: "Time window"
    deger: "30 seconds"
kaynakIzi: "v1.k9gVyB88MdvGrXgg.iQgEptA+a4E70jw38TYwV5oMKEp7PMKS8tGM9mLqWlX08AImmJUWGnlSED2d8n/hJoBQWSWrJLeBAA20+tYfUx4W61lZm8gwk25VHMGIzfNN4h+XY8jKp1sdJgu3/dWr+dxILgWWvYiiG3Pvp6p/"
kaynakAdlari:
  - ad: "Teknoblog"
    url: "https://www.teknoblog.com/meta-brain-perception-decoder-fmri-film/"
haberDegeri: 77
featured: false
breaking: false
draft: false
---

Researchers at Meta FAIR published an experiment called Brain Perception Decoder, which generates approximate images, audio waves, and dialogues from the brain scans of individuals watching films. The preprint study utilizes roughly 30-second segments recorded via functional magnetic resonance imaging. Although the reconstructed scenes resemble the general content of the watched videos, facial features and fine acoustic details are not recovered with exact precision.

The experiment aims to investigate how external visual and auditory stimuli leave traces in human brain activity. While participants watched television series and various films inside the scanner, the fMRI device recorded blood oxygen level fluctuations. Researchers correlated these signal patterns with the visual and audio data of the corresponding scenes. Since the raw scanner output cannot be played directly like a standard video or audio recording, it requires intermediate processing steps.

The system first extracts intermediate representations of scene features from the raw scan data. Separate generative models then use these parameters to build the final image, audio wave, and dialogue text. Researchers divided the fMRI data into small temporal windows to produce continuous outputs following scene transitions rather than a single static image. The published examples help evaluate how accurately details such as the number of people or the conversation topic are preserved.

The study features scan records obtained from four volunteers, with a cumulative recording duration reaching approximately 262 hours. This duration provides a sample size per participant. However, because the research remains limited to laboratory scans of known stimuli, it does not imply the system can decode unprompted thoughts, memories, or internal intents. The researchers released selected examples solely to evaluate which perceptual details the model successfully captures.
