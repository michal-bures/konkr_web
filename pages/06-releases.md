---
layout: page
title: Older versions
permalink: /releases/
nav: false
seo_priority: 0.1
seo_frequency: weekly
---

<style>
  .timeline-section { position: relative; margin: 0.8em 0 2em; padding-left: 30px; }
  .timeline-section::before { content: ''; position: absolute; top: 12px; bottom: 16px; left: 10px; width: 2px; background: #9bbccc; }
  .timeline-section.legacy::before { background: #cbbf9f; }
  .timeline { margin: 0; padding: 0; list-style: none; }
  .timeline li { position: relative; margin: 6px 0; }
  .timeline .year { margin: 14px 0 8px -30px; }
  .timeline:first-child .year { margin-top: 0; }
  .timeline .year span { position: relative; z-index: 1; padding: 1px 10px; border-radius: 10px; background: #4f7f96;
    color: #fff; font-family: 'Cinzel', serif; font-size: 14px; line-height: 1.4; }
  .timeline .build::before { content: ''; position: absolute; top: 50%; left: -25px; width: 10px; height: 10px;
    margin-top: -5px; border-radius: 50%; background: #2a7ae2; box-shadow: 0 0 0 2px #eef8fd; }
  .timeline .build a { display: inline-flex; align-items: baseline; gap: 10px; min-width: 150px; padding: 5px 12px;
    text-decoration: none; background: #fff; border-radius: 5px;
    box-shadow: 0 1px 0 rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.1); transition: transform 0.12s ease, box-shadow 0.12s ease; }
  .timeline .build a:hover { transform: translateX(3px); box-shadow: 0 3px 0 rgba(0, 0, 0, 0.12), 0 6px 12px rgba(0, 0, 0, 0.15); }
  .timeline .version { font-weight: bold; font-size: 14px; color: #2a7ae2; }
  .timeline .date { font-size: 12px; color: #676766; }
  .timeline .current::before { background: #27ae60; width: 14px; height: 14px; margin-top: -7px; left: -27px; }
  .timeline .current a { box-shadow: 0 0 0 2px #27ae60, 0 2px 6px rgba(0, 0, 0, 0.1); }
  .timeline .current .version { color: #1e8449; }
  .timeline.legacy .build::before { background: #a08055; }
  .timeline.legacy .build a { background: #f8f1df; }
  .timeline.legacy .version { color: #7a5b2e; }
  .timeline.legacy .year span { background: #8e6e53; }
  .versions-warning { border: 3px solid #c0392b; border-radius: 6px; padding: 0.8em 1em; margin: 1.5em 0 1em;
    background: rgba(192, 57, 43, 0.08); }
  .versions-warning strong { color: #c0392b; }
</style>

Want to see how Konkr used to play? These are the earlier versions I still keep online. What changed in each one is in the [changelog](/changelog/).

{% assign recent = site.data.releases | where: "legacy", false %}
{% assign legacy = site.data.releases | where: "legacy", true %}

<div class="timeline-section">
{% assign years = recent | group_by: "year" %}
{% for year in years %}
<ul class="timeline">
  <li class="year"><span>{{ year.name }}</span></li>
{% for release in year.items %}
  {% assign current = false %}{% if release.version == recent.first.version %}{% assign current = true %}{% endif %}
  <li class="build{% if current %} current{% endif %}">
    <a href="{% if current %}/{% else %}/releases/{{ release.version }}/{% endif %}" title="{% if current %}The current version{% else %}Play v{{ release.version }}{% endif %}">
      <span class="version">v{{ release.version }}</span>
      <span class="date">{% if current %}current{% else %}{{ release.month }} {{ release.day }}{% endif %}</span>
    </a>
  </li>
{% endfor %}
</ul>
{% endfor %}
</div>

## Before the player profile

<div class="versions-warning">
  <strong>Play these at your own risk.</strong> They're older than the player profile, so they won't see your progress, settings or islands, and they can't open games and replays saved by newer versions. I don't fix bugs in them anymore, and what you do there may not carry over when you come back.
</div>

<div class="timeline-section legacy">
{% assign years = legacy | group_by: "year" %}
{% for year in years %}
<ul class="timeline legacy">
  <li class="year"><span>{{ year.name }}</span></li>
{% for release in year.items %}
  <li class="build">
    <a href="/releases/{{ release.version }}/" title="Play v{{ release.version }}">
      <span class="version">v{{ release.version }}</span>
      <span class="date">{{ release.month }} {{ release.day }}</span>
    </a>
  </li>
{% endfor %}
</ul>
{% endfor %}
</div>
