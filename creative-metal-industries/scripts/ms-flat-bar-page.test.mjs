import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculateFlatBarWeight } from "../src/lib/flat-bar-weight.ts";

const route = readFileSync(new URL("../src/routes/ms-flat-bar-supplier-india.tsx", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const canonical = "https://www.creativemetalind.com/ms-flat-bar-supplier-india";

test("flat bar page has approved metadata, canonical, robots and one H1", () => {
  assert.match(route, /<Title>MS Flat Bar Supplier in India \| Mild Steel Flats \| CMI<\/Title>/);
  assert.match(route, /Creative Metal Industries supplies mild steel flat bars in India\. Enquire for IS 2062 grades, widths, thicknesses, lengths and pricing\./);
  assert.match(route, /<h1>MS Flat Bar Supplier in India<\/h1>/);
  assert.equal((route.match(/<h1[ >]/g) ?? []).length, 1);
  assert.match(route, /index, follow, max-image-preview:large/);
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
});

test("material grade systems and dimensional language are accurate", () => {
  assert.match(route, /IS 2062.*material requirements/s);
  assert.match(route, /SAE 1018 and SAE 1020 belong to a different designation system/);
  assert.match(route, /not automatically equivalent to an IS 2062 grade/i);
  for (const term of ["width", "thickness", "length", "cross-sectional area", "dimensional tolerance", "edge condition", "surface condition"]) assert.match(route.toLowerCase(), new RegExp(term));
  assert.match(route, /does not establish structural suitability/i);
});

test("flat calculator produces the required mathematical example", () => {
  assert.deepEqual(calculateFlatBarWeight(50, 6, 6, 10, 60), { area: 300, weightPerMetre: 2.355, weightPerBar: 14.129999999999999, totalWeight: 141.29999999999998, estimatedCost: 8477.999999999998 });
  const result = calculateFlatBarWeight(50, 6, 6, 10, 60);
  assert.equal(result?.weightPerMetre.toFixed(3), "2.355");
  assert.equal(result?.weightPerBar.toFixed(2), "14.13");
  assert.equal(result?.totalWeight.toFixed(1), "141.3");
  assert.equal(result?.estimatedCost.toFixed(0), "8478");
  assert.equal(calculateFlatBarWeight(0, 6, 6, 10), null);
  assert.equal(calculateFlatBarWeight(50, -1, 6, 10), null);
  assert.equal(calculateFlatBarWeight(50, 6, 6, 1.5), null);
  assert.equal(calculateFlatBarWeight(Number.POSITIVE_INFINITY, 6, 6, 10), null);
});

test("commercial, testing and manufacturer claims remain safe", () => {
  for (const pattern of [/process piping/i, /sanitary/i, /clean utility/i, /hydrostatic/i, /IBR Form/i, /NACE/i, /IGC test/i, /100% Positive Material/i, /ready stock/i, /immediate dispatch/i, /2-4 weeks/i, /authorised stockist/i, /50\+ countries/i, /guaranteed.*delivery/i, /we manufacture/i, /AggregateOffer|InStock|priceCurrency|aggregateRating|reviewRating/]) assert.doesNotMatch(route, pattern);
  assert.match(route, /must be confirmed for the offered material and order/i);
});

test("RFQ fields and related links preserve national flat-bar intent", () => {
  for (const field of ["product form", "width", "thickness", "length", "grade", "governing material specification", "quantity", "surface", "processing", "documentation", "delivery destination"]) assert.match(route.toLowerCase(), new RegExp(field));
  for (const href of ["/ms-angle-channel-supplier-vadodara", "/ms-beam-ismb-supplier-india", "/ms-channel-ismc-supplier-india", "/ms-plate-supplier-india", "/products"]) assert.match(route, new RegExp(`href=\\"${href}\\"`));
});

test("schema and verified image contain no unsafe commercial entities", () => {
  const schemaSource = route.slice(route.indexOf("const structuredData"), route.indexOf("function FlatBarCalculator"));
  assert.match(schemaSource, /#website/);
  assert.match(schemaSource, /#organization/);
  assert.match(schemaSource, /BreadcrumbList/);
  assert.match(schemaSource, /FAQPage/);
  assert.doesNotMatch(schemaSource, /AggregateOffer|\"@type\": \"Offer\"|priceCurrency|availability|AggregateRating|\"@type\": \"Review\"/);
  assert.match(route, /img-orig\/ms-flat-bar\.webp" width="500" height="371"/);
  assert.doesNotMatch(route, /products\/items\/ms-flat\.jpg/);
});
