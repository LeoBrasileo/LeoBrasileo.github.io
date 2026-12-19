---
layout: default
title: Talks - Leonel Braginski
permalink: /talks/
---

# Talks

<ul class="talks">
{% for talk in site.data.talks %}
  <li class="talk">
    <div class="talk-title">{{ talk.title }}</div>
    {% if talk.subtitle %}<div class="talk-subtitle">{{ talk.subtitle }}</div>{% endif %}
    <div class="talk-meta">
      {% if talk.event_url %}<a href="{{ talk.event_url }}">{{ talk.event }}</a>{% else %}{{ talk.event }}{% endif %}{% if talk.location %} · {{ talk.location }}{% endif %} · {{ talk.date | date: "%B %-d, %Y" }}{% if talk.language %} · {{ talk.language }}{% endif %}
    </div>
    <div class="talk-links">
      <a href="{{ site.baseurl }}{{ talk.pdf }}">[PDF]</a>
      {% if talk.video %}<a href="{{ talk.video }}">[Video]</a>{% endif %}
    </div>
  </li>
{% endfor %}
</ul>
