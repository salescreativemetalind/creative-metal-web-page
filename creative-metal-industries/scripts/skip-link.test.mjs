import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'parse5';

const root = '.vercel/output/static';
function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}
const attr = (el, name) => el.attrs.find(a => a.name === name)?.value;

test('every prerendered page links to its unique focusable main landmark', () => {
  const files = globSync('**/*.html', { cwd: root });
  assert.equal(files.length, 51);
  for (const file of files) {
    const nodes = [...elements(parse(readFileSync(`${root}/${file}`, 'utf8')))];
    const links = nodes.filter(el => el.tagName === 'a' && attr(el, 'href') === '#main-content');
    const mains = nodes.filter(el => el.tagName === 'main' || attr(el, 'role') === 'main');
    const targets = nodes.filter(el => attr(el, 'id') === 'main-content');
    assert.equal(links.length, 1, file);
    assert.equal(mains.length, 1, file);
    assert.equal(targets.length, 1, file);
    assert.equal(targets[0], mains[0], file);
    assert.equal(mains[0].tagName, 'main', file);
    assert.equal(attr(mains[0], 'tabindex'), '-1', file);
    assert.ok(nodes.indexOf(links[0]) < nodes.indexOf(mains[0]), file);
    assert.ok([...elements(mains[0])].some(el => ['h1', 'h2'].includes(el.tagName)), file);
  }
});
