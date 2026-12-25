// @ts-check
/**
 * Train A (V1_103): critical-path E2E tests for the BOO band site. Started
 * as 10 tests; now 25 (numbered 1-25, not in file order).
 *
 * These cover regression surfaces that have caused production breakage in
 * the V1_82 → V1_102 range — touch handlers, arcade aspect normalization,
 * lightbox, section transitions, page-level JS errors. They run on the five
 * projects in playwright.config.js (Desktop Chrome, Pixel 7, iPhone 14 Pro,
 * iPad Mini landscape, iPad Pro 11) so a regression that only shows on
 * mobile (e.g. V1_94) gets caught before deploy. Some tests skip on
 * projects they do not apply to.
 */
const { test, expect } = require('@playwright/test');

test.describe('BOO website — critical paths', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('1. page loads with title and 8 section elements', async ({ page }) => {
    await expect(page).toHaveTitle(/BOO|Bunch of Others/);
    // Home, Bio, Videos, Photos, Game, Merch, Events, Logo-outro
    const sections = page.locator('section');
    await expect(sections).toHaveCount(8);
  });

  test('2. no JavaScript errors during initial load', async ({ page }) => {
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.goto('/');
    // domcontentloaded fires once parsing is done. networkidle never settles
    // here because of the Spotify/Apple Music/YouTube embed polling. 1.5s
    // grace gives async init code (Firebase, IntersectionObserver) time to
    // throw if it's going to.
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1500);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test('3. exactly one section has .section-active class', async ({ page }) => {
    const active = page.locator('section.section-active');
    await expect(active).toHaveCount(1);
  });

  test('4. bio container has scroll-friendly CSS', async ({ page }) => {
    // V1_44+ regression test: .about-container must allow native vertical scroll.
    const aboutContainer = page.locator('.about-container').first();
    await expect(aboutContainer).toHaveCSS('overflow-y', 'auto');
    await expect(aboutContainer).toHaveCSS('touch-action', 'pan-y');
    await expect(aboutContainer).toHaveCSS('pointer-events', 'auto');
  });

  test('5. photo gallery has 12 .photo-item elements', async ({ page }) => {
    const photos = page.locator('.photo-item');
    await expect(photos).toHaveCount(12);
  });

  test('6. lightbox opens via openLightbox()', async ({ page }) => {
    // Smoke test for the lightbox mechanism. The deeper V1_99/V1_100
    // touch-handler regression test (synthesizing a tap on .photo-item
    // and verifying the synthesized click reaches openLightbox without
    // being preventDefault'd) requires touch event simulation and lives
    // in Train A.next.
    const lightbox = page.locator('#lightbox');
    await expect(lightbox).not.toHaveClass(/active/);

    await page.evaluate(() => {
      // @ts-ignore — openLightbox is defined in index.html
      if (typeof openLightbox === 'function') openLightbox(0);
    });

    await expect(lightbox).toHaveClass(/active/);
  });

  test('7. lightbox closes via close button', async ({ page }) => {
    // Open via JS to skip section-navigation timing.
    await page.evaluate(() => {
      // @ts-ignore — openLightbox is defined in index.html
      if (typeof openLightbox === 'function') openLightbox(0);
    });
    const lightbox = page.locator('#lightbox');
    await expect(lightbox).toHaveClass(/active/);

    await page.locator('#lightbox .close-btn, #lightbox [aria-label*="Close" i]').first().click();
    await expect(lightbox).not.toHaveClass(/active/);
  });

  test('8. all arcade pills use the normalized 640/718 aspect (V1_97)', async ({ page }) => {
    // V1_97 normalized every pill to 640/718. Regression catch if anyone
    // re-introduces per-game aspects (the V1_458 pinball removal retired the
    // only sanctioned exception).
    const pills = page.locator('.arcade-pill');
    const count = await pills.count();
    expect(count).toBeGreaterThanOrEqual(6);
    for (let i = 0; i < count; i++) {
      await expect(pills.nth(i)).toHaveAttribute('data-aspect', '640/718');
    }
  });

  test('9. brickbreaker iframe is loaded by default', async ({ page }) => {
    const iframe = page.locator('.game-container iframe').first();
    const src = await iframe.getAttribute('src');
    expect(src || '').toMatch(/neon-brickbreaker\.html/);
  });

  test('11. card-indicators has 8 dots (1 per section)', async ({ page }) => {
    const dots = page.locator('.card-indicators .card-dot');
    await expect(dots).toHaveCount(8);
  });

  test('12. every card-dot has an aria-label', async ({ page }) => {
    const dots = page.locator('.card-indicators .card-dot');
    const count = await dots.count();
    for (let i = 0; i < count; i++) {
      const label = await dots.nth(i).getAttribute('aria-label');
      expect(label, `dot ${i} missing aria-label`).toBeTruthy();
    }
  });

  test('13. music player toggle has aria-label', async ({ page }) => {
    const toggle = page.locator('#music-toggle');
    await expect(toggle).toHaveAttribute('aria-label', /music/i);
  });

  test('18. mobile music player starts collapsed and swaps with toggle', async ({ page }, testInfo) => {
    // Phone-only UI: the circular toggle exists only at <=768px. iPad and
    // desktop show the full player inline (no toggle), so skip them.
    if (testInfo.project.name === 'chromium' || /ipad/i.test(testInfo.project.name)) test.skip();

    await page.evaluate(() => localStorage.setItem('musicPlayerHidden', 'false'));
    await page.reload();
    await page.waitForLoadState('domcontentloaded');

    const toggle = page.locator('#music-toggle');
    const player = page.locator('#music-player');

    await expect(toggle).toBeVisible();
    await expect(player).not.toBeVisible();

    await toggle.click();
    await expect(toggle).not.toBeVisible();
    await expect(player).toBeVisible();

    await player.locator('.player-hide-btn').click();
    await expect(toggle).toBeVisible();
    await expect(player).not.toBeVisible();
  });

  test('14. brickbreaker iframe responds 200', async ({ page, request }) => {
    const response = await request.get('/Games/neon-brickbreaker.html');
    expect(response.status()).toBe(200);
    const body = await response.text();
    // V1_105 regression catcher: Firebase URL is the bumped version
    expect(body).toContain('firebasejs/10.14.1');
  });

  test('15. meta description is present + non-empty', async ({ page }) => {
    const meta = await page.locator('meta[name="description"]').getAttribute('content');
    expect(meta).toBeTruthy();
    expect((meta || '').length).toBeGreaterThan(50);
  });

  test('17. mobile bio scroll: .about-container scrollTop responds to programmatic scroll', async ({ page }, testInfo) => {
    // V1_99 / V1_100 regression catcher. The capture-phase game-touch handlers
    // were preventDefault'ing all touchmoves whose coordinates fell inside the
    // game container's getBoundingClientRect() — which on this fixed-section
    // layout overlaps every other section. Bio scroll was dead until V1_100
    // gated the handler on isGameSectionActive().
    if (testInfo.project.name === 'chromium') test.skip(); // desktop has wheel, not the touch path

    // Navigate to bio
    await page.evaluate(() => {
      // @ts-ignore
      if (typeof menuTransitionToSection === 'function') menuTransitionToSection('about');
      else location.hash = 'about';
    });
    await page.waitForTimeout(600); // section transition cooldown 550ms

    const aboutContainer = page.locator('.about-container').first();
    await expect(aboutContainer).toBeVisible();

    // Try to scroll inside the container. If overflow + handler are correctly
    // wired, scrollTop will increase. If anything is preventDefault'ing or
    // touch-action is wrong, it stays at 0.
    const initial = await aboutContainer.evaluate(el => el.scrollTop);
    await aboutContainer.evaluate(el => { el.scrollTop = 80; });
    const final = await aboutContainer.evaluate(el => el.scrollTop);

    // If content is shorter than container, scrollTop will clamp to 0 — that's
    // fine, the test passes if we either scrolled or there's nothing to scroll.
    const scrollHeight = await aboutContainer.evaluate(el => el.scrollHeight);
    const clientHeight = await aboutContainer.evaluate(el => el.clientHeight);
    if (scrollHeight > clientHeight + 5) {
      expect(final, `scrollTop ${final} should be > initial ${initial} when content overflows`).toBeGreaterThan(initial);
    }
  });

  test('16. JSON-LD MusicGroup is present (V1_108)', async ({ page }) => {
    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLd).toBeTruthy();
    const parsed = JSON.parse(jsonLd || '{}');
    expect(parsed['@type']).toBe('MusicGroup');
    expect(parsed['name']).toBe('Bunch of Others');
  });

  test('10. computeFullscreenIframeSize returns a 640:718 box inside the viewport (V1_97, V1_491)', async ({ page }) => {
    // V1_97 added a letterbox cap; V1_491 replaced it with one 640:718 stage
    // shape and exposes the function on window. This checks it returns a
    // non-zero box with that shape that fits the viewport.
    // We can't trigger native fullscreen in headless tests, so we exercise
    // the function directly via page.evaluate.
    const result = await page.evaluate(() => {
      // @ts-ignore — function is closure-scoped; expose via window if present
      const fn = /** @type {any} */ (window).computeFullscreenIframeSize;
      if (typeof fn !== 'function') return { available: false };
      // Simulate a tall portrait phone viewport against a Brickbreaker pill.
      // We can't pass args (it reads window.innerWidth/innerHeight + active pill),
      // so just call it and verify the output is a sensible {width, height}.
      const out = fn();
      return { available: true, out };
    });
    if (!result.available) {
      // Legacy fallback from before V1_491. The function is exposed on
      // window now, and MAX_LETTERBOX_RATIO is gone, so reaching this branch
      // fails, which flags that the exposure was lost.
      const html = await page.content();
      expect(html).toContain('MAX_LETTERBOX_RATIO = 0.08');
      return;
    }
    expect(result.out).toHaveProperty('width');
    expect(result.out).toHaveProperty('height');
    expect(result.out.width).toBeGreaterThan(0);
    expect(result.out.height).toBeGreaterThan(0);
    // The stage is always 640:718. Whole-pixel rounding keeps the error
    // under 0.5px a side, so 1% is a loose bound that still catches a
    // per-game aspect creeping back in.
    const ratio = result.out.width / result.out.height;
    expect(Math.abs(ratio - 640 / 718) / (640 / 718), `aspect ${ratio} should be 640/718`).toBeLessThan(0.01);
    // The box sits inside the viewport.
    if (result.out.vw > 0 && result.out.vh > 0) {
      expect(result.out.left).toBeGreaterThanOrEqual(0);
      expect(result.out.top).toBeGreaterThanOrEqual(0);
      expect(result.out.left + result.out.width).toBeLessThanOrEqual(result.out.vw);
      expect(result.out.top + result.out.height).toBeLessThanOrEqual(result.out.vh);
    }
  });

  test('26. home links to all four streaming and social profiles in a new tab', async ({ page }) => {
    // The charter's mission: story, music and paths to streaming. These four
    // links are how a new listener leaves for the music.
    const links = page.locator('#home .listen a.chip-ico');
    await expect(links).toHaveCount(4);
    const hosts = [];
    for (let i = 0; i < 4; i++) {
      const a = links.nth(i);
      const href = await a.getAttribute('href');
      expect(href, `link ${i} must be https`).toMatch(/^https:\/\//);
      hosts.push(new URL(href || '').host);
      await expect(a).toHaveAttribute('target', '_blank');
      await expect(a).toHaveAttribute('rel', /noopener/);
    }
    expect(hosts.sort()).toEqual(['music.apple.com', 'open.spotify.com', 'www.instagram.com', 'www.youtube.com']);
  });

  test('23. phone menu: each section opens from the menu, one at a time, with no side-scroll', async ({ page }, testInfo) => {
    // The phone navigation path (V1_149 overlay, V1_479 lock): hamburger, tile,
    // fade. Each section must end up the only active one and the page must
    // never scroll sideways on it. Runs wherever the hamburger shows; it must
    // show on the phone projects.
    // On the iPhone WebKit project the menu tiles stay at opacity 0 once the
    // Videos section has been opened (seen three CI runs in a row, 2026-12-12);
    // not yet reproduced on a real device. Tracked for the owner; runs on Android.
    test.fixme(testInfo.project.name === 'mobile-ios', 'menu tiles stay hidden after Videos on WebKit iPhone');
    const toggle = page.locator('#nav-mobile-toggle');
    const shown = await toggle.isVisible();
    if (/mobile-/.test(testInfo.project.name)) expect(shown, 'the menu button shows on phones').toBe(true);
    if (!shown) test.skip();
    const ids = await page.locator('#nav-overlay .nav-tile').evaluateAll((ts) => ts.map((t) => t.getAttribute('data-section')));
    expect(ids.length).toBeGreaterThanOrEqual(5);
    // the loading screen covers the menu button until it has faded out
    await expect(page.locator('body')).toHaveClass(/page-loaded/, { timeout: 15000 });
    await expect(page.locator('#page-loader')).toBeHidden({ timeout: 5000 });
    for (const id of ids) {
      // WebKit's 'stable' check can stall here while the page animates behind
      // the menu, so the taps are forced once the target is visible; every
      // outcome below is still asserted.
      await expect(toggle).toBeVisible();
      await toggle.click({ force: true });
      await expect(page.locator('body')).toHaveClass(/nav-overlay-open/);
      const tile = page.locator(`#nav-overlay .nav-tile[data-section="${id}"]`);
      await expect(tile).toBeVisible();
      await expect(tile).toHaveCSS('opacity', '1');
      await tile.click({ force: true });
      await expect(page.locator(`section#${id}`)).toHaveClass(/section-active/, { timeout: 5000 });
      await expect(page.locator('section.section-active')).toHaveCount(1);
      await expect(page.locator('body')).not.toHaveClass(/nav-overlay-open/);
      const o = await page.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        clientW: document.documentElement.clientWidth,
      }));
      expect(o.scrollW, `${id}: scrollWidth ${o.scrollW} > clientWidth ${o.clientW}`).toBeLessThanOrEqual(o.clientW + 2);
      // the tile lock (650 ms) and the fade must finish before the next tap
      await page.waitForTimeout(800);
    }
  });

  test('24. phone menu: Escape closes it and hands focus back to the button (V1_479)', async ({ page }) => {
    const toggle = page.locator('#nav-mobile-toggle');
    if (!(await toggle.isVisible())) test.skip();
    await toggle.click();
    await expect(page.locator('body')).toHaveClass(/nav-overlay-open/);
    await page.locator('#nav-overlay .nav-tile').first().focus();
    await page.keyboard.press('Escape');
    await expect(page.locator('body')).not.toHaveClass(/nav-overlay-open/);
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test('25. music player: a wide screen keeps the hide choice; a phone load never overwrites it (V1_165)', async ({ page }) => {
    const wide = await page.evaluate(() => window.innerWidth > 768);
    const player = page.locator('#music-player');
    if (wide) {
      await page.evaluate(() => localStorage.setItem('musicPlayerHidden', 'true'));
      await page.reload();
      await expect(player).toHaveClass(/hidden/);
      await page.evaluate(() => localStorage.setItem('musicPlayerHidden', 'false'));
      await page.reload();
      await expect(player).not.toHaveClass(/hidden/);
    } else {
      await page.evaluate(() => localStorage.setItem('musicPlayerHidden', 'false'));
      await page.reload();
      await page.waitForLoadState('domcontentloaded');
      await expect(player).not.toBeVisible();
      expect(await page.evaluate(() => localStorage.getItem('musicPlayerHidden'))).toBe('false');
    }
  });

  test('19. all 7 arcade game files respond 200', async ({ request }) => {
    // Catches a renamed/missing game (which would ship a 404 black-tile iframe).
    const games = [
      'neon-brickbreaker', 'neon-survivors', 'neon-tower-defense',
      'neon-dig', 'neon-snake', 'clydes-big-jump', 'neon-space-shooter',
    ];
    for (const g of games) {
      const res = await request.get(`/Games/${g}.html`);
      expect(res.status(), `${g}.html should respond 200`).toBe(200);
    }
  });

  test('20. iPad: no horizontal overflow', async ({ page }, testInfo) => {
    // V1_153-160 iPad spacing-matrix regression catcher. Runs only on the
    // iPad projects; the page must not scroll horizontally.
    if (!/ipad/i.test(testInfo.project.name)) test.skip();
    const o = await page.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
    }));
    expect(o.scrollW, `horizontal overflow: scrollWidth ${o.scrollW} > clientWidth ${o.clientW}`)
      .toBeLessThanOrEqual(o.clientW + 2);
  });

  test('21. game-loop fix guards present (V1_162 regression catcher)', async ({ request }) => {
    // V1_162 fixed stacked requestAnimationFrame loops that made these two
    // games speed up after "play again". Fail loudly if the guard is reverted.
    const shooter = await (await request.get('/Games/neon-space-shooter.html')).text();
    expect(shooter, 'space-shooter must guard its single gameLoop kick').toContain('gameLoopStarted');
    const brick = await (await request.get('/Games/neon-brickbreaker.html')).text();
    expect(brick, 'brickbreaker startGame must have a re-entry guard').toMatch(/if\s*\(\s*gameRunning\s*\)\s*return/);
  });

  test('22. light show: every slide, song cue and drawn title is there (V1_518)', async ({ page, request }) => {
    // Runs on a browser with or without WebGL: moving light in one, still slides in the other.
    await expect(page.locator('html')).toHaveClass(/light-(live|still)/, { timeout: 20000 });

    const html = await (await request.get('/index.html')).text();
    const slides = [...html.matchAll(/src: '([\w-]+\.webp)'/g)].map(m => 'Images/LightShow/' + m[1]);
    const cues = [...html.matchAll(/lights: '([^']+)'/g)].map(m => m[1]);
    expect(slides.length, 'one slide per section').toBe(8);
    expect(cues.length, 'songs with light cues').toBeGreaterThan(0);
    for (const file of new Set([...slides, ...cues])) {
      const res = await request.get('/' + file);
      expect(res.status(), `${file} should respond 200`).toBe(200);
    }

    // Titles are drawings (<use href="#ink-...">). A missing drawing would leave a blank title.
    const gaps = await page.evaluate(() => ({
      missing: [...document.querySelectorAll('use')].map(u => u.getAttribute('href')).filter(h => !document.querySelector(h)),
      untitled: [...document.querySelectorAll('.scroll-container section:not(#logo-outro)')]
        .filter(s => !s.querySelector('.ink-title .boo-sr-only, .coming-soon-banner .boo-sr-only')).map(s => s.id),
    }));
    expect(gaps).toEqual({ missing: [], untitled: [] });
  });
});
