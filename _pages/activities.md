---
layout: archive
title: "活動・実績 / Activities"
permalink: /activities/
author_profile: true
redirect_from:
  - /teaching/
  - /teaching.html
---

## 企業での研究開発 / Industry

{% include employment.html details=true %}

## 学会運営 / Community
{: #service }

{% for item in site.data.service %}
**{{ item.date | date: "%Y/%m/%d" }}**　[{{ item.title }}]({{ item.program }})

{{ item.role }}として、{{ item.summary }}
{% endfor %}

## 教育・指導 / Teaching
{: #teaching }

東京大学薬学部の分子薬物動態学教室で、学生実習のTAを担当しました。

{% for course in site.teaching reversed %}- [{{ course.date | date: "%Y" }}年度]({{ course.url | relative_url }})　{{ course.summary }}
{% endfor %}
