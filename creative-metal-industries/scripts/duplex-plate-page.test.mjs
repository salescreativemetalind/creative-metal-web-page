import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build, transform } from 'esbuild';
import { transformSync } from '@babel/core';
import solid from 'babel-preset-solid';
import { parse } from 'parse5';
import { calculateDuplexPlateWeight as weight } from '../src/lib/stainless-flat-weight.ts';

const { outputFiles } = await build({
  stdin: { resolveDir: fileURLToPath(new URL('../', import.meta.url)), contents: `
    import Page from './src/routes/duplex-2205-plate-supplier-india';
    import { MetaProvider } from '@solidjs/meta';
    import { createComponent } from 'solid-js';
    import { renderToString, ssr } from 'solid-js/web';
    export default renderToString(() => ssr(['<html><head></head><body>', '</body></html>'],
      createComponent(MetaProvider, { get children() { return createComponent(Page, {}); } })));` },
  bundle: true, write: false, platform: 'node', format: 'esm',
  plugins: [{ name: 'solid-ssr', setup(builder) {
    builder.onLoad({ filter: /\.tsx$/ }, async ({ path }) => {
      const { code } = await transform(await readFile(path, 'utf8'), { loader: 'tsx', jsx: 'preserve' });
      return { contents: transformSync(code, { filename: path, configFile: false, babelrc: false,
        presets: [[solid, { generate: 'ssr' }]] }).code };
    });
  } }],
});
const { default: html } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`);
const doc = parse(html);
const nodes = (el, tag) => (el.childNodes ?? []).flatMap(n => [...(n.tagName === tag ? [n] : []), ...nodes(n, tag)]);
const text = el => el.nodeName === '#text' ? el.value : (el.childNodes ?? []).map(text).join(' ').replace(/\s+/g, ' ').trim();
const attr = (el, key) => el.attrs?.find(a => a.name === key)?.value;
const site = 'https://www.creativemetalind.com';
const canonical = site + '/duplex-2205-plate-supplier-india';

test('plate mass uses millimetres and optional cost uses the entire order', () => {
  for (const rate of [undefined, 0, 12.5]) {
    assert.deepEqual(weight(3000, 1500, 10, 2, rate), {
      weightPerPlate: 351, totalWeight: 702, estimatedCost: rate === undefined ? undefined : 702 * rate,
    });
  }
});

test('invalid measurements, counts, rates and overflow return null', () => {
  for (const [index, values] of [[0, [0, Infinity]], [1, [-1, NaN]], [2, [0, Number.MAX_VALUE]], [3, [0, 1.5, Infinity]], [4, [-1, NaN, Infinity, Number.MAX_VALUE]]]) {
    for (const value of values) {
      const args = [3000, 1500, 10, 2, 1];
      args[index] = value;
      assert.equal(weight(...args), null, `argument ${index}: ${value}`);
    }
  }
});

test('rendered head identifies the indexable duplex page', () => {
  const [head] = nodes(doc, 'head');
  const meta = key => nodes(head, 'meta').filter(n => attr(n, 'name') === key || attr(n, 'property') === key).map(n => attr(n, 'content'));
  assert.deepEqual(nodes(head, 'title').map(text), ['Duplex 2205 Plate Supplier in India | UNS S32205']);
  assert.deepEqual(meta('description'), ['Enquire for Duplex 2205 plates from CMI. ASTM A240 UNS S31803 and S32205 requirements, dimensions, documentation and pricing.']);
  assert.deepEqual(meta('og:url'), [canonical]);
  assert.match(meta('robots').join(','), /\bindex\b/);
  assert.doesNotMatch(meta('robots').join(','), /noindex|nofollow/i);
  assert.deepEqual(nodes(head, 'link').filter(n => attr(n, 'rel') === 'canonical').map(n => attr(n, 'href')), [canonical]);
});

test('visible plate guidance qualifies substitution, stock and theoretical estimates', () => {
  const [main] = nodes(doc, 'main');
  assert.deepEqual(nodes(doc, 'h1').map(text), ['Duplex 2205 Plate Supplier in India']);
  const scope = [...nodes(main, 'p'), ...nodes(main, 'li'), ...nodes(main, 'tr')].map(text);
  assert.ok(scope.some(s => /A240/i.test(s) && [/plate/i, /sheet/i, /strip/i].every(pattern => pattern.test(s))), 'A240 scope identifies its flat product forms');
  for (const pattern of [/S31803/, /S32205/, /A240/, /theoretical/i, /(?:approv\w*|clarif\w*)/i, /traceability/i, /freight/i, /GST/i]) assert.match(text(main), pattern);
  assert.doesNotMatch(text(main), /guaranteed (?:delivery|stock)|always in stock|we (?:guarantee|promise) (?:stock|delivery)|we (?:are|hold) (?:an? )?(?:authori[sz]ed mill dealer|approved mill stockist)/i);
});

test('initial calculator output gives per-plate and order weights', () => {
  const [main] = nodes(doc, 'main');
  assert.ok(nodes(main, 'input').filter(n => attr(n, 'type') === 'number').length >= 5);
  const results = ['div', 'p', 'output', 'section'].flatMap(tag => nodes(main, tag)).filter(n => attr(n, 'aria-live') || n.tagName === 'output').map(text).join(' ');
  assert.match(results, /\b156(?:\.0+)?\s*kg\b/i);
  assert.match(results, /\b780(?:\.0+)?\s*kg\b/i);
});

const graph = nodes(doc, 'script').filter(n => attr(n, 'type') === 'application/ld+json').flatMap(n => {
    const json = JSON.parse(text(n));
    return json['@graph'] ?? [json];
  });

test('WebPage links to the shared website and organization IDs', () => {
  const pages = graph.filter(n => n['@type'] === 'WebPage');
  assert.equal(pages.length, 1);
  assert.equal(pages[0].isPartOf?.['@id'], site + '/#website');
  assert.ok(['about', 'publisher', 'provider'].some(key => pages[0][key]?.['@id'] === site + '/#organization'));
});

test('internal navigation targets published pages', async () => {
  const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  const published = new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), m => new URL(m[1]).pathname));
  const internal = nodes(doc, 'a').map(n => new URL(attr(n, 'href'), canonical)).filter(url => url.origin === site);
  assert.ok(internal.some(url => url.pathname !== '/' && url.pathname !== new URL(canonical).pathname), 'links to a related page');
  for (const path of new Set(internal.map(url => url.pathname))) {
    assert.ok(published.has(path), `unpublished internal destination: ${path}`);
    const route = path.replace(/^\/|\/$/g, '') || 'index';
    const candidates = [`${route}.tsx`, `${route}/index.tsx`];
    await assert.doesNotReject(Promise.any(candidates.map(file => access(new URL(`../src/routes/${file}`, import.meta.url)))), `missing route: ${path}`);
  }
});

test('FAQ structured data reflects visible answers without offers or ratings', () => {
  assert.doesNotMatch(JSON.stringify(graph), /"(?:Offer|AggregateOffer|aggregateRating|priceCurrency|reviewRating|availability|offers|Review)"/i);
  const faqs = graph.filter(n => n['@type'] === 'FAQPage');
  assert.equal(faqs.length, 1);
  const pairs = nodes(doc, 'details').map(n => [text(nodes(n, 'summary')[0]), text(nodes(n, 'p')[0])]);
  assert.ok(pairs.length > 0);
  assert.deepEqual(faqs[0].mainEntity.map(q => [q.name, q.acceptedAnswer.text]).sort(), pairs.sort());
});
