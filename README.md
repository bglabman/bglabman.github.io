# bglabman.github.io

Ben Glabman's personal site: surfing, music, [Glabimals](https://apps.apple.com/us/app/glabimals/id6803317686), old browser games, and an unreasonable number of secrets.

Built with Jekyll on GitHub Pages. No build step beyond what Pages does.

## Layout

| Path | What |
| --- | --- |
| `_layouts/default.html` | The one shared layout (nav, light cord, footer, 2014 archive dialog) |
| `css/main.css` | All site styles, light and dark |
| `js/secrets.js` | The secrets engine: registry, counter, toasts, sitewide gags |
| `index.html`, `about/`, `glabimals/`, `games/`, `cv/`, `changelog/`, `secrets.html`, `no.html`, `404.html` | Pages |
| `chess.html`, `snake.html`, `breakout.html`, `fluid.html`, `idle.html` | Standalone games (use `css/main.css` + `css/game-chrome.css`) |
| `assets/glabimals/` | Web-sized Glabimals cards, places and TV posters |
| `glabimals-media/` | Full-size Glabimals social media (reels and posts) |

## Adding a secret

1. Register it in `REGISTRY` at the top of `js/secrets.js` (`id: { name, where, hint }`).
2. Call `Secrets.find('id')` wherever it's discovered.

The counter, the Secrets trophy room and the hint system pick it up automatically.

## Preview locally

```bash
gem install jekyll webrick
jekyll serve
```
