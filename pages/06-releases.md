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
  .timeline-section::before { content: ''; position: absolute; top: 12px; bottom: 16px; left: 9px; width: 2px; background: #9bbccc; }
  .timeline-section.legacy::before { background: #cbbf9f; }
  .timeline { margin: 0; padding: 0; list-style: none; }
  .timeline li { position: relative; margin: 2px 0; }
  .timeline .year { margin: 14px 0 8px -30px; }
  .timeline .year span { position: relative; z-index: 1; padding: 1px 10px; border-radius: 10px; background: #4f7f96;
    color: #fff; font-family: 'Cinzel', serif; font-size: 14px; line-height: 1.4; }
  .timeline .build::before { content: ''; position: absolute; top: 50%; left: -25px; width: 10px; height: 10px;
    margin-top: -5px; border-radius: 50%; background: #2a7ae2; box-shadow: 0 0 0 2px #eef8fd; }
  .timeline .build a { font-weight: bold; text-decoration: none; }
  .timeline .build a:hover { text-decoration: underline; }
  .timeline .date { margin-left: 8px; font-size: 14px; color: #676766; }
  .timeline .date time[title] { text-decoration: underline dotted; text-underline-offset: 3px; cursor: help; }
  .timeline .current::before { background: #27ae60; width: 14px; height: 14px; margin-top: -7px; left: -19px; }
  .timeline .current { width: fit-content; margin: 8px 0 8px -8px; padding: 6px 12px 6px 8px; border-radius: 6px; background: rgba(39, 174, 96, 0.12); }
  .timeline .current a { color: #1e8449; font-size: 20px; }
  .timeline .current .badge { margin-left: 8px; padding: 1px 8px; border-radius: 10px; background: #27ae60; color: #fff;
    font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.04em; vertical-align: 2px; }
  .timeline .latest::before { background: #e67e22; }
  .timeline .latest a { color: #d35400; }
  .timeline.legacy .build::before { background: #a08055; }
  .timeline.legacy .build a { color: #7a5b2e; }
  .timeline.legacy .year span { background: #8e6e53; }
  .versions-intro { font-size: 14px; color: #676766; }
  .versions-warning { border: 3px solid #c0392b; border-radius: 6px; padding: 0.8em 1em; margin: 1.5em 0 1em;
    background: rgba(192, 57, 43, 0.08); }
  .versions-warning strong { color: #c0392b; }
</style>

List of all currently published versions of Konkr.

- Try the [dev/latest](/releases/dev/latest/) version to test the latest changes before they're released, and give me feedback in the [#dev-build](https://discord.com/channels/809676281775390770/1559276137115549859) channel on [Discord]({{ site.discord_link }})!
- Try an older version to compare what changed (see also the [changelog](/changelog/)), or to test which version broke something for you.
{: .versions-intro}

{% assign this_year = site.time | date: "%Y" %}
{% assign recent = site.data.releases | where: "legacy", false %}
{% assign legacy = site.data.releases | where: "legacy", true %}

<div class="timeline-section">
<ul class="timeline">
  <li class="build latest">
    <a href="/releases/dev/latest/" title="Play the latest build">dev/latest</a>
    <span class="date">the latest development build of the game as I build it!</span>
  </li>
</ul>
{% assign years = recent | group_by: "year" %}
{% for year in years %}
<ul class="timeline">
  {% capture year_name %}{{ year.name }}{% endcapture %}
  {% if year_name != this_year %}<li class="year"><span>{{ year.name }}</span></li>{% endif %}
{% for release in year.items %}
  {% assign current = false %}{% if release.version == recent.first.version %}{% assign current = true %}{% endif %}
  <li class="build{% if current %} current{% endif %}">
    <a href="{% if current %}/{% else %}/releases/{{ release.version }}/{% endif %}" title="{% if current %}The current version{% else %}Play v{{ release.version }}{% endif %}">v{{ release.version }}</a>
    {% if current %}<span class="badge">current version</span>{% endif %}
    <span class="date">{% if release.date %}released <time class="relative-date" datetime="{{ release.date }}">{{ release.date | date: "%B %-d, %Y" }}</time>{% endif %}</span>
  </li>
{% endfor %}
</ul>
{% endfor %}
</div>

## Before the player profile

<div class="versions-warning">
  <strong>Play these at your own risk.</strong> They're older than the new player profile, so they won't see your current progress, settings or islands, and they can't open games and replays saved by newer versions. Most of what you do there will not carry over when you come back.
</div>

<div class="timeline-section legacy">
{% assign years = legacy | group_by: "year" %}
{% for year in years %}
<ul class="timeline legacy">
  {% capture year_name %}{{ year.name }}{% endcapture %}
  {% if year_name != this_year %}<li class="year"><span>{{ year.name }}</span></li>{% endif %}
{% for release in year.items %}
  <li class="build">
    <a href="/releases/{{ release.version }}/" title="Play v{{ release.version }}">v{{ release.version }}</a>
    <span class="date">{% if release.date %}released <time class="relative-date" datetime="{{ release.date }}">{{ release.date | date: "%B %-d, %Y" }}</time>{% endif %}</span>
  </li>
{% endfor %}
</ul>
{% endfor %}
</div>

{% include relative-date.html %}
