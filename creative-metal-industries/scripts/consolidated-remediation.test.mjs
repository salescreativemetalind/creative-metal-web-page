import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const products = readFileSync(new URL("../src/routes/products.tsx", import.meta.url), "utf8");
const sheet = readFileSync(new URL("../src/routes/ss-sheet-supplier-vadodara.tsx", import.meta.url), "utf8");
const pipeHub = readFileSync(new URL("../src/routes/ss-pipe-supplier.tsx", import.meta.url), "utf8");
const seamless = readFileSync(new URL("../src/routes/ss-seamless-pipe-supplier-india.tsx", import.meta.url), "utf8");
const grades = readFileSync(new URL("../src/routes/ss-304-316l-pipe-supplier-india.tsx", import.meta.url), "utf8");
const layout = readFileSync(new URL("../src/components/Layout.tsx", import.meta.url), "utf8");
const entryServer = readFileSync(new URL("../src/entry-server.tsx", import.meta.url), "utf8");

const expectedScheduleRows = [
  ['1/2"', "21.34", "2.11", "2.77", "3.73", "4.78"],
  ['3/4"', "26.67", "2.11", "2.87", "3.91", "5.56"],
  ['1"', "33.40", "2.77", "3.38", "4.55", "6.35"],
  ['1½"', "48.26", "2.77", "3.68", "5.08", "7.14"],
  ['2"', "60.33", "2.77", "3.91", "5.54", "8.74"],
  ['2½"', "73.03", "3.05", "5.16", "7.01", "9.53"],
  ['3"', "88.90", "3.05", "5.49", "7.62", "11.13"],
  ['4"', "114.30", "3.05", "6.02", "8.56", "13.49"],
  ['6"', "168.28", "3.40", "7.11", "10.97", "18.26"],
  ['8"', "219.08", "3.76", "8.18", "12.70", "23.01"],
  ['10"', "273.05", "4.19", "9.27", "12.70", "28.58"],
  ['12"', "323.85", "4.57", "9.53", "12.70", "33.32"],
];

test("SS dimensional reference preserves the reviewed NPS, OD and wall-thickness rows", () => {
  for (const [nps, od, sch10s, sch40s, sch80s, sch160] of expectedScheduleRows) {
    const sourceNps = nps.replaceAll('"', '\\"');
    const row = `{ nps: "${sourceNps}"`;
    assert.equal(products.split(row).length - 1, 1, `expected one row for NPS ${nps}`);
    for (const [field, value] of Object.entries({ od, sch10s, sch40s, sch80s, sch160 })) {
      assert.match(products.slice(products.indexOf(row), products.indexOf(row) + 180), new RegExp(`${field}: "${value}"`));
    }
  }
  assert.equal((products.match(/\{ nps:/g) ?? []).length, 12);
});

test("dimensional reference distinguishes standards, pipe from tube and schedule from pressure", () => {
  assert.match(products, /id="ss-pipe-schedule-chart"/);
  assert.match(products, /Schedule 10S, 40S and 80S are B36\.19M designations/);
  assert.match(products, /Schedule 160 dimensions shown here are referenced from B36\.10M/);
  assert.match(products, /does not independently establish allowable working pressure/);
  assert.match(products, /Pipe dimensions are distinct from tube dimensions/);
  assert.match(pipeHub, /\/products#ss-pipe-schedule-chart/);
});

test("products page no longer presents mills, universal availability or response guarantees", () => {
  assert.doesNotMatch(products, /Make:\s*(?:SAIL|VSP|JSW|TATA|APL Apollo|Rolling Mills)/i);
  assert.doesNotMatch(products, /IBR certified|all sizes|respond within 24 hours/i);
  assert.match(products, /availability before procurement/);
});

test("sheet page requires order-specific confirmation instead of unsupported commercial promises", () => {
  const prohibited = [
    /Ready Stock/i,
    /same-day dispatch/i,
    /same-day cutting/i,
    /Rs\s*\d/i,
    /beats Mumbai rates/i,
    /Every plate is PMI-verified/i,
    /MTC included/i,
    /scratch-free delivery guaranteed/i,
    /Direct sourcing from/i,
  ];
  for (const pattern of prohibited) assert.doesNotMatch(sheet, pattern);
  assert.match(sheet, /Confirm by enquiry/);
  assert.match(sheet, /not a live inventory list/);
  assert.match(sheet, /applicability, scope and availability must be confirmed/);
});

test("linked specialist pages retain qualified availability, documents and corrosion guidance", () => {
  assert.match(seamless, /not a live inventory list/);
  assert.match(seamless, /does not guarantee that every grade or order carries each document/);
  assert.match(grades, /Neither grade is universally suitable for every process/);
  assert.match(grades, /does not publish a guaranteed size or schedule range/);
});

test("shared mobile navigation exposes state and implements modal keyboard focus behavior", () => {
  assert.match(layout, /aria-expanded=\{menuOpen\(\)\}/);
  assert.match(layout, /aria-controls="mobile-nav"/);
  assert.match(layout, /role="dialog"/);
  assert.match(layout, /aria-modal="true"/);
  assert.match(layout, /aria-hidden=\{!menuOpen\(\)\}/);
  assert.match(layout, /event\.key === "Escape"/);
  assert.match(layout, /event\.key !== "Tab"/);
  assert.match(layout, /previousFocus \?\? opener/);
  assert.match(layout, /querySelector<HTMLElement>\(focusableSelector\)\?\.focus/);
  assert.doesNotMatch(entryServer, /hamburger-btn|mobile-close-btn|mobile-nav/);
});
