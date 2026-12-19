---
lang: en
title: "Anthropic launches Rattle programming language for software verification"
description: "Anthropic has unveiled Rattle, a programming language designed to mathematically prove software correctness and achieve high compilation speeds."
category: teknoloji
date: 2026-12-19T13:51:14.248Z
esId: "anthropic-guvenli-ve-hizli-yazilim-uretimi-icin-rattle-dilini"
bolge: "Global"
perspektif: "This language aims to enhance the reliability of AI-generated code by establishing rigorous mathematical proofs, making software development significantly safer and more verifiable."
why_matters: "The language aims to minimize software errors by mathematically proving the reliability and safety of code produced through modern computational models."
key_points:
  - "Rattle targets compilation speeds up to 10 times higher than Rust during debugging."
  - "Build times for new executables can be kept under 100 milliseconds."
  - "Over 230,000 theorems from Lean's library were ported and verified in AnTT."
rakamlar:
  - etiket: "Compilation speed"
    deger: "10 times"
  - etiket: "Build time"
    deger: "100 milliseconds"
  - etiket: "Theorems verified"
    deger: "230,000"
kaynakIzi: "v1.8ylzGsfCfkjpBXrD.VbGmxS3IrkVFeO3TU3Ux0xQnuDwJXAZGCLtrV2ILf0UXfui8ociIYPHGRWB/ntIVRF9KplBhOU5sbLfsv/4CRrhIvvM5wUZWsHVj1nOnSYelrPauMij9/bzCZoMyF+0dlxTPHouv/r/djmg1Z/jU17Gp0qPmQeut9NBsu9n0WznpIlJqyuNzgdq+63MaZGoeSR0q9bK1"
kaynakAdlari:
  - ad: "DonanımHaber"
    url: "https://www.donanimhaber.com/anthropic-kendi-programlama-dilini-tanitti-rust-tan-10-kat-hizli--214416"
haberDegeri: 66
featured: false
breaking: false
draft: false
---

Anthropic has introduced Rattle, a new programming language aimed at mathematically proving the correctness of software written with advanced technologies. Featuring a syntax similar to Rust, the language can verify programs down to x86 machine code and targets compilation speeds up to 10 times higher than Rust during debugging tasks. Unlike traditional programming tools, Rattle allows developers to establish mathematical guarantees that a program functions properly under defined parameters.

During the compilation process into an x86 Linux executable, the compiler attempts to prove that the original meaning of the program is preserved at every stage. This procedure utilizes AnTT, a dependent type theory and proof assistant framework. Developers can define operational conditions for functions, and the compiler performs all necessary checks to ensure compliance. The time elapsed from a source code modification to the creation of a new executable can be kept under 100 milliseconds.

To rigorously test the system, Anthropic built a software model of the x86 architecture utilized in Intel and AMD processors. The Linux operating system was successfully booted on this model, running real software such as Python, GCC, Java, and Doom. Over 230,000 theorems from Lean's math library were also ported to AnTT and verified through the system.

The company emphasizes that the current release serves as a research preview and is not yet ready for production environments. The project currently provides support exclusively for x86-64 Linux, while features such as glibc support and package management remain areas for future development.
