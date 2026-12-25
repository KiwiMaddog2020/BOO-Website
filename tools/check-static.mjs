#!/usr/bin/env node
// Static checks for the BOO site. No dependencies and no browser: plain Node 18+.
//
//   node tools/check-static.mjs
//
// What it checks (each line of output names the file and the rule):
//   1. syntax   every inline <script> in the site pages parses as JavaScript;
//               every JSON-LD block, the web manifest and firebase.json parse as JSON.
//   2. links    every relative src/href in the pages, every url() in their <style>
//               blocks and every manifest icon points at a file that exists.
//   3. meta     index.html keeps its lang, title, description, canonical, Open Graph
//               image and MusicGroup JSON-LD; every sitemap URL is on the canonical host.
//   4. a11y     every <img> has an alt attribute and every <iframe> a title.
//      csp      every page keeps its baseline Content-Security-Policy meta
//               (object-src 'none'; base-uri 'self').
//   6. weight   each page stays under its gzipped size budget, and no image a page
//               links is over 1 MB. Budgets are the sizes measured on 2026-12-12
//               plus about 10%; raise one on purpose, with the reason in the commit.
//   5. rules    every field a game writes to a Firestore collection is in the field
//               list firestore.rules gives that collection, and every collection a
//               game writes to has a match block.
//
// Exit code 0 when everything passes, 1 with a list of failures otherwise.

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { gzipSync } from 'node:zlib';
import { statSync } from 'node:fs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const counts = { scripts: 0, json: 0, links: 0, images: 0, iframes: 0, collections: 0 };
const fail = (file, rule, msg) => failures.push(`${file}: [${rule}] ${msg}`);
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const lineOf = (text, index) => text.slice(0, index).split('\n').length;

const PAGES = [
  'index.html', 'success.html', 'cancel.html',
  ...readdirSync(join(ROOT, 'Games')).filter((f) => f.endsWith('.html')).map((f) => `Games/${f}`),
];

// ---- 1. syntax ----------------------------------------------------------------
const SCRIPT_RE = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;

function checkScripts(page, html) {
  for (const m of html.matchAll(SCRIPT_RE)) {
    const attrs = m[1];
    const body = m[2];
    const line = lineOf(html, m.index);
    if (/\bsrc\s*=/.test(attrs)) continue;
    const type = (attrs.match(/\btype\s*=\s*["']([^"']+)["']/i) || [])[1] || '';
    if (/ld\+json|application\/json/i.test(type)) {
      counts.json++;
      try { JSON.parse(body); } catch (e) { fail(page, 'syntax', `JSON block at line ${line}: ${e.message}`); }
      continue;
    }
    // Module scripts would need --experimental-vm-modules; the site has none today.
    if (type && !/javascript/i.test(type)) continue;
    if (!body.trim()) continue;
    counts.scripts++;
    try {
      new vm.Script(body, { filename: `${page}:${line}` });
    } catch (e) {
      fail(page, 'syntax', `inline script at line ${line}: ${e.message}`);
    }
  }
}

// ---- 2. links -----------------------------------------------------------------
const stripBlocks = (html) => html
  .replace(/<script\b[\s\S]*?<\/script>/gi, (s) => s.replace(/[^\n]/g, ' '))
  .replace(/<!--[\s\S]*?-->/g, (s) => s.replace(/[^\n]/g, ' '));

const isExternal = (u) => /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\{|\$)/i.test(u) || u === '';

const IMAGE_CAP = 1_000_000;
const IMAGE_RE = /\.(?:png|jpe?g|webp|gif|svg|avif)$/i;
const linkedImages = new Map(); // path -> bytes

function checkTarget(page, from, raw, line, rule = 'links') {
  const url = raw.trim().split('#')[0].split('?')[0];
  if (isExternal(raw.trim()) || !url) return;
  counts.links++;
  let target;
  try { target = decodeURIComponent(url); } catch { target = url; }
  const abs = target.startsWith('/') ? join(ROOT, target) : join(ROOT, dirname(from), target);
  const exists = existsSync(abs) || (target.endsWith('/') && existsSync(join(abs, 'index.html')));
  if (!exists) fail(page, rule, `line ${line}: "${raw}" points at ${relative(ROOT, abs)}, which does not exist`);
  else if (IMAGE_RE.test(abs)) linkedImages.set(relative(ROOT, abs), statSync(abs).size);
}

function checkLinks(page, html) {
  const body = stripBlocks(html);
  for (const m of body.matchAll(/\s(?:src|href|poster)\s*=\s*["']([^"']*)["']/gi)) {
    checkTarget(page, page, m[1], lineOf(body, m.index));
  }
  for (const s of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    for (const m of s[1].matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
      checkTarget(page, page, m[1], lineOf(html, s.index + m.index));
    }
  }
}

// ---- 4. a11y ------------------------------------------------------------------
function checkA11y(page, html) {
  const body = stripBlocks(html);
  for (const m of body.matchAll(/<img\b[^>]*>/gi)) {
    counts.images++;
    if (!/\balt\s*=/.test(m[0])) fail(page, 'a11y', `line ${lineOf(body, m.index)}: <img> has no alt attribute`);
  }
  for (const m of body.matchAll(/<iframe\b[^>]*>/gi)) {
    counts.iframes++;
    if (!/\btitle\s*=\s*["'][^"']+["']/.test(m[0])) fail(page, 'a11y', `line ${lineOf(body, m.index)}: <iframe> has no title`);
  }
  if (/^\s*<!doctype html>/i.test(html) && !/<html\b[^>]*\blang\s*=\s*["'][a-z]/i.test(html)) {
    fail(page, 'a11y', '<html> has no lang attribute');
  }
}

function checkCsp(page, html) {
  const m = html.match(/<meta\s+http-equiv=["']Content-Security-Policy["']\s+content="([^"]+)"/i);
  if (!m) { fail(page, 'csp', 'no Content-Security-Policy meta'); return; }
  for (const d of ["object-src 'none'", "base-uri 'self'"]) {
    if (!m[1].includes(d)) fail(page, 'csp', `policy lacks ${d}`);
  }
}

for (const page of PAGES) {
  const html = read(page);
  checkCsp(page, html);
  checkScripts(page, html);
  checkLinks(page, html);
  checkA11y(page, html);
}

// ---- JSON files ---------------------------------------------------------------
let manifest = null;
for (const f of ['manifest.webmanifest', 'firebase.json']) {
  counts.json++;
  try {
    const parsed = JSON.parse(read(f));
    if (f === 'manifest.webmanifest') manifest = parsed;
  } catch (e) { fail(f, 'syntax', e.message); }
}
for (const icon of manifest?.icons || []) checkTarget('manifest.webmanifest', 'manifest.webmanifest', icon.src, 0);

// ---- 3. meta ------------------------------------------------------------------
{
  const html = read('index.html');
  const need = [
    ['title', /<title>[^<]+<\/title>/i],
    ['meta description', /<meta\s+name=["']description["']\s+content=["'][^"']{50,}["']/i],
    ['canonical link', /<link\s+rel=["']canonical["']\s+href=["']https:\/\/[^"']+["']/i],
    ['og:image', /<meta\s+property=["']og:image["']\s+content=["']https:\/\/[^"']+["']/i],
    ['manifest link', /<link\s+rel=["']manifest["']/i],
  ];
  for (const [name, re] of need) if (!re.test(html)) fail('index.html', 'meta', `missing ${name}`);
  const ld = [...html.matchAll(SCRIPT_RE)].find((m) => /ld\+json/i.test(m[1]));
  let group = null;
  try { group = ld && JSON.parse(ld[2]); } catch { /* reported under syntax */ }
  if (!group || group['@type'] !== 'MusicGroup' || !group.name) fail('index.html', 'meta', 'JSON-LD MusicGroup with a name is missing');
  const canonical = (html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i) || [])[1];
  if (canonical) {
    const host = new URL(canonical).host;
    const ogImage = (html.match(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i) || [])[1];
    if (ogImage && new URL(ogImage).host === host) checkTarget('index.html', 'index.html', new URL(ogImage).pathname, 0, 'meta');
    const sitemap = read('sitemap.xml');
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    if (!locs.length) fail('sitemap.xml', 'meta', 'no <loc> entries');
    for (const loc of locs) {
      const u = new URL(loc);
      if (u.host !== host) fail('sitemap.xml', 'meta', `${loc} is not on the canonical host ${host}`);
      else checkTarget('sitemap.xml', 'sitemap.xml', u.pathname === '/' ? '/index.html' : u.pathname, 0, 'meta');
    }
    if (!/Sitemap:\s*https?:\/\//i.test(read('robots.txt'))) fail('robots.txt', 'meta', 'no Sitemap line');
  }
}

// ---- 5. rules -----------------------------------------------------------------
{
  const rules = read('firestore.rules');
  // Each `match /<collection>/{doc}` block, with the field list it passes to validEntry(..., [...]).
  const blocks = new Map();
  for (const m of rules.matchAll(/match\s+\/([a-z_]+)\/\{[a-zA-Z]+\}\s*\{([\s\S]*?)\n {4}\}/g)) {
    const only = m[2].match(/validEntry\([^,]+,\s*\[([^\]]*)\]\)/);
    blocks.set(m[1], only ? only[1].split(',').map((s) => s.trim().replace(/['"]/g, '')).filter(Boolean) : null);
  }
  for (const page of PAGES.filter((p) => p.startsWith('Games/'))) {
    const html = read(page);
    const consts = Object.fromEntries([...html.matchAll(/const\s+([A-Z_]+)\s*=\s*['"]([a-z_]+)['"]/g)].map((m) => [m[1], m[2]]));
    for (const m of html.matchAll(/\.collection\(\s*(?:['"]([a-z_]+)['"]|([A-Z_]+))\s*\)\.add\(\{([\s\S]*?)\}\)/g)) {
      const coll = m[1] || consts[m[2]];
      const line = lineOf(html, m.index);
      counts.collections++;
      if (!coll) { fail(page, 'rules', `line ${line}: cannot resolve the collection name ${m[2]}`); continue; }
      if (!blocks.has(coll)) { fail(page, 'rules', `line ${line}: writes to ${coll}, which firestore.rules does not match`); continue; }
      const allowed = blocks.get(coll);
      if (!allowed) { fail('firestore.rules', 'rules', `${coll} has no validEntry(..., [fields]) field list`); continue; }
      const fields = [...m[3].matchAll(/(?:^|[,{])\s*([a-zA-Z_]+)\s*:/gm)].map((f) => f[1]);
      for (const f of fields) {
        if (!allowed.includes(f)) fail(page, 'rules', `line ${line}: writes field "${f}" to ${coll}, which firestore.rules does not allow`);
      }
    }
  }
  if (!counts.collections) fail('Games/', 'rules', 'found no leaderboard writes; the pattern in this check may be stale');
}

// ---- 6. weight ----------------------------------------------------------------
{
  // gzipped bytes, measured 2026-12-12 in brackets
  const BUDGET = {
    'index.html': 150_000, // 111,765; 136,629 on 2026-12-25 after the WebGL light show landed
    'Games/neon-survivors.html': 615_000, // 558,077
    'Games/neon-dig.html': 143_000, // 129,809
    'Games/neon-tower-defense.html': 131_000, // 118,995
    'Games/neon-brickbreaker.html': 67_000, // 60,465
  };
  const DEFAULT_BUDGET = 45_000; // the other pages: 28,221 to 38,674
  for (const page of PAGES) {
    const gz = gzipSync(readFileSync(join(ROOT, page)), { level: 9 }).length;
    const cap = BUDGET[page] ?? DEFAULT_BUDGET;
    if (gz > cap) fail(page, 'weight', `${gz} bytes gzipped, over its ${cap} budget`);
  }
  for (const [img, bytes] of linkedImages) {
    if (bytes > IMAGE_CAP) fail(img, 'weight', `${bytes} bytes, over the ${IMAGE_CAP} image cap`);
  }
  counts.weighed = PAGES.length + linkedImages.size;
}

// ---- report -------------------------------------------------------------------
const summary = `${counts.scripts} inline scripts, ${counts.json} JSON blocks, ${counts.links} local links, ` +
  `${counts.images} images, ${counts.iframes} iframes, ${counts.collections} leaderboard writes, ` +
  `${counts.weighed} files weighed across ${PAGES.length} pages`;
if (failures.length) {
  console.error(`check-static: ${failures.length} failure(s)\n  ${failures.join('\n  ')}\n(${summary})`);
  process.exit(1);
}
console.log(`check-static: OK (${summary})`);
