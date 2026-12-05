---
lang: en
title: "Sakana AI introduces HilbNets to unify geometric deep learning"
description: "Sakana AI has released HilbNets, a geometric deep learning framework developed in joint research with University of Pennsylvania, Northeastern, Harvard, and Brown."
category: bilim
date: 2026-12-05T17:50:53.100Z
esId: "sakana-ai-geometrik-derin-ogrenmeyi-birlestiren-hilbnets-modelini-tanitti"
bolge: "Global"
perspektif: "This framework unifies disparate geometric deep learning architectures under a single umbrella, setting a new standard for complex data analysis and paving the way for future AI architectures."
why_matters: "By unifying different geometric deep learning approaches, this framework standardizes complex data analysis and paves the way for future AI architectures."
key_points:
  - "HilbNets allows every point to carry a full function."
  - "Cut METR-LA 60-minute error by 14.5%."
  - "Code is open source under the MIT license."
rakamlar:
  - etiket: "Parameter range"
    deger: "5,756 - 190,268"
  - etiket: "METR-LA error reduction"
    deger: "14.5%"
kaynakIzi: "v1.oKBd08F0Ca3GpnmD.t0fYD/1VKkm7dNDEe/lCEH6Iy6cOYw8hxCHhabNg/6cPpQvmgXyAJ9wc+L0LwhDlRlwvELw35Oj/8MN/cLdfFGwbdU67po0KYZJ5ke2t1tQo5nTj6Y5mw79qSr/NIjVu/hSsvj2oMbYW7mxNpOLE7AHVeQT1+gVXmWWplrxwAzGIr+jNc1I2QHs5bDQb"
kaynakAdlari:
  - ad: "MarkTechPost"
    url: "https://www.marktechpost.com/2026/12/05/sakana-ai-hilbnets-geometric-deep-learning-framework/"
haberDegeri: 85
featured: false
breaking: false
draft: false
---

Sakana AI has unveiled HilbNets, a new geometric deep learning framework accepted as a NeurIPS 2026 Spotlight paper. The research was conducted in collaboration with the University of Pennsylvania, Northeastern University, Harvard, and Brown, offering a novel approach to processing complex structural data.

HilbNets relies on Hilbert bundles to allow every point in space to carry an entire function rather than just a vector. Through this approach, graph convolutional networks, sheaf neural networks, and spatio-temporal networks all become special cases of a unified framework. Instead of assuming uniform grids, the system moves signals into neighboring frames before comparing them.

The construction involves defining a continuous filter, sampling points to build a Hilbert sheaf Laplacian, and truncating signals to specific coordinates. Operating on Python 3.11 and PyTorch 2.2.2, the tested models range from 5,756 to 190,268 parameters. The codebase is released as open source under the MIT license.

Controlled tests on traffic forecasting datasets evaluated performance across multiple sensors. On the METR-LA dataset at 60 minutes, the system achieved a 3.938 MAE, cutting the error by 14.5% through learned alignment. On PEMS-BAY, the 60-minute error reduction reached 10.8%.

The research team positions HilbNets as an initial step toward a broader geometric deep learning paradigm. Analysts suggest that future iterations could potentially bridge these concepts with transformer architectures.
