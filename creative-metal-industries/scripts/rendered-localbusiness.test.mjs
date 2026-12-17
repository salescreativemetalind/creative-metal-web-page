import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { parse } from 'parse5';

const root = fileURLToPath(new URL('../.vercel/output/static/', import.meta.url));
const expected = JSON.parse(readFileSync(new URL('./fixtures/rendered-localbusiness.json', import.meta.url)));
function* htmlFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}
function* businesses(node) {
  if (!node || typeof node !== 'object') return;
  if ([node['@type']].flat().includes('LocalBusiness')) yield node;
  for (const child of Object.values(node)) yield* businesses(child);
}
function* declarations(node) {
  if (node.tagName === 'script' && node.attrs.some(a => a.name === 'type' && a.value === 'application/ld+json')) {
    yield* businesses(JSON.parse(node.childNodes.map(n => n.value).join('')));
  }
  for (const child of node.childNodes ?? []) yield* declarations(child);
}
const normalized = node => ({ ...node, url: new URL(node.url).href });

test('rendered LocalBusiness identity, overlapping values and declaration-specific properties', () => {
  const files = [...htmlFiles(root)];
  const routes = files.map(f => '/' + relative(root, f).replace(/(?:^|\/)index\.html$/, ''));
  const sitemap = [...readFileSync(join(root, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
  assert.equal(routes.length, 51);
  assert.deepEqual(routes.toSorted(), sitemap.toSorted());
  files.forEach((file, i) => {
    const route = routes[i];
    const nodes = [...declarations(parse(readFileSync(file, 'utf8')))];
    const wanted = route === '/stainless-steel-supplier-vadodara' ? expected : expected.slice(0, 1);
    assert.equal(nodes.length, wanted.length, route);
    for (const reference of wanted) {
      const actual = nodes.find(n => ('parentOrganization' in n) === ('parentOrganization' in reference));
      assert.ok(actual, route);
      for (const [key, value] of Object.entries(normalized(reference))) assert.deepEqual(normalized(actual)[key], value, `${route}: ${key}`);
    }
    if (nodes.length === 2) {
      const [a, b] = nodes.map(normalized);
      for (const key of Object.keys(a)) if (key in b) assert.deepEqual(a[key], b[key], `${route}: overlapping ${key}`);
    }
  });
});
