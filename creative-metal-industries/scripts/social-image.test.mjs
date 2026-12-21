import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build, transform } from "esbuild";
import { transformSync } from "@babel/core";
import solid from "babel-preset-solid";
import { parse } from "parse5";

// Compile the actual route dependency trees without reading or writing build artifacts.
const root = fileURLToPath(new URL("../", import.meta.url));
const { outputFiles } = await build({
  stdin: { resolveDir: root, contents: `
    import Product from './src/routes/duplex-2205-plate-supplier-india';
    import {SocialImage} from './src/components/SocialImage';
    import {MetaProvider} from '@solidjs/meta';
    import {createComponent} from 'solid-js';
    import {renderToString,ssr} from 'solid-js/web';
    export default ['/duplex-2205-plate-supplier-india/', '/about'].map(pathname=>renderToString(()=>ssr(['<html><head></head><body>','</body></html>'],createComponent(MetaProvider,{get children(){return [createComponent(SocialImage,{pathname}),pathname.includes('duplex')?createComponent(Product,{}):null]}}))));` },
  bundle: true, write: false, platform: "node", format: "esm",
  plugins: [{ name: "solid-ssr", setup(builder) {
    builder.onLoad({ filter: /\.tsx$/ }, async ({ path }) => {
      const { code } = await transform(await readFile(path, "utf8"), { loader: "tsx", jsx: "preserve" });
      return { contents: transformSync(code, { filename: path, configFile: false, babelrc: false,
        presets: [[solid, { generate: "ssr" }]] }).code };
    });
  } }],
});
const { default: html } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString("base64")}`);

for(const [i, expected] of ['/img/duplex-2205-flat-products.webp','/og-image.jpg'].entries())test(`one coherent SSR social image: ${expected}`,()=>{
  const head=parse(html[i]).childNodes.find(n=>n.tagName==='html').childNodes.find(n=>n.tagName==='head');
  const tags=head.childNodes.filter(n=>n.tagName==='meta').map(n=>Object.fromEntries(n.attrs.map(({name,value})=>[name,value])));
  const values=k=>tags.filter(t=>(t.property??t.name)===k).map(t=>t.content);
  for(const k of ['og:image','twitter:image']) assert.deepEqual(values(k),['https://www.creativemetalind.com'+expected]);
  assert.deepEqual(values('og:image:width'),[i?'1200':'640']);assert.deepEqual(values('og:image:height'),[i?'630':'640']);
  assert.deepEqual(values('og:image:alt'),[i?'Creative Metal Industries logo':'Overlapping flat metal sheets with exposed edges']);
  assert.deepEqual(values('twitter:image:alt'),values('og:image:alt'));
});
