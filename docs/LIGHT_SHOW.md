# The light show (V1_518)

The whole site is the band's overhead projector. One canvas behind every section plays the band's own
liquid-light photos as if they were still wet: they drift, they stir under a finger or a cursor, and they move
with the song. Everything solid on top (panels, buttons, frames) is black paper laid on the projector's glass, with
the same white outline as the hand-drawn logo.

There is no build step and nothing to install. It is all in `index.html`, plus the files below.

## What is where

| Where | What it is |
|---|---|
| `Images/LightShow/*.webp` | One slide per section, 1600x900. Also `mic.webp`, the microphone cut out on its own, and `CuriosityAlbumCover.webp`, the cover as Home shows it |
| `Images/Thumbs/BOO_LogoTransparent.webp` | The menu's logo at 128px. The original is 1590px and 104 KB, and it used to load ahead of the first picture |
| `Music/Lights/*.bin` | Light cues, one small file per song |
| `tools/song-lights.py` | Makes the cue file for a new song. Run by hand, never by the site |
| `index.html`, styles, "V1_518 LIGHT SHOW" | The paper, lettering and layout of every section |
| `index.html`, `<svg class="ink-sprite">` | The lettering (`ink-*`) and the icons (`ico-*`) |
| `index.html`, script "V1_518 LIGHT SHOW" | The engine: moves and draws the liquid. Knows nothing about the page |
| `index.html`, script "LIGHT SHOW WIRING" | Tells the engine which section is open, feeds it the song, runs the Press Play button |

## The slides

| Section | Slide | Made from |
|---|---|---|
| Home | `home.webp` | `LiquidLightLogo.webp`, with the printed logo taken out so the real one can sit on top. The liquid under it was rebuilt from pieces of the same photo |
| Bio | `bio.webp` | `LiquidLight2.webp` |
| Videos | `videos.webp` | `LiquidLight6.webp` |
| Photos | `photos.webp` | `LiquidLight4.webp` |
| Arcade | `arcade.webp` | `LiquidLight5.webp` |
| Merch | `merch.webp` | `LiquidLight1.webp` |
| Events | `events.webp`, `mic.webp` | The EP cover. The printed logo and eyes are covered with untouched cells from the same picture, and the clear light is tinted cyan; the microphone comes from the band's own photo of it (`LiquidLight3`, the first upload in git history), so it can hang still while the light moves |

The original photos are unchanged and still open full size from the Photos section. For the slides, the grey haze was
taken out (blacks set to black, clear areas set to lamp-bright), the pale ones were given a coloured gel (Bio, and the clear
parts of Events), and noise was smoothed.

The album cover got the same treatment, because the file it comes from has a grey veil over the blacks. Home and Photos show the
cleaned copy; link previews still use the original art. `Images/CuriosityAlbumCover.png` is untouched: to go back to it, put that
name in the three places in `index.html` that say `Images/LightShow/CuriosityAlbumCover.webp`.

## How to

**Book a show.** In the Events section, swap the "Nothing booked right now" card for the listing. Use the same three
lines as the past show below it: `event-date`, `event-venue`, `event-location`. After the show, add `event-past` to the
card and put "Past show" in front of the date.

**Add a song.** Add it to `playlist` as usual. It will play without any cues; the liquid just drifts. To make the page
move with it:

    pip install numpy scipy          (once; ffmpeg is needed too)
    python3 tools/song-lights.py "Music/NEW SONG.mp3" Music/Lights/new-song.bin

then add `lights: 'Music/Lights/new-song.bin'` to that song's line in `playlist`.

**Change a slide.** Save a 1600x900 WebP (quality around 70, 50 to 160 KB) over the old one. Photos with real blacks and
clean, bright colour work best; a hazy photo makes the whole section look grey.

**Swap a photo.** The grid is made for twelve. Replace the tile's small square WebP in `Images/Thumbs/`, then the same place in each of
the three lists that sit together in `index.html`: `galleryImages` (the file), `galleryAlts` (what is in it) and `gallerySizes`
(width/height, so its frame has the right shape before it arrives). Upright phones and tablets show the first tile at double size;
a tile with `data-upright` loads that picture there instead of its small square.

**Swap the band photo in the Bio.** Upright phones and tablets open the Bio with `Images/BOO_BandShot.webp` and the names under it,
left to right as people stand in the picture (`.band-shot`). Wide screens show the four faces instead (`.about-portraits`): two
either side of the story on computers and sideways tablets, all four in a row beside it on sideways phones. They are 560x560
squares in `Images/Headshots/`, cut from the first upload of the band photo (in git history), which is sharper than the WebP.
If the photo or the line-up changes, change both.

**Tune the light.** `SLIDES`, at the top of the engine, has one line per section: `lamp` is brightness, `speed` is how lively
the liquid is, `px` and `py` choose which part of the slide an upright phone sees.

**Open the shop.** Same as before: set `FOURTHWALL_STORE`. Preview with `?beta=pay`. The five pictures in `Images/Merch/` are drawings that
stand in until there are real product photos: save the photos over them, square, 600x600, same names.

**Switch off "lights only".** Set `LIGHTS_ONLY_AFTER` to `0` (it is a number of seconds).

**Add a title.** Titles are drawings, not a font. BUNCH OF OTHERS is traced from `BOO_LogoTransparent.png`; the
other words reuse its letters plus new ones drawn to match (A and M follow the I AM THE MOON cover). Letters that exist so far:
A B C D E F G H I L M N O P R S T U V W. Each word is one path in the sprite, and each title also carries its plain word for
screen readers and search engines. The section titles use a plainer C than the logo does: with the logo's C, which has a
tongue in the middle, COMING SOON reads as EOMING SOON. On phones the outline is drawn half as bold again (`--line`), or it
would be hair-thin at that size.

**Change an arcade button's picture.** The six drawings are `ico-brick`, `ico-creature`, `ico-clyde`, `ico-castle`, `ico-pick` and
`ico-snake` in the same sprite, one colour each on a 48 by 48 square. They take the button's own colour, so they turn black when
it lights up.

## How it behaves

- **The liquid has walls.** They sit just inside the picture, so however hard it is stirred the photo's edge never comes
  into view and nothing has to be mirrored or repeated to cover it.
- **Loading screen:** the lettering waits in the dark on the exact spot where the Home title is (`placeLoader()`), then the
  lamp comes on behind it. It clears as soon as the open section's slide, the album cover and the typeface are ready, and after
  2.5 seconds whatever happens. The other sections' pictures, the videos and the first game load after that (`html.settled`), so they
  can never hold the page up. Opening a section brings its own pictures at once.
- **Pressing play:** it answers at once, before the song has loaded. A ring runs out through the liquid from the record (or from the
  player, in the other sections), the lamp swells once and the title lights up (`BOOLight.drop(x, y)`). On Home the record slides out of its sleeve and
  turns at 33 1/3, label and all. The strip under the cover says "Loading", then "Playing" and the song's name in quotes. If a song
  will not load it says so, and the next press tries again.
- **Lights only:** once a song has played on Home for 20 seconds with nobody touching anything, the record and the buttons fade out and
  the band's name drifts to the middle of the light. Any touch, mouse move or key brings everything back, and that first
  touch never presses a button that could not be seen. Off with reduced motion.
- **Photo viewer:** the tiles step aside and the photo hangs in the dimmed light. Its buttons sit in the two black bars,
  or beside the photo on wide screens. On a touch screen a swipe changes the photo, and Back closes it instead of leaving the site.
  The photos before and after hang one screen away on either side, so a swipe never shows an empty screen. The tile's small picture
  stands in until the full photo arrives.
- **Stopping the song in the Arcade:** once a song has been played, upright phones and tablets keep the music button in
  the Arcade's black bar. Before that the bar stays empty, as it always was. Sideways there is no bar, so no button.
- **The ARCADE title:** it runs down both sides of the game, like the painted sides of an arcade cabinet, wherever the sides are free.
  Upright phones have no sides, so there it goes above the buttons. Upright tablets and short phone windows have room for neither
  and leave it out. `fitArcadeTitle()` measures which, and the game never makes room for it.
- **Arcade buttons:** touch screens show each game's name under its icon (beside it on upright tablets). The buttons are wider for
  it; the games kept their size. On big monitors the buttons grow with the screen, upwards, so no game moves.
- **Short phones in the Arcade:** an upright window 660px tall or less drops the bottom bar there, because it used to cover the foot of
  the game; everything sits 10px lower. A sideways one 345px tall or less gets a thinner frame, so all four sides show; the game
  sits 4px lower. Nothing in the game changes size.
- **Short phones in Events:** upright, 815px tall or less, the microphone is left out so both lists fit.
- **Phones and tablets:** 30 frames a second and fewer pixels. In the Arcade the light holds still, so the games get
  the whole phone. Computers run at up to 60, and at 30 in the Arcade.
- **Struggling device:** it lowers its own resolution first, then its frame rate. If lowering the resolution makes no
  difference (a battery saver is holding the frame rate down), it goes back to full sharpness.
- **No 3D graphics support:** the same slides show as still pictures. The same happens if a phone takes the graphics
  away during a visit, until it gives them back.
- **"Reduce motion" switched on:** each section shows its slide, still. Titles stop breathing, the record stops turning.
- **JavaScript switched off or blocked:** a short `<noscript>` block shows every section through its menu link, over a still slide.
- **Narrow window on a computer:** 768px wide or less, the Arcade's buttons used to slide under the menu bar and the game's foot under
  the bottom bar. The game is a little smaller there so everything fits. Phones and tablets are not affected.
- **Hidden tab or fullscreen game:** the light stops completely. Around a fullscreen game is the Arcade's slide with the lamp turned
  down: a picture, not the canvas, so the game has the whole device to itself (`--boo-fs-bg` in the styles sets how dark it is).
- **The song:** the engine reads the player's clock and looks up the cue file. The audio itself is never touched, so
  nothing about playback or volume changes. A kick presses the liquid outward and lights the
  title's glow, with a softer glow underneath for the voice and guitar. Cymbals catch the glints in the logo's eyes.
- **Lock screen and headphone buttons:** while a song plays, a phone shows its name and the cover instead of a web address, and can
  skip to the next song (`announce()`). Play and pause there are still the browser's own.
- **Flash safety:** a full-strength kick changes the picture's overall brightness by about 2%, far below the level that is a risk
  for photosensitive visitors, and pressing play swells the lamp once, not in a rhythm. Keep it that way: move the liquid, do not
  flash the lamp.

## Rules that keep it quick

- Never put a CSS `filter`, `mix-blend-mode` or `backdrop-filter` on `.light-room` or the canvas. The slides already carry
  their final colours. The old stacks of blended overlays were what made the site heavy.
- Panels are solid black, not glass. A see-through panel over moving light costs a full redraw every frame.
- The light is only drawn between the nav bar and the bottom bar (`--nav-h` and `--bar-h`, measured by the script).
- Paper edges are SVG pictures on `border-image`: `--paper`, `--chip`, `--chip-on`, `--mount`, and `--tile`, `--tile-on` (straighter
  sides, for the narrow arcade buttons on phones). They stretch to any size and take up
  no room in the layout, which is how the arcade frame was added without moving a game.
- `--title` is the shared title height. The photo and video grids subtract it when they work out their own size, so a
  title and its grid always fit one screen. Change it there, not per section.
