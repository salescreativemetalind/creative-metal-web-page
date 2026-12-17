import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculateBeamWeight } from "../src/lib/beam-weight.ts";

const route = readFileSync(new URL("../src/routes/ms-beam-ismb-supplier-india.tsx", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const canonical = "https://www.creativemetalind.com/ms-beam-ismb-supplier-india";

test("ISMB page has approved metadata, canonical, robots and one H1", () => {
  assert.match(route, /<Title>MS Beam &amp; ISMB Supplier in India \| CMI<\/Title>/);
  assert.match(route, /Creative Metal Industries supplies MS beams and ISMB sections in India\. Enquire for beam sizes, material grades, section weights and pricing\./);
  assert.match(route, /<h1>MS Beam &amp; ISMB Supplier in India<\/h1>/);
  assert.equal((route.match(/<h1[ >]/g) ?? []).length, 1);
  assert.match(route, /index, follow, max-image-preview:large/);
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
});

test("section designations, grades and standards remain distinct", () => {
  assert.match(route, /ISMB 150, ISMB 200, ISMB 250 and ISMB 300 are section designations, not material grades/);
  assert.match(route, /IS 2062.*material requirements/s);
  assert.match(route, /IS 808.*dimensions and section properties/s);
  assert.match(route, /does not by itself establish structural load capacity/i);
  for (const term of ["overall depth", "flange width", "web thickness", "flange thickness", "nominal section mass"]) assert.match(route.toLowerCase(), new RegExp(term));
});

test("calculator uses user-supplied nominal mass and required example", () => {
  assert.deepEqual(calculateBeamWeight(25, 6, 10, 60), { weightPerBeam: 150, totalWeight: 1500, estimatedCost: 90000 });
  assert.equal(calculateBeamWeight(0, 6, 10), null);
  assert.equal(calculateBeamWeight(25, -1, 10), null);
  assert.equal(calculateBeamWeight(25, 6, 1.5), null);
  assert.equal(calculateBeamWeight(Number.POSITIVE_INFINITY, 6, 10), null);
  assert.match(route, /not a rolled-section geometry calculator/i);
  assert.match(route, /user-entered rate/i);
});

test("unsupported process, testing and commercial claims are absent", () => {
  for (const pattern of [/process piping/i, /sanitary/i, /clean utility/i, /hydrostatic/i, /IBR Form/i, /NACE/i, /IGC test/i, /100% Positive Material/i, /ready stock/i, /immediate dispatch/i, /2-4 weeks/i, /authorised stockist/i, /50\+ countries/i, /guaranteed.*delivery/i, /AggregateOffer|InStock|priceCurrency|aggregateRating|reviewRating/]) assert.doesNotMatch(route, pattern);
  assert.match(route, /must be confirmed for the offered material and order/i);
});

test("RFQ and internal links preserve structural intent", () => {
  for (const field of ["section designation", "material grade", "governing specification", "length", "quantity", "nominal unit mass", "documentation", "processing", "delivery destination"]) assert.match(route.toLowerCase(), new RegExp(field));
  for (const href of ["/ms-angle-channel-supplier-vadodara", "/ms-channel-ismc-supplier-india", "/ms-flat-bar-supplier-india", "/ms-plate-supplier-india", "/products"]) assert.match(route, new RegExp(`href=\\"${href}\\"`));
});

test("schema and verified beam image are safe", () => {
  const schemaSource = route.slice(route.indexOf("const structuredData"), route.indexOf("function BeamWeightCalculator"));
  assert.match(schemaSource, /#website/);
  assert.match(schemaSource, /#organization/);
  assert.match(schemaSource, /BreadcrumbList/);
  assert.match(schemaSource, /FAQPage/);
  assert.doesNotMatch(schemaSource, /AggregateOffer|\"@type\": \"Offer\"|priceCurrency|availability|AggregateRating|\"@type\": \"Review\"/);
  assert.match(route, /img-orig\/ms_beam\.webp" width="500" height="320"/);
  assert.doesNotMatch(route, /products\/items\/ms-beam\.jpg/);
});
