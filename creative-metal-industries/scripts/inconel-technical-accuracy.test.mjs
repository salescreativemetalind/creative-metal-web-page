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
    import Alloy from './src/routes/inconel-718-supplier-india';
    import Pipe from './src/routes/inconel-pipe-supplier-india';
    import { MetaProvider } from '@solidjs/meta';
    import { createComponent } from 'solid-js';
    import { renderToString, ssr } from 'solid-js/web';
    const render = Page => renderToString(() => ssr(['<html><head></head><body>', '</body></html>'],
      createComponent(MetaProvider, { get children() { return createComponent(Page, {}); } })));
    export default [render(Alloy), render(Pipe)];` },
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
const [alloy, pipe] = html.map(parse);
const attr = (el, key) => el.attrs?.find(a => a.name === key)?.value;
const nodes = (el, tag) => (el.childNodes ?? []).flatMap(n => [...(n.tagName === tag ? [n] : []), ...nodes(n, tag)]);
const text = el => el.nodeName === "#text" ? el.value : ["script", "style", "template"].includes(el.tagName) ? "" : (el.childNodes ?? []).map(text).join(" ").replace(/\s+/g, " ").trim();
const alloy718 = text(nodes(alloy, "main")[0]);
const inconelPipe = text(nodes(pipe, "body")[0]);
const site = "https://www.creativemetalind.com";
const canonical = site + "/inconel-718-supplier-india";
const title = "Inconel 718 Supplier in India | UNS N07718 | CMI";
const description = "Enquire for Inconel 718 (UNS N07718) round bars, sheets and other product forms from CMI. Specify dimensions, material condition and certification needs.";

function assertAlloy718Standards(source) {
  assert.match(source, /ASTM B637 covers applicable precipitation-hardenable nickel-alloy rod, bar, forgings and forging stock/);
  assert.match(source, /ASTM B670 covers rolled UNS N07718 plate, sheet and strip in the annealed temper/);
  assert.match(source, /AMS 5589 and AMS 5590 concern applicable Alloy 718 seamless tubing conditions—not sheet or plate/);
  assert.match(source, /ASTM B444 does not cover UNS N07718/);
  assert.doesNotMatch(source, /ASTM B444 (?:covers|applies to|is specified for)[^.!\n]{0,80}(?:N07718|Alloy 718|Inconel 718)/i);
}

const unsupportedPromises = [/ready stock/i, /approved mills/i, /aerospace certified/i, /AMS certified/i, /direct import from mills/i, /100% Positive Material Identification/i, /quotation within 4 hours/i, /Rs\s*[\d,]+\s*to\s*Rs/i, /\b4-6 week lead time\b/i, /\b4-8 week mill delivery\b/i];

test("Alloy 718 uses form-appropriate standards and explicitly excludes B444", () => {
  assertAlloy718Standards(alloy718);
  assert.match(alloy718, /seamless tubing is not automatically pipe/i);
  // Keep the correct exclusion: contradictory copy elsewhere must still fail.
  const changed = parse(html[0].replace("</main>", "<p>ASTM B444 covers Alloy 718.</p></main>"));
  assert.throws(() => assertAlloy718Standards(text(nodes(changed, "main")[0])), assert.AssertionError);
});

test("Alloy 718 approved metadata and grade-specific intent are enforced", () => {
  function check(doc) {
    const head = nodes(doc, "head")[0];
    assert.deepEqual(nodes(head, "title").map(text), [title]);
    for (const [name, value] of [["description", description], ["robots", "index, follow, max-image-preview:large"]])
      assert.deepEqual(nodes(head, "meta").filter(n => attr(n, "name") === name).map(n => attr(n, "content")), [value]);
    assert.deepEqual(nodes(head, "link").filter(n => attr(n, "rel") === "canonical").map(n => attr(n, "href")), [canonical]);
    assert.deepEqual(nodes(doc, "h1").map(text), ["Inconel 718 Supplier in India — UNS N07718"]);
  }
  check(alloy);
  assert.throws(() => check(parse(html[0].replace(/(<title[^>]*>)[^<]+/, "$1Generic Nickel Products"))), assert.AssertionError);
});

test("Alloy 718 visible procurement content covers conditions, calculator and RFQ", () => {
  for (const phrase of ["Alloy Identification and Metallurgy", "Product Forms and Applicable Specifications", "Round-Bar and Flat-Product Purchasing Guidance", "Inconel 718 Round-Bar Weight Calculator", "Material Certificate and Inspection Checklist", "Alloy 718 RFQ Requirements"]) assert.match(alloy718, new RegExp(phrase));
  assert.match(alloy718, /solution-treated or annealed material/);
  assert.match(alloy718, /gamma-double-prime \(γ″\)/);
});

test("Alloy 718 JSON-LD uses shared entities and visible FAQ parity", () => {
  for (const doc of [alloy, pipe]) {
    const graph = nodes(doc, "script").filter(n => attr(n, "type") === "application/ld+json").flatMap(n => {
      const json = JSON.parse(n.childNodes[0].value);
      assert.equal(json["@context"], "https://schema.org");
      return json["@graph"] ?? [json];
    });
    const entity = type => {
      const matches = graph.filter(n => n["@type"] === type);
      assert.equal(matches.length, 1, type);
      return matches[0];
    };
    assert.doesNotMatch(JSON.stringify(graph), /"(?:Offer|availability|AggregateRating|Review)"/i);
    const crumbs = entity("BreadcrumbList");
    assert.deepEqual(crumbs.itemListElement.map(n => [n["@type"], n.position, new URL(n.item).pathname]),
      [["ListItem", 1, "/"], ["ListItem", 2, doc === alloy ? "/inconel-718-supplier-india" : "/inconel-pipe-supplier-india"]]);
    if (doc === alloy) {
      const page = entity("WebPage");
      assert.deepEqual([page.url, page.name, page.description, page.isPartOf["@id"], page.about["@id"], page.breadcrumb["@id"], crumbs["@id"]],
        [canonical, title, description, site + "/#website", site + "/#organization", canonical + "#breadcrumb", canonical + "#breadcrumb"]);
    }
    const faqs = nodes(doc, "details").filter(n => nodes(n, "p").length).map(n => ({
      "@type": "Question", name: text(nodes(n, "summary")[0]), acceptedAnswer: { "@type": "Answer", text: text(nodes(n, "p")[0]) },
    }));
    assert.equal(faqs.length, doc === alloy ? 6 : 5);
    assert.deepEqual(entity("FAQPage").mainEntity, faqs);
  }
});

test("Alloy 718 commercial and approval protections remain intact", () => {
  for (const pattern of unsupportedPromises) assert.doesNotMatch(alloy718, pattern);
  assert.doesNotMatch(alloy718, /Special Metals|Carpenter|ATI|VDM/);
  assert.match(alloy718, /does not itself establish regulatory, OEM or aerospace approval/);
  assert.match(alloy718, /not universal availability promises/);
});

test("Alloy 718 internal links and contact destinations are valid intents", () => {
  const links = nodes(nodes(alloy, "main")[0], "a").map(n => attr(n, "href"));
  for (const href of ["/inconel-pipe-supplier-india", "/inconel-600-pipe-supplier-india", "/incoloy-825-pipe-supplier-india", "/hastelloy-pipe-supplier-india", "/monel-400-pipe-supplier-india", "/products", "/#contact", "tel:+919998280619"]) assert.ok(links.includes(href), href);
  assert.ok(links.some(href => href.split("?")[0] === "https://wa.me/919998280619"));
});

test("general Inconel pipe page retains separate Alloy 600 and 625 intent", () => {
  const rows = nodes(pipe, "tr").map(text);
  assert.ok(rows.some(row => /Alloy 600 N06600 ASTM B167/.test(row)));
  assert.ok(rows.some(row => /Alloy 625 N06625 ASTM B444/.test(row)));
  assert.match(inconelPipe, /ASTM B705 welded pipe/);
  assert.doesNotMatch(inconelPipe, /N07718|ASTM B637|AMS 5662/);
  assert.doesNotMatch(inconelPipe, /Inconel 825/i);
  assert.ok(nodes(pipe, "a").some(n => attr(n, "href") === "/incoloy-825-pipe-supplier-india" && text(n).includes("Incoloy 825 Pipe Supplier")));
  for (const pattern of unsupportedPromises) assert.doesNotMatch(inconelPipe, pattern);
});
