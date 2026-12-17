import test from "node:test";
import assert from "node:assert/strict";
import {
  assessSerpRelevance,
  cachedSearchMatches,
  classifyQueryQuality,
  isConfirmedCompetitorTopicSource,
  splitSerpEvidence,
} from "./seo-quality.mjs";

const query = "stainless steel seamless pipe supplier India";
const materials = { "Stainless steel": ["stainless steel", "ss 304", "ss 316"] };
const result = {
  title: "Stainless Steel Seamless Pipe Supplier",
  snippet: "Supplier and manufacturer of stainless steel seamless pipes.",
  link: "https://example.in/stainless-steel-seamless-pipe",
};
const fetchedPage = {
  status: "fetched HTTP 200 (robots allowed)",
  page_title: "Stainless Steel Seamless Pipes Supplier",
  h1: "Stainless Steel Seamless Pipes",
  h2: "Pipe grades and specifications",
  technical_terms: "stainless steel seamless pipe supplier",
};
const organicRow = overrides => ({
  result_type: "organic",
  relevance_status: "relevant",
  status: "fetched HTTP 200 (robots allowed)",
  competitor_h2: "Pipe grades and specifications",
  ...overrides,
});

test("fetched matching supplier page is relevant and eligible for topic candidates", () => {
  const classification = assessSerpRelevance(query, result, fetchedPage, materials);
  assert.equal(classification.status, "relevant");
  assert.equal(isConfirmedCompetitorTopicSource(organicRow({})), true);
});

test("unrelated supplier result is classified irrelevant for a stainless pipe query", () => {
  const classification = assessSerpRelevance(query, {
    title: "Supplier (Java Platform SE 8)",
    snippet: "Represents a supplier of results.",
    link: "https://docs.oracle.com/javase/8/docs/api/java/util/function/Supplier.html",
  }, {
    status: "fetched HTTP 200 (robots allowed)",
    page_title: "Supplier (Java Platform SE 8)",
    h1: "Interface Supplier<T>",
  }, materials);
  assert.equal(classification.status, "irrelevant");
});

test("SERP listing cannot make an unrelated fetched destination a confirmed competitor", () => {
  const classification = assessSerpRelevance(query, result, {
    status: "fetched HTTP 200 (robots allowed)",
    page_title: "General supplier information",
    h1: "Company information",
  }, materials);
  assert.notEqual(classification.status, "relevant");
});

test("partially relevant page cannot contribute confirmed competitor topics", () => {
  assert.equal(isConfirmedCompetitorTopicSource(organicRow({ relevance_status: "partially relevant" })), false);
});

test("irrelevant page cannot contribute confirmed competitor topics", () => {
  assert.equal(isConfirmedCompetitorTopicSource(organicRow({ relevance_status: "irrelevant" })), false);
});

test("unverified and unfetched pages cannot contribute confirmed competitor topics", () => {
  assert.equal(isConfirmedCompetitorTopicSource(organicRow({ relevance_status: "unable to verify" })), false);
  assert.equal(isConfirmedCompetitorTopicSource(organicRow({ status: "not fetched: robots.txt unavailable" })), false);
  assert.equal(isConfirmedCompetitorTopicSource(organicRow({ status: "fetch failed: timeout" })), false);
});

test("failed and timed-out query rows are inconclusive", () => {
  for (const status of ["request failed: timeout", "request failed: SERP provider HTTP 500", "no organic results returned"]) {
    assert.deepEqual(classifyQueryQuality([{ keyword: query, status, result_type: "" }]), {
      status: "inconclusive",
      confirmedRelevantCount: 0,
    });
  }
});

test("query with organic but no confirmed inspected competitor is inconclusive", () => {
  const rows = [
    organicRow({ relevance_status: "partially relevant", status: "not fetched: competitor page limit reached" }),
    organicRow({ relevance_status: "irrelevant" }),
    organicRow({ relevance_status: "relevant", status: "not fetched: robots.txt unavailable" }),
  ];
  assert.deepEqual(classifyQueryQuality(rows), { status: "inconclusive", confirmedRelevantCount: 0 });
});

test("cached response must echo query and every targeting parameter", () => {
  const expected = { engine: "google", q: query, gl: "in", hl: "en", google_domain: "google.co.in", num: "10" };
  const valid = { search_parameters: { engine: "google", q: query, gl: "in", hl: "en", google_domain: "google.co.in" } };
  assert.equal(cachedSearchMatches(valid, expected), true);
  for (const [key, value] of Object.entries({ q: "different query", gl: "us", hl: "hi", google_domain: "google.com", engine: "bing" })) {
    assert.equal(cachedSearchMatches({ search_parameters: { ...valid.search_parameters, [key]: value } }, expected), false, `${key} mismatch rejected`);
  }
  assert.equal(cachedSearchMatches({}, expected), false);
});

test("city-targeted cache requires matching echoed requested location", () => {
  const expected = { engine: "google", q: "stainless steel supplier Vadodara", gl: "in", hl: "en", google_domain: "google.co.in", num: "10", location: "Vadodara, Gujarat, India" };
  assert.equal(cachedSearchMatches({ search_parameters: { engine: "google", q: expected.q, gl: "in", hl: "en", google_domain: "google.co.in", location_requested: expected.location } }, expected), true);
  assert.equal(cachedSearchMatches({ search_parameters: { engine: "google", q: expected.q, gl: "in", hl: "en", google_domain: "google.co.in" } }, expected), false);
  assert.equal(cachedSearchMatches({ search_parameters: { engine: "google", q: expected.q, gl: "in", hl: "en", google_domain: "google.co.in", location_requested: "Ahmedabad, Gujarat, India" } }, expected), false);
});

test("raw evidence and relevance classifications are separate projections", () => {
  const input = [{
    keyword: query,
    country: "in",
    research_date: "2026-10-19",
    position: 1,
    competitor_url: result.link,
    title: result.title,
    snippet: result.snippet,
    result_type: "organic",
    status: fetchedPage.status,
    relevance_status: "relevant",
    relevance_reason: "verified by test fixture",
  }];
  const split = splitSerpEvidence(input);
  assert.equal(split.evidence[0].title, result.title);
  assert.equal(split.evidence[0].snippet, result.snippet);
  assert.equal("relevance_status" in split.evidence[0], false);
  assert.equal(split.classifications[0].relevance_status, "relevant");
  assert.equal("snippet" in split.classifications[0], false);
  assert.deepEqual(input[0].relevance_status, "relevant");
});
