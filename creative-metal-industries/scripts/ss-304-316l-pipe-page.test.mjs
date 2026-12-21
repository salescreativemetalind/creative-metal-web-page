import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculateStainlessPipeWeight, PIPE_GRADE_DENSITIES } from "../src/lib/stainless-pipe-weight.ts";

const route = readFileSync(new URL("../src/routes/ss-304-316l-pipe-supplier-india.tsx", import.meta.url), "utf8");
const products = readFileSync(new URL("../src/routes/products.tsx", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const canonical = "https://www.creativemetalind.com/ss-304-316l-pipe-supplier-india";

test("grade pipe page has approved metadata, canonical, robots and one H1", () => {
  assert.match(route, /SS 304 & 316L Pipe Supplier in India \| ASTM A312/);
  assert.match(route, /Creative Metal Industries supplies SS 304, 304L, 316 and 316L pipes in India\. Enquire for ASTM A312 seamless and welded pipes, sizes and pricing\./);
  assert.match(route, /<h1>SS 304 &amp; 316L Pipe Supplier in India<\/h1>/);
  assert.equal((route.match(/<h1[ >]/g) ?? []).length, 1);
  assert.match(route, /index, follow, max-image-preview:large/);
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
});

test("grade identities and product standards remain technically separated", () => {
  for (const value of ["S30400", "S30403", "S31600", "S31603", "TP304", "TP304L", "TP316", "TP316L"]) assert.match(route, new RegExp(value));
  assert.match(route, /ASTM A312\/A312M covers applicable seamless, straight-seam welded and heavily cold-worked welded austenitic stainless steel pipe/);
  assert.match(route, /ASTM A213 covers applicable seamless ferritic and austenitic alloy-steel boiler, superheater and heat-exchanger tubes/);
  assert.match(route, /B36\.19M standardizes dimensions/);
  assert.match(route, /Schedule maps to a nominal wall-thickness series; it is not a pressure rating/);
  assert.match(route, /Dual certification is not automatic equivalence/);
});

test("pipe calculator produces an independent explicit-dimension example", () => {
  assert.equal(PIPE_GRADE_DENSITIES["304"], 7930);
  assert.equal(PIPE_GRADE_DENSITIES["316L"], 7980);
  const result = calculateStainlessPipeWeight("304", 60.33, 3.91, 6, 10, 300);
  assert.equal(result?.weightPerMetre.toFixed(6), "5.495825");
  assert.equal(result?.weightPerLength.toFixed(6), "32.974950");
  assert.equal(result?.totalWeight.toFixed(6), "329.749503");
  assert.equal(result?.estimatedCost.toFixed(2), "98924.85");
  assert.equal(calculateStainlessPipeWeight("304", 60.33, 30.165, 6, 10), null);
  assert.equal(calculateStainlessPipeWeight("304", 60.33, 3.91, 6, 1.5), null);
  assert.equal(calculateStainlessPipeWeight("304", Number.POSITIVE_INFINITY, 3.91, 6, 10), null);
  assert.equal(calculateStainlessPipeWeight("304", 60.33, 3.91, 6, 10, -1), null);
});

test("commercial and corrosion claims remain qualified", () => {
  assert.match(route, /not universally suitable for seawater, chlorides, acids or hygienic service/);
  assert.match(route, /does not guarantee corrosion immunity/);
  assert.match(route, /not universal promises/);
  assert.match(route, /No current market price, stock quantity, lead time or delivery guarantee/);
  for (const unsafe of [/ready stock/i, /authori[sz]ed stockist/i, /guaranteed dispatch/i, /same-day/i, /InStock|AggregateOffer|priceCurrency|aggregateRating|reviewRating/]) assert.doesNotMatch(route, unsafe);
});

test("RFQ, route intent and dimensional-reference link are complete", () => {
  for (const field of ["grade", "specification and edition", "seamless", "welded", "NPS/NB", "OD", "schedule", "wall", "length", "quantity", "end preparation", "documentation", "inspection", "delivery destination"]) assert.match(route.toLowerCase(), new RegExp(field.toLowerCase()));
  for (const href of ["/ss-pipe-supplier", "/stainless-steel-supplier-vadodara", "/ss-seamless-pipe-supplier-india", "/ss-310-pipe-supplier-india", "/ss-321-pipe-supplier-india", "/ss-347-pipe-supplier-india", "/products#ss-pipe-schedule-chart"]) assert.match(route, new RegExp(`href=\\"${href}`));
  assert.match(products, /id="ss-pipe-schedule-chart"/);
  assert.match(products, /Use as a dimensional reference, not an availability or pressure table/);
});

test("schema uses shared entity IDs, visible FAQ source and safe entity types", () => {
  const schema = route.slice(route.indexOf("const structuredData"), route.indexOf("function PipeWeightCalculator"));
  assert.match(schema, /#website/);
  assert.match(schema, /#organization/);
  assert.match(schema, /BreadcrumbList/);
  assert.match(schema, /FAQPage/);
  assert.match(schema, /FAQS\.map/);
  assert.doesNotMatch(schema, /AggregateOffer|"@type": "Offer"|priceCurrency|availability|AggregateRating|"@type": "Review"/);
});

test("hero uses the visually verified neutral pipe image without unsupported identification", () => {
  assert.match(route, /img\/ss_seamless_pipes\.jpeg" width="274" height="184"/);
  assert.match(route, /alt="Metal pipes prepared for an industrial pipe enquiry"/);
  assert.doesNotMatch(route, /products\/items\/ss-seamless-pipe\.jpg|products\/items\/ss-welded-pipe\.jpg/);
});
