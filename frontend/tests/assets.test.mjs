import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

test('local public image references resolve', () => {
  const files = readdirSync('src', { recursive: true });
  for (const file of files.filter(name => /\.(tsx?|css)$/.test(name))) {
    const source = readFileSync('src/' + file, 'utf8');
    for (const [, path] of source.matchAll(/(?:^|[^.\w])\/assets\/([\w./-]+\.(?:png|jpe?g|svg|webp|avif))/gi)) {
      assert.ok(existsSync('public/assets/' + path), file + ' references missing ' + path);
    }
  }
});

test('image content is stored once', () => {
  const images = new Map();
  for (const root of ['public/assets']) {
    for (const file of readdirSync(root, { recursive: true })) {
      if (!/\.(png|jpe?g|webp|svg|avif)$/i.test(file)) continue;
      const path = root + '/' + file;
      const hash = createHash('sha256').update(readFileSync(path)).digest('hex');
      assert.ok(!images.has(hash), path + ' duplicates ' + images.get(hash));
      images.set(hash, path);
    }
  }
});

test('default publication references shipped assets', () => {
  const seed = readFileSync('../backend/src/main/resources/site.json', 'utf8');
  const paths = [...seed.matchAll(/"\/assets\/([^"]+)"/g)];
  assert.ok(paths.length > 0);
  for (const [, path] of paths) assert.ok(existsSync('public/assets/' + path), path);
});
