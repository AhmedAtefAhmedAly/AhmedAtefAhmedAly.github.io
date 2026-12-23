---
layout: page
title: EchoAlign
description: Echocardiography foundation model with multilevel report alignment
img: assets/img/echoalign_icon.jpg
importance: 1
category: research
---

EchoAlign is a vision-language foundation model for echocardiography. It aligns each cardiac structure, video, and study with the matching text of the clinical report, and it learns each structure only from the views that actually show it. Across 68 linear-probe classification tasks it reaches a mean AUROC of 0.890, and it also supports zero-shot classification from text prompts, severity grading, measurement, and segmentation.

The model encodes a full study into 13 embeddings: one global vector and one for each of 12 cardiac structures. I am the first and corresponding author; the work is a collaboration between the BioMedIA Lab at MBZUAI, iCardio.ai, and DKFZ.

Links: <a href="https://biomedia-mbzuai.github.io/EchoAlign/">project page</a>, <a href="https://arxiv.org/abs/2611.27517">arXiv</a>, <a href="https://github.com/BioMedIA-MBZUAI/EchoAlign">code</a>, and <a href="https://huggingface.co/EchoAlign">weights on Hugging Face</a>. A companion blog post, <a href="https://biomedia-mbzuai.github.io/EchoAlign/blog/weight-space-programming/">Understanding Echocardiography Foundation Models through Weight Space Programming</a>, asks whether frontier LLMs can read and edit the weights of models like this one directly.
