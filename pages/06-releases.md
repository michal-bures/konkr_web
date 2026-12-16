---
layout: page
title: Older versions
permalink: /releases/
nav: false
seo_priority: 0.1
seo_frequency: weekly
---

<style>
  .versions-list { list-style: none; padding: 0; }
  .versions-list li { margin: 0.3em 0; }
  .versions-list .date { opacity: 0.7; margin-left: 0.5em; }
  .versions-warning { border: 3px solid #c0392b; border-radius: 6px; padding: 0.8em 1em; margin: 1.5em 0 1em; background: rgba(192, 57, 43, 0.08); }
  .versions-warning strong { color: #c0392b; }
</style>

Want to see how Konkr used to play? These are the earlier versions I still keep online. What changed in each one is in the [changelog](/changelog/).

<ul class="versions-list">
{% for release in site.data.releases %}{% unless release.legacy %}
  <li><a href="/releases/{{ release.version }}/">v{{ release.version }}</a>{% if forloop.first %} (current){% endif %}{% if release.date %}<span class="date">released {{ release.date }}</span>{% endif %}</li>
{% endunless %}{% endfor %}
</ul>

## Before the player profile

<div class="versions-warning">
  <strong>Play these at your own risk.</strong> They're older than the player profile, so they won't see your progress, settings or islands, and they can't open games and replays saved by newer versions. I don't fix bugs in them anymore, and what you do there may not carry over when you come back.
</div>

<ul class="versions-list">
{% for release in site.data.releases %}{% if release.legacy %}
  <li><a href="/releases/{{ release.version }}/">v{{ release.version }}</a>{% if release.date %}<span class="date">released {{ release.date }}</span>{% endif %}</li>
{% endif %}{% endfor %}
</ul>
