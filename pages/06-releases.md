---
layout: page
title: Published versions
permalink: /releases/
nav: false
seo_exclude: true
seo_priority: 0.1
seo_frequency: weekly
---

<style>
  /* the timeline in the board lines' brown, like the roadmap's On the Horizon; the current version in the game's
     default shield green, dev/latest in the link maroon, the builds before the player profile faded: the rim color
     mixed onto the plate, opaque, so the dots cover the line */
  .timeline-section { position: relative; margin: 0.8em 0 2em; padding-left: 30px; }
  .timeline-section::before { content: ''; position: absolute; top: 12px; bottom: 16px; left: 9px; width: 2px; background: var(--line); }
  .timeline-section.legacy::before { background: #d3beaa; }
  .timeline { margin: 0; padding: 0; list-style: none; }
  .timeline li { position: relative; margin: 2px 0; }
  .timeline .year { margin: 14px 0 8px -30px; }
  .timeline .year span { position: relative; z-index: 1; padding: 1px 10px; border-radius: 10px; background: #68452c;
    color: #fff; font-family: 'Bona Nova SC', Georgia, serif; font-size: 15px; line-height: 1.4; }
  .timeline .build::before { content: ''; position: absolute; top: 50%; left: -25px; width: 10px; height: 10px;
    margin-top: -5px; border-radius: 50%; background: var(--line); box-shadow: 0 0 0 2px #f4e3d7; }
  .timeline .build a { font-weight: bold; text-decoration: none; }
  .timeline .build a:hover { text-decoration: underline; }
  .timeline .date { margin-left: 8px; font-size: 14px; color: var(--text-muted); }
  .timeline .current::before { background: #2c7a3a; width: 14px; height: 14px; margin-top: -7px; left: -19px; }
  .timeline .current { width: fit-content; margin: 8px 0 8px -8px; padding: 6px 12px 6px 8px; border-radius: 6px; background: rgba(44, 122, 58, 0.1); }
  .timeline .current a { color: #2c7a3a; font-size: 20px; }
  .timeline .current .badge { margin-left: 8px; padding: 1px 8px; border-radius: 10px; background: #2c7a3a; color: #fff;
    font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.04em; vertical-align: 2px; }
  .timeline .latest::before { background: var(--accent); }
  .timeline.legacy .build::before { background: #c2ac93; }
  .timeline.legacy .build a { color: var(--text-muted); }
  .timeline.legacy .year span { background: #98653f; }
  .versions-warning { border: 2px solid var(--accent); border-radius: 8px; padding: 0.8em 1em; margin: 1.5em 0 1em;
    background: rgba(128, 0, 0, 0.05); }
  .versions-warning strong { color: var(--accent); }
</style>

Try the [dev/latest](/releases/dev/latest/) version to test the latest changes before they're released, and give me feedback in the [#dev-build](https://discord.com/channels/809676281775390770/1559276137115549859) channel on [Discord]({{ site.discord_link }})!<br/>
Try an older version to compare what changed (see also the [changelog](/changelog/)), or to test which version broke something for you.
{: .post-meta}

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
