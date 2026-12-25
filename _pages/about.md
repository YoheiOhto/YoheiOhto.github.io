---
permalink: /
title: "大戸 陽平 / Yohei Ohto"
excerpt: "Ph.D Student — Bioinformatics & Drug Discovery"
description: "大戸陽平は東京大学大学院薬学系研究科の博士課程学生。バイオインフォマティクスと機械学習を用いた創薬研究に取り組んでいます。"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

東京大学大学院薬学系研究科 分子薬物動態学教室（楠原洋之 教授）の博士課程学生です。株式会社Preferred Networks（PFN）ではパートタイムエンジニアとして勤務しています。バイオインフォマティクスと機械学習を組み合わせて、創薬プロセスの加速に取り組んでいます。

I am a Ph.D. student in the Laboratory of Molecular Pharmacokinetics at the University of Tokyo and a part-time engineer at Preferred Networks. My work combines bioinformatics and machine learning for drug discovery.

Recent Activities / 最近の主な活動
------

- **2026/12**: **Journal of Cheminformatics に論文掲載** — ["Exploring multi-objective trade-offs in reference compound selection for validation studies of toxicity assays"](https://doi.org/10.1186/s13321-026-01370-8)
- **2026/11/19**: **第41回日本薬物動態学会 PRIS 2026 オーガナイザー・座長** — [大会プログラム](https://www.jssx41.org/En/program.html)
- **2026/10**: **CBI学会2026年大会 ポスター発表** — ["Systematic Evaluation of Vocabulary Size in ModernBERT Models for the Pharmaceutical Domain"](/talks/2026-10-27-cbi-2026-poster-vocabulary-size/)（タワーホール船堀）
- **2026/10–現在**: **株式会社Preferred Networks（PFN） パートタイムエンジニア**
- **2026/08–09**: **株式会社Preferred Networks（PFN） 夏期インターンシップ（ライフサイエンス領域）**
- **2025/12**: **bioRxiv プレプリント公開** — ["Defining and Evaluating Cell–Cell Relation Extraction from Biomedical Literature under Realistic Annotation Constraints"](https://www.biorxiv.org/content/10.64898/2025.12.01.691726v2)
- **2025/10**: **第40回日本薬物動態学会 PRIS 2025 招待講演** — ["特許時系列情報の医薬品への適用の妥当性とその in silico 毒性予測への応用"](/talks/2025-10-22-pris-2025-patent-time-series/)（みやこめっせ, 京都）

Contact / 連絡先
------
- Email: [oy826c60@gmail.com](mailto:oy826c60@gmail.com)
- GitHub: [YoheiOhto](https://github.com/YoheiOhto)
- LinkedIn: [大戸陽平](https://www.linkedin.com/in/%E9%99%BD%E5%B9%B3-%E5%A4%A7%E6%88%B8-82ba072b2)

Research Interests / 研究分野
------

- 創薬のためのバイオインフォマティクス / Bioinformatics for drug discovery
- 特許・文献への NLP（自然言語処理）の応用 / NLP for patents and scientific literature
- 化合物反応・毒性の *in silico* 予測とその社会実装 / Computational prediction of chemical reactions and toxicity, and its practical application

Skills / 使用技術
------

- **Python**（メイン）— データ解析・機械学習・NLP（scikit-learn, PyTorch, RDKit など）
- **C++**（基礎レベル）
- **Web 開発**（HTML / CSS / Jekyll）— 研究室ウェブサイト制作（[楠原研究室](https://dotai.f.u-tokyo.ac.jp/index.html)、[水野班](https://www.mizuno-group.com/)）
- **機械学習・データ** — Hugging Face、vLLM、Elasticsearch、PubMed など
- **研究・開発環境** — Git、Docker、Apptainer / Singularity、Slurm、FastAPI

Publications and Preprints / 論文・プレプリント
------

{% for post in site.publications reversed %}
  {% include archive-single.html %}
{% endfor %}

Conferences / 学会発表
------

| 日付 | 学会 | 発表形態 | 会場 | タイトル |
|:----:|:-----|:--------:|:----|:--------|
{% for post in site.talks reversed %}| {{ post.date | date: "%Y/%m/%d" }} | {{ post.event }} | {{ post.presentation_type }} | {{ post.location }} | [{{ post.title }}]({{ post.url | relative_url }}) |
{% endfor %}

GitHub Activity / 開発活動
------

[![GitHubの年間活動を示す3Dグラフ](https://raw.githubusercontent.com/YoheiOhto/YoheiOhto/main/profile-3d-contrib/profile-green-animate.svg)](https://github.com/YoheiOhto)

---
💡 学歴・奨学金・TA実績などの詳細な経歴は [CV / 履歴書](/cv/) をご覧ください。
