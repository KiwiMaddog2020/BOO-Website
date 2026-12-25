# Polish: Bunch of Others website, whole repo (round 0)

*Generated 2026-12-12 by Claude via the Polish protocol (Endenza `plugins/endenza/skills/polish/`).*

## 1. Subject + bar

- **Subject:** the whole BOO-Website repo: the band site (`index.html`), the arcade (`Games/`), tests and CI, docs, the iOS wrapper lane and repo hygiene.
- **Project:** Bunch of Others (BOO) website.
- **Project objectives (from `.claude/PROJECT_CHARTER.md` and `README.md`):** be the band's digital home (story, music, an arcade worth returning to, and paths to the streaming services); hold an Apple-caliber level of detail with mobile stability first; stay vanilla HTML, CSS and JS with no build step.
- **Bar:** showcase-ready. A hiring reviewer at an AI lab opens this repo cold from Kevin's portfolio site. Numeric bars: OVERALL at 85 or more, no craft or fit below 7, every weight-5 category at 8 or more.
- **Methodology:** three numbers per category (craft 0-10 with file:line evidence, fit 0-10 against the objectives, importance weight 1-5). Score = (craft + fit) / 2. Gap = 10 - min(craft, fit). OVERALL = 10 x weighted mean of scores. 39 categories across 9 themes. All arithmetic comes from `polish_gen.py`.
- **Limits of this audit:** there is no browser on this machine and nothing may be installed, so nothing was played or rendered. Every grade comes from reading code, configs and docs. Rows that depend on how the site looks or feels carry low confidence, and played craft checks are marked `na`.
- **Where this lives:** `.github/polish/` so the Pages deploy never publishes it. `actions/upload-pages-artifact@v3` excludes `.git` and `.github` from the uploaded site.

## 2. Per-theme tables

### Documentation

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| DOCS1 | README first screen | 5.5 | 5.0 | 5 | 5.3 | 5.0 | Says what the site is and lists features (README.md:17-48), but has no status, no test or CI story, no docs map and no numbers that are already in the repo. Fit: Serves fans partly; a hiring reviewer cannot see the engineering (tests, gated deploy, audits) from it. Weight: The portfolio links here and the README is the first thing a reviewer reads. Evidence: `README.md:1`, `README.md:17` |
| DOCS2 | Claims match the code | 5.0 | 5.0 | 4 | 5.0 | 5.0 | README lists Neon Space Shooter as a live game (README.md:62) while its pill is commented out (index.html:10004); says games use Orbitron and Rumble Brave is historical (README.md:79) while CLAUDE.md:29-33 says Oxanium in games and Rumble Brave active; BOO World (Games/boo-world.html) is not mentioned. Fit: Stale claims undercut the Apple-caliber bar the charter sets. Weight: Wrong claims in a public README cost trust faster than missing ones. Evidence: `README.md:62`, `README.md:79`, `index.html:10004`, `CLAUDE.md:29`, `Games/boo-world.html` |
| DOCS3 | Docs map | 3.0 | 4.0 | 3 | 3.5 | 7.0 | docs/ holds 20 files (audits, polish rounds, design docs, a merch plan) with no index or note on which are current (docs/POLISH_2026-09-28_glowup.md is the latest audit). Fit: A reviewer cannot find the design and audit work that shows the craft. Weight: Twenty documents with no index hide the best work in the repo. Evidence: `docs/ARCADE_UI_SPEC.md`, `docs/POLISH_2026-09-28_glowup.md` |
| DOCS4 | Agent guidance files | 6.5 | 7.0 | 2 | 6.8 | 3.5 | CLAUDE.md is detailed and current to V1_514 (CLAUDE.md:22, CLAUDE.md:130), but AGENTS.md is an older copy: 18 tests on 3 viewports (AGENTS.md:22) and Orbitron as the games font (AGENTS.md:31). Fit: Two diverging rule files can send a Codex session the wrong facts. Weight: Matters for how future work stays safe, less for a reader. Evidence: `CLAUDE.md:22`, `AGENTS.md:22`, `AGENTS.md:31` |
| DOCS5 | Design and audit records | 8.0 | 7.5 | 3 | 7.8 | 2.5 | Progression and relic designs with measured numbers (docs/PROGRESSION_DESIGN.md, docs/RELICS_DESIGN.md), a UI spec (docs/ARCADE_UI_SPEC.md) and a glow-up audit with before and after measurements per bug (docs/POLISH_2026-09-28_glowup.md:388-395). Fit: Shows deliberate design, but nothing points a reader to them. Weight: These are the strongest evidence of method for a reviewer. Evidence: `docs/PROGRESSION_DESIGN.md`, `docs/RELICS_DESIGN.md`, `docs/POLISH_2026-09-28_glowup.md:388` |

### Main site

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| SITE1 | Story and music discovery | 7.5 | 8.0 | 5 | 7.8 | 2.5 | Hero has Listen-on platform pills and streaming links, JSON-LD MusicGroup (index.html:46) and a meta description (index.html:23); not seen rendered here (no browser). Fit: Directly serves fans and new listeners. Weight: The charter's mission is story, music and paths to streaming. Evidence: `index.html:23`, `index.html:46`, `README.md:112` |
| SITE2 | Section navigation | 8.0 | 8.0 | 4 | 8.0 | 2.0 | Fixed sections with 0.25s fades and a 550ms cooldown (CLAUDE.md:75-78); clicks during a transition are ignored with a 2s safety reset (CLAUDE.md:301); test 3 checks exactly one active section (tests/e2e/critical-paths.spec.js:38). Fit: Core to the single-page experience the charter describes. Weight: Every visit moves through the fixed sections. Evidence: `CLAUDE.md:75`, `tests/e2e/critical-paths.spec.js:38`, `index.html:10780` |
| SITE3 | Music player | 7.5 | 8.0 | 3 | 7.8 | 2.5 | Pill player with saved preference (V1_165, CLAUDE.md:264); tests 13 and 18 check its label and the mobile collapse (tests/e2e/critical-paths.spec.js:118-145); arcade music yields to it (Games/boo-music.js:8). Fit: Lets a visitor hear the band without leaving. Weight: Plays the band's own tracks; secondary to streaming links. Evidence: `tests/e2e/critical-paths.spec.js:118`, `Games/boo-music.js:8` |
| SITE4 | Photos, merch and events | 7.5 | 7.5 | 2 | 7.5 | 2.5 | 12 photos with thumbnails and a lightbox (tests/e2e/critical-paths.spec.js:51-84); merch is gated behind one store constant (index.html:147) so it stays COMING SOON until set. Fit: Merch is not live, so that section mostly signals a future plan. Weight: Supporting sections; useful but not the reason people come. Evidence: `index.html:147`, `tests/e2e/critical-paths.spec.js:51` |
| SITE5 | Psychedelic visual system | 7.0 | 8.5 | 4 | 7.8 | 3.0 | Nine overlay layers with one shared cross-browser rule set since V1_468 (CLAUDE.md:288); all in one 13,606-line index.html with inline CSS, so the system has no separable stylesheet. Fit: Strong fit to the band; the single file makes it hard to review or reuse. Weight: The look is the band's identity and the charter's quality bar. Evidence: `CLAUDE.md:288`, `index.html:327` |

### Arcade

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| ARCADE1 | Breadth and depth | 8.5 | 8.5 | 4 | 8.5 | 1.5 | Six live pills plus a hidden Space Shooter (index.html:9986-10008) and an unlisted BOO World file; Survivors alone has 6 levels, 28 achievements and a versioned meta save (CLAUDE.md:38, Games/neon-survivors.html:10822). Fit: Gives fans a reason to return. Weight: Seven games is the site's headline feature. Evidence: `index.html:9986`, `Games/neon-survivors.html:10822`, `CLAUDE.md:38` |
| ARCADE2 | Embed and frame contract | 8.0 | 8.0 | 4 | 8.0 | 2.0 | One 640:718 stage on every device and in fullscreen (CLAUDE.md:130), a postMessage fullscreen bridge (CLAUDE.md:309), test 8 checks every pill's aspect (tests/e2e/critical-paths.spec.js:86). Fit: Keeps games usable on phones, iPads and desktop. Weight: Aspect ratio is called sacred in CLAUDE.md; a broken frame breaks every game. Evidence: `CLAUDE.md:130`, `tests/e2e/critical-paths.spec.js:86`, `docs/ARCADE_UI_SPEC.md` |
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
| MOBILE2 | iPad coverage | 8.0 | 8.0 | 3 | 8.0 | 2.0 | Two WebKit iPad projects (playwright.config.js:28-29) and an iPad overflow test (tests/e2e/critical-paths.spec.js:243). Fit: Guards the V1_153-V1_160 spacing work. Weight: A large share of the layout work was iPad-specific. Evidence: `playwright.config.js:28`, `tests/e2e/critical-paths.spec.js:243` |
| MOBILE3 | iOS wrapper | 6.0 | 6.0 | 2 | 6.0 | 4.0 | Capacitor wrapper with a sync script (mobile/build-www.sh) and README; the README points to a plan file that exists only on a local machine (mobile/README.md:5). Fit: In progress per the charter; status is not stated in one place. Weight: A side lane; not part of the site visitors use. Evidence: `mobile/build-www.sh`, `mobile/README.md:5` |

### Testing and CI

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| QUALITY1 | E2E suite | 7.0 | 7.5 | 5 | 7.3 | 3.0 | 21 critical-path tests and 8 arcade tests on 5 projects (CLAUDE.md:21); the file header still says 10 tests on 3 viewports (tests/e2e/critical-paths.spec.js:3-8) and test 10 is named for the 8% letterbox cap that V1_491 removed (tests/e2e/critical-paths.spec.js:204). Fit: Strong safety net; stale names make failures harder to read. Weight: The deploy only runs when this suite passes. Evidence: `tests/e2e/critical-paths.spec.js:3`, `tests/e2e/critical-paths.spec.js:204`, `tests/e2e/arcade-games.spec.js` |
| QUALITY2 | Deploy gate | 8.5 | 9.0 | 4 | 8.8 | 1.5 | static.yml deploys only after the E2E workflow succeeds on main and checks out the tested sha (.github/workflows/static.yml:11, .github/workflows/static.yml:35, .github/workflows/static.yml:47); test.yml has least-privilege permissions (.github/workflows/test.yml:13). Fit: Exactly what a live fan site needs. Weight: Stops red builds from reaching the live band site. Evidence: `.github/workflows/static.yml:35`, `.github/workflows/test.yml:13` |
| QUALITY3 | Game logic tests | 4.0 | 5.0 | 3 | 4.5 | 6.0 | Games are only smoke-tested for boot errors and a sized canvas (tests/e2e/arcade-games.spec.js:17-34); rules that decide score or death have no tests, though the glow-up audit used bots by hand (docs/POLISH_2026-09-28_glowup.md:229). Fit: Leaves the arcade's correctness to manual passes. Weight: Balance and scoring bugs were found by hand in past audits. Evidence: `tests/e2e/arcade-games.spec.js:17`, `docs/POLISH_2026-09-28_glowup.md:229` |
| QUALITY4 | Static checks | 3.0 | 5.0 | 2 | 4.0 | 7.0 | No lint, HTML or link check in the repo or CI (package.json scripts are serve and Playwright only, package.json:6-10). Fit: A broken inline script would only surface when E2E runs. Weight: Cheap guard against syntax slips in very large files. Evidence: `package.json:6`, `.github/workflows/test.yml` |

### Security and privacy

| # | Category | Craft | Fit | Weight | Score | Gap | Notes (with evidence) |
|---|---|---|---|---|---|---|---|
| SECURITY1 | Firestore rules | 6.0 | 6.5 | 4 | 6.3 | 4.0 | Rules are in version control, create-only with typed name and score checks (firestore.rules:38-43, firestore.rules:46-51); the file itself records that score spoofing is not stopped (firestore.rules:19-22). A further security item is held for the owner. Fit: Good enough for a fan arcade, short of trusted scores. Weight: The only server-side trust boundary for the leaderboards. Evidence: `firestore.rules:19`, `firestore.rules:38` |
| SECURITY2 | Untrusted text rendering | 8.5 | 8.5 | 4 | 8.5 | 1.5 | Every game escapes names before innerHTML (Games/neon-brickbreaker.html:6617, Games/neon-snake.html:4410, Games/neon-tower-defense.html:10007, Games/neon-space-shooter.html:3334). Fit: Protects fans from a hostile name on the board. Weight: Leaderboard names are attacker-writable and shown to every visitor. Evidence: `Games/neon-brickbreaker.html:6617`, `Games/neon-tower-defense.html:10007` |
| SECURITY3 | Browser hardening | 4.0 | 6.0 | 2 | 5.0 | 6.0 | No Content-Security-Policy meta in index.html and no integrity attributes on CDN scripts in any page (0 matches for integrity= across index.html and Games/). Fit: Low risk for a static fan site, but cheap to tighten. Weight: GitHub Pages cannot set headers, so this is limited by hosting. Evidence: `index.html:12`, `Games/neon-snake.html:4032` |
| SECURITY4 | Privacy hygiene | 5.0 | 5.0 | 3 | 5.0 | 5.0 | Local machine paths appear in .claude/PROJECT_CHARTER.md, .claude/README-ENSEMBLE.md, mobile/README.md:5 and docs/AUDIT_2026-06-02_whole-platform.md:309; the charter names a personal phone model. Fit: Small leaks that a public repo does not need. Weight: The repo and site are public. Evidence: `.claude/PROJECT_CHARTER.md`, `mobile/README.md:5`, `docs/AUDIT_2026-06-02_whole-platform.md:309` |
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
| REPO1 | Repo layout | 6.0 | 6.0 | 3 | 6.0 | 4.0 | Clear top-level folders, but the README file map omits docs/, tests/, mobile/, merch/ and .claude/ (README.md:81-101); BOO World is unlisted; _unused/ sits at the root. Fit: A reviewer has to explore to find what matters. Weight: Layout is the first impression after the README. Evidence: `README.md:81`, `Games/boo-world.html`, `merch/artwork/README.md` |
| REPO2 | License and reuse | 3.0 | 4.0 | 3 | 3.5 | 7.0 | No LICENSE file; a third-party music pack with no license file is committed and published (_unused); humans.txt credits it (humans.txt:20). Fit: Fine for a private band site, weak for a public showcase. Weight: Without a license nobody may reuse the code; third-party audio needs its terms. Evidence: `humans.txt:20`, `_unused` |

## 3. Composite score (importance-weighted /100)

```
theme                              CRAFT/10  FIT/10    WEIGHT(Σraw)   contrib
-----------------------------------------------------------------------------
Documentation (5 cats)                 5.50    5.50      17 (13.4%)      7.40
Main site (5 cats)                     7.50    8.06      18 (14.2%)     11.07
Arcade (9 cats)                        7.50    7.66      28 (22.0%)     16.76
Mobile (3 cats)                        7.35    7.60      10 ( 7.9%)      5.91
Testing and CI (4 cats)                6.21    7.04      14 (11.0%)      7.34
Security and privacy (6 cats)          6.12    6.50      20 (15.7%)      9.97
Performance and assets (3 cats)        5.94    6.31       8 ( 6.3%)      3.88
Accessibility and discovery (2 cats)     7.75    7.75       6 ( 4.7%)      3.66
Repo hygiene (2 cats)                  4.50    5.00       6 ( 4.7%)      2.24
-----------------------------------------------------------------------------
Σraw weight = 127
Overall Craft /100 = 10 × Σ(wᵢ·craftᵢ) = 66.3
Overall Fit   /100 = 10 × Σ(wᵢ·fitᵢ)   = 69.6
OVERALL       /100 = (Craft + Fit) / 2 = 68.0
```

**OVERALL 68.0 / 100** (craft 66.3, fit 69.6).

Bars: OVERALL ≥ 85: not met. No craft or fit below 7: not met (docs.readme, docs.claims, docs.docs-index, docs.agent-docs, arcade.feel, arcade.game-source, mobile.ios-wrapper, quality.game-tests, quality.static, security.firestore, security.hardening, security.privacy, security.publish, perf.weight, perf.assets, repo.structure, repo.license). Every weight-5 category at 8 or more: not met (docs.readme, site.story-music, mobile.phone, quality.e2e).

## 4. Top 10 highest-leverage gaps

| # | Gap | Category | Gap × weight | Estimated cost | Round target |
|---|---|---|---|---|---|
| 1 | Rewrite the README around run-test, status and records. | docs.readme README first screen | 25.0 | S | R1 |
| 2 | site-only changes the live deploy; Kevin's call. | security.publish What the deploy publishes | 24.0 | S | deferred |
| 3 | Add a docs index (index-file, current-marked). | docs.docs-index Docs map | 21.0 | S | R1 |
| 4 | license and third-party are Kevin's decisions. | repo.license License and reuse | 21.0 | S | deferred |
| 5 | Fix arcade-truth, fonts-truth and agents-truth. | docs.claims Claims match the code | 20.0 | S | R1 |
| 6 | Add rules tests for one game first (solid.tests). | quality.game-tests Game logic tests | 18.0 | L | deferred |
| 7 | unused-gone is Kevin's call (kept on purpose). | perf.assets Asset hygiene | 18.0 | S | deferred |
| 8 | console-match and bounded need Kevin and the Firebase console. | security.firestore Firestore rules | 16.0 | M | deferred |
| 9 | Fix names-true. | quality.e2e E2E suite | 15.0 | S | R1 |
| 10 | Fix guide-paths in mobile/README.md; all-paths needs Kevin for the charter and audit record. | security.privacy Privacy hygiene | 15.0 | S | R1 |

## 5. Sequenced plan to 10/10

**Round 1 (this pass; docs and test text only, nothing a visitor sees):**

- Slot a: README rewrite. What it is, who it serves, the arcade as it really ships (6 live games, Space Shooter hidden, BOO World unlisted), fonts as CLAUDE.md states them, how to run and test, the gated deploy, status, and a map of every top-level folder. Closes `docs.readme` run-test, status, records; `docs.claims` arcade-truth, fonts-truth; `arcade.breadth` live-count; `repo.structure` map.
- Slot b: `docs/README.md` index of all 20 docs, current versus historical. Closes `docs.docs-index`, `docs.design-docs` linked.
- Slot c: truth fixes. AGENTS.md test and font lines; the E2E file header and the stale test 10 name; the local-only path in `mobile/README.md`. Closes `docs.claims` agents-truth, `docs.agent-docs` agents-facts, `quality.e2e` names-true, `mobile.ios-wrapper` no-local-refs, `security.privacy` guide-paths.

**Round 2 (needs a browser, CI time or Kevin's yes):**

- Tests: input-driven navigation, player persistence, OG tags, per-section phone and iPad checks, each game booted inside the iframe (`site.nav`, `site.player`, `access.seo`, `mobile.phone`, `mobile.ipad`, `arcade.frame`).
- CI: a no-install syntax and link check, and actions pinned by sha (`quality.static`, `quality.gate`). This changes workflows, so Kevin decides.
- Hardening: a CSP meta and pinned CDN scripts (`security.hardening`). Site code, so it needs a careful browser pass.

**Deferred (with reasons):**

- `security.publish`: limit the Pages upload to site files. It changes the live deploy, so it is Kevin's call.
- `perf.assets` and `repo.license`: the `_unused/` music pack, the unlinked 1.8 MB favicon.svg and a license are owner decisions.
- `security.firestore`: needs the Firebase console to confirm the live rules. A security item is held for the owner.
- `arcade.feel`, `arcade.game-perf`, `arcade.audio` sliders, `quality.game-tests`: large work that needs play on real devices.
- `arcade.game-source`: shared Firebase setup is an arcade-architecture change the charter gates on Kevin's approval. Single-file games follow the no-build-step rule, so 10/10 here is not cost-effective.
- `site.visual` reference frames: needs a browser. `site.gallery-merch-events`: events and merch content are the band's call.

## 6. Cost estimate

- Round 1: one worker, about 40k tokens, under an hour of wall time, about 10 minutes of Kevin's review. Text only.
- Round 2: two or three slots, about 100k tokens, 2-3 hours with CI runs, 20-30 minutes of review, plus Kevin's decisions on workflows.
- Deferred: weeks of work (game rule tests, played reviews, frame budgets). Reaching 9.0 or more needs the deferred owner decisions (publish scope, assets, license); docs work alone tops out in the mid 70s.

## 7. Open questions for human judgment

1. Should the Pages deploy upload only the site files (index.html, the two Stripe pages, Games/, Images/, Music/, manifest, robots, sitemap, humans.txt, CNAME if any)? Today agent notes, docs (including the merch plan), tests and `_unused/` go to the web host too.
2. `_unused/Game Music/` is a third-party music pack with no license file, no longer used by any game. Keep, move out of the repo, or confirm the terms allow redistribution?
3. Which license, if any, for the code? (No LICENSE file today; this pass does not add one.)
4. Should AGENTS.md defer to CLAUDE.md, or be kept as a full copy?
5. Local machine paths in `.claude/PROJECT_CHARTER.md`, `.claude/README-ENSEMBLE.md` and an audit record: remove them?
6. Firestore: confirm `firestore.rules` matches the live console. A security item is held for the owner.

## 8. Honesty checklist

- [x] Every CRAFT grade cites at least one specific piece of evidence (file:line in each row).
- [x] Every FIT grade names the objective it serves or fails.
- [x] Every WEIGHT has a one-line reason; weights run 2 to 5.
- [x] OVERALL is shown with its arithmetic and is not a round ten (68.0).
- [x] None of the forbidden phrases appear (checked with grep).
- [x] At least one weakness per theme below 10.
- [x] Calibrated against the charter's own bar and the showcase bar, not generic practice.
- [x] No praise without evidence; unplayed rows carry low confidence.
- [x] Plan has low-cost Round 1 wins and deferred hard categories.
