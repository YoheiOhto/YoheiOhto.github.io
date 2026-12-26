---
layout: single
title: "Links"
permalink: /links/
author_profile: true
---

Research Group / 研究グループ
------

- [楠原研究室（東京大学大学院薬学系研究科 分子薬物動態学教室）](https://dotai.f.u-tokyo.ac.jp/index.html) *(サイト制作: 大戸陽平)*
- [楠原研究室 水野班](https://www.mizuno-group.com/) *(サイト制作: 大戸陽平)*
- [水野班 GitHub](https://github.com/mizuno-group)

Research resources / 研究資料
------

{% for post in site.publications reversed %}
{% if post.resources %}
### {{ post.topic }}

{% for link in post.resources %}- [{{ link.label }}]({{ link.url }})
{% endfor %}
{% endif %}
{% endfor %}

Contact / 連絡先
------

[{{ site.author.email }}](mailto:{{ site.author.email }})
