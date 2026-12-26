---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
---

## Pages

- [大戸 陽平 / Yohei Ohto]({{ '/' | relative_url }})
{% for link in site.data.navigation.main %}- [{{ link.title }}]({{ link.url | relative_url }})
{% endfor %}

{% for collection in site.collections %}
{% if collection.output and collection.docs.size > 0 %}
## {{ collection.label | capitalize }}

{% for item in collection.docs reversed %}- [{% if collection.label == "teaching" %}{{ item.date | date: "%Y" }}年度 {% endif %}{{ item.title }}]({{ item.url | relative_url }})
{% endfor %}
{% endif %}
{% endfor %}

[XML Sitemap]({{ '/sitemap.xml' | relative_url }})
