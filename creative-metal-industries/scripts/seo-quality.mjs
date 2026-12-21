export function assessSerpRelevance(keyword, result, page, materials) {
  const normalize = value => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
  const listingText = normalize(`${result.title ?? ""} ${result.snippet ?? ""} ${result.link ?? ""}`);
  const inspectedText = normalize(`${page.page_title ?? ""} ${page.meta_description ?? ""} ${page.h1 ?? ""} ${page.h2 ?? ""} ${page.h3 ?? ""} ${page.technical_terms ?? ""}`);
  const fullText = `${listingText} ${inspectedText}`;
  const normalizedKeyword = normalize(keyword);
  const materialRules = [
    ["Stainless steel", /stainless|\bss\b|304|316|a312/],
    ["Alloy steel", /alloy|a335|p5|p9|p11|p22|p91/],
    ["Carbon steel", /carbon|a106|a53|api 5l/],
    ["Duplex stainless steel", /duplex|2205|2507|s31803|s32205/],
    ["Inconel", /inconel|n06600|n06625/],
    ["Hastelloy", /hastelloy|c 276|c 22|n10276/],
    ["Monel", /monel|n04400|k 500/],
    ["Titanium", /titanium|ti 6al 4v/],
  ];
  const targetMaterials = Object.entries(materials ?? {})
    .filter(([, terms]) => terms.some(term => {
      const normalizedTerm = normalize(term);
      return normalizedTerm && (` ${normalizedKeyword} `).includes(` ${normalizedTerm} `);
    }))
    .map(([material]) => materialRules.find(([name]) => name === material)?.[1])
    .filter(Boolean);
  const materialMatch = targetMaterials.length === 0 || targetMaterials.some(pattern => pattern.test(fullText));
  const inspectedMaterialMatch = targetMaterials.length === 0 || targetMaterials.some(pattern => pattern.test(inspectedText));
  const productPattern = /pipe|pipes|piping|tube|tubes|flange|flanges|fitting|fittings|sheet|sheets|plate|plates/;
  const commercialPattern = /supplier|suppliers|manufacturer|manufacturers|stockist|distributor|exporter|product|products|trade|industrial/;
  const productMatch = productPattern.test(fullText);
  const commercialMatch = commercialPattern.test(fullText);
  const inspectedProductMatch = productPattern.test(inspectedText);
  const inspectedCommercialMatch = commercialPattern.test(inspectedText);
  const fetched = String(page.status ?? "").startsWith("fetched HTTP");

  if (fetched && inspectedMaterialMatch && inspectedProductMatch && inspectedCommercialMatch) {
    return { status: "relevant", reason: "Robots-permitted destination content contains matching material/product and commercial context." };
  }
  if (materialMatch && productMatch && commercialMatch) {
    return { status: "partially relevant", reason: "SERP title/snippet/URL suggest a matching product and commercial intent; destination content was not verified." };
  }
  if (!materialMatch || (!productMatch && !commercialMatch)) {
    return { status: "irrelevant", reason: "Available title/snippet/URL evidence does not match the target material/product intent." };
  }
  return { status: "unable to verify", reason: "Available evidence is insufficient to confirm target product and supplier relevance." };
}

export function isConfirmedCompetitorTopicSource(row) {
  return row.result_type === "organic"
    && row.relevance_status === "relevant"
    && String(row.status ?? "").startsWith("fetched HTTP")
    && Boolean(row.competitor_h2 || row.competitor_h3);
}

export function classifyQueryQuality(rows) {
  const organic = rows.filter(row => row.result_type === "organic");
  const confirmed = organic.filter(row => row.relevance_status === "relevant" && String(row.status ?? "").startsWith("fetched HTTP"));
  if (confirmed.length) return { status: "evidence available", confirmedRelevantCount: confirmed.length };
  return { status: "inconclusive", confirmedRelevantCount: 0 };
}

export function cachedSearchMatches(payload, expectedSearch) {
  const actual = payload?.search_parameters;
  if (!actual) return false;
  const echoedKeys = ["engine", "q", "gl", "hl", "google_domain"];
  const coreMatches = echoedKeys.every(key => String(actual[key] ?? "").toLowerCase() === String(expectedSearch[key] ?? "").toLowerCase());
  if (!coreMatches) return false;
  const echoedLocation = actual.location_requested ?? actual.location ?? payload?.search_metadata?.location_requested;
  return expectedSearch.location
    ? String(echoedLocation ?? "").toLowerCase() === expectedSearch.location.toLowerCase()
    : !echoedLocation;
}

export function splitSerpEvidence(rows) {
  const classifications = rows
    .filter(row => row.result_type === "organic")
    .map(row => ({
      keyword: row.keyword,
      country: row.country,
      research_date: row.research_date,
      position: row.position,
      competitor_url: row.competitor_url,
      inspection_status: row.status,
      relevance_status: row.relevance_status ?? "unable to verify",
      relevance_reason: row.relevance_reason ?? "No relevance assessment was available.",
    }));
  const evidence = rows.map(({ relevance_status, relevance_reason, ...rawEvidence }) => rawEvidence);
  return { evidence, classifications };
}
