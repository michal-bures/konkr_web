---
layout: page
title: Frequently asked questions
short_title: FAQ
description: When the next update comes, multiplayer, open source, how to support Konkr and how it's made.
permalink: /faq/
seo_priority: 0.6
seo_frequency: monthly
---

---

**When is the next update coming? What's planned?**
{: .faq-question}
 
Hopefully soon 😉. This is a one-man hobby project, so I work on it when I have the spare time and motivation.
[Join the discord server]({{ site.discord_link }}) to see what I'm working on at the moment and chat about it.

These are my main priorities, roughly in this order, starting with what I'm working on now. None of it is set in stone, so don't get too attached 😇

<ol class="horizon-path">
  <li class="horizon-step">
    <h3>Foreign Realms</h3>
    <p>Publish the islands you build, and find, play and rate islands other players made.</p>
  </li>
  <li class="horizon-step">
    <h3>Smoother and faster</h3>
    <p>Performance all over the game, especially the AI. A faster AI also lets me test generated maps with simulated games.</p>
  </li>
  <li class="horizon-step">
    <h3>Endgame content</h3>
    <p>A new random map generator with finer controls, procedurally generated weekly expeditions, achievements and other long-term progression.</p>
  </li>
  <li class="horizon-step">
    <h3>More to discover</h3>
    <p>New terrain and objects, more varied victory goals and more eye candy.</p>
  </li>
  <li class="horizon-step">
    <h3>New expeditions</h3>
    <p>Brand new core expeditions that follow the Tutorial and introduce all the new features at just the right pace.</p>
  </li>
</ol>

---

**Multiplayer when?**
{: .faq-question}

Some kind of local or peer-to-peer multiplayer might be a thing in the not so far future, perhaps even a co-op campaign.

An online multiplayer against random players is not something I consider worth pursuing at the moment. I used to play [kdice.com](https://www.kdice.com/)
a lot back in the day, and it taught me that once you have multiple strangers around the table in a game like this, 
the game mechanics become largely irrelevant, and it just becomes a fairly toxic game of risk. All about politics, silent aliances, social dynamics and backstabbing.
Which can be pretty engaging too I guess, but I don't think I want to deal with that, plus there's already enough games like this. If you still think that's a shame,
also consider how fun would it be to:
- play this game without rewinds
- wait for 5 other people to make their moves after every turn 
- have two rivals team up on you because they are friends in real life
- have everyone rage quit on you the moment you start winning

Etc... You can tell I'm not a huge fan of the idea of competitive konkr multiplayer 🙂. Maybe at some point, but there's a lot of 
other priorities that seem more appealing at the moment.

---

**The game runs slowly on my device. What can I do?**
{: .faq-question}

Try switching Graphics to Fast in the settings first: it trades the fancy effects for smoother play.

If it's still slow, two things help me find out why:
- Open [konkr.io/?perf=report](/?perf=report). The game runs a short benchmark and sends me a report about your device, your browser and how the game runs there.
- If it got slower after an update, play the [older versions](/releases/) to find exactly which one brought the slowdown, and let me know on [Discord]({{ site.discord_link }}).

---

**Is it open source? Can I contribute?**
{: .faq-question}

The game itself is currently not open source. What *is* open source:
- [this website](https://github.com/michal-bures/konkr_web)
- [the source file for AI chatter messages](https://github.com/michal-bures/konkr_data/blob/master/ai-chatter/default.md) - I welcome any contributions to this!

Reach out to me if you'd like to contribute to the game! I would especially welcome any help from:
 - a sound designer
 - a sprite artist who can draw in Konkr's style
 - a writer, to help me flesh out the AI chatter and overall lore and story of the game 

---

**Will it always remain free? How can I support the game?**
{: .faq-question}

The currently available features will always remain free on [www.konkr.io](https://www.konkr.io).

At the moment, you can contribute by:
 - sending me a nice feedback message - that counts for more than you think!
 - spreading awareness about the game (tell your friends!)
 - donating on [itch.io](https://embair.itch.io/konkr)

I want to avoid ads or any of the predatory monetization practices that have become an unfortunate standard in the industry. 
As the game grows, I do eventually plan to support the development and maintenance of the game in two ways:
- via a paid Steam release and/or mobile app
- by locking some extra features or game modes behind a paid expansion pack

---

**How was the game made?**
{: .faq-question}

The game itself is written in TypeScript, using the [Phaser](//phaser.io) game engine. It uses [WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API) for rendering.
It relies heavily on [ImmutableJS](https://immutable-js.com/) for managing the game state, bringing together the benefits of immutability (great for the undo, rewind and replay features) and fast updates
thanks to structural sharing.

Some favourite tools I use to enable smooth release, deployment, and maintenance of the game are:
* [Jekyll](https://jekyllrb.com/) for generating most of this static website from markdown (you can [view this website on github](https://github.com/michal-bures/konkr_web))
* [Cloudflare](https://www.cloudflare.com/) for hosting this website and the game
* [Bun](https://bun.sh/) and [Vite](https://vite.dev/) for building the game, and [Vitest](https://vitest.dev/) for its automated tests
* [GitHub Actions](https://github.com/features/actions) for automating the release/deployment process
* [Firebase](https://firebase.google.com/) for implementing authentication and a simple data store 
* [Sentry.io](https://sentry.io/) for error tracking and analysis
* [Browser stack](https://www.browserstack.com/) for easy testing across a range of browsers and devices 

Feel free to contact me on <a href="mailto:{{ site.email }}">{{ site.email }}</a> if you'd like to learn more!

---

Didn't find your question here? Email me at <a href="mailto:{{ site.email }}">{{ site.email }}</a>, or ask on the [Discord server]({{ site.discord_link }}){: .external}.
{: .faq-more}
