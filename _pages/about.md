---
permalink: /
title: "大戸 陽平 / Yohei Ohto"
excerpt: "Ph.D. Student — Bioinformatics & Drug Discovery"
description: "大戸陽平は東京大学大学院薬学系研究科の博士課程学生。バイオインフォマティクスと機械学習を用いた創薬研究に取り組んでいます。"
layout: home
author_profile: false
intro_ja: >-
  東京大学大学院薬学系研究科 分子薬物動態学教室（楠原洋之 教授）の博士課程学生です。株式会社Preferred Networks（PFN）ではパートタイムエンジニアとして勤務しています。バイオインフォマティクスと機械学習を組み合わせて、創薬プロセスの加速に取り組んでいます。
intro_en: >-
  I am a Ph.D. student in the Laboratory of Molecular Pharmacokinetics at the University of Tokyo and a part-time engineer at Preferred Networks. I use machine learning to study chemical toxicity and extract information from patents and biomedical literature.
redirect_from:
  - /about/
  - /about.html
---

{% assign works = site.publications | concat: site.talks %}
{% assign topics = works | where_exp: 'item', 'item.topic' | sort: 'topic_order' %}

Research <span>研究テーマ</span>
------

<dl class="research-topics">
{% for item in topics %}
  <dt><a href="{{ item.url | relative_url }}">{{ item.topic }}</a></dt>
  <dd>{{ item.topic_summary }}
    {% if item.topic_en and item.research_flow %}
    <details lang="en">
      <summary>{{ item.topic_en }}</summary>
      <ol class="research-flow">
      {% for step in item.research_flow %}<li>{{ step }}</li>{% endfor %}
      </ol>
    </details>
    {% endif %}
  </dd>
{% endfor %}
</dl>

[論文・プレプリント]({{ '/publications/' | relative_url }}) · [学会発表]({{ '/talks/' | relative_url }}) · [研究開発・個人制作]({{ '/portfolio/' | relative_url }})

Recent Activities <span>最近の活動</span>
------

{% assign updates = works | concat: site.data.service | where_exp: 'item', 'item.news' | sort: 'date' | reverse %}
<ul class="updates">
{% for item in updates limit:3 %}
  <li><span>{{ item.date | date: "%Y/%m" }}</span> <a href="{{ item.url | relative_url }}">{{ item.news }}</a></li>
{% endfor %}
</ul>

[活動・教育実績]({{ '/activities/' | relative_url }}) · [履歴書 / CV]({{ '/cv/' | relative_url }})
