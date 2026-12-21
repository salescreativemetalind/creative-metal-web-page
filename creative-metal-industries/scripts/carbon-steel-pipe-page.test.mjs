import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build, transform } from 'esbuild';
import { transformSync } from '@babel/core';
import solid from 'babel-preset-solid';
import { parse } from 'parse5';
import { calculateCarbonSteelPipeWeight as weight } from '../src/lib/carbon-steel-pipe-weight.ts';

const { outputFiles } = await build({
  stdin: { resolveDir: fileURLToPath(new URL('../', import.meta.url)), contents: `
    import Page from './src/routes/carbon-steel-pipe-supplier-india';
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
const canonical = site + '/carbon-steel-pipe-supplier-india';
const title = 'Carbon Steel Pipe Supplier in India | Seamless & ERW';
const description = 'Enquire for carbon steel seamless and welded pipes from CMI. ASTM A106, A53 and API 5L requirements, dimensions, schedules and pricing.';

test('carbon pipe route identifies its subject and exposes the calculator', () => {
  assert.deepEqual(nodes(doc, 'h1').map(text), ['Carbon Steel Pipe Supplier in India']);
  const result = nodes(doc, 'div').find(n => attr(n, 'aria-live') === 'polite' && /kg\/m/.test(text(n)));
  assert.ok(result, 'calculator renders its initial mass estimate');
  assert.ok(text(result).includes((Math.PI * (0.050 ** 2 - 0.045 ** 2) * 7850).toFixed(5) + ' kg/m'));
});

test('rendered head identifies the indexable canonical and shares its metadata', () => {
  const [head] = nodes(doc, 'head');
  assert.deepEqual(nodes(head, 'title').map(text), [title]);
  assert.deepEqual(nodes(head, 'link').filter(n => attr(n, 'rel') === 'canonical').map(n => attr(n, 'href')), [canonical]);
  for (const [key, expected] of Object.entries({ description, robots: 'index, follow, max-image-preview:large', 'og:url': canonical, 'og:title': title, 'og:description': description })) {
    assert.deepEqual(nodes(head, 'meta').filter(n => attr(n, key.startsWith('og:') ? 'property' : 'name') === key).map(n => attr(n, 'content')), [expected], key);
  }
});

test('each specification is paired with its own product and service scope', () => {
  const rows = new Map(nodes(doc, 'tr').map(row => nodes(row, 'td').map(text)).map(([standard, ...cells]) => [standard, cells.join(' ')]));
  for (const [standard, patterns] of Object.entries({
    'ASTM A106': [/seamless/i, /high.temperature/i],
    'ASTM A53': [/seamless/i, /welded/i, /type F/i, /type E/i, /type S/i, /grade A/i, /grade B/i],
    'ASTM A333': [/low.temperature/i, /toughness/i],
    'API 5L': [/line pipe/i, /PSL\s*1/i, /PSL\s*2/i, /not imply.*licens/i],
    'IS 1239 Part 1': [/\bNB\s*6[–-]150\s*mm/i, /light, medium and heavy/i, /Part 2.*fittings/i],
    'IS 3589': [/water and sewage/i, /168\.3[–-]2540\s*mm/i, /not ERW.only/i],
  })) {
    for (const pattern of patterns) assert.match(rows.get(standard) ?? '', pattern, standard);
  }
});

test('JSON-LD identifies the page, links its breadcrumb and matches the visible FAQs', () => {
  const graph = nodes(doc, 'script').filter(n => attr(n, 'type') === 'application/ld+json').flatMap(n => {
    const json = JSON.parse(n.childNodes[0].value);
    assert.equal(json['@context'], 'https://schema.org');
    return json['@graph'] ?? [json];
  });
  const entity = type => {
    const matches = graph.filter(n => n['@type'] === type);
    assert.equal(matches.length, 1, type);
    return matches[0];
  };
  const page = entity('WebPage');
  const crumbs = entity('BreadcrumbList');
  assert.deepEqual([page.url, page.name, page.description, page.isPartOf['@id'], page.about['@id']],
    [canonical, title, description, site + '/#website', site + '/#organization']);
  assert.equal(crumbs['@id'], canonical + '#breadcrumb');
  assert.equal(page.breadcrumb['@id'], crumbs['@id']);
  assert.deepEqual(crumbs.itemListElement.map(n => [n['@type'], n.position, n.item]), [['ListItem', 1, site + '/'], ['ListItem', 2, canonical]]);
  const faqs = nodes(doc, 'details').filter(n => nodes(n, 'p').length).map(n => ({
    '@type': 'Question', name: text(nodes(n, 'summary')[0]), acceptedAnswer: { '@type': 'Answer', text: nodes(n, 'p').map(text).join(' ') },
  }));
  assert.equal(faqs.length, 6);
  assert.deepEqual(entity('FAQPage').mainEntity, faqs);
});

test('100 mm OD, 5 mm wall: mass agrees with hollow cylinder volume in SI units', () => {
  const kgPerMetre = (Math.PI * 0.050 ** 2 - Math.PI * 0.045 ** 2) * 7850;
  const result = weight(100, 5, 6, 10, 60);
  assert.ok(result);
  assert.equal(result.density, 7850);
  for (const [key, expected] of Object.entries({ weightPerMetre: kgPerMetre, weightPerPipe: kgPerMetre * 6, totalWeight: kgPerMetre * 60, estimatedCost: kgPerMetre * 60 * 60 })) {
    assert.ok(Math.abs(result[key] - expected) <= expected * 1e-12, `${key}: ${result[key]} vs ${expected}`);
  }
  assert.equal(weight(100, 5, 6, 10).estimatedCost, undefined);
  assert.equal(weight(100, 5, 6, 10, 0).estimatedCost, 0);
});

test('rejects invalid dimensions, closed bores, quantities and rates', () => {
  const invalidByField = [[0, -1, Infinity, NaN], [0, -1, 50, 51, Infinity, NaN], [0, -1, Infinity, NaN], [0, -1, 1.5, Infinity, NaN], [-1, Infinity, NaN]];
  for (const [i, cases] of invalidByField.entries()) {
    for (const value of cases) {
      const args = [100, 5, 6, 10, 60];
      args[i] = value;
      assert.equal(weight(...args), null, `argument ${i}: ${value}`);
    }
  }
});

test('finite inputs cannot return overflowing mass or price', () => {
  for (const args of [[1e200, 1e199, 1, 1], [100, 5, 1e308, 1], [100, 5, 1e306, 100], [100, 5, 1, 1, 1e308]]) {
    assert.equal(weight(...args), null, args.join(', '));
  }
});
