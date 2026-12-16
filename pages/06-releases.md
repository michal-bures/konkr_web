---
layout: page
title: Older versions
permalink: /releases/
nav: false
seo_priority: 0.1
seo_frequency: weekly
---

<style>
  .leaves { display: flex; flex-wrap: wrap; gap: 14px; margin: 0.5em 0 2em; padding: 0; list-style: none; }
  .leaf { margin: 0; }
  .leaf a { display: flex; flex-direction: column; width: 92px; text-align: center; text-decoration: none; color: #333332;
    background: #fff; border-radius: 6px; overflow: hidden; box-shadow: 0 2px 0 rgba(0, 0, 0, 0.15), 0 3px 8px rgba(0, 0, 0, 0.12);
    transition: transform 0.12s ease, box-shadow 0.12s ease; }
  .leaf a:hover { transform: translateY(-3px) rotate(-1.5deg); box-shadow: 0 4px 0 rgba(0, 0, 0, 0.15), 0 8px 14px rgba(0, 0, 0, 0.18); }
  .leaf .month { position: relative; padding: 9px 0 3px; background: #c0392b; color: #fff; font-size: 12px;
    font-weight: bold; letter-spacing: 0.08em; text-transform: uppercase; }
  .leaf .month::before, .leaf .month::after { content: ''; position: absolute; top: 3px; width: 6px; height: 6px;
    border-radius: 50%; background: rgba(0, 0, 0, 0.35); }
  .leaf .month::before { left: 20px; }
  .leaf .month::after { right: 20px; }
  .leaf .day { font-family: 'Cinzel', serif; font-size: 38px; line-height: 1.25; padding-top: 4px; }
  .leaf .version { padding: 2px 0 7px; font-size: 13px; color: #2a7ae2; border-top: 1px dashed #ddd; margin: 0 8px; }
  .leaf.current a { outline: 3px solid #f1c40f; outline-offset: 2px; }
  .leaf.current .month { background: #27ae60; }
  .leaves.legacy .leaf a { background: #f6ecd2; filter: sepia(0.35); }
  .leaves.legacy .leaf .month { background: #8e6e53; }
  .leaves.legacy .leaf .version { color: #7a5b2e; border-top-color: #e2d3ad; }
  .leaves-year { font-family: 'Cinzel', serif; margin: 0.6em 0 0.3em; }
  .versions-warning { border: 3px solid #c0392b; border-radius: 6px; padding: 0.8em 1em; margin: 1.5em 0 1em;
    background: rgba(192, 57, 43, 0.08); }
  .versions-warning strong { color: #c0392b; }
</style>

Want to see how Konkr used to play? These are the earlier versions I still keep online. What changed in each one is in the [changelog](/changelog/).

{% assign recent = site.data.releases | where: "legacy", false %}
{% assign legacy = site.data.releases | where: "legacy", true %}

<ul class="leaves">
{% for release in recent %}
  <li class="leaf{% if forloop.first %} current{% endif %}">
    <a href="{% if forloop.first %}/{% else %}/releases/{{ release.version }}/{% endif %}" title="{% if forloop.first %}The current version{% else %}Play v{{ release.version }}{% endif %}">
      <span class="month">{{ release.month }} {{ release.year }}</span>
      <span class="day">{{ release.day }}</span>
      <span class="version">v{{ release.version }}</span>
    </a>
  </li>
{% endfor %}
</ul>

## Before the player profile

<div class="versions-warning">
  <strong>Play these at your own risk.</strong> They're older than the player profile, so they won't see your progress, settings or islands, and they can't open games and replays saved by newer versions. I don't fix bugs in them anymore, and what you do there may not carry over when you come back.
</div>

{% assign years = legacy | group_by: "year" %}
{% for year in years %}
<h3 class="leaves-year">{{ year.name }}</h3>
<ul class="leaves legacy">
{% for release in year.items %}
  <li class="leaf">
    <a href="/releases/{{ release.version }}/" title="Play v{{ release.version }}">
      <span class="month">{{ release.month }}</span>
      <span class="day">{{ release.day }}</span>
      <span class="version">v{{ release.version }}</span>
    </a>
  </li>
{% endfor %}
</ul>
{% endfor %}
