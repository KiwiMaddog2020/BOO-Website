// @ts-nocheck (page.evaluate bodies use the game's own top-level bindings)
/**
 * Game rules tests: Neon Snake, Neon Brickbreaker and Clyde's Big Jump.
 *
 * arcade-games.spec.js only proves each game boots. These tests drive each
 * game's own step function on a set-up board and check the rules that decide
 * score, lives and death. The game loop is never started: each test sets the
 * game's top-level state, calls the step once (or a few times) and reads the
 * state back. Runs on desktop Chrome only; the rules do not depend on the
 * device.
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

test.describe('Neon Brickbreaker rules', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    if (testInfo.project.name !== 'chromium') test.skip();
    await page.goto('/Games/neon-brickbreaker.html');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForFunction(() => typeof moveBall === 'function' && typeof createBricks === 'function');
  });

  /**
   * A fresh brick wall with no power-ups or skulls, one ball placed by the
   * test, then one moveBall() step at the 60 Hz rate.
   */
  const step = (page, s) => page.evaluate((s) => {
    createBricks();
    for (const row of bricks) for (const b of row) { b.powerUp = null; b.debuff = null; }
    bossPhase = false;
    stageClearPending = false;
    magnetCaughtBall = null;
    activePowerUps.crusher.active = false;
    activePowerUps.multiBall.active = false;
    deltaMultiplier = 1;
    gameRunning = true;
    score = 0;
    lives = s.lives ?? 3;
    let x = s.x, y = s.y;
    if (s.floor) {
      // Just above the floor, falling, and well clear of the paddle.
      paddle.x = 0;
      x = gameWidth - 40;
      y = gameHeight - 3;
    }
    if (s.underBrick) {
      const b = bricks[brickConfig.rows - 1][s.underBrick.col];
      x = b.x + brickConfig.width / 2;
      y = b.y + brickConfig.height + 5; // just under it; one step up overlaps it
    }
    balls = [createBall(x, y, s.dx, s.dy)];
    moveBall();
    const hit = s.underBrick ? bricks[brickConfig.rows - 1][s.underBrick.col].alive : null;
    const alive = bricks.flat().filter((b) => b.alive).length;
    return {
      score, lives, running: gameRunning, alive, total: brickConfig.rows * brickConfig.cols,
      brickAlive: hit, ball: balls[0] ? { x: balls[0].x, dx: balls[0].dx, dy: balls[0].dy } : null,
    };
  }, s);

  test('hitting a brick breaks it, scores 1 and bounces the ball back', async ({ page }) => {
    const r = await step(page, { underBrick: { col: 5 }, dx: 0, dy: -4 });
    expect(r.brickAlive).toBe(false);
    expect(r.alive).toBe(r.total - 1);
    expect(r.score).toBe(1);
    expect(r.ball.dy).toBeGreaterThan(0);
  });

  test('the side walls turn the ball back into the field', async ({ page }) => {
    const r = await step(page, { x: 3, y: 300, dx: -4, dy: 1 });
    expect(r.ball.x).toBeGreaterThanOrEqual(7);
    expect(r.ball.dx).toBeGreaterThan(0);
  });

  test('losing the last ball costs a life', async ({ page }) => {
    const r = await step(page, { floor: true, dx: 0, dy: 4, lives: 3 });
    expect(r.lives).toBe(2);
    expect(r.running).toBe(true);
  });

  test('losing the last ball on the last life ends the game', async ({ page }) => {
    const r = await step(page, { floor: true, dx: 0, dy: 4, lives: 1 });
    expect(r.lives).toBe(0);
    expect(r.running).toBe(false);
  });
});

test.describe("Clyde's Big Jump rules", () => {
  test.beforeEach(async ({ page }, testInfo) => {
    if (testInfo.project.name !== 'chromium') test.skip();
    await page.goto('/Games/clydes-big-jump.html');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForFunction(() => typeof update === 'function' && typeof spawnPipe === 'function');
  });

  /** Clyde in play with one pipe placed by the test, then `frames` 60 Hz updates. */
  const play = (page, s) => page.evaluate((s) => {
    gameState = 'playing';
    score = 0;
    pipes = [];
    pipeSpawnTimer = 0;
    bird.y = s.birdY;
    bird.velocity = s.velocity ?? 0;
    if (s.pipe) {
      spawnPipe();
      pipes[0].x = s.pipe.x;
      pipes[0].gapY = s.pipe.gapY;
      pipes[0].scored = false;
    }
    let maxV = -Infinity;
    for (let i = 0; i < (s.frames ?? 1) && gameState === 'playing'; i++) {
      update(1 / 60);
      maxV = Math.max(maxV, bird.velocity);
    }
    return { score, state: gameState, maxV, birdX: bird.x, pipeWidth, pipeGap, baseHeight };
  }, s);

  test('clearing a pipe scores exactly 1, once', async ({ page }) => {
    // The pipe's right edge is just in front of Clyde (x 100); one frame moves it 3 px behind.
    // Clyde sits inside the gap, so there is no hit.
    const r = await play(page, { birdY: 290, pipe: { x: 100 - 52 + 1, gapY: 250 }, frames: 5 });
    expect(r.state).toBe('playing');
    expect(r.score).toBe(1);
  });

  test('flying into a pipe ends the game', async ({ page }) => {
    // The pipe overlaps Clyde and the gap starts well below him.
    const r = await play(page, { birdY: 100, pipe: { x: 110, gapY: 350 } });
    expect(r.state).toBe('gameover');
    expect(r.score).toBe(0);
  });

  test('hitting the ground ends the game', async ({ page }) => {
    const r = await play(page, { birdY: 600 - 42 - 1, velocity: 6 });
    expect(r.state).toBe('gameover');
  });

  test('falling speed is capped at 8', async ({ page }) => {
    const r = await play(page, { birdY: 0, velocity: 0, frames: 60 });
    expect(r.maxV).toBeLessThanOrEqual(8);
    expect(r.maxV).toBe(8);
  });
});
