import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const route = await readFile(new URL("../src/routes/ss-pipe-supplier.tsx", import.meta.url), "utf8");
const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const localRoute = await readFile(new URL("../src/routes/stainless-steel-supplier-vadodara.tsx", import.meta.url), "utf8");
const seamlessRoute = await readFile(new URL("../src/routes/ss-seamless-pipe-supplier-india.tsx", import.meta.url), "utf8");
const gradesRoute = await readFile(new URL("../src/routes/ss-304-316l-pipe-supplier-india.tsx", import.meta.url), "utf8");

const title = "SS Pipe Supplier in India | Stainless Steel Pipes | CMI";
const description = "Creative Metal Industries supplies seamless and welded stainless steel pipes in India. Enquire for grades, sizes, schedules, specifications and pricing.";
const canonical = "https://www.creativemetalind.com/ss-pipe-supplier";

test("national SS pipe page renders unique approved metadata and one source H1", () => {
  assert.ok(route.includes(`<Title>${title}</Title>`));
  assert.ok(route.includes(`content="${description}"`));
  assert.ok(route.includes(`<Link rel="canonical" href={canonical} />`));
  assert.ok(route.includes('content="index, follow, max-image-preview:large"'));
  assert.equal((route.match(/<h1(?:\s|>)/g) || []).length, 1);
  assert.ok(route.includes("<h1>Stainless Steel Pipe Supplier in India</h1>"));
  assert.notEqual(title, "Stainless Steel Supplier in Vadodara | CMI");
});

test("A312 and A790 stay mapped to applicable pipe families", () => {
  assert.match(route, /ASTM A312\/A312M covers applicable seamless, straight-seam welded and heavily cold-worked austenitic stainless steel pipe/);
  assert.match(route, /ASTM A790\/A790M covers applicable seamless and straight-seam welded ferritic\/austenitic stainless steel pipe/);
  assert.match(route, /TP304 \/ TP304L[\s\S]*ASTM A312\/A312M/);
  assert.match(route, /S31803 \/ S32205 \(2205\)[\s\S]*ASTM A790\/A790M/);
  assert.doesNotMatch(route, /ASTM A269|ASTM A213/);
});

test("dimensional guidance distinguishes NPS, OD, wall and schedule without pressure promises", () => {
  assert.match(route, /NPS or NB is a nominal designation/);
  assert.match(route, /For most sizes it is not the measured outside diameter/);
  assert.match(route, /schedule is a dimensional wall-thickness series/i);
  assert.match(route, /Schedule is not a pressure rating/);
  assert.match(route, /ASME B36\.19M/);
  assert.match(route, /ASME B36\.10M/);
  assert.match(route, /material grade and allowable stress, actual dimensions and tolerances, temperature/);
  assert.doesNotMatch(route, /schedule (?:determines|guarantees) (?:the )?(?:working )?pressure/i);
});

test("seamless, welded and corrosion guidance avoids unsafe absolutes", () => {
  assert.match(route, /do not assume it is automatically stronger or safer for every service/);
  assert.match(route, /welded construction is not automatically unsuitable/);
  assert.match(route, /not universally suitable for seawater or every chloride service/);
  assert.match(route, /Neither construction should be treated as universally stronger or safer/);
});

test("commercial, documentation and availability claims remain order-specific", () => {
  assert.match(route, /No fixed market price, discount, ready-stock quantity, dispatch time or guaranteed delivery is published here/);
  assert.match(route, /not universal CMI guarantees/);
  assert.match(route, /quotation must confirm which certificates, tests, traceability and inspection arrangements apply/);
  const affirmativeClaims = [
    /we (?:have|hold|carry) ready stock/i,
    /same[- ]day dispatch/i,
    /authori[sz]ed distributor/i,
    /(?:we guarantee|with guaranteed) delivery/i,
    /free delivery/i,
    /all pipes (?:include|come with) (?:MTC|PMI)/i,
  ];
  for (const pattern of affirmativeClaims) assert.doesNotMatch(route, pattern);
});

test("page owns national category intent and links reciprocally to specialist routes", () => {
  for (const path of [
    "/stainless-steel-supplier-vadodara",
    "/ss-seamless-pipe-supplier-india",
    "/ss-304-316l-pipe-supplier-india",
    "/ss-310-pipe-supplier-india",
    "/ss-321-pipe-supplier-india",
    "/duplex-steel-supplier-vadodara",
    "/super-duplex-2507-pipe-supplier",
  ]) assert.ok(route.includes(`href="${path}"`) || route.includes(`href: "${path}"`), `missing ${path}`);
  for (const specialist of [localRoute, seamlessRoute, gradesRoute]) assert.match(specialist, /href="\/ss-pipe-supplier"/);
});

test("visible FAQ data drives schema and enquiry channels preserve working destinations", () => {
  assert.match(route, /"@type": "FAQPage"/);
  assert.match(route, /mainEntity: FAQS\.map/);
  assert.match(route, /<For each=\{FAQS\}>/);
  assert.ok(route.includes("tel:+919998280619"));
  assert.ok(route.includes("https://wa.me/919998280619"));
  assert.ok(route.includes('href="/#contact"'));
  for (const field of ["pipe type", "grade", "product-standard edition", "nominal size or OD", "schedule or wall thickness", "length", "quantity", "ends", "inspection and documentation requirements", "delivery destination"]) {
    assert.match(route.toLowerCase(), new RegExp(field.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("structured data reuses site entities and publishes no prices, reviews or stock offers", () => {
  assert.match(route, /https:\/\/www\.creativemetalind\.com\/#website/);
  assert.match(route, /https:\/\/www\.creativemetalind\.com\/#organization/);
  assert.match(route, /"@type": "WebPage"/);
  assert.match(route, /"@type": "BreadcrumbList"/);
  assert.doesNotMatch(route, /aggregateRating|reviewRating|priceRange|offers|InStock/);
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
});

test("pipe images have descriptive alt text, dimensions and appropriate loading", () => {
  assert.match(route, /ss-seamless-pipe\.jpg" width="800" height="600" alt="Stainless steel pipes for an industrial quotation" fetchpriority="high"/);
  assert.match(route, /loading="lazy" decoding="async"/);
  assert.match(route, /width: 440,\s*height: 290/);
});
