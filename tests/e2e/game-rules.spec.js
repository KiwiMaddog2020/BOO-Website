// @ts-nocheck (page.evaluate bodies use the game's own top-level bindings)
/**
 * Game rules tests, starting with Neon Snake.
 *
 * arcade-games.spec.js only proves each game boots. These tests drive one
 * game's real update() step with a set-up board and check the rules that
 * decide score and death: eating, double points, wrap-around walls, running
 * into yourself, and the legal tail chase (V1_485).
 *
 * The game loop is never started: each test calls initGame(), clears the
 * enemy snakes, places the snake and the food, then calls update() once.
 * Runs on desktop Chrome only; the rules do not depend on the device.
 */
const { test, expect } = require('@playwright/test');

test.describe('Neon Snake rules', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    if (testInfo.project.name !== 'chromium') test.skip();
    await page.goto('/Games/neon-snake.html');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForFunction(() => typeof update === 'function' && typeof initGame === 'function');
  });

  /** Set the board, run one update() and return what changed. */
  const step = (page, setup) => page.evaluate((s) => {
    initGame();
    enemies = [];
    gameRunning = true;
    snake = s.snake.map((p) => ({ ...p }));
    direction = { ...s.dir };
    nextDirection = { ...s.dir };
    food.x = s.food.x; food.y = s.food.y;
    activePowerups.doublePoints = !!s.double;
    activePowerups.doublePointsTimer = performance.now(); // just picked up, so it has not run out
    update();
    return { score, length: snake.length, head: { ...snake[0] }, running: gameRunning, grid: GRID_COUNT };
  }, setup);

  test('eating food scores 10 and grows the snake by one', async ({ page }) => {
    const r = await step(page, {
      snake: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }],
      dir: { x: 1, y: 0 },
      food: { x: 6, y: 5 },
    });
    expect(r.running).toBe(true);
    expect(r.score).toBe(10);
    expect(r.length).toBe(4);
    expect(r.head).toEqual({ x: 6, y: 5 });
  });

  test('double points makes food worth 20', async ({ page }) => {
    const r = await step(page, {
      snake: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }],
      dir: { x: 1, y: 0 },
      food: { x: 6, y: 5 },
      double: true,
    });
    expect(r.score).toBe(20);
  });

  test('a plain move keeps the length and the score', async ({ page }) => {
    const r = await step(page, {
      snake: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }],
      dir: { x: 0, y: 1 },
      food: { x: 15, y: 15 },
    });
    expect(r.running).toBe(true);
    expect(r.score).toBe(0);
    expect(r.length).toBe(3);
    expect(r.head).toEqual({ x: 5, y: 6 });
  });

  test('walls wrap: leaving the right edge enters on the left', async ({ page }) => {
    const r = await step(page, {
      snake: [{ x: 19, y: 7 }, { x: 18, y: 7 }, { x: 17, y: 7 }],
      dir: { x: 1, y: 0 },
      food: { x: 10, y: 10 },
    });
    expect(r.grid).toBe(20);
    expect(r.running).toBe(true);
    expect(r.head).toEqual({ x: 0, y: 7 });
  });

  test('running into your own body ends the game', async ({ page }) => {
    // Head at (5,5) moving down into (5,6), which is the fourth segment.
    const r = await step(page, {
      snake: [{ x: 5, y: 5 }, { x: 6, y: 5 }, { x: 6, y: 6 }, { x: 5, y: 6 }, { x: 4, y: 6 }],
      dir: { x: 0, y: 1 },
      food: { x: 15, y: 15 },
    });
    expect(r.running).toBe(false);
  });

  test('chasing your own tail is legal when not growing (V1_485)', async ({ page }) => {
    // A 2x2 loop: the head moves into the cell the tail tip leaves this tick.
    const r = await step(page, {
      snake: [{ x: 5, y: 5 }, { x: 6, y: 5 }, { x: 6, y: 6 }, { x: 5, y: 6 }],
      dir: { x: 0, y: 1 },
      food: { x: 15, y: 15 },
    });
    expect(r.running).toBe(true);
    expect(r.head).toEqual({ x: 5, y: 6 });
    expect(r.length).toBe(4);
  });
});
