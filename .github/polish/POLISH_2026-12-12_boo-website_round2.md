# Polish: Bunch of Others website, after round 2

*Generated 2026-12-12 by Claude via the Polish protocol (Endenza `plugins/endenza/skills/polish/`). Baseline: [POLISH_2026-12-12_boo-website.md](POLISH_2026-12-12_boo-website.md); previous: [POLISH_2026-12-12_boo-website_postround.md](POLISH_2026-12-12_boo-website_postround.md).*

Round 2 against the 80.0 target. It added checks and tests, tightened the leaderboard rules and cleaned up docs. No visible copy on the site changed: the only page edits are one Content-Security-Policy meta line in each of the 11 pages. `.github/workflows/static.yml` and `.gitignore` were left alone because another open PR changes them. Every category was re-scored from the files at the round-2 head; line references in unchanged rows were moved to match the new line numbers.

**Polish complete: OVERALL 71.6/100 → 74.3/100 (Δ +2.7)**
  craft 70.2 → 73.8/100 · fit 73.0 → 74.8/100

Top 3 closed gaps:
1. quality.static Static checks: 4.0 → 8.0 (a no-install check of scripts, links, metadata, alt text, the policy meta and the leaderboard field lists, run as its own CI job)
2. security.privacy Privacy hygiene: 5.5 → 7.0 (see private notes)
3. quality.game-tests Game logic tests: 4.5 → 5.8 (six Neon Snake rules tests through the game's own update step)

Top 3 still open:
1. security.publish What the deploy publishes: at 4.0; an open PR changes the deploy, so this round did not touch it.
2. repo.license License and reuse: at 3.5; owner decision.
3. perf.assets Asset hygiene: at 4.3; `_unused/` and an unlinked 1.8 MB favicon are the owner's call.

Reports:
- `.github/polish/POLISH_2026-12-12_boo-website.md` (audit + plan)
- `.github/polish/POLISH_2026-12-12_boo-website_postround.md` (round 1)
- `.github/polish/POLISH_2026-12-12_boo-website_round2.md` (this re-rate)

**What round 2 changed:**

- `tools/check-static.mjs` (new, `npm run check`): parses every inline script and JSON block, checks every relative link, the manifest icons, the page metadata, sitemap and robots, alt text and iframe titles, the policy meta on every page, and that each field a game writes to a leaderboard is in that collection's field list in `firestore.rules`.
- `.github/workflows/test.yml`: a Static checks job beside the Playwright job (the deploy waits on both); actions pinned to commit shas.
- `tests/e2e/game-rules.spec.js` (new): six Neon Snake rules tests (scoring, double points, plain move, wrap-around, self-collision, tail chase).
- `tests/e2e/critical-paths.spec.js`: test 10 now checks the 640:718 shape and that the box fits the viewport; new test 22 checks the four streaming and social links.
- `firestore.rules`: tighten rules (per-collection field lists, server timestamp, bounds). Not deployed: the file still has to be confirmed against the live console first.
- A baseline Content-Security-Policy meta in all 11 pages.
- Status lines at the top of five design and plan docs; repo-relative paths in two agent notes and the 2026-06-02 audit; the charter's font row matches CLAUDE.md; README, AGENTS.md and CLAUDE.md name the new checks and counts.

**Checks at the round 2 head:**

- `node tools/check-static.mjs`: OK (23 inline scripts, 3 JSON blocks, 56 local links, 28 images, 3 iframes, 7 leaderboard writes across 11 pages). A deliberate syntax error, a broken image path and an extra leaderboard field each made it fail.
- CI on cd18105 (E2E tests workflow): Static checks passed; Playwright 145 passed, 34 skipped by design, 1 flaky (test 17 on mobile-ios, passed on retry).
- `git grep /Users/`: no matches.

## 2. Per-theme tables

### Documentation

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| DOCS1 | README first screen | 8.0 | 7.5 | 5 | 7.8 | 2.5 | First screen now says what the site is, who it serves and its status (README.md:5-7); arcade table as shipped (README.md:25-40); how to run, test and deploy with the real test counts (README.md:51-79); repo map and records (README.md:81-106). No screenshot of the site or a game. Fit: A reviewer now sees the tests, the gated deploy and the records; a picture of the site would carry the band side. Weight: The portfolio links here and the README is the first thing a reviewer reads. Evidence: `README.md:5`, `README.md:62`, `README.md:81` |
| DOCS2 | Claims match the code | 8.5 | 8.0 | 4 | 8.3 | 2.0 | README test counts and the new static and rules suites match the files (README.md:64-73, tests/e2e/critical-paths.spec.js:4); the charter's font row now matches CLAUDE.md (.claude/PROJECT_CHARTER.md:53, CLAUDE.md:29-33); AGENTS.md and CLAUDE.md name the same suites (AGENTS.md:22, CLAUDE.md:22). Fit: The one stale public claim from round 1 is fixed; claims still rely on a manual pass each V1 batch. Weight: Wrong claims in a public README cost trust faster than missing ones. Evidence: `README.md:64`, `.claude/PROJECT_CHARTER.md:53`, `AGENTS.md:22`, `CLAUDE.md:22` |
| DOCS3 | Docs map | 8.0 | 8.0 | 3 | 8.0 | 2.0 | docs/README.md lists all 20 docs in three groups (design and specs, plans, dated records) with one line each (docs/README.md:7-37). Fit: A reviewer can find the design work in one step. Weight: Twenty documents with no index hide the best work in the repo. Evidence: `docs/README.md:7`, `docs/README.md:22` |
| DOCS4 | Agent guidance files | 7.5 | 7.5 | 2 | 7.5 | 2.5 | AGENTS.md now agrees with CLAUDE.md on tests and fonts (AGENTS.md:22, AGENTS.md:29-31); it still lacks the V1_240 to V1_514 notes CLAUDE.md carries (CLAUDE.md:267-310). Fit: Facts agree; the two files still drift by design. Weight: Matters for how future work stays safe, less for a reader. Evidence: `AGENTS.md:22`, `CLAUDE.md:267` |
| DOCS5 | Design and audit records | 8.5 | 8.5 | 3 | 8.5 | 1.5 | Each design and plan doc now opens with a dated status line saying whether it is current, a record or a proposal (docs/ARCADE_UI_SPEC.md:3, docs/PROGRESSION_DESIGN.md:3, docs/RELICS_DESIGN.md:3, docs/BOO_WORLD_PROMPT.md:3, docs/MERCH_PLAN_fourthwall.md:3); all are linked from docs/README.md:9-20. Fit: A reviewer can tell at the top of each doc how far to trust it. Weight: These are the strongest evidence of method for a reviewer. Evidence: `docs/ARCADE_UI_SPEC.md:3`, `docs/PROGRESSION_DESIGN.md:3`, `docs/README.md:9` |

### Main site

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| SITE1 | Story and music discovery | 8.0 | 8.0 | 5 | 8.0 | 2.0 | Home links to Instagram, YouTube, Apple Music and Spotify (index.html:9827-9830), now held by test 22: four https links on the expected hosts, each opening a new tab with rel=noopener (tests/e2e/critical-paths.spec.js:249); JSON-LD MusicGroup and the meta description are held by the static check (tools/check-static.mjs:139). Not seen rendered here (no browser). Fit: Directly serves fans and new listeners. Weight: The charter's mission is story, music and paths to streaming. Evidence: `index.html:9827`, `tests/e2e/critical-paths.spec.js:249`, `tools/check-static.mjs:139` |
| SITE2 | Section navigation | 8.0 | 8.0 | 4 | 8.0 | 2.0 | Fixed sections with 0.25s fades and a 550ms cooldown (CLAUDE.md:75-78); clicks during a transition are ignored with a 2s safety reset (CLAUDE.md:301); test 3 checks exactly one active section (tests/e2e/critical-paths.spec.js:41). Fit: Core to the single-page experience the charter describes. Weight: Every visit moves through the fixed sections. Evidence: `CLAUDE.md:75`, `tests/e2e/critical-paths.spec.js:41`, `index.html:10781` |
| SITE3 | Music player | 7.5 | 8.0 | 3 | 7.8 | 2.5 | Pill player with saved preference (V1_165, CLAUDE.md:264); tests 13 and 18 check its label and the mobile collapse (tests/e2e/critical-paths.spec.js:121-148); arcade music yields to it (Games/boo-music.js:8). Fit: Lets a visitor hear the band without leaving. Weight: Plays the band's own tracks; secondary to streaming links. Evidence: `tests/e2e/critical-paths.spec.js:121`, `Games/boo-music.js:8` |
| SITE4 | Photos, merch and events | 7.5 | 7.5 | 2 | 7.5 | 2.5 | 12 photos with thumbnails and a lightbox (tests/e2e/critical-paths.spec.js:54-87); merch is gated behind one store constant (index.html:148) so it stays COMING SOON until set. Fit: Merch is not live, so that section mostly signals a future plan. Weight: Supporting sections; useful but not the reason people come. Evidence: `index.html:148`, `tests/e2e/critical-paths.spec.js:54` |
| SITE5 | Psychedelic visual system | 7.0 | 8.5 | 4 | 7.8 | 3.0 | Nine overlay layers with one shared cross-browser rule set since V1_468 (CLAUDE.md:288); all in one 13,606-line index.html with inline CSS, so the system has no separable stylesheet. Fit: Strong fit to the band; the single file makes it hard to review or reuse. Weight: The look is the band's identity and the charter's quality bar. Evidence: `CLAUDE.md:288`, `index.html:328` |

### Arcade

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| ARCADE1 | Breadth and depth | 8.5 | 8.5 | 4 | 8.5 | 1.5 | Six live pills plus a hidden Space Shooter (index.html:9987-10009) and an unlinked BOO World, now stated in the README (README.md:31-38); Survivors has 6 levels, 28 achievements and a versioned meta save (CLAUDE.md:38, Games/neon-survivors.html:10823). Fit: Gives fans a reason to return. Weight: Seven games is the site's headline feature. Evidence: `index.html:9987`, `README.md:31`, `Games/neon-survivors.html:10823` |
| ARCADE2 | Embed and frame contract | 8.5 | 8.0 | 4 | 8.3 | 2.0 | One 640:718 stage on every device (CLAUDE.md:130); test 10 now checks the computed box is 640:718 within 1% and sits inside the viewport on all five projects (tests/e2e/critical-paths.spec.js:207-247); test 8 checks every pill's aspect (tests/e2e/critical-paths.spec.js:89). Green in CI on the round-2 head. Fit: Keeps games usable on phones, iPads and desktop. Weight: Aspect ratio is called sacred in CLAUDE.md; a broken frame breaks every game. Evidence: `tests/e2e/critical-paths.spec.js:238`, `tests/e2e/critical-paths.spec.js:89`, `CLAUDE.md:130` |
| ARCADE3 | Cross-game UI | 7.5 | 8.0 | 3 | 7.8 | 2.5 | docs/ARCADE_UI_SPEC.md sets menus, corner buttons, pause and score flows; leaderboards have designed loading and empty states (Games/neon-tower-defense.html:9950, Games/neon-tower-defense.html:9991). Fit: Makes the arcade feel like one product. Weight: One look across seven games is part of the Apple-caliber bar. Evidence: `docs/ARCADE_UI_SPEC.md`, `Games/neon-tower-defense.html:9991` |
| ARCADE4 | Game audio | 8.0 | 7.5 | 3 | 7.8 | 2.5 | Procedural chiptune engine shared by six games with title, game and game-over states and fades (Games/boo-music.js:1-12, Games/neon-snake.html:3552); only mute, no separate music and sound volume in most games. Fit: Fits a band site; music yields to the band's own player. Weight: Sound carries the feel of the games. Evidence: `Games/boo-music.js:1`, `Games/neon-snake.html:3552` |
| ARCADE5 | Leaderboards | 8.5 | 8.0 | 4 | 8.3 | 2.0 | All seven games escape names before rendering (Games/neon-brickbreaker.html:6618), guard double submits and fall back to local scores offline; a static check now fails CI if a game writes a field its collection's rules do not list (tools/check-static.mjs:171-195), so a game change cannot silently break leaderboard writes. Fit: Serves the replay loop the arcade depends on. Weight: Global scores are the social hook of the arcade. Evidence: `Games/neon-brickbreaker.html:6618`, `tools/check-static.mjs:171`, `firestore.rules:51` |
| ARCADE6 | Game feel | 6.5 | 7.0 | 3 | 6.8 | 3.5 | Read from code only: dt-scaled movement in several games (CLAUDE.md:297); reduced-motion handling in all seven files; screen shake in Survivors, Dig and Clyde (Games/neon-dig.html:7379) with no hit-stop anywhere (no match in Games/). Fit: Good enough for a band arcade; not proven in play here. Weight: Feel decides whether a visitor plays a second run. Evidence: `CLAUDE.md:297`, `Games/neon-dig.html:7379` |
| ARCADE7 | Game performance | 7.0 | 7.0 | 3 | 7.0 | 3.0 | Baked glow sprites replaced per-frame shadowBlur (CLAUDE.md:38); pause on tab hide (Games/neon-brickbreaker.html:5864, Games/neon-dig.html:15595); no frame budget test with a pass mark. Fit: Fits the mobile-first charter; numbers live in docs, not tests. Weight: Phones are the main target and the games are canvas-heavy. Evidence: `Games/neon-brickbreaker.html:5864`, `CLAUDE.md:38` |
| ARCADE8 | Game source structure | 4.5 | 6.0 | 2 | 5.3 | 5.5 | Each game is one HTML file; neon-survivors.html is 42,686 lines and 2.4 MB; the Firebase config block is repeated in all seven files (Games/neon-snake.html:4033, Games/neon-dig.html:2935). Fit: The no-build-step rule in the charter explains single files, but a reviewer cannot read a 42k-line file. Weight: Matters to a code reviewer; players never see it. Evidence: `Games/neon-survivors.html`, `Games/neon-snake.html:4033`, `.claude/PROJECT_CHARTER.md` |
| ARCADE9 | Saves and progression | 8.0 | 8.0 | 2 | 8.0 | 2.0 | survivors_meta is versioned and additive-only (Games/neon-survivors.html:10823, CLAUDE.md:38); iOS WebView localStorage guards were added in V1_162-V1_168 (CLAUDE.md:265). Fit: Protects player progress across updates. Weight: Only the flagship game has a long save. Evidence: `Games/neon-survivors.html:10823`, `CLAUDE.md:265` |

### Mobile

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| MOBILE1 | Phone layout | 7.5 | 8.0 | 5 | 7.8 | 2.5 | Two phone projects run in CI (playwright.config.js:23-24) with a no-overflow test (tests/e2e/arcade-games.spec.js:38); a 412px target device is named (CLAUDE.md:136); not run here (no browser). Fit: Directly serves the mobile-first charter. Weight: Most fans arrive on a phone. Evidence: `playwright.config.js:23`, `tests/e2e/arcade-games.spec.js:38` |
| MOBILE2 | iPad coverage | 8.0 | 8.0 | 3 | 8.0 | 2.0 | Two WebKit iPad projects (playwright.config.js:28-29) and an iPad overflow test (tests/e2e/critical-paths.spec.js:278). Fit: Guards the V1_153-V1_160 spacing work. Weight: A large share of the layout work was iPad-specific. Evidence: `playwright.config.js:28`, `tests/e2e/critical-paths.spec.js:278` |
| MOBILE3 | iOS wrapper | 6.5 | 6.5 | 2 | 6.5 | 3.5 | Capacitor wrapper with a sync script (mobile/build-www.sh); the README no longer points to a local-only file (mobile/README.md:5); App Store status is not stated. Fit: In progress per the charter; status is not stated in one place. Weight: A side lane; not part of the site visitors use. Evidence: `mobile/build-www.sh`, `mobile/README.md:5` |

### Testing and CI

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| QUALITY1 | E2E suite | 8.0 | 8.0 | 5 | 8.0 | 2.0 | 22 critical-path, 8 arcade and 6 game-rules tests on 5 projects (tests/e2e/critical-paths.spec.js:3-12); test 10 now asserts the 640:718 shape (tests/e2e/critical-paths.spec.js:238) and test 22 the streaming links. CI run on the round-2 head: 145 passed, 34 skipped by design, 1 flaky (test 17, mobile bio scroll on iOS, passed on retry). Fit: The gate now checks shapes and rules, not only that things load; one older test is flaky on WebKit. Weight: The deploy only runs when this suite passes. Evidence: `tests/e2e/critical-paths.spec.js:238`, `tests/e2e/critical-paths.spec.js:249`, `tests/e2e/game-rules.spec.js:39` |
| QUALITY2 | Deploy gate | 9.0 | 9.0 | 4 | 9.0 | 1.0 | Deploy runs only after the E2E workflow succeeds on main and checks out the tested sha (.github/workflows/static.yml:11, :35, :47); that workflow now has a static-check job beside Playwright, and its actions are pinned to commit shas (.github/workflows/test.yml:17-32, :41-43, :61). The deploy workflow's own actions are still on tags (.github/workflows/static.yml:42-57), left alone while another open PR changes that file. Fit: Exactly what a live fan site needs. Weight: Stops red builds from reaching the live band site. Evidence: `.github/workflows/test.yml:17`, `.github/workflows/test.yml:41`, `.github/workflows/static.yml:35` |
| QUALITY3 | Game logic tests | 5.5 | 6.0 | 3 | 5.8 | 4.5 | Neon Snake's rules now have six tests that drive the game's own update() on a set board: eating scores 10 and grows, double points scores 20, a plain move, wrap-around walls, death on the body and the legal tail chase (tests/e2e/game-rules.spec.js:39-108), green in CI. The other six games are still only boot-tested (tests/e2e/arcade-games.spec.js:17). Fit: One of seven games has its scoring and death rules held; the flagship Survivors and the default Brickbreaker do not yet. Weight: Balance and scoring bugs were found by hand in past audits. Evidence: `tests/e2e/game-rules.spec.js:39`, `tests/e2e/arcade-games.spec.js:17` |
| QUALITY4 | Static checks | 8.0 | 8.0 | 2 | 8.0 | 2.0 | tools/check-static.mjs (plain Node, no install) parses all 23 inline scripts and the JSON files, checks 56 local links and the manifest icons, the page metadata and sitemap host, alt text on 28 images and titles on 3 iframes, a baseline security policy meta on all 11 pages, and the leaderboard field lists (tools/check-static.mjs:1-19); it runs as its own CI job and as npm run check (.github/workflows/test.yml:17-32, package.json:8). A deliberate syntax error and a broken image path both made it fail locally. Fit: A broken inline script or link now fails in seconds, before the browser suite starts. Weight: Cheap guard against syntax slips in very large files. Evidence: `tools/check-static.mjs:1`, `.github/workflows/test.yml:17`, `package.json:8` |

### Security and privacy

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| SECURITY1 | Firestore rules | 7.0 | 7.0 | 4 | 7.0 | 3.0 | See private notes. Fit: See private notes. Weight: The only server-side trust boundary for the leaderboards. Evidence: `firestore.rules:51`, `tools/check-static.mjs:171` |
| SECURITY2 | Untrusted text rendering | 8.5 | 8.5 | 4 | 8.5 | 1.5 | See private notes. Fit: See private notes. Weight: Leaderboard names are attacker-writable and shown to every visitor. Evidence: `Games/neon-brickbreaker.html:6618`, `Games/neon-tower-defense.html:10008` |
| SECURITY3 | Browser hardening | 5.5 | 6.5 | 2 | 6.0 | 4.5 | See private notes. Fit: See private notes. Weight: GitHub Pages cannot set headers, so this is limited by hosting. Evidence: `index.html:5`, `tools/check-static.mjs:112` |
| SECURITY4 | Privacy hygiene | 7.0 | 7.0 | 3 | 7.0 | 3.0 | See private notes. Fit: See private notes. Weight: The repo and site are public. Evidence: `.claude/PROJECT_CHARTER.md:13`, `.claude/README-ENSEMBLE.md:25`, `docs/AUDIT_2026-06-02_whole-platform.md:309` |
| SECURITY5 | What the deploy publishes | 4.0 | 4.0 | 4 | 4.0 | 6.0 | See private notes. Fit: See private notes. Weight: Anything in the upload ends up on the band's web host. Evidence: `.github/workflows/static.yml:54`, `_unused` |
| SECURITY6 | Secrets in source | 8.5 | 9.0 | 3 | 8.8 | 1.5 | See private notes. Fit: See private notes. Weight: A leaked key in a public repo is the classic failure. Evidence: `Games/neon-brickbreaker.html:6237`, `index.html:13` |

### Performance and assets

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| PERF1 | Page weight | 6.5 | 7.0 | 3 | 6.8 | 3.5 | index.html is 616 KB with inline CSS and JS (13,606 lines); photos converted to WebP at q70 (CLAUDE.md:260); gallery uses thumbnails (Images/Thumbs). Fit: Acceptable for a rich site; no measured load numbers in the repo. Weight: First load decides whether a phone visitor stays. Evidence: `index.html`, `Images/Thumbs`, `CLAUDE.md:260` |
| PERF2 | Asset hygiene | 4.0 | 4.5 | 3 | 4.3 | 6.0 | _unused/ holds a 176 MB third-party music pack with no license file that no code uses (game music is procedural per CLAUDE.md:36); Images/Favicon/favicon.svg is 1.8 MB and unlinked (index.html:85). Fit: Weight with no player value. Weight: Unused bulk slows clones and deploys. Evidence: `_unused`, `Images/Favicon/favicon.svg`, `index.html:85` |
| PERF3 | Loading strategy | 8.0 | 8.0 | 2 | 8.0 | 2.0 | Firebase deferred via requestIdleCallback, preconnect hints and lazy iframes (CLAUDE.md:252); 12 loading=lazy elements in index.html. Fit: Fits the mobile-first goal. Weight: Helps the first screen on phones. Evidence: `CLAUDE.md:252`, `index.html:92` |

### Accessibility and discovery

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| ACCESS1 | Accessibility | 8.0 | 7.5 | 3 | 7.8 | 2.5 | Skip link (index.html:9682), main landmark, lang en-CA, five reduced-motion blocks; the static check now fails CI on any img without alt, iframe without title or page without lang across all 11 pages (tools/check-static.mjs:97-110). No full automated a11y scan. Fit: Good for a heavy-effects site. Weight: Keyboard and screen-reader fans count. Evidence: `index.html:9682`, `tools/check-static.mjs:97` |
| ACCESS2 | Search, sharing and install | 8.5 | 8.0 | 3 | 8.3 | 2.0 | Canonical, OG image, JSON-LD MusicGroup, manifest link and description are held by the static check, which also checks every sitemap URL is on the canonical host and exists, the OG image file exists, and robots.txt names the sitemap (tools/check-static.mjs:139-169); sitemap lastmod is 2026-09-28. Fit: Serves discovery directly. Weight: New listeners find the band through search and shares. Evidence: `tools/check-static.mjs:139`, `index.html:25`, `sitemap.xml` |

### Repo hygiene

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| REPO1 | Repo layout | 7.5 | 7.0 | 3 | 7.3 | 3.0 | README now maps every top-level folder and says what is live (README.md:81-100); _unused/ still sits at the root and BOO World ships unlinked. Fit: A reviewer can orient in one read; the leftovers still cost a little trust. Weight: Layout is the first impression after the README. Evidence: `README.md:81`, `Games/boo-world.html` |
| REPO2 | License and reuse | 3.0 | 4.0 | 3 | 3.5 | 7.0 | No LICENSE file; a third-party music pack with no license file is committed and published (_unused); humans.txt credits it (humans.txt:20). Fit: Fine for a private band site, weak for a public showcase. Weight: Without a license nobody may reuse the code; third-party audio needs its terms. Evidence: `humans.txt:20`, `_unused` |

## 3. Composite score (importance-weighted /100)

```
theme                              CRAFT/10  FIT/10    WEIGHT(Σraw)   contrib
─────────────────────────────────────────────────────────────────────────────
Documentation (5 cats)                 8.15    7.88      17 (13.4%)     10.73
Main site (5 cats)                     7.64    8.06      18 (14.2%)     11.12
Arcade (9 cats)                        7.64    7.66      28 (22.0%)     16.87
Mobile (3 cats)                        7.45    7.70      10 ( 7.9%)      5.96
Testing and CI (4 cats)                7.75    7.86      14 (11.0%)      8.60
Security and privacy (6 cats)          6.78    6.95      20 (15.7%)     10.81
Performance and assets (3 cats)        5.94    6.31       8 ( 6.3%)      3.86
Accessibility and discovery (2 cats)     8.25    7.75       6 ( 4.7%)      3.78
Repo hygiene (2 cats)                  5.25    5.50       6 ( 4.7%)      2.54
─────────────────────────────────────────────────────────────────────────────
Σraw weight = 127
Overall Craft /100 = 10 × Σ(wᵢ·craftᵢ) = 73.8
Overall Fit   /100 = 10 × Σ(wᵢ·fitᵢ)   = 74.8
OVERALL       /100 = (Craft + Fit) / 2 = 74.3
```

**OVERALL 74.3 / 100** (craft 73.8, fit 74.8).

Bars: OVERALL ≥ 80: not met. No craft or fit below 7: not met (arcade.feel, arcade.game-source, mobile.ios-wrapper, quality.game-tests, security.hardening, security.publish, perf.weight, perf.assets, repo.license). Every weight-5 category at 8 or more: not met (docs.readme, mobile.phone).

## 4. Top 10 highest-leverage gaps

| # | Gap | Category | Gap × weight | Estimated cost | Round target |
|---|---|---|---|---|---|
| 1 | site-only changes the live deploy; Kevin's call. | security.publish What the deploy publishes | 24.0 | S | deferred |
| 2 | license and third-party are Kevin's decisions. | repo.license License and reuse | 21.0 | S | deferred |
| 3 | unused-gone is Kevin's call (kept on purpose). | perf.assets Asset hygiene | 18.0 | S | deferred |
| 4 | Add rules tests for Brickbreaker and Clyde's Big Jump the same way. | quality.game-tests Game logic tests | 13.5 | L | R3 |
| 5 | Add a screenshot of the home section and the arcade (needs a browser). | docs.readme README first screen | 12.5 | S | R2 |
| 6 | Add per-section checks. | mobile.phone Phone layout | 12.5 | M | R2 |
| 7 | Commit reference frames (frames) once a browser is available. | site.visual Psychedelic visual system | 12.0 | M | deferred |
| 8 | console-match needs Kevin and the Firebase console. | security.firestore Firestore rules | 12.0 | M | deferred |
| 9 | Extract shared-fb with Kevin's approval (arcade architecture is a gated change). | arcade.game-source Game source structure | 11.0 | M | deferred |
| 10 | Record a played review (played) and consider juice.hit-stop. | arcade.feel Game feel | 10.5 | L | deferred |

## Deltas against round 1

OVERALL 71.6 → 74.3 (Δ +2.7); craft 70.2 → 73.8; fit 73.0 → 74.8.

| Category | Before | After | Δ |
|---|---|---|---|
| docs.claims Claims match the code | 7.5 | 8.3 | +0.8 |
| docs.design-docs Design and audit records | 8.0 | 8.5 | +0.5 |
| site.story-music Story and music discovery | 7.8 | 8.0 | +0.2 |
| arcade.frame Embed and frame contract | 8.0 | 8.3 | +0.3 |
| arcade.leaderboards Leaderboards | 8.0 | 8.3 | +0.3 |
| quality.e2e E2E suite | 7.5 | 8.0 | +0.5 |
| quality.gate Deploy gate | 8.8 | 9.0 | +0.2 |
| quality.game-tests Game logic tests | 4.5 | 5.8 | +1.3 |
| quality.static Static checks | 4.0 | 8.0 | +4.0 |
| security.firestore Firestore rules | 6.3 | 7.0 | +0.7 |
| security.hardening Browser hardening | 5.0 | 6.0 | +1.0 |
| security.privacy Privacy hygiene | 5.5 | 7.0 | +1.5 |
| access.a11y Accessibility | 7.5 | 7.8 | +0.3 |
| access.seo Search, sharing and install | 8.0 | 8.3 | +0.3 |

## Stall guard

Round 2 closed 2.7 of the 8.4 points between 71.6 and the 80.0 target, which is 32% of the remaining gap, so it was not a weak round.

Round 3 can take more test rows: rules tests for Brickbreaker and Clyde's Big Jump, per-section phone and iPad checks, a keyboard navigation test, a music player preference test and a page-weight budget. Those are worth roughly 1.5 to 2.5 points. The rest of the distance to 80 sits in rows that wait on the owner: what the deploy publishes (an open PR), the license, `_unused/` and the Firestore console.

## Open questions for human judgment

1. Merge or close the open PR that limits the Pages upload to the site files (security.publish).
2. `_unused/Game Music/` and the unlinked `Images/Favicon/favicon.svg`: keep, move or remove? (perf.assets)
3. Which license, if any, for the code? (repo.license)
4. Confirm `firestore.rules` against the live console and deploy it when it matches. See private notes.
5. Should AGENTS.md defer to CLAUDE.md instead of keeping a full copy?
6. Should BOO World join the arcade, or stay an unlinked file?
