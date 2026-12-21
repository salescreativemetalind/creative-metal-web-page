import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculateInconel718RoundBarWeight, INCONEL_718_DENSITY_KG_M3 } from "../src/lib/inconel-718-weight.ts";

const route = readFileSync(new URL("../src/routes/inconel-718-supplier-india.tsx", import.meta.url), "utf8");
const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const canonical = "https://www.creativemetalind.com/inconel-718-supplier-india";

function extractConstant(name) {
  const match = route.match(new RegExp(`const ${name} = \"([^\"]+)\";`));
  assert.ok(match, `missing ${name}`);
  return match[1];
}

test("Alloy 718 page has approved metadata, canonical, robots and one H1", () => {
  assert.equal(extractConstant("title"), "Inconel 718 Supplier in India | UNS N07718 | CMI");
  assert.equal(extractConstant("description"), "Enquire for Inconel 718 (UNS N07718) round bars, sheets and other product forms from CMI. Specify dimensions, material condition and certification needs.");
  assert.match(route, /<h1>Inconel 718 Supplier in India — UNS N07718<\/h1>/);
  assert.equal((route.match(/<h1[ >]/g) ?? []).length, 1);
  assert.match(route, /index, follow, max-image-preview:large/);
  assert.match(route, /<Link rel="canonical" href=\{canonical\}/);
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
});

test("alloy identity, metallurgy and conditions are technically qualified", () => {
  assert.match(route, /UNS N07718/);
  assert.match(route, /Werkstoff 2\.4668/);
  assert.match(route, /gamma-double-prime \(γ″\)/);
  assert.match(route, /solution-treated or annealed material/);
  assert.match(route, /no universal heat-treatment recipe/i);
  assert.match(route, /product form, section size, specification and condition/i);
});

test("product standards are separated by form and B444 is explicitly excluded", () => {
  assert.match(route, /ASTM B637 covers applicable precipitation-hardenable nickel-alloy rod, bar, forgings and forging stock/);
  assert.match(route, /ASTM B670 covers rolled UNS N07718 plate, sheet and strip in the annealed temper/);
  assert.match(route, /AMS 5589 and AMS 5590 concern applicable Alloy 718 seamless tubing conditions—not sheet or plate/);
  assert.match(route, /ASTM B444 does not cover UNS N07718/);
  assert.match(route, /AMS 5662, 5663, 5664, 5596 or wire-related requirement must be checked directly/);
  assert.match(route, /not automatically interchangeable/);
});

test("round-bar calculator returns the independently specified example", () => {
  assert.equal(INCONEL_718_DENSITY_KG_M3, 8190);
  const result = calculateInconel718RoundBarWeight(50, 2, 5);
  assert.ok(result);
  assert.ok(Math.abs(result.weightPerMetre - 16.081027395562753) < 1e-12);
  assert.ok(Math.abs(result.weightPerPiece - 32.162054791125506) < 1e-12);
  assert.ok(Math.abs(result.totalWeight - 160.81027395562754) < 1e-12);
  assert.equal(calculateInconel718RoundBarWeight(0, 2, 5), null);
  assert.equal(calculateInconel718RoundBarWeight(-1, 2, 5), null);
  assert.equal(calculateInconel718RoundBarWeight(50, Number.POSITIVE_INFINITY, 5), null);
  assert.equal(calculateInconel718RoundBarWeight(50, 2, 1.5), null);
  assert.equal(calculateInconel718RoundBarWeight(50, 2, 5, -1), null);
  assert.match(route, /theoretical, not certified or billing weight/);
});

test("commercial and regulated-service claims remain appropriately limited", () => {
  for (const unsafe of [/ready stock/i, /authori[sz]ed (?:dealer|stockist|mill)/i, /VIM\s*\+\s*VAR/i, /DFARS/i, /guaranteed delivery/i, /fixed price/i, /export(?:er|ing) to/i, /AggregateOffer|InStock|priceCurrency|aggregateRating|reviewRating/]) assert.doesNotMatch(route, unsafe);
  assert.match(route, /does not itself establish regulatory, OEM or aerospace approval/);
  assert.match(route, /Certificates, PMI, traceability and inspection are order requirements—not universal availability promises/);
});

test("RFQ, contact actions and related nickel-alloy links are complete", () => {
  for (const field of ["alloy designation", "product form", "specification and revision", "dimensions and tolerances", "material condition", "quantity", "surface condition", "inspection", "traceability", "certificate requirements", "delivery destination"]) assert.match(route.toLowerCase(), new RegExp(field));
  assert.match(route, /href="tel:\+919998280619"/);
  assert.match(route, /href="https:\/\/wa\.me\/919998280619/);
  assert.match(route, /href="\/#contact"/);
  for (const href of ["/inconel-pipe-supplier-india", "/inconel-600-pipe-supplier-india", "/incoloy-825-pipe-supplier-india", "/hastelloy-pipe-supplier-india", "/monel-400-pipe-supplier-india", "/products"]) assert.match(route, new RegExp(`href=\"${href}\"`));
});

test("image and structured data are safe and consistent", () => {
  assert.match(route, /src="\/img\/Inconel\.webp" width="680" height="451"/);
  assert.match(route, /alt="Metal round bars representing a nickel-alloy product enquiry"/);
  const schema = route.slice(route.indexOf("const structuredData"), route.indexOf("function RoundBarCalculator"));
  assert.match(schema, /#website/);
  assert.match(schema, /#organization/);
  assert.match(schema, /BreadcrumbList/);
  assert.match(schema, /FAQPage/);
  assert.match(schema, /FAQS\.map/);
  assert.doesNotMatch(schema, /"@type": "Offer"|availability|AggregateRating|"@type": "Review"/);
});
