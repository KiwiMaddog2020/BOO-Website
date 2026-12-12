# Polish: Bunch of Others website, whole repo (round 1 re-rate)

*Generated 2026-12-12 by Claude via the Polish protocol (Endenza `plugins/endenza/skills/polish/`). Baseline: [POLISH_2026-12-12_boo-website.md](POLISH_2026-12-12_boo-website.md).*

**Polish complete: OVERALL 68.0/100 → 71.6/100 (Δ +3.6)**
  craft 66.3 → 70.2/100 · fit 69.6 → 73.0/100

Top 3 closed gaps:
1. docs.docs-index Docs map: 3.5 → 8.0 (new `docs/README.md` lists all 20 docs as design, plan or dated record)
2. docs.readme README first screen: 5.3 → 7.8 (status, the arcade as shipped, run, test and deploy, repo map, records)
3. docs.claims Claims match the code: 5.0 → 7.5 (arcade list, fonts and AGENTS.md test and font lines now match the code and CLAUDE.md)

Top 3 still open:
1. security.publish What the deploy publishes: at 4.0; the Pages upload is the whole repo, and narrowing it changes the live deploy, so it is Kevin's call.
2. repo.license License and reuse: at 3.5; no license, and a third-party music pack with no license file is committed and published. Owner decision.
3. quality.game-tests Game logic tests: at 4.5; score and game-over rules have no tests, and writing them needs a browser and real play data.

Reports:
- `.github/polish/POLISH_2026-12-12_boo-website.md` (audit + plan)
- `.github/polish/POLISH_2026-12-12_boo-website_postround.md` (this re-rate)

## What round 1 changed

All changes are text: docs, agent notes and test comments. No site page, game, style or test logic changed.

- `README.md`: rewritten. What the site is and who it serves, status, the arcade as it ships (six live games, Space Shooter hidden, BOO World unlinked), fonts as CLAUDE.md states them, how to run, the test suite with its real counts, the gated deploy, a map of every top-level folder, and where the records live.
- `docs/README.md`: new index of all 20 docs.
- `AGENTS.md`: test suite and arcade font lines now match CLAUDE.md.
- `tests/e2e/critical-paths.spec.js`: file header (21 tests, five projects) and test 10's name and comments describe what the test checks today. Logic unchanged.
- `mobile/README.md`: removed a pointer to a file that exists only on a local machine.

Every category was re-scored from the files at the new HEAD. Two rows gained a v1 item found during the re-rate: `quality.e2e` shape-check (test 10 checks only a non-zero size) and `repo.structure` no-leftovers.

## 2. Per-theme tables

### Documentation

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| DOCS1 | README first screen | 8.0 | 7.5 | 5 | 7.8 | 2.5 | First screen now says what the site is, who it serves and its status (README.md:5-7); arcade table as shipped (README.md:25-40); how to run, test and deploy with the real test counts (README.md:51-73); repo map and records (README.md:75-98). No screenshot of the site or a game. Fit: A reviewer now sees the tests, the gated deploy and the records; a picture of the site would carry the band side. Weight: The portfolio links here and the README is the first thing a reviewer reads. Evidence: `README.md:5`, `README.md:62`, `README.md:75` |
| DOCS2 | Claims match the code | 7.5 | 7.5 | 4 | 7.5 | 2.5 | README arcade list matches the pills (README.md:31-38, index.html:10004) and fonts match CLAUDE.md (README.md:49, CLAUDE.md:29-33); AGENTS.md test and font lines now match (AGENTS.md:22, AGENTS.md:31). The charter's stack table still lists Orbitron for games (.claude/PROJECT_CHARTER.md:53). Fit: Public claims now hold; one stale line remains in a file that is Kevin's to edit. Weight: Wrong claims in a public README cost trust faster than missing ones. Evidence: `README.md:31`, `README.md:49`, `AGENTS.md:22`, `.claude/PROJECT_CHARTER.md:53` |
| DOCS3 | Docs map | 8.0 | 8.0 | 3 | 8.0 | 2.0 | docs/README.md lists all 20 docs in three groups (design and specs, plans, dated records) with one line each (docs/README.md:7-37). Fit: A reviewer can find the design work in one step. Weight: Twenty documents with no index hide the best work in the repo. Evidence: `docs/README.md:7`, `docs/README.md:22` |
| DOCS4 | Agent guidance files | 7.5 | 7.5 | 2 | 7.5 | 2.5 | AGENTS.md now agrees with CLAUDE.md on tests and fonts (AGENTS.md:22, AGENTS.md:29-31); it still lacks the V1_240 to V1_514 notes CLAUDE.md carries (CLAUDE.md:267-310). Fit: Facts agree; the two files still drift by design. Weight: Matters for how future work stays safe, less for a reader. Evidence: `AGENTS.md:22`, `CLAUDE.md:267` |
| DOCS5 | Design and audit records | 8.0 | 8.0 | 3 | 8.0 | 2.0 | Design docs are now linked from the docs index and the README (docs/README.md:9-14, README.md:27); the docs still carry no status line of their own. Fit: The design work is now findable. Weight: These are the strongest evidence of method for a reviewer. Evidence: `docs/README.md:9`, `docs/PROGRESSION_DESIGN.md`, `docs/POLISH_2026-09-28_glowup.md:388` |

### Main site

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| SITE1 | Story and music discovery | 7.5 | 8.0 | 5 | 7.8 | 2.5 | Home section links to Instagram, YouTube, Apple Music and Spotify (index.html:9826-9829), JSON-LD MusicGroup (index.html:46) and a meta description (index.html:23); not seen rendered here (no browser). Fit: Directly serves fans and new listeners. Weight: The charter's mission is story, music and paths to streaming. Evidence: `index.html:23`, `index.html:46`, `index.html:9826` |
| SITE2 | Section navigation | 8.0 | 8.0 | 4 | 8.0 | 2.0 | Fixed sections with 0.25s fades and a 550ms cooldown (CLAUDE.md:75-78); clicks during a transition are ignored with a 2s safety reset (CLAUDE.md:301); test 3 checks exactly one active section (tests/e2e/critical-paths.spec.js:41). Fit: Core to the single-page experience the charter describes. Weight: Every visit moves through the fixed sections. Evidence: `CLAUDE.md:75`, `tests/e2e/critical-paths.spec.js:41`, `index.html:10780` |
| SITE3 | Music player | 7.5 | 8.0 | 3 | 7.8 | 2.5 | Pill player with saved preference (V1_165, CLAUDE.md:264); tests 13 and 18 check its label and the mobile collapse (tests/e2e/critical-paths.spec.js:121-148); arcade music yields to it (Games/boo-music.js:8). Fit: Lets a visitor hear the band without leaving. Weight: Plays the band's own tracks; secondary to streaming links. Evidence: `tests/e2e/critical-paths.spec.js:121`, `Games/boo-music.js:8` |
| SITE4 | Photos, merch and events | 7.5 | 7.5 | 2 | 7.5 | 2.5 | 12 photos with thumbnails and a lightbox (tests/e2e/critical-paths.spec.js:54-87); merch is gated behind one store constant (index.html:147) so it stays COMING SOON until set. Fit: Merch is not live, so that section mostly signals a future plan. Weight: Supporting sections; useful but not the reason people come. Evidence: `index.html:147`, `tests/e2e/critical-paths.spec.js:54` |
| SITE5 | Psychedelic visual system | 7.0 | 8.5 | 4 | 7.8 | 3.0 | Nine overlay layers with one shared cross-browser rule set since V1_468 (CLAUDE.md:288); all in one 13,606-line index.html with inline CSS, so the system has no separable stylesheet. Fit: Strong fit to the band; the single file makes it hard to review or reuse. Weight: The look is the band's identity and the charter's quality bar. Evidence: `CLAUDE.md:288`, `index.html:327` |

### Arcade

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| ARCADE1 | Breadth and depth | 8.5 | 8.5 | 4 | 8.5 | 1.5 | Six live pills plus a hidden Space Shooter (index.html:9986-10008) and an unlinked BOO World, now stated in the README (README.md:31-38); Survivors has 6 levels, 28 achievements and a versioned meta save (CLAUDE.md:38, Games/neon-survivors.html:10822). Fit: Gives fans a reason to return. Weight: Seven games is the site's headline feature. Evidence: `index.html:9986`, `README.md:31`, `Games/neon-survivors.html:10822` |
| ARCADE2 | Embed and frame contract | 8.0 | 8.0 | 4 | 8.0 | 2.0 | One 640:718 stage on every device and in fullscreen (CLAUDE.md:130), a postMessage fullscreen bridge (CLAUDE.md:309), test 8 checks every pill's aspect (tests/e2e/critical-paths.spec.js:89). Fit: Keeps games usable on phones, iPads and desktop. Weight: Aspect ratio is called sacred in CLAUDE.md; a broken frame breaks every game. Evidence: `CLAUDE.md:130`, `tests/e2e/critical-paths.spec.js:89`, `docs/ARCADE_UI_SPEC.md` |
| ARCADE3 | Cross-game UI | 7.5 | 8.0 | 3 | 7.8 | 2.5 | docs/ARCADE_UI_SPEC.md sets menus, corner buttons, pause and score flows; leaderboards have designed loading and empty states (Games/neon-tower-defense.html:9949, Games/neon-tower-defense.html:9990). Fit: Makes the arcade feel like one product. Weight: One look across seven games is part of the Apple-caliber bar. Evidence: `docs/ARCADE_UI_SPEC.md`, `Games/neon-tower-defense.html:9990` |
| ARCADE4 | Game audio | 8.0 | 7.5 | 3 | 7.8 | 2.5 | Procedural chiptune engine shared by six games with title, game and game-over states and fades (Games/boo-music.js:1-12, Games/neon-snake.html:3551); only mute, no separate music and sound volume in most games. Fit: Fits a band site; music yields to the band's own player. Weight: Sound carries the feel of the games. Evidence: `Games/boo-music.js:1`, `Games/neon-snake.html:3551` |
| ARCADE5 | Leaderboards | 8.0 | 8.0 | 4 | 8.0 | 2.0 | All seven games escape names before rendering (Games/neon-brickbreaker.html:6617, Games/neon-survivors.html:42281), guard double submits and fall back to local scores offline (getLocalScores in all seven files). Fit: Serves the replay loop the arcade depends on. Weight: Global scores are the social hook of the arcade. Evidence: `Games/neon-brickbreaker.html:6617`, `Games/neon-survivors.html:42281`, `Games/clydes-big-jump.html:3721` |
| ARCADE6 | Game feel | 6.5 | 7.0 | 3 | 6.8 | 3.5 | Read from code only: dt-scaled movement in several games (CLAUDE.md:297); reduced-motion handling in all seven files; screen shake in Survivors, Dig and Clyde (Games/neon-dig.html:7378) with no hit-stop anywhere (no match in Games/). Fit: Good enough for a band arcade; not proven in play here. Weight: Feel decides whether a visitor plays a second run. Evidence: `CLAUDE.md:297`, `Games/neon-dig.html:7378` |
| ARCADE7 | Game performance | 7.0 | 7.0 | 3 | 7.0 | 3.0 | Baked glow sprites replaced per-frame shadowBlur (CLAUDE.md:38); pause on tab hide (Games/neon-brickbreaker.html:5863, Games/neon-dig.html:15594); no frame budget test with a pass mark. Fit: Fits the mobile-first charter; numbers live in docs, not tests. Weight: Phones are the main target and the games are canvas-heavy. Evidence: `Games/neon-brickbreaker.html:5863`, `CLAUDE.md:38` |
| ARCADE8 | Game source structure | 4.5 | 6.0 | 2 | 5.3 | 5.5 | Each game is one HTML file; neon-survivors.html is 42,686 lines and 2.4 MB; the Firebase config block is repeated in all seven files (Games/neon-snake.html:4032, Games/neon-dig.html:2934). Fit: The no-build-step rule in the charter explains single files, but a reviewer cannot read a 42k-line file. Weight: Matters to a code reviewer; players never see it. Evidence: `Games/neon-survivors.html`, `Games/neon-snake.html:4032`, `.claude/PROJECT_CHARTER.md` |
| ARCADE9 | Saves and progression | 8.0 | 8.0 | 2 | 8.0 | 2.0 | survivors_meta is versioned and additive-only (Games/neon-survivors.html:10822, CLAUDE.md:38); iOS WebView localStorage guards were added in V1_162-V1_168 (CLAUDE.md:265). Fit: Protects player progress across updates. Weight: Only the flagship game has a long save. Evidence: `Games/neon-survivors.html:10822`, `CLAUDE.md:265` |

### Mobile

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| MOBILE1 | Phone layout | 7.5 | 8.0 | 5 | 7.8 | 2.5 | Two phone projects run in CI (playwright.config.js:23-24) with a no-overflow test (tests/e2e/arcade-games.spec.js:38); a 412px target device is named (CLAUDE.md:136); not run here (no browser). Fit: Directly serves the mobile-first charter. Weight: Most fans arrive on a phone. Evidence: `playwright.config.js:23`, `tests/e2e/arcade-games.spec.js:38` |
| MOBILE2 | iPad coverage | 8.0 | 8.0 | 3 | 8.0 | 2.0 | Two WebKit iPad projects (playwright.config.js:28-29) and an iPad overflow test (tests/e2e/critical-paths.spec.js:249). Fit: Guards the V1_153-V1_160 spacing work. Weight: A large share of the layout work was iPad-specific. Evidence: `playwright.config.js:28`, `tests/e2e/critical-paths.spec.js:249` |
| MOBILE3 | iOS wrapper | 6.5 | 6.5 | 2 | 6.5 | 3.5 | Capacitor wrapper with a sync script (mobile/build-www.sh); the README no longer points to a local-only file (mobile/README.md:5); App Store status is not stated. Fit: In progress per the charter; status is not stated in one place. Weight: A side lane; not part of the site visitors use. Evidence: `mobile/build-www.sh`, `mobile/README.md:5` |

### Testing and CI

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| QUALITY1 | E2E suite | 7.5 | 7.5 | 5 | 7.5 | 2.5 | 21 critical-path and 8 arcade tests on 5 projects; the header and test 10 now describe what they check (tests/e2e/critical-paths.spec.js:3-12, tests/e2e/critical-paths.spec.js:207). Test 10 only checks a non-zero size, not the 640:718 shape; not run here (no browser). Fit: Strong gate; a few checks are thinner than their history suggests. Weight: The deploy only runs when this suite passes. Evidence: `tests/e2e/critical-paths.spec.js:3`, `tests/e2e/critical-paths.spec.js:207`, `tests/e2e/arcade-games.spec.js` |
| QUALITY2 | Deploy gate | 8.5 | 9.0 | 4 | 8.8 | 1.5 | static.yml deploys only after the E2E workflow succeeds on main and checks out the tested sha (.github/workflows/static.yml:11, .github/workflows/static.yml:35, .github/workflows/static.yml:47); test.yml has least-privilege permissions (.github/workflows/test.yml:13). Fit: Exactly what a live fan site needs. Weight: Stops red builds from reaching the live band site. Evidence: `.github/workflows/static.yml:35`, `.github/workflows/test.yml:13` |
| QUALITY3 | Game logic tests | 4.0 | 5.0 | 3 | 4.5 | 6.0 | Games are only smoke-tested for boot errors and a sized canvas (tests/e2e/arcade-games.spec.js:17-34); rules that decide score or death have no tests, though the glow-up audit used bots by hand (docs/POLISH_2026-09-28_glowup.md:229). Fit: Leaves the arcade's correctness to manual passes. Weight: Balance and scoring bugs were found by hand in past audits. Evidence: `tests/e2e/arcade-games.spec.js:17`, `docs/POLISH_2026-09-28_glowup.md:229` |
| QUALITY4 | Static checks | 3.0 | 5.0 | 2 | 4.0 | 7.0 | No lint, HTML or link check in the repo or CI (package.json scripts are serve and Playwright only, package.json:6-10). Fit: A broken inline script would only surface when E2E runs. Weight: Cheap guard against syntax slips in very large files. Evidence: `package.json:6`, `.github/workflows/test.yml` |

### Security and privacy

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| SECURITY1 | Firestore rules | 6.0 | 6.5 | 4 | 6.3 | 4.0 | Rules are in version control, create-only with typed name and score checks (firestore.rules:38-43, firestore.rules:46-51); the file itself records that score spoofing is not stopped (firestore.rules:19-22). A further security item is held for the owner. Fit: Good enough for a fan arcade, short of trusted scores. Weight: The only server-side trust boundary for the leaderboards. Evidence: `firestore.rules:19`, `firestore.rules:38` |
| SECURITY2 | Untrusted text rendering | 8.5 | 8.5 | 4 | 8.5 | 1.5 | Every game escapes names before innerHTML (Games/neon-brickbreaker.html:6617, Games/neon-snake.html:4410, Games/neon-tower-defense.html:10007, Games/neon-space-shooter.html:3334). Fit: Protects fans from a hostile name on the board. Weight: Leaderboard names are attacker-writable and shown to every visitor. Evidence: `Games/neon-brickbreaker.html:6617`, `Games/neon-tower-defense.html:10007` |
| SECURITY3 | Browser hardening | 4.0 | 6.0 | 2 | 5.0 | 6.0 | No Content-Security-Policy meta in index.html and no integrity attributes on CDN scripts in any page (0 matches for integrity= across index.html and Games/). Fit: Low risk for a static fan site, but cheap to tighten. Weight: GitHub Pages cannot set headers, so this is limited by hosting. Evidence: `index.html:12`, `Games/neon-snake.html:4032` |
| SECURITY4 | Privacy hygiene | 5.5 | 5.5 | 3 | 5.5 | 4.5 | The local plan path is gone from mobile/README.md:5; local machine paths remain in .claude/PROJECT_CHARTER.md, .claude/README-ENSEMBLE.md and docs/AUDIT_2026-06-02_whole-platform.md:309, and the charter names a personal phone model. Fit: Small leaks that a public repo does not need. Weight: The repo and site are public. Evidence: `.claude/PROJECT_CHARTER.md`, `mobile/README.md:5`, `docs/AUDIT_2026-06-02_whole-platform.md:309` |
| SECURITY5 | What the deploy publishes | 4.0 | 4.0 | 4 | 4.0 | 6.0 | static.yml uploads the whole repo (.github/workflows/static.yml:54); the upload action skips only .git and .github, so agent notes, docs, tests, mobile/ and the 176 MB _unused/ folder are in the Pages artifact. Fit: A fan site needs only the site files; the rest adds weight and exposure. Weight: Anything in the upload ends up on the band's web host. Evidence: `.github/workflows/static.yml:54`, `_unused` |
| SECURITY6 | Secrets in source | 8.5 | 9.0 | 3 | 8.8 | 1.5 | Only the public Firebase web config (Games/neon-brickbreaker.html:6236) and the GA id (index.html:12) are in source; both are public by design. Fit: Fits a client-only site. Weight: A leaked key in a public repo is the classic failure. Evidence: `Games/neon-brickbreaker.html:6236`, `index.html:12` |

### Performance and assets

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| PERF1 | Page weight | 6.5 | 7.0 | 3 | 6.8 | 3.5 | index.html is 616 KB with inline CSS and JS (13,606 lines); photos converted to WebP at q70 (CLAUDE.md:260); gallery uses thumbnails (Images/Thumbs). Fit: Acceptable for a rich site; no measured load numbers in the repo. Weight: First load decides whether a phone visitor stays. Evidence: `index.html`, `Images/Thumbs`, `CLAUDE.md:260` |
| PERF2 | Asset hygiene | 4.0 | 4.5 | 3 | 4.3 | 6.0 | _unused/ holds a 176 MB third-party music pack with no license file that no code uses (game music is procedural per CLAUDE.md:36); Images/Favicon/favicon.svg is 1.8 MB and unlinked (index.html:84). Fit: Weight with no player value. Weight: Unused bulk slows clones and deploys. Evidence: `_unused`, `Images/Favicon/favicon.svg`, `index.html:84` |
| PERF3 | Loading strategy | 8.0 | 8.0 | 2 | 8.0 | 2.0 | Firebase deferred via requestIdleCallback, preconnect hints and lazy iframes (CLAUDE.md:252); 12 loading=lazy elements in index.html. Fit: Fits the mobile-first goal. Weight: Helps the first screen on phones. Evidence: `CLAUDE.md:252`, `index.html:91` |

### Accessibility and discovery

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| ACCESS1 | Accessibility | 7.5 | 7.5 | 3 | 7.5 | 2.5 | Skip link (index.html:9681), main landmark (index.html:9793), 51 aria-labels, lang en-CA (index.html:2), five reduced-motion blocks, all 26 img tags have alt; no automated a11y scan in the suite. Fit: Good for a heavy-effects site. Weight: Keyboard and screen-reader fans count. Evidence: `index.html:9681`, `index.html:9793`, `index.html:327` |
| ACCESS2 | Search, sharing and install | 8.0 | 8.0 | 3 | 8.0 | 2.0 | Canonical (index.html:24), OG image (index.html:29), JSON-LD (index.html:46), sitemap and robots, PWA manifest (index.html:91); sitemap lastmod is 2026-09-28 (sitemap.xml). Fit: Serves discovery directly. Weight: New listeners find the band through search and shares. Evidence: `index.html:24`, `index.html:29`, `sitemap.xml` |

### Repo hygiene

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| REPO1 | Repo layout | 7.5 | 7.0 | 3 | 7.3 | 3.0 | README now maps every top-level folder and says what is live (README.md:75-93); _unused/ still sits at the root and BOO World ships unlinked. Fit: A reviewer can orient in one read; the leftovers still cost a little trust. Weight: Layout is the first impression after the README. Evidence: `README.md:75`, `Games/boo-world.html` |
| REPO2 | License and reuse | 3.0 | 4.0 | 3 | 3.5 | 7.0 | No LICENSE file; a third-party music pack with no license file is committed and published (_unused); humans.txt credits it (humans.txt:20). Fit: Fine for a private band site, weak for a public showcase. Weight: Without a license nobody may reuse the code; third-party audio needs its terms. Evidence: `humans.txt:20`, `_unused` |

## 3. Composite score (importance-weighted /100)

```
theme                              CRAFT/10  FIT/10    WEIGHT(Σraw)   contrib
-----------------------------------------------------------------------------
Documentation (5 cats)                 7.82    7.68      17 (13.4%)     10.39
Main site (5 cats)                     7.50    8.06      18 (14.2%)     11.07
Arcade (9 cats)                        7.50    7.66      28 (22.0%)     16.76
Mobile (3 cats)                        7.45    7.70      10 ( 7.9%)      5.98
Testing and CI (4 cats)                6.39    7.04      14 (11.0%)      7.42
Security and privacy (6 cats)          6.20    6.58      20 (15.7%)     10.09
Performance and assets (3 cats)        5.94    6.31       8 ( 6.3%)      3.88
Accessibility and discovery (2 cats)     7.75    7.75       6 ( 4.7%)      3.66
Repo hygiene (2 cats)                  5.25    5.50       6 ( 4.7%)      2.55
-----------------------------------------------------------------------------
Σraw weight = 127
Overall Craft /100 = 10 × Σ(wᵢ·craftᵢ) = 70.2
Overall Fit   /100 = 10 × Σ(wᵢ·fitᵢ)   = 73.0
OVERALL       /100 = (Craft + Fit) / 2 = 71.6
```

**OVERALL 71.6 / 100** (craft 70.2, fit 73.0).

Bars: OVERALL ≥ 85: not met. No craft or fit below 7: not met (arcade.feel, arcade.game-source, mobile.ios-wrapper, quality.game-tests, quality.static, security.firestore, security.hardening, security.privacy, security.publish, perf.weight, perf.assets, repo.license). Every weight-5 category at 8 or more: not met (docs.readme, site.story-music, mobile.phone, quality.e2e).

## 4. Top 10 highest-leverage gaps

| # | Gap | Category | Gap × weight | Estimated cost | Round target |
|---|---|---|---|---|---|
| 1 | site-only changes the live deploy; Kevin's call. | security.publish What the deploy publishes | 24.0 | S | deferred |
| 2 | license and third-party are Kevin's decisions. | repo.license License and reuse | 21.0 | S | deferred |
| 3 | Add rules tests for one game first (solid.tests). | quality.game-tests Game logic tests | 18.0 | L | deferred |
| 4 | unused-gone is Kevin's call (kept on purpose). | perf.assets Asset hygiene | 18.0 | S | deferred |
| 5 | console-match and bounded need Kevin and the Firebase console. | security.firestore Firestore rules | 16.0 | M | deferred |
| 6 | Add syntax and links checks (needs a workflow change; Kevin's call). | quality.static Static checks | 14.0 | S | R2 |
| 7 | all-paths needs Kevin for the charter and the audit record. | security.privacy Privacy hygiene | 13.5 | S | deferred |
| 8 | Add a screenshot of the home section and the arcade (needs a browser). | docs.readme README first screen | 12.5 | S | R2 |
| 9 | Add a test for tap-test. | site.story-music Story and music discovery | 12.5 | S | R2 |
| 10 | Add per-section checks. | mobile.phone Phone layout | 12.5 | M | R2 |

## Deltas against round 0

OVERALL 68.0 → 71.6 (Δ +3.6); craft 66.3 → 70.2; fit 69.6 → 73.0.

| Category | Before | After | Δ |
|---|---|---|---|
| docs.readme README first screen | 5.3 | 7.8 | +2.5 |
| docs.claims Claims match the code | 5.0 | 7.5 | +2.5 |
| docs.docs-index Docs map | 3.5 | 8.0 | +4.5 |
| docs.agent-docs Agent guidance files | 6.8 | 7.5 | +0.7 |
| docs.design-docs Design and audit records | 7.8 | 8.0 | +0.2 |
| mobile.ios-wrapper iOS wrapper | 6.0 | 6.5 | +0.5 |
| quality.e2e E2E suite | 7.3 | 7.5 | +0.2 |
| security.privacy Privacy hygiene | 5.0 | 5.5 | +0.5 |
| repo.structure Repo layout | 6.0 | 7.3 | +1.3 |

## Stall guard

One round done. The target gap was 17.0 points (85 - 68.0); round 1 closed 3.6, which is 21% of it, so this was not a weak round.

Round 2 would take the low-cost items that need a browser, CI time or Kevin's yes: a screenshot in the README, test 10 asserting the 640:718 shape, OG-tag and streaming-link tests, a no-install syntax and link check in CI, actions pinned by sha, and status lines in the design docs. That is worth roughly 3 to 4 more points. The rest of the way to 85 is held by owner decisions (publish scope, `_unused/`, license, Firestore), not by more polishing. If those stay open, a third round would be weak and the loop should park there.

## Open questions for human judgment

1. Limit the Pages upload to the site files only? Today docs, agent notes, tests, `mobile/` and the 176 MB `_unused/` folder go to the web host too.
2. `_unused/Game Music/` is a third-party music pack with no license file and no code uses it. Keep it, move it out, or confirm its terms allow redistribution?
3. Which license, if any, for the code? This pass did not add one.
4. Should AGENTS.md defer to CLAUDE.md instead of keeping a full copy?
5. Remove the local machine paths from `.claude/PROJECT_CHARTER.md`, `.claude/README-ENSEMBLE.md` and the 2026-06-02 audit record, and update the charter's font row (still lists Orbitron for games)?
6. Confirm `firestore.rules` against the live Firebase console. A security item is held for the owner.
7. Should BOO World join the arcade, or stay an unlinked file?
