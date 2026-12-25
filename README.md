# Bunch of Others

https://bunchofothers.com

Website for BOO — psychedelic rock from Kelowna, BC.

## The Story

BOO came together in 2024 after Jeff lost his brother Kyle, who fronted Fields of Green. Jeff found Kyle's unreleased recordings and picked up a guitar to bring those songs back to life. Joe (who played with Kyle and mentored Jeff), Johnny (Fields of Green's drummer), and Shawn on bass complete the lineup.

The music draws from good times, loss, love, and the need to create something others can connect with.

## The Site

Single-page psychedelic experience with layered visual effects, smooth transitions, and full mobile support. Built with vanilla HTML, CSS, and JavaScript — no frontend frameworks. (Dev tooling: Playwright E2E tests + a local static server, managed via npm — see `package.json`.)

**Sections:** Home, Bio, Videos, Photos, Arcade, Merch, Events

### Core Features

- **Fixed-section navigation** with black overlay fade transitions and card indicators
- **Floating pill music player** with track controls, progress bar, and volume slider
- **Loading screen** where the band's lettering waits in the dark until the lamp comes on behind it
- **Lightbox gallery** with swipe, keyboard navigation and download support
- **Lazy loading** with 300px preload margin for instant image reveals
- **Section navigation** by nav menu, mouse wheel, touch, and keyboard with direction detection (mobile uses a hamburger + fullscreen overlay menu)

### The Light Show

- One canvas behind every section plays the band's own liquid-light photos as moving liquid. It drifts, stirs under a finger or cursor, and follows the song once the music is on
- Titles are drawn in the band's own hand-made lettering; panels and buttons are black paper with a white outline
- The same rules draw it in every browser, on phones, tablets and computers
- Browsers without WebGL, and visitors who ask for reduced motion, get still slides
- How it works and how to change it: [docs/LIGHT_SHOW.md](docs/LIGHT_SHOW.md)

## The Arcade

Seven custom HTML5 games with global Firebase leaderboards:

| Game | Description |
|------|-------------|
| **Neon Brickbreaker** | Roguelike brick breaker with power-ups and boss fights every 5 levels |
| **Neon Survivors** | Vampire Survivors-style horde game — survive as long as you can |
| **Clyde's Big Jump** | Endless runner/jumper starring the band mascot |
| **Neon Tower Defense** | Strategic tower placement against neon waves |
| **Neon Dig** | Dig deep, collect gems, avoid hazards |
| **Neon Snake** | Classic snake with psychedelic visuals |
| **Neon Space Shooter** | Legacy Neon Pong / space-shooter arcade entry |

### Arcade Features

- Pill-style game selector with emoji icons
- Dynamic aspect ratio handling per game
- Fullscreen button with hybrid scaling (transform for desktop, pseudo-fullscreen for iOS)
- Touch scroll prevention — game interactions don't trigger page scrolling
- Keyboard input capture when game is focused
- Performance mode — while the arcade is open, the light show holds still on phones and tablets and slows down on computers

## Tech Stack

- **Frontend:** Vanilla HTML, CSS, JavaScript
- **Games:** HTML5 Canvas with custom physics
- **Leaderboards:** Firebase Firestore
- **Analytics:** Google Analytics GA4
- **Light show:** WebGL, no libraries
- **Fonts:** Poppins (site), Tilt Neon (phone menu), Oxanium (games). The big titles are drawings, not a font.

## Files

```
index.html               # Main site — GitHub Pages entry
cancel.html              # Stripe Checkout cancel-redirect page
success.html             # Stripe Checkout success-redirect page
CLAUDE.md                # Dev context + Dev Protocol
README.md                # This file
SECURITY.md              # Security policy
Images/                  # Site images and favicons
Music/                   # Band audio tracks (Music/Lights = light cues per song)
tools/                   # Helper scripts, run by hand (song-lights.py makes the light cues)
Games/                   # Arcade HTML5 games (iframe-embedded)
  clydes-big-jump.html
  neon-brickbreaker.html
  neon-dig.html
  neon-snake.html
  neon-space-shooter.html
  neon-survivors.html
  neon-tower-defense.html
_unused/                 # Orphan assets preserved for future use
```

## Running Locally

Just open `index.html` in a browser. For iframe/CORS issues:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Links

- [Instagram](https://www.instagram.com/bunch_of_others/)
- [YouTube](https://www.youtube.com/@BunchOfOthersMusic)
- [Spotify](https://open.spotify.com/artist/1n8AIkpbrWiXAS8pewVjnP)
- [Apple Music](https://music.apple.com/us/artist/bunch-of-others/1754588177)
