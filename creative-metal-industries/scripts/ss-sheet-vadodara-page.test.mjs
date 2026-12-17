import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculateStainlessFlatWeight, STAINLESS_DENSITIES } from "../src/lib/stainless-flat-weight.ts";

const route = readFileSync(new URL("../src/routes/ss-sheet-supplier-vadodara.tsx", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const canonical = "https://www.creativemetalind.com/ss-sheet-supplier-vadodara";

test("sheet page has approved metadata, canonical, robots and one H1", () => {
  assert.match(route, /<Title>SS Sheet &amp; Plate Supplier in Vadodara \| CMI<\/Title>/);
  assert.match(route, /Creative Metal Industries supplies stainless steel sheets and plates in Vadodara\. Enquire for SS 304, 316L, dimensions, finishes and pricing\./);
  assert.match(route, /<h1>Stainless Steel Sheet &amp; Plate Supplier in Vadodara<\/h1>/);
  assert.equal((route.match(/<h1[ >]/g) ?? []).length, 1);
  assert.match(route, /index, follow, max-image-preview:large/);
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
});

test("flat-product standards, form, thickness and finishes are accurately qualified", () => {
  assert.match(route, /ASTM A240\/A240M.*product specification/s);
  assert.match(route, /ASTM A480\/A480M.*general requirements/s);
  assert.match(route, /does not use a universal thickness cut-off/i);
  assert.match(route, /nominal thickness.*actual measured thickness/is);
  assert.match(route, /reference sample.*measurable surface requirement/is);
  assert.match(route, /not universally corrosion-proof/i);
});

test("calculator uses grade density and handles the required example", () => {
  assert.equal(STAINLESS_DENSITIES["304"], 7930);
  const one = calculateStainlessFlatWeight("304", 2500, 1250, 2, 1);
  assert.equal(one?.weightPerSheet, 49.5625);
  assert.equal(one?.totalWeight, 49.5625);
  const ten = calculateStainlessFlatWeight("304", 2500, 1250, 2, 10, 200);
  assert.equal(ten?.totalWeight, 495.625);
  assert.equal(ten?.estimatedCost, 99125);
  assert.equal(calculateStainlessFlatWeight("304", 0, 1250, 2, 1), null);
  assert.equal(calculateStainlessFlatWeight("304", 2500, 1250, 2, 1.5), null);
  assert.equal(calculateStainlessFlatWeight("304", Number.POSITIVE_INFINITY, 1250, 2, 1), null);
});

test("unsupported commercial claims and unsafe schema remain absent", () => {
  for (const pattern of [/ready stock/i, /same[- ]day/i, /guaranteed delivery/i, /fixed price/i, /minimum order is/i, /mill authori[sz]/i, /AggregateOffer|InStock|priceCurrency|aggregateRating|reviewRating/]) assert.doesNotMatch(route, pattern);
  assert.match(route, /confirmed for the specific order/i);
  assert.match(route, /user-entered rate/i);
});

test("RFQ fields and specialist links preserve distinct search intent", () => {
  for (const field of ["grade", "product form", "standard", "thickness", "width", "length", "surface finish", "quantity", "processing", "documentation", "delivery location"]) assert.match(route.toLowerCase(), new RegExp(field));
  for (const href of ["/stainless-steel-supplier-vadodara", "/ss-pipe-supplier", "/ss-430-sheet-supplier-india", "/ss-310s-plate-supplier-india", "/duplex-2205-plate-supplier-india"]) assert.match(route, new RegExp(`href=\\"${href}\\"`));
});

test("structured data and images use safe entities and reserved dimensions", () => {
  assert.match(route, /#website/);
  assert.match(route, /#organization/);
  assert.match(route, /BreadcrumbList/);
  assert.match(route, /FAQPage/);
  assert.match(route, /SS-Sheets\.png" width="800" height="450"/);
  assert.doesNotMatch(route, /products\/items\/ss-(?:sheet|plate)\.jpg/);
  assert.match(route, /fetchpriority="high"/);
});
