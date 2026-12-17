import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL(`../${path}`, import.meta.url));
const source = path => read(path).toString();

test('slideshow exposes only the selected image, with its caption', () => {
  const home = source('src/routes/index.tsx');
  const panel = home.split('class="hss-img-wrap"')[1].split('Dot navigation')[0];
  assert.match(panel, /<Show when=\{cur\(\)\} keyed>/);
  assert.match(panel, /src=\{s.img\}\s+alt=\{s.caption\}/);
  assert.doesNotMatch(panel, /<For/);
  assert.match(panel, /loading="lazy"/);
  assert.match(home, /observer\.observe\(slideshow\)/);
  assert.match(home, /inView = entry\.isIntersecting;\s*syncRotation\(\)/);
  assert.match(home, /clearInterval\(timer\);\s*if \(inView && !document\.hidden\) \{\s*timer = setInterval/);
  assert.match(home, /img: I\("cs_seamless_pipe.webp"\)/);
});

test('display images use compact WebP derivatives', () => {
  for (const [asset, original, routes] of [
    ['logo-display.webp', 'logo_cmi.png', ['components/Layout', 'routes/index']],
    ['img/cs_seamless_pipe.webp', 'img/cs_seamless_pipe.png', ['routes/carbon-steel-pipe-supplier-india']],
    ['img/Inconel.webp', 'img/Inconel.png', ['routes/inconel-718-supplier-india']],
  ]) {
    const bytes = read(`public/${asset}`);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    assert.ok(bytes.length < read(`public/${original}`).length / 3, asset);
    for (const route of routes) assert.ok(source(`src/${route}.tsx`).includes(`src="/${asset}"`), route);
  }
});

test('Inter stylesheet does not block screen rendering and retains a no-script fallback', () => {
  const doc = source('src/entry-server.tsx');
  assert.match(doc, /<link id="inter-css"[^>]+media="print"[^>]+display=optional/);
  assert.match(doc, /font\.media = 'all'/);
  assert.match(doc, /<noscript><link rel="stylesheet"[^>]+family=Inter/);
});
