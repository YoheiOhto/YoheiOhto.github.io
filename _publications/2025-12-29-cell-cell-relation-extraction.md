---
topic: 文献からの情報抽出
topic_en: How can we find cell interactions in the literature?
research_flow:
  - Select sentences from biomedical papers
  - Annotate relationships between cells
  - Compare extraction models with limited training data
topic_order: 3
topic_summary: 医学・生物学の論文から細胞同士の関係を抽出する課題を定義し、少量の注釈データで複数のモデルを評価しました。
resources:
  - label: 研究リポジトリ
    url: https://github.com/mizuno-group/cell-cell-bert
  - label: 公開モデル（Hugging Face）
    url: https://huggingface.co/collections/mizuno-group/cell-cell-bert
title: "Defining and Evaluating Cell–Cell Relation Extraction from Biomedical Literature under Realistic Annotation Constraints"
collection: publications
category: preprints
excerpt: "生物医学文献から細胞間の関係を抽出する課題を定義し、注釈付きデータを構築して複数のモデルを評価しました。"
permalink: /publication/2025-12-29-cell-cell-relation-extraction/
redirect_from: /publication/2025-12-29-cell-cell-relation-extraction.html
date: 2025-12-29
venue: "bioRxiv"
paperurl: "https://www.biorxiv.org/content/10.64898/2025.12.01.691726v2"
citation: "Mei Yoshikawa, Tadahaya Mizuno, Yohei Ohto, Hiromi Fujimoto, Hiroyuki Kusuhara. (2025). Defining and Evaluating Cell–Cell Relation Extraction from Biomedical Literature under Realistic Annotation Constraints. <i>bioRxiv preprint doi:10.64898/2025.12.01.691726</i>."
---

{% include research-links.html work=page %}

研究リポジトリにはコード公開予定の記載があります。利用可能な内容はリポジトリをご確認ください。

### 研究概要（日本語）

医学・生物学の文献から、細胞間の関係を文章ごとに抽出する課題を定義し、その評価に使う2種類の注釈付きデータを構築しました。ルールによる文献探索を使ったデータと、PubMedから直接抽出したデータを用い、複数の関係抽出モデルを比較しています。限られた注釈のもとで、この課題の難しさと評価方法を検討した研究です。

### Abstract

Cell–cell communication (CCC) plays a pivotal role in physiology and pathology. Although text mining has the potential to automate the construction of comprehensive CCC databases from biomedical literature, cell–cell relation extraction (CCRE) has not been established as a standalone natural language processing (NLP) task, and lack of annotated datasets prevents systematic evaluation. 

In this work, we define sentence-level CCRE and construct two annotated corpora to establish evaluation benchmarks. The first, SemMedCC, contains sentences filtered by rule-based literature mining, while the second, PubCC, contains unfiltered sentences directly sampled from PubMed to evaluate robustness. Using these corpora, we evaluate various relation extraction models under realistic annotation constraints, comparing different entity indication strategies, classification heads, and language model architectures (including BioBERT, PubMedBERT, and GPT-4). 

Our results demonstrate that CCRE is a challenging task due to the high semantic complexity of biological relation descriptions in literature. While domain-specific models like PubMedBERT generally outperform general-domain LLMs when training data is limited, performance is heavily dependent on training data size rather than model complexity. This work provides the first structured evaluation framework and benchmark dataset for CCRE, laying a foundation for scalable, literature-based reconstruction of cell-cell communication networks.
