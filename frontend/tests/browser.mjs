import { checkFollowUp } from "./followUp.mjs";
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { preview } from 'vite';
import { readFile } from 'node:fs/promises';

const routes = JSON.parse(await readFile('src/routes.json', 'utf8'));
const server = await preview({ preview: { host: '127.0.0.1', port: 4397, strictPort: true } });
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const page = await browser.newPage({ baseURL: server.resolvedUrls.local[0], reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400 && !response.url().includes('/api/')) errors.push(response.url());
  });
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.pathname.startsWith('/api/')) return route.fulfill({ status: 401, json: {} });
    if (url.hostname !== '127.0.0.1') return route.abort();
    return route.continue();
  });

  for (const [path, [title]] of Object.entries(routes)) {
    await page.goto(path === '/404' ? '/unknown-page' : path);
    await page.waitForSelector('main h1');
    assert.equal(await page.title(), title + ' | Isolative Electricals');
    assert.equal(await page.locator('h1').count(), 1);
    for (const width of [320, 390, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({width, height: 850});
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path + ' at ' + width);
    }
    await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'});
    const issues = await page.evaluate(async () => (await axe.run(document, {
      runOnly: {type:'tag', values:['wcag2a','wcag2aa','wcag21aa']},
    })).violations.map(v => [v.id, v.nodes.length, v.nodes[0].target]));
    if (issues.length) errors.push({path, issues});
    console.log(path, issues);
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.click('#menu-toggle');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'false');
  for (const path of ['/services', '/equipment', '/careers']) {
    await page.goto(path);
    const trigger = path === '/careers' ? page.locator('#careers button').first() : page.locator('main article button').first();
    await trigger.click();
    await page.waitForSelector('dialog[open]');
    await page.keyboard.press('Escape');
    await page.waitForSelector('dialog', {state:'detached'});
    assert.ok(await trigger.evaluate(button => document.activeElement === button));
  }
  await checkFollowUp(page);
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  server.httpServer.close();
}
