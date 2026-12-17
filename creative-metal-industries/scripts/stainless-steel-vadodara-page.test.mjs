import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const route = await readFile(new URL("../src/routes/stainless-steel-supplier-vadodara.tsx", import.meta.url), "utf8");
const vercel = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");

const expectedTitle = "Stainless Steel Supplier in Vadodara | CMI";
const expectedDescription = "Creative Metal Industries supplies stainless steel pipes, sheets, plates, fittings and flanges in Vadodara. Enquire for SS grades, sizes and pricing.";
const canonical = "https://www.creativemetalind.com/stainless-steel-supplier-vadodara";

test("Vadodara stainless steel page owns distinct local metadata and one source H1", () => {
  assert.match(route, new RegExp(`<Title>${expectedTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}<\\/Title>`));
  assert.ok(route.includes(`content="${expectedDescription}"`));
  assert.ok(route.includes(`<Link rel="canonical" href={canonical} />`));
  assert.ok(route.includes('content="index, follow, max-image-preview:large"'));
  assert.equal((route.match(/<h1(?:\s|>)/g) || []).length, 1);
  assert.ok(route.includes("<h1>Stainless Steel Supplier in Vadodara</h1>"));
});

test("page preserves broad local intent and links to each specialist stainless route", () => {
  for (const path of [
    "/ss-pipe-supplier",
    "/ss-seamless-pipe-supplier-india",
    "/ss-304-316l-pipe-supplier-india",
    "/ss-sheet-supplier-vadodara",
  ]) assert.ok(route.includes(`href="${path}"`) || route.includes(`href: "${path}"`), `missing ${path}`);

  assert.match(route, /pipes, tubes, sheets, plates, fittings, flanges and bars/i);
  assert.match(route, /Choosing Between SS 304 and SS 316L/);
});

test("product-form standards are mapped without implying inventory or universal certification", () => {
  for (const standard of ["ASTM A312/A312M", "ASTM A269/A269M", "ASTM A240/A240M", "ASTM A403/A403M", "ASTM A182/A182M", "ASTM A276/A276M"]) {
    assert.ok(route.includes(standard), `missing ${standard}`);
  }
  assert.match(route, /not a statement of current stock/i);
  assert.match(route, /do not establish CMI inventory, product certification or compliance/i);
  assert.match(route, /does not promise them universally/i);

  const unsupported = [
    /(?:we (?:have|hold|carry)|is|are|with) ready stock/i,
    /(?:we offer|available for) same[- ]day dispatch/i,
    /(?:we are|as an) authori[sz]ed distributor/i,
    /(?:we guarantee|with guaranteed) delivery/i,
    /(?:our|at a|with a) fixed price/i,
    /(?:we offer|includes) free delivery/i,
  ];
  for (const pattern of unsupported) assert.doesNotMatch(route, pattern);
});

test("visible FAQ data drives FAQ schema and contact channels remain usable", () => {
  assert.match(route, /"@type": "FAQPage"/);
  assert.match(route, /mainEntity: FAQS\.map/);
  assert.match(route, /<For each=\{FAQS\}>/);
  assert.ok(route.includes("tel:+919998280619"));
  assert.ok(route.includes("tel:+919825506110"));
  assert.ok(route.includes("mailto:creativemetalind@gmail.com"));
  assert.ok(route.includes("https://wa.me/919998280619"));
  assert.ok(route.includes('href="/#contact"'));
});

test("structured data reuses site entities and contains no ratings, prices or availability", () => {
  assert.match(route, /https:\/\/www\.creativemetalind\.com\/#organization/);
  assert.match(route, /https:\/\/www\.creativemetalind\.com\/#localbusiness/);
  assert.match(route, /"@type": "WebPage"/);
  assert.match(route, /"@type": "BreadcrumbList"/);
  assert.doesNotMatch(route, /aggregateRating|reviewRating|priceRange|offers|InStock/);
});

test("target is in the sitemap and historical local pipe URLs keep their reviewed redirects", () => {
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
  const redirects = new Map(vercel.redirects.filter((item) => !item.has).map((item) => [item.source, item]));
  for (const source of ["/ss-pipe-supplier-vadodara", "/ss-pipe-supplier-baroda"]) {
    assert.equal(redirects.get(source)?.destination, "/stainless-steel-supplier-vadodara");
    assert.equal(redirects.get(source)?.permanent, true);
  }
});

test("product images reserve dimensions and below-fold images are lazy loaded", () => {
  assert.match(route, /width: 274,\s*height: 184/);
  assert.match(route, /width: 800,\s*height: 450/);
  assert.match(route, /width: 512,\s*height: 512/);
  assert.match(route, /image: "\/img\/CRS-Bars-vadodara\.webp",\s*width: 800,\s*height: 535/);
  assert.match(route, /loading="lazy" decoding="async"/);
});
