#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "parse5";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://www.creativemetalind.com";
const args = process.argv.slice(2);

function flag(name, fallback = "") {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] ?? fallback : fallback;
}

function normalizeHeader(value) {
  return String(value ?? "").replace(/^\uFEFF/, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function parseCsv(text) {
  const firstLine = String(text).split(/\r?\n/, 1)[0] ?? "";
  const delimiter = firstLine.includes("\t") && !firstLine.includes(",") ? "\t" : ",";
  const rows = [];
  let row = [], cell = "", quoted = false;
  const input = String(text).replace(/^\uFEFF/, "");
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (quoted) {
      if (char === '"' && input[i + 1] === '"') { cell += '"'; i++; }
      else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"' && cell.length === 0) quoted = true;
    else if (char === delimiter) { row.push(cell); cell = ""; }
    else if (char === "\n" || char === "\r") {
      if (char === "\r" && input[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some(value => value.trim())) rows.push(row);
      row = [];
    } else cell += char;
  }
  row.push(cell);
  if (row.some(value => value.trim())) rows.push(row);
  return rows;
}

export function findHeaderRow(rows, requiredFields) {
  return rows.findIndex(row => {
    const headers = new Set(row.map(normalizeHeader));
    return requiredFields.every(names => names.some(name => headers.has(normalizeHeader(name))));
  });
}

function columnIndex(headers, aliases) {
  const normalized = headers.map(normalizeHeader);
  return aliases.map(normalizeHeader).map(name => normalized.indexOf(name)).find(index => index >= 0) ?? -1;
}

export function parseDate(value) {
  const input = String(value ?? "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(input)) return input;
  const isoLike = input.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (isoLike) return `${isoLike[3]}-${isoLike[1].padStart(2, "0")}-${isoLike[2].padStart(2, "0")}`;
  return "";
}

function numberValue(value) {
  const parsed = Number(String(value ?? "").replace(/,/g, "").replace(/%$/, "").trim());
  return Number.isFinite(parsed) ? parsed : 0;
}

function percentValue(value) {
  const input = String(value ?? "").trim();
  const number = numberValue(input);
  return input.includes("%") ? number / 100 : number > 1 ? number / 100 : number;
}

function pagePath(value) {
  try {
    const url = new URL(value, ORIGIN);
    return `${url.pathname.replace(/\/$/, "") || "/"}${url.search}`;
  } catch { return String(value ?? "").trim(); }
}

export function readGscRows(text, sourceName = "Search Console CSV") {
  const rows = parseCsv(text);
  const required = [["query", "top queries"], ["page", "top pages"], ["date"], ["clicks"], ["impressions"], ["ctr"], ["position", "average position"]];
  const headerRow = findHeaderRow(rows, required);
  if (headerRow < 0) throw new Error(`${sourceName}: expected a CSV table with Query, Page, Date, Clicks, Impressions, CTR, and Position columns. Export query+page+date rows; separate query/page aggregates cannot be joined.`);
  const headers = rows[headerRow];
  const indexes = {
    query: columnIndex(headers, ["query", "top queries"]),
    page: columnIndex(headers, ["page", "top pages"]),
    date: columnIndex(headers, ["date"]),
    clicks: columnIndex(headers, ["clicks"]),
    impressions: columnIndex(headers, ["impressions"]),
    ctr: columnIndex(headers, ["ctr"]),
    position: columnIndex(headers, ["position", "average position"]),
  };
  const output = [];
  for (const record of rows.slice(headerRow + 1)) {
    const get = key => record[indexes[key]] ?? "";
    const date = parseDate(get("date"));
    const query = String(get("query")).trim();
    const page = pagePath(get("page"));
    if (!date || !query || !page) continue;
    output.push({ date, query, page, clicks: numberValue(get("clicks")), impressions: numberValue(get("impressions")), ctr: percentValue(get("ctr")), position: numberValue(get("position")) });
  }
  return output;
}

export function aggregateGsc(rows) {
  const groups = new Map();
  for (const row of rows) {
    const key = `${row.query}\u0000${row.page}\u0000${row.date}`;
    const group = groups.get(key) ?? { query: row.query, page: row.page, date: row.date, clicks: 0, impressions: 0, positionWeighted: 0 };
    group.clicks += row.clicks;
    group.impressions += row.impressions;
    group.positionWeighted += row.position * Math.max(row.impressions, 1);
    groups.set(key, group);
  }
  return [...groups.values()].map(group => ({
    query: group.query,
    page: group.page,
    date: group.date,
    clicks: group.clicks,
    impressions: group.impressions,
    ctr: group.impressions ? group.clicks / group.impressions : 0,
    position: group.positionWeighted / Math.max(group.impressions, 1),
  }));
}

export function summarizeGsc(rows) {
  const groups = new Map();
  for (const row of rows) {
    const key = `${row.query}\u0000${row.page}`;
    const group = groups.get(key) ?? { query: row.query, page: row.page, clicks: 0, impressions: 0, positionWeighted: 0, dates: new Set() };
    group.clicks += row.clicks;
    group.impressions += row.impressions;
    group.positionWeighted += row.position * Math.max(row.impressions, 1);
    group.dates.add(row.date);
    groups.set(key, group);
  }
  return [...groups.values()].map(group => ({ query: group.query, page: group.page, clicks: group.clicks, impressions: group.impressions, ctr: group.impressions ? group.clicks / group.impressions : 0, position: group.positionWeighted / Math.max(group.impressions, 1), dates: [...group.dates].sort() }));
}

function performanceActions(current, previous, options) {
  const actions = [];
  const previousMap = new Map((previous ?? []).map(row => [`${row.query}\u0000${row.page}`, row]));
  for (const row of current) {
    if (row.impressions >= options.minImpressions && row.ctr < options.lowCtr) actions.push({ priority: "review", action: "impressions with CTR below configured threshold", ...row, evidence: `CTR ${(row.ctr * 100).toFixed(2)}% < ${(options.lowCtr * 100).toFixed(2)}%; threshold is configurable, not a Google benchmark.` });
    if (row.impressions >= options.minImpressions && row.position >= options.nearMin && row.position <= options.nearMax) actions.push({ priority: "opportunity", action: "average position in configured near-page-one range", ...row, evidence: `Average position ${row.position.toFixed(1)}; configured range ${options.nearMin}-${options.nearMax}.` });
    const old = previousMap.get(`${row.query}\u0000${row.page}`);
    if (old && old.impressions >= options.minImpressions && row.impressions >= options.minImpressions && old.clicks > 0 && row.clicks / old.clicks <= 1 - options.declineRate) {
      actions.push({ priority: "investigate", action: "click decline versus comparison export", ...row, evidence: `${old.clicks} previous clicks → ${row.clicks} current clicks; exports are user-selected comparison periods.` });
    }
  }
  const pagesByQuery = new Map();
  for (const row of current) {
    const pages = pagesByQuery.get(row.query) ?? new Set();
    pages.add(row.page); pagesByQuery.set(row.query, pages);
  }
  for (const [query, pages] of pagesByQuery) if (pages.size > 1) actions.push({ priority: "review", action: "query appears on multiple landing pages (possible overlap; not confirmed cannibalization)", query, page: [...pages].join("; "), clicks: "", impressions: "", ctr: "", position: "", evidence: `${pages.size} URLs occur in the supplied query/page export.` });
  return actions;
}

function csvCell(value) {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function toCsv(records, columns) {
  return `${[columns.join(","), ...records.map(record => columns.map(column => csvCell(record[column])).join(","))].join("\n")}\n`;
}

function aliasesForGa4(headers) {
  return {
    date: columnIndex(headers, ["date"]),
    landing: columnIndex(headers, ["landing page", "landing page + query string"]),
    channel: columnIndex(headers, ["session default channel group", "default channel group", "session source / medium", "session source / medium"]),
    sessions: columnIndex(headers, ["sessions"]),
    conversions: columnIndex(headers, ["key events", "conversions", "event count"]),
  };
}

export function readGa4Rows(text, sourceName = "GA4 CSV") {
  const rows = parseCsv(text);
  const headerRow = findHeaderRow(rows, [["date"], ["landing page", "landing page + query string"], ["session default channel group", "default channel group", "session source / medium"], ["sessions"]]);
  if (headerRow < 0) throw new Error(`${sourceName}: expected Date, Landing page, Session default channel group or Session source / medium, and Sessions columns. Organic traffic cannot be inferred from aggregate sessions.`);
  const headers = rows[headerRow];
  const indexes = aliasesForGa4(headers);
  const output = [];
  for (const row of rows.slice(headerRow + 1)) {
    const date = parseDate(row[indexes.date]);
    const landing = pagePath(row[indexes.landing]);
    const channel = String(row[indexes.channel] ?? "").trim();
    if (!date || !landing || !/organic search|\/(organic)(?:$|\b)|organic/i.test(channel)) continue;
    output.push({ date, landing_page: landing, source_channel: channel, sessions: numberValue(row[indexes.sessions]), conversions: indexes.conversions >= 0 ? numberValue(row[indexes.conversions]) : 0 });
  }
  return output;
}

function aggregateGa4(rows) {
  const groups = new Map();
  for (const row of rows) {
    const key = `${row.date}\u0000${row.landing_page}`;
    const group = groups.get(key) ?? { date: row.date, landing_page: row.landing_page, sessions: 0, conversions: 0 };
    group.sessions += row.sessions; group.conversions += row.conversions; groups.set(key, group);
  }
  return [...groups.values()].sort((a, b) => a.date.localeCompare(b.date) || a.landing_page.localeCompare(b.landing_page));
}

function walk(node, callback) {
  callback(node);
  for (const child of node.childNodes ?? []) walk(child, callback);
  if (node.content) walk(node.content, callback);
}

function elements(node, tagName) {
  const matches = [];
  walk(node, child => { if (child.tagName === tagName) matches.push(child); });
  return matches;
}

function attribute(node, name) {
  return node?.attrs?.find(item => item.name === name)?.value ?? "";
}

function nodeText(node) {
  if (node.nodeName === "#text") return node.value ?? "";
  return (node.childNodes ?? []).map(nodeText).join("");
}

function normalizeDuplicateValue(value) {
  return String(value ?? "").normalize("NFKC").replace(/\s+/g, " ").trim().toLocaleLowerCase("en");
}

const STATIC_EXTENSIONS = new Set([
  "avif", "css", "csv", "eot", "gif", "ico", "jpeg", "jpg", "js", "json", "map", "mjs",
  "otf", "pdf", "png", "svg", "txt", "webmanifest", "webp", "woff", "woff2", "xml",
]);

function isStaticResource(pathname) {
  const basename = pathname.split("/").at(-1) ?? "";
  const extension = basename.includes(".") ? basename.split(".").at(-1).toLowerCase() : "";
  return STATIC_EXTENSIONS.has(extension);
}

function resolveOutputResource(outputDir, pathname) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); } catch { return { safe: false, path: "" }; }
  if (decoded.includes("\0") || decoded.includes("\\")) return { safe: false, path: "" };
  const segments = decoded.split("/");
  if (segments.some(segment => segment === "..")) return { safe: false, path: "" };
  const root = path.resolve(outputDir);
  const target = path.resolve(root, `.${decoded.startsWith("/") ? decoded : `/${decoded}`}`);
  if (target !== root && !target.startsWith(`${root}${path.sep}`)) return { safe: false, path: "" };
  return { safe: true, path: target };
}

function routeForUrlPath(pathname) {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized;
}

function localPath(url) {
  try { return new URL(url, ORIGIN).pathname.replace(/\/$/, "") || "/"; }
  catch { return ""; }
}

async function collectHtml(directory, root = directory) {
  const output = [];
  let entries;
  try { entries = await fs.readdir(directory, { withFileTypes: true }); }
  catch { return output; }
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) output.push(...await collectHtml(full, root));
    else if (entry.isFile() && entry.name === "index.html") {
      const relative = path.relative(root, directory).split(path.sep).join("/");
      const route = !relative || relative === "." ? "/" : `/${relative}`;
      output.push({ file: full, route, html: await fs.readFile(full, "utf8") });
    }
  }
  return output;
}

function sitemapPaths(xml = "") {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map(match => localPath(match[1]));
}

function extractTags(html, expression) { return [...html.matchAll(expression)].map(match => match[0]); }

async function inspectPage(page, issues, titles, descriptions, canonicals, builtRoutes, outputDir) {
  const document = parse(page.html);
  const head = elements(document, "head")[0] ?? document;
  const title = elements(head, "title").map(nodeText).join(" ").replace(/\s+/g, " ").trim();
  const metaTags = elements(head, "meta");
  const descTag = metaTags.find(node => attribute(node, "name").trim().toLowerCase() === "description");
  const description = attribute(descTag, "content").replace(/\s+/g, " ").trim();
  const canonicalTag = elements(head, "link").find(node => attribute(node, "rel").trim().toLowerCase().split(/\s+/).includes("canonical"));
  const canonical = attribute(canonicalTag, "href").trim();
  const robotsTag = metaTags.find(node => attribute(node, "name").trim().toLowerCase() === "robots");
  const robots = attribute(robotsTag, "content").toLowerCase();
  const h1s = elements(document, "h1");
  const issue = (severity, code, evidence) => issues.push({ page: page.route, severity, code, evidence });
  if (!title) issue("high", "missing_title", "No rendered title element found."); else titles.push({ page: page.route, value: title });
  if (!description) issue("medium", "missing_meta_description", "No rendered meta description found."); else descriptions.push({ page: page.route, value: description });
  if (h1s.length !== 1) issue("high", "h1_count", `Rendered H1 count is ${h1s.length}; expected one.`);
  if (!canonical) issue("high", "missing_canonical", "No rendered canonical link found.");
  else {
    try {
      const canonicalUrl = new URL(canonical, ORIGIN);
      if (!/^https?:$/.test(canonicalUrl.protocol)) issue("high", "invalid_canonical", canonical);
      canonicals.push({ page: page.route, value: canonicalUrl.href });
    } catch { issue("high", "invalid_canonical", canonical); }
  }
  if (!robots) issue("medium", "missing_robots_directive", "No rendered robots meta found.");
  for (const script of elements(head, "script").filter(node => attribute(node, "type").trim().toLowerCase() === "application/ld+json")) {
    const body = nodeText(script).trim();
    try { JSON.parse(body); } catch { issue("high", "invalid_json_ld", body.slice(0, 160)); }
  }
  const references = [];
  walk(document, node => {
    if (!node.tagName) return;
    for (const attrName of ["href", "src", "poster", "data"]) {
      const value = attribute(node, attrName).trim();
      if (value) references.push({ node, value, attrName });
    }
  });
  for (const { node, value: href } of references) {
    if (/^(mailto:|tel:|javascript:|data:|blob:)/i.test(href)) continue;
    let url;
    try { url = new URL(href, `${ORIGIN}${page.route}`); } catch { continue; }
    if (url.origin !== ORIGIN) continue;
    const pathname = routeForUrlPath(url.pathname);
    if (isStaticResource(pathname)) {
      const resource = resolveOutputResource(outputDir, pathname);
      if (!resource.safe) {
        issue("high", "unsafe_internal_asset_path", href);
        continue;
      }
      try {
        const contents = await fs.readFile(resource.path);
        if (pathname.toLowerCase().endsWith(".webmanifest")) {
          try { JSON.parse(contents.toString("utf8")); }
          catch { issue("high", "invalid_webmanifest", href); }
        }
      } catch { issue("high", "broken_internal_asset", href); }
    } else if (node.tagName === "a" && attribute(node, "href") === href && !builtRoutes.has(pathname)) {
      issue("high", "broken_internal_route", href);
    }
  }
  if (robots.includes("noindex") && page.route !== "/") issue("info", "noindex_page", "Page is intentionally or unintentionally excluded; verify sitemap exclusion.");
}

function duplicateIssues(items, code, issues) {
  const byValue = new Map();
  for (const item of items) {
    const key = normalizeDuplicateValue(item.value);
    const pages = byValue.get(key) ?? [];
    pages.push(item.page); byValue.set(key, pages);
  }
  for (const [value, pages] of byValue) if (value && pages.length > 1) issues.push({ page: pages.join("; "), severity: "medium", code, evidence: `${pages.length} routes share: ${value}` });
}

export async function auditRenderedSite({ htmlDir, sitemapFile, vercelConfigFile }) {
  const pages = await collectHtml(htmlDir);
  const issues = [];
  const titles = [], descriptions = [], canonicals = [];
  const builtRoutes = new Set(pages.map(page => page.route));
  for (const page of pages) await inspectPage(page, issues, titles, descriptions, canonicals, builtRoutes, htmlDir);
  duplicateIssues(titles, "duplicate_title", issues);
  duplicateIssues(descriptions, "duplicate_meta_description", issues);
  duplicateIssues(canonicals, "duplicate_canonical", issues);

  let xml = "";
  try { xml = await fs.readFile(sitemapFile, "utf8"); } catch { issues.push({ page: "", severity: "high", code: "sitemap_missing", evidence: `Cannot read ${sitemapFile}` }); }
  const declared = new Set(sitemapPaths(xml));
  for (const route of builtRoutes) if (!declared.has(route)) issues.push({ page: route, severity: "medium", code: "indexable_route_missing_from_sitemap", evidence: "Rendered route is absent from the configured sitemap; confirm whether it should be indexable." });
  for (const route of declared) if (!builtRoutes.has(route)) issues.push({ page: route, severity: "high", code: "sitemap_route_not_built", evidence: "Sitemap URL has no matching prerendered route." });

  try {
    const config = JSON.parse(await fs.readFile(vercelConfigFile, "utf8"));
    const exact = new Map((config.redirects ?? []).filter(rule => rule.source && rule.destination && !/[():*]/.test(rule.source)).map(rule => [rule.source, rule.destination]));
    for (const [source, destination] of exact) {
      const seen = new Set([source]);
      let cursor = localPath(destination);
      let hops = 1;
      while (exact.has(cursor)) {
        if (seen.has(cursor)) { issues.push({ page: source, severity: "high", code: "redirect_cycle", evidence: `Exact redirect cycle includes ${cursor}` }); break; }
        seen.add(cursor); cursor = localPath(exact.get(cursor)); hops++;
      }
      if (hops > 1 && !seen.has(cursor)) issues.push({ page: source, severity: "medium", code: "redirect_chain", evidence: `Exact redirect chain requires ${hops} hops and ends at ${cursor}.` });
    }
  } catch (error) { issues.push({ page: "", severity: "medium", code: "redirect_config_unreadable", evidence: error.message }); }
  return { pagesScanned: pages.length, issues, sitemapCount: declared.size, builtCount: builtRoutes.size };
}

function markdownTable(rows, columns) {
  if (!rows.length) return "No records.\n";
  const line = values => `| ${values.map(value => String(value ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ")).join(" | ")} |`;
  return [line(columns), line(columns.map(() => "---")), ...rows.map(row => line(columns.map(column => row[column])))].join("\n") + "\n";
}

async function loadCsv(file, parser, label) {
  if (!file) return { rows: [], status: "not provided" };
  const absolute = path.resolve(process.cwd(), file);
  try { return { rows: parser(await fs.readFile(absolute, "utf8"), label), status: `${path.relative(ROOT, absolute)} (${(await fs.stat(absolute)).size} bytes; parsed rows ${parser === readGscRows ? "GSC" : "GA4"})` }; }
  catch (error) { return { rows: [], status: `failed: ${error.message}` }; }
}

async function main() {
  if (args.includes("--help")) {
    console.log("Usage: npm run seo:monitor -- [--gsc-current file.csv] [--gsc-previous file.csv] [--ga4 file.csv] [--html-dir .vercel/output/static] [--output-root reports/seo-monitoring/runs] [--min-impressions 50] [--low-ctr 0.02] [--near-min 8] [--near-max 20] [--decline-rate 0.2]");
    return;
  }
  const options = {
    minImpressions: Math.max(1, numberValue(flag("--min-impressions", "50"))),
    lowCtr: Math.max(0, Math.min(1, percentValue(flag("--low-ctr", "0.02")))),
    nearMin: numberValue(flag("--near-min", "8")),
    nearMax: numberValue(flag("--near-max", "20")),
    declineRate: Math.max(0, Math.min(1, percentValue(flag("--decline-rate", "0.2")))),
  };
  const gscCurrent = await loadCsv(flag("--gsc-current"), readGscRows, "GSC current CSV");
  const gscPrevious = await loadCsv(flag("--gsc-previous"), readGscRows, "GSC previous CSV");
  const ga4 = await loadCsv(flag("--ga4"), readGa4Rows, "GA4 CSV");
  const currentMetrics = summarizeGsc(aggregateGsc(gscCurrent.rows));
  const previousMetrics = summarizeGsc(aggregateGsc(gscPrevious.rows));
  const actions = performanceActions(currentMetrics, previousMetrics, options);
  const htmlDir = path.resolve(ROOT, flag("--html-dir", ".vercel/output/static"));
  const technical = await auditRenderedSite({ htmlDir, sitemapFile: path.join(ROOT, "public/sitemap.xml"), vercelConfigFile: path.join(ROOT, "vercel.json") });
  if (technical.pagesScanned === 0) technical.issues.push({ page: "", severity: "high", code: "rendered_build_missing", evidence: `No rendered HTML found at ${path.relative(ROOT, htmlDir)}; run npm run build first.` });
  const ga4Metrics = aggregateGa4(ga4.rows);
  const outputRoot = path.resolve(ROOT, flag("--output-root", "reports/seo-monitoring/runs"));
  const runDir = path.join(outputRoot, `run-${new Date().toISOString().replace(/[:.]/g, "-")}`);
  await fs.mkdir(runDir, { recursive: true });
  const gscColumns = ["query", "page", "clicks", "impressions", "ctr", "position", "dates"];
  const actionColumns = ["priority", "action", "query", "page", "clicks", "impressions", "ctr", "position", "evidence"];
  await fs.writeFile(path.join(runDir, "gsc-query-page-metrics.csv"), toCsv(currentMetrics.map(row => ({ ...row, ctr: (row.ctr * 100).toFixed(3) + "%", position: row.position.toFixed(2), dates: row.dates.join("; ") })), gscColumns));
  await fs.writeFile(path.join(runDir, "seo-action-queue.csv"), toCsv(actions.map(row => ({ ...row, ctr: typeof row.ctr === "number" ? (row.ctr * 100).toFixed(3) + "%" : row.ctr, position: typeof row.position === "number" ? row.position.toFixed(2) : row.position })), actionColumns));
  await fs.writeFile(path.join(runDir, "ga4-organic-landings.csv"), toCsv(ga4Metrics, ["date", "landing_page", "sessions", "conversions"]));
  await fs.writeFile(path.join(runDir, "technical-seo-issues.csv"), toCsv(technical.issues, ["page", "severity", "code", "evidence"]));
  const dateLine = rows => rows.length ? `${rows.map(row => row.date).sort()[0]} to ${rows.map(row => row.date).sort().at(-1)}` : "not available";
  const summary = [
    "# SEO Monitoring Run", "", `Generated: ${new Date().toISOString()}`, "",
    "## Data inputs", "", `- Search Console current: ${gscCurrent.status}; rows: ${gscCurrent.rows.length}; dates: ${dateLine(gscCurrent.rows)}.`, `- Search Console comparison: ${gscPrevious.status}; rows: ${gscPrevious.rows.length}; dates: ${dateLine(gscPrevious.rows)}.`, `- GA4: ${ga4.status}; organic rows: ${ga4.rows.length}; dates: ${dateLine(ga4.rows)}.`,
    "- Missing inputs are not inferred. A missing query/page/date CSV means no Search Console metrics or performance actions were computed.", "- Third-party SERP positions and keyword metrics are not mixed into Search Console data.", "",
    "## Technical crawl", "", `- Rendered pages scanned: ${technical.pagesScanned}.`, `- Sitemap URLs: ${technical.sitemapCount}; rendered routes: ${technical.builtCount}.`, `- Technical issues: ${technical.issues.length}. See technical-seo-issues.csv.`, "- Static redirect checks only detect exact Vercel redirect chains/cycles; patterned redirects require manual/live verification.", "",
    "## Search Console performance", "", `- Query/page aggregates: ${currentMetrics.length}.`, `- Review actions: ${actions.length}.`, `- Configured thresholds: minimum impressions ${options.minImpressions}; low CTR < ${(options.lowCtr * 100).toFixed(2)}%; near-page-one average position ${options.nearMin}-${options.nearMax}; comparison click decline ≥ ${(options.declineRate * 100).toFixed(0)}%. These are workflow thresholds, not ranking guarantees or universal benchmarks.`,
    "- Multiple pages for a query are flagged as possible overlap for review, not confirmed cannibalization.", "- No source edits, indexing requests, or deployment were performed.", "",
    "## Action queue", "", markdownTable(actions.slice(0, 200), ["priority", "action", "query", "page", "evidence"]),
  ];
  await fs.writeFile(path.join(runDir, "index.md"), summary.join("\n"));
  console.log(`SEO monitoring report: ${path.relative(ROOT, runDir)}`);
  console.log(`Rendered pages: ${technical.pagesScanned}; technical findings: ${technical.issues.length}; GSC query/page groups: ${currentMetrics.length}; GA4 organic landing rows: ${ga4Metrics.length}.`);
  if (!gscCurrent.rows.length) console.log("Search Console analysis: no valid combined query/page/date CSV rows; no performance metrics were invented.");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(error => { console.error(error.message); process.exitCode = 1; });
