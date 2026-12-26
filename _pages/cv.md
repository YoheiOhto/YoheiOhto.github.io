---
layout: archive
print_cv: true
title: "履歴書 / CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume/
  - /resume.html
---

{% include base_path %}

**プロフィール**
------

大戸 陽平（おおと ようへい / Yohei Ohto）

- 所属: 東京大学大学院薬学系研究科 分子薬物動態学教室
- 研究分野: バイオインフォマティクス、機械学習、創薬データ解析
- 連絡先: [{{ site.author.email }}](mailto:{{ site.author.email }})

**学歴 / Education**
------

- 2020年3月 — 長崎県立長崎西高校 卒業
- 2020年4月 — 東京大学 理科Ⅱ類 入学
- 2024年3月 — 東京大学 薬学部 薬科学科 卒業
- 2024年4月 — 東京大学大学院 薬学系研究科 修士課程 入学
  - 所属: 分子薬物動態学教室
  - 指導教員: 楠原洋之
- 2026年3月 — 東京大学大学院 薬学系研究科 修士課程 修了
- 2026年4月 — 東京大学大学院 薬学系研究科 博士課程 入学

**職歴 / Internships & Employment**
------

{% include employment.html %}

## 研究業績 / Research

[論文・プレプリント（{{ site.publications | size }}件）]({{ '/publications/' | relative_url }}) · [学会発表（{{ site.talks | size }}件）]({{ '/talks/' | relative_url }}) · [研究開発と使用技術]({{ '/portfolio/' | relative_url }})

**奨学金・助成 / Scholarships & Grants**
------

- 2024 — [知能社会国際卓越大学院プログラム（WINGS-IIW）](https://www.iiw.i.u-tokyo.ac.jp/about/)
- 2026 — [次世代知能社会を先導する高度AI人材育成プロジェクト（BOOST NAIS）](https://spring-gx.adm.s.u-tokyo.ac.jp/ja/boost/)

## 教育・学会活動 / Teaching & Service

- [学生実習のTA]({{ '/activities/#teaching' | relative_url }})　東京大学薬学部（{% for course in site.teaching %}{{ course.date | date: "%Y" }}{% unless forloop.last %}・{% endunless %}{% endfor %}年度）
{% for item in site.data.service %}- [{{ item.role }}]({{ '/activities/#service' | relative_url }})　{{ item.title }}
{% endfor %}
