import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculateIdealAngleWeight } from "../src/lib/angle-weight.ts";

const route = readFileSync(new URL("../src/routes/ms-angle-channel-supplier-vadodara.tsx", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");

const title = "MS Angle &amp; Channel Supplier in Vadodara | CMI";
const description = "Creative Metal Industries supplies MS angles and ISMC channels in Vadodara. Enquire for section sizes, grades, weights, pricing and delivery.";
const canonical = "https://www.creativemetalind.com/ms-angle-channel-supplier-vadodara";

test("local angle and channel page has approved metadata, canonical and one source H1", () => {
  assert.ok(route.includes(`<Title>${title}</Title>`));
  assert.ok(route.includes(`content="${description}"`));
  assert.ok(route.includes(`const canonical = "${canonical}"`));
  assert.equal((route.match(/<h1[ >]/g) ?? []).length, 1);
  assert.match(route, /<Meta name="robots" content="index, follow, max-image-preview:large"/);
});

test("IS 2062 material grade and IS 808 section dimensions remain distinct", () => {
  assert.match(route, /IS 2062<\/strong> defines requirements for applicable hot-rolled structural steel material grades/);
  assert.match(route, /IS 808<\/strong> provides dimensions and section properties/);
  assert.match(route, /ISMC is a channel section designation.*not a steel grade/);
  assert.match(route, /equal angle has two nominally equal legs/i);
  assert.match(route, /unequal angle has a long and short leg/i);
});

test("unsupported commercial, certification and engineering guarantees are absent", () => {
  const prohibited = [
    /₹\s*\d+\s*[-–]/,
    /same[- ]day/i,
    /ready stock/i,
    /BIS certified material only/i,
    /every section.*ISI/i,
    /direct sourcing from/i,
    /save ₹/i,
    /no minimum order/i,
    /cutting facility on-site/i,
    /guaranteed.*delivery/i,
    /AggregateOffer|InStock|lowPrice|highPrice/,
  ];
  for (const pattern of prohibited) assert.doesNotMatch(route, pattern);
  assert.match(route, /must be confirmed for the offered material and order/);
  assert.match(route, /do not represent live stock or fixed dimensional availability/);
  assert.match(route, /require review by the responsible structural engineer/);
});

test("angle weight calculator uses the approved idealized formula and rejects invalid geometry", () => {
  assert.deepEqual(calculateIdealAngleWeight(50, 50, 6), { area: 564, weight: 4.4274 });
  assert.deepEqual(calculateIdealAngleWeight(75, 50, 6), { area: 714, weight: 5.6049 });
  assert.equal(calculateIdealAngleWeight(50, 50, 50), null);
  assert.equal(calculateIdealAngleWeight(50, -1, 6), null);
  assert.equal(calculateIdealAngleWeight("not-a-number", 50, 6), null);
  assert.match(route, /must not be used for channels or beams/);
  assert.match(route, /root and toe radii, rolling tolerances and manufacturer-specific nominal masses/);
});

test("RFQ fields and specialist links preserve distinct structural-steel intent", () => {
  for (const field of ["section type", "leg dimensions", "channel designation", "thickness", "grade", "standard", "length", "quantity", "documentation", "delivery location"]) {
    assert.match(route.toLowerCase(), new RegExp(field));
  }
  for (const href of ["/ms-channel-ismc-supplier-india", "/ms-beam-ismb-supplier-india", "/ms-flat-bar-supplier-india", "/ms-plate-supplier-india"]) {
    assert.match(route, new RegExp(`href=\\"${href}\\"`));
  }
});

test("structured data reuses site entities without price, stock, rating or review schema", () => {
  const schemaSource = route.slice(route.indexOf("const structuredData"), route.indexOf("function AngleWeightCalculator"));
  assert.match(schemaSource, /#website/);
  assert.match(schemaSource, /#organization/);
  assert.match(schemaSource, /BreadcrumbList/);
  assert.match(schemaSource, /FAQPage/);
  assert.doesNotMatch(schemaSource, /AggregateRating|Review|AggregateOffer|Offer|priceCurrency|availability/);
});

test("images reserve space and the route remains in the sitemap", () => {
  assert.match(route, /ms-angle\.jpg" width="800" height="600"/);
  assert.match(route, /fetchpriority="high"/);
  assert.match(route, /loading=\{index\(\) === 0 \? "eager" : "lazy"\}/);
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
});
