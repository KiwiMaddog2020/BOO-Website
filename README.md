# Bunch of Others

https://bunchofothers.com

The website for Bunch of Others (BOO), a psychedelic rock band from Kelowna, BC. It is the band's home on the web: their story, their music, links to every streaming service, and a custom arcade of HTML5 games with global leaderboards. It is one hand-built page in plain HTML, CSS and JavaScript, with no framework and no build step.

**Status:** live. The site deploys from `main` only after the end-to-end test suite passes. The merch section shows COMING SOON until the store is connected. An iOS wrapper for the arcade is in progress in `mobile/`.

## The Story

BOO came together in 2024 after Jeff lost his brother Kyle, who fronted Fields of Green. Jeff found Kyle's unreleased recordings and picked up a guitar to bring those songs back to life. Joe (who played with Kyle and mentored Jeff), Johnny (Fields of Green's drummer), and Shawn on bass complete the lineup.

The music draws from good times, loss, love, and the need to create something others can connect with.

## The Site

A single page with fixed sections that fade through black from one to the next: Home, Bio, Videos, Photos, Arcade, Merch, Events.

- **Music:** a floating pill player for the band's own tracks, plus links on the home section to Spotify, Apple Music, YouTube and Instagram.
- **Navigation:** nav menu, mouse wheel, touch and keyboard. Phones get a hamburger with a fullscreen menu.
- **Photos:** a gallery of thumbnails with a lightbox that opens the full image, with keyboard controls.
- **Look:** layered animated overlays (color mist, liquid, oil slick, flutter waves, splotches, lava blobs, vines, bloom) over per-section backgrounds. Since V1_468 all browser engines share one set of effect rules. Phones get a lighter build with fewer effect layers, because mobile stability comes first.
- **Accessibility and discovery:** skip link, landmarks, `aria-label`s, reduced-motion handling, structured data for the band, Open Graph tags, a sitemap and an installable web app manifest.

## The Arcade

Each game is a single HTML file in `Games/`, loaded into the page in a 640:718 frame. The seven arcade games share one UI standard ([docs/ARCADE_UI_SPEC.md](docs/ARCADE_UI_SPEC.md)), the Oxanium font, a pause menu, original chiptune music made in code (`Games/boo-music.js`), and Firebase leaderboards.

| Game | On the site | What it is |
|------|-------------|------------|
| Neon Brickbreaker | Live | Roguelike brick breaker with power-ups and boss fights every 5 levels |
| BOO Survivors | Live | Survive the horde: 6 levels, a final boss, achievements, relics and a permanent upgrades shop |
| Clyde's Big Jump | Live | Endless jumper starring the band's golden retriever mascot |
| Neon Tower Defense | Live | Tower placement against neon waves, with campaign and classic modes |
| Neon Dig | Live | Dig deep, collect gems, fight bosses |
| Neon Snake | Live | Snake racing with power-ups |
| Neon Space Shooter | Hidden | Older arcade entry. Its menu button is commented out in `index.html`; the file is kept and still tested |
| BOO World | Not linked | Platformer in `Games/boo-world.html`, built from [docs/BOO_WORLD_PROMPT.md](docs/BOO_WORLD_PROMPT.md) |

Leaderboard names are escaped before they are shown, a score cannot be submitted twice, and each game falls back to local scores when Firebase is out of reach. The Firestore rules are in `firestore.rules`.

## Tech

- **Frontend:** vanilla HTML, CSS and JavaScript. `index.html` holds the whole site.
- **Games:** HTML5 canvas, one file per game.
- **Leaderboards:** Firebase Firestore (create-only collections, public read).
- **Analytics:** Google Analytics 4.
- **Hosting:** GitHub Pages.
- **Fonts:** Rumble Brave (home and section titles, with a cursive fallback), Tilt Neon (display), Oxanium (body and every arcade game), Exo 2 (secondary UI), Poppins (navigation). Bebas Neue and Orbitron are historical and not used in new work.

## Running locally

Serve the repo root with any static server, then open the printed address:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` straight from disk can break the game frames, so use a server.

## Tests and deploy

Static checks run first, with plain Node and no install: every inline script parses, every local link and image path exists, the page metadata and JSON-LD are intact, every image has alt text, every page keeps its baseline security policy, each field a game writes to a leaderboard is in that collection's field list in `firestore.rules`, and each page stays under its gzipped size budget (`index.html` is about 112 KB gzipped) with no linked image over 1 MB.

```bash
npm run check        # same as: node tools/check-static.mjs
```

The end-to-end suite uses Playwright: 25 critical-path tests (`tests/e2e/critical-paths.spec.js`, including the phone menu reaching every section), 8 arcade tests (`tests/e2e/arcade-games.spec.js`: every game boots with no uncaught errors and a sized canvas, and phones never scroll sideways) and 14 game rules tests (`tests/e2e/game-rules.spec.js`: scoring, lives and death in Neon Snake, Neon Brickbreaker and Clyde's Big Jump, driven through each game's own step function). They run on five browser projects: desktop Chrome, an Android phone, an iPhone, and two iPads; the rules tests run on desktop Chrome only.

```bash
npm ci
npx playwright install chromium
npm run test:e2e -- --project=chromium --project=mobile-android   # local run without WebKit
```

- `.github/workflows/test.yml` runs the static checks and the suite on every push and pull request to `main`.
- `.github/workflows/static.yml` deploys to GitHub Pages only after that run succeeds on `main`, and deploys the exact commit that was tested.

## Repo map

```
index.html                 The whole site
cancel.html, success.html  Checkout return pages
Games/                     Arcade games (one HTML file each) and the shared music engine
Images/, Music/            Site images, icons and the band's tracks
tests/e2e/                 Playwright tests; config in playwright.config.js
tools/check-static.mjs     Static checks (npm run check)
firestore.rules            Leaderboard security rules (firebase.json points to it)
manifest.webmanifest, robots.txt, sitemap.xml, humans.txt   Install and discovery files
docs/                      Design specs, plans and dated audits; start at docs/README.md
merch/artwork/             Source artwork for merch
mobile/                    Capacitor wrapper for an iOS arcade app (in progress)
_unused/                   Assets no page uses, kept for later
.claude/                   Project charter and agent setup
CLAUDE.md, AGENTS.md       Dev rules for coding agents (CLAUDE.md is the fuller one)
SECURITY.md                How to report a security problem
.github/                   CI workflows and the Polish rating record (.github/polish/)
```

## Records

- [docs/README.md](docs/README.md) lists every design doc and audit.
- `.github/polish/` holds the current whole-repo Polish rating and its dossier.

## Links

- [Instagram](https://www.instagram.com/bunch_of_others/)
- [YouTube](https://www.youtube.com/@BunchOfOthersMusic)
- [Spotify](https://open.spotify.com/artist/1n8AIkpbrWiXAS8pewVjnP)
- [Apple Music](https://music.apple.com/us/artist/bunch-of-others/1754588177)
