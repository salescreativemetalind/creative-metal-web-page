import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {
  aggregateGsc,
  auditRenderedSite,
  parseCsv,
  parseDate,
  readGa4Rows,
  readGscRows,
  summarizeGsc,
} from "./seo-monitor.mjs";

test("CSV parser handles escaped quotes, commas, and quoted newlines", () => {
  assert.deepEqual(parseCsv('Query,Page,Note\r\n"pipe, seamless","/ss-pipe","line one\nline ""two"""'), [
    ["Query", "Page", "Note"],
    ["pipe, seamless", "/ss-pipe", 'line one\nline "two"'],
  ]);
});

test("date parser accepts ISO and MM/DD/YYYY without inventing missing dates", () => {
  assert.equal(parseDate("2026-10-22"), "2026-10-22");
  assert.equal(parseDate("10/22/2026"), "2026-10-22");
  assert.equal(parseDate(""), "");
  assert.equal(parseDate("October 22, 2026"), "");
});

test("GSC import preserves query/page/date rows and computes impression-weighted aggregates", () => {
  const rows = readGscRows([
    "Exported report",
    "Query,Page,Date,Clicks,Impressions,CTR,Position",
    'stainless steel pipe supplier,https://www.creativemetalind.com/ss-pipe-supplier,2026-10-01,2,100,2%,8',
    'stainless steel pipe supplier,https://www.creativemetalind.com/ss-pipe-supplier,2026-10-02,3,100,3%,10',
  ].join("\n"));
  const daily = aggregateGsc(rows);
  const summary = summarizeGsc(daily);
  assert.equal(rows.length, 2);
  assert.equal(summary.length, 1);
  assert.equal(summary[0].clicks, 5);
  assert.equal(summary[0].impressions, 200);
  assert.equal(summary[0].ctr, 0.025);
  assert.equal(summary[0].position, 9);
  assert.equal(summary[0].dates.length, 2);
});

test("separate query-only GSC exports are rejected rather than joined by assumption", () => {
  assert.throws(() => readGscRows("Query,Clicks,Impressions,CTR,Position\npipe supplier,2,50,4%,9"), /query\+page\+date rows/);
});

test("GA4 import only keeps dated organic landing-page rows", () => {
  const rows = readGa4Rows([
    "Date,Landing page + query string,Session default channel group,Sessions,Key events",
    "2026-10-01,/ss-pipe-supplier,Organic Search,12,2",
    "2026-10-01,/ss-pipe-supplier,Direct,5,1",
  ].join("\n"));
  assert.equal(rows.length, 1);
  assert.equal(rows[0].sessions, 12);
  assert.equal(rows[0].conversions, 2);
});

test("GA4 import refuses aggregate data without a traffic-source dimension", () => {
  assert.throws(() => readGa4Rows("Date,Landing page,Sessions\n2026-10-01,/ss-pipe-supplier,12"), /Organic traffic cannot be inferred/);
});

test("rendered audit detects missing metadata, broken links, sitemap drift, invalid JSON-LD and exact redirect chains/cycles", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "cmi-seo-monitor-test-"));
  try {
    const htmlDir = path.join(root, "static");
    const publicDir = path.join(root, "public");
    await fs.mkdir(path.join(htmlDir, "pipe"), { recursive: true });
    await fs.mkdir(publicDir, { recursive: true });
    await fs.writeFile(path.join(htmlDir, "index.html"), '<html><head><title>Home</title><meta name="description" content="Home"><link rel="canonical" href="https://www.creativemetalind.com/"><meta name="robots" content="index, follow"><script type="application/ld+json">{"@type":"WebPage"}</script></head><body><h1>Home</h1><a href="/pipe">Pipe</a><a href="/missing">Missing</a></body></html>');
    await fs.writeFile(path.join(htmlDir, "pipe", "index.html"), '<html><head><title>Pipe</title><meta name="description" content="Pipe"><link rel="canonical" href="https://www.creativemetalind.com/pipe"><meta name="robots" content="index, follow"><script type="application/ld+json">{bad}</script></head><body><h1>Pipe</h1><h1>Second</h1></body></html>');
    await fs.writeFile(path.join(publicDir, "sitemap.xml"), '<urlset><url><loc>https://www.creativemetalind.com/</loc></url><url><loc>https://www.creativemetalind.com/not-built</loc></url></urlset>');
    await fs.writeFile(path.join(root, "vercel.json"), JSON.stringify({ redirects: [
      { source: "/legacy-a", destination: "/legacy-b" },
      { source: "/legacy-b", destination: "/pipe" },
      { source: "/cycle-a", destination: "/cycle-b" },
      { source: "/cycle-b", destination: "/cycle-a" },
    ] }));
    const result = await auditRenderedSite({ htmlDir, publicDir, sitemapFile: path.join(publicDir, "sitemap.xml"), vercelConfigFile: path.join(root, "vercel.json") });
    const codes = result.issues.map(issue => issue.code);
    assert.equal(result.pagesScanned, 2);
    assert.ok(codes.includes("broken_internal_route"));
    assert.ok(codes.includes("sitemap_route_not_built"));
    assert.ok(codes.includes("indexable_route_missing_from_sitemap"));
    assert.ok(codes.includes("h1_count"));
    assert.ok(codes.includes("invalid_json_ld"));
    assert.ok(codes.includes("redirect_chain"));
    assert.ok(codes.includes("redirect_cycle"));
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});

test("rendered audit validates build assets, manifest, route links, descriptions and safe paths", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "cmi-seo-monitor-regression-"));
  try {
    const htmlDir = path.join(root, "output");
    await fs.mkdir(path.join(htmlDir, "_build", "assets"), { recursive: true });
    await fs.mkdir(path.join(htmlDir, "one"), { recursive: true });
    await fs.mkdir(path.join(htmlDir, "two"), { recursive: true });
    await fs.mkdir(path.join(htmlDir, "malformed"), { recursive: true });
    await fs.writeFile(path.join(htmlDir, "_build", "assets", "existing.css"), "body{}");
    await fs.writeFile(path.join(htmlDir, "site.webmanifest"), JSON.stringify({ name: "Fixture site", start_url: "/" }));
    const page = (description, content) => `<html><head><title>Fixture</title><meta name='description' content='${description}'><link rel="canonical" href="https://www.creativemetalind.com/"><meta name=robots content="index, follow"></head><body><h1>Fixture</h1>${content}</body></html>`;
    await fs.writeFile(path.join(htmlDir, "index.html"), page("Owner's stainless pipe supply", [
      '<link rel="stylesheet" href="/_build/assets/existing.css?ver=1#top">',
      "<a href='/site.webmanifest?source=fixture#manifest'>manifest</a>",
      '<a href="/_build/assets/missing.css?v=2#missing">missing asset</a>',
      '<a href="/missing-page?query=1#section">missing route</a>',
      '<a href="/%2f..%2fescape.css">unsafe</a>',
      '<img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==">',
    ].join("")));
    await fs.writeFile(path.join(htmlDir, "one", "index.html"), page("Buyer's pipe products", ""));
    await fs.writeFile(path.join(htmlDir, "two", "index.html"), page("Buyer's pipe products", ""));
    await fs.writeFile(path.join(htmlDir, "malformed", "index.html"), "<html><head><meta name='description content='broken'><body><h1>Malformed");
    const result = await auditRenderedSite({
      htmlDir,
      sitemapFile: path.join(root, "sitemap.xml"),
      vercelConfigFile: path.join(root, "vercel.json"),
    });
    const codes = result.issues.map(issue => issue.code);
    assert.equal(result.pagesScanned, 4);
    assert.equal(codes.filter(code => code === "broken_internal_asset").length, 1);
    assert.equal(codes.filter(code => code === "broken_internal_route").length, 1);
    assert.equal(codes.filter(code => code === "unsafe_internal_asset_path").length, 1);
    assert.equal(codes.filter(code => code === "invalid_webmanifest").length, 0);
    assert.equal(codes.filter(code => code === "duplicate_meta_description").length, 1);
    const duplicate = result.issues.find(issue => issue.code === "duplicate_meta_description");
    assert.equal(duplicate.page, "/one; /two");
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});
