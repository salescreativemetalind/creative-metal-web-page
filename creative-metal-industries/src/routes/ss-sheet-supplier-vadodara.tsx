import { Title, Meta, Link } from "@solidjs/meta";
import { For, createMemo, createSignal } from "solid-js";
import { PageLayout } from "../components/Layout";
import { calculateStainlessFlatWeight, STAINLESS_DENSITIES, type StainlessGrade } from "../lib/stainless-flat-weight";

const canonical = "https://www.creativemetalind.com/ss-sheet-supplier-vadodara";

const PRODUCTS = [
  { title: "Cold-rolled stainless steel sheets", image: "/img/SS-Sheets.png", alt: "Stacked stainless steel flat sheets for a Vadodara quotation", body: "Specify grade, governing standard, nominal thickness, width, length and finish. Cold-rolled forms are commonly requested where surface condition and dimensional control matter." },
  { title: "Hot-rolled stainless steel plates", image: "/img/SS-Sheets.png", alt: "Stainless steel flat products for an industrial plate enquiry", body: "State the required grade, dimensions, edge condition and No. 1 or other specified surface condition. Do not infer availability from a website example." },
  { title: "SS 304 and 304L flat products", image: "/img/SS-Sheets.png", alt: "Stainless steel flat sheets representing an SS 304 enquiry", body: "304 and low-carbon 304L are separate grade designations. Confirm grade, fabrication requirements and corrosion exposure rather than substituting one automatically." },
  { title: "SS 316 and 316L flat products", image: "/img/SS-Sheets.png", alt: "Stainless steel flat products representing an SS 316L enquiry", body: "Molybdenum-bearing 316/316L may improve resistance in some environments, but selection still depends on chloride level, temperature, fabrication and service conditions." },
];

const FAQS = [
  { q: "What information is needed for an SS sheet or plate quotation?", a: "State product form, grade, standard, nominal thickness, width, length, finish, quantity, processing, documentation and delivery location. Availability and the offered source are confirmed in the quotation." },
  { q: "What is the difference between stainless steel sheet and plate?", a: "The applicable material specification, general requirements, ordering terminology and producer documentation govern the product form. This page does not use a universal thickness cut-off because terminology can depend on the governing standard, manufacturing route and purchase order." },
  { q: "Is SS 316L suitable for every chloride or marine application?", a: "No. SS 316L is not universally corrosion-proof and is not automatically suitable for every marine or chloride exposure. Selection requires the actual chloride concentration, temperature, crevice conditions, cleaning regime, fabrication and design life." },
  { q: "Does the weight calculator give certified actual weight?", a: "No. It calculates theoretical solid rectangular mass from nominal dimensions and an approximate grade density. It does not account for dimensional tolerances, perforations, patterns, coatings, cut-outs or processing loss." },
  { q: "How should decorative finishes be specified?", a: "Names such as No. 4, hairline and mirror communicate general appearance, but critical appearance should be agreed with a reference sample or measurable surface requirement, including direction, roughness or gloss where applicable." },
  { q: "Can MTC, PMI or inspection be requested?", a: "List certificate type, heat traceability, PMI, supplementary tests or third-party inspection in the enquiry. Their applicability, scope and availability must be confirmed for the specific order, together with any additional cost." },
];

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: "Stainless Steel Sheet & Plate Supplier in Vadodara", description: "Specification-led procurement guidance for stainless steel sheets and plates in Vadodara.", isPartOf: { "@id": "https://www.creativemetalind.com/#website" }, about: { "@id": "https://www.creativemetalind.com/#organization" }, breadcrumb: { "@id": `${canonical}#breadcrumb` }, primaryImageOfPage: "https://www.creativemetalind.com/img/SS-Sheets.png" },
    { "@type": "BreadcrumbList", "@id": `${canonical}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.creativemetalind.com" },
      { "@type": "ListItem", position: 2, name: "Stainless Steel Sheet & Plate Supplier in Vadodara", item: canonical },
    ] },
    { "@type": "FAQPage", "@id": `${canonical}#faq`, mainEntity: FAQS.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) },
  ],
});

function SheetWeightCalculator() {
  const [grade, setGrade] = createSignal<StainlessGrade>("304");
  const [length, setLength] = createSignal(2500);
  const [width, setWidth] = createSignal(1250);
  const [thickness, setThickness] = createSignal(2);
  const [quantity, setQuantity] = createSignal(1);
  const [rate, setRate] = createSignal("");
  const result = createMemo(() => calculateStainlessFlatWeight(grade(), length(), width(), thickness(), quantity(), rate().trim() === "" ? undefined : Number(rate())));

  return <div class="ssp-calculator" aria-labelledby="sheet-weight-heading">
    <h3 id="sheet-weight-heading">Theoretical Sheet and Plate Weight</h3>
    <p class="ssp-muted">Enter nominal rectangular dimensions. Density is an approximate grade-specific value, not a measured heat-specific property.</p>
    <div class="ssp-inputs">
      <label>Grade<select value={grade()} onChange={(event) => setGrade(event.currentTarget.value as StainlessGrade)}>{Object.keys(STAINLESS_DENSITIES).map((item) => <option value={item}>SS {item}</option>)}</select></label>
      <label>Length (mm)<input type="number" min="0.01" step="0.01" value={length()} onInput={(event) => setLength(event.currentTarget.valueAsNumber)} /></label>
      <label>Width (mm)<input type="number" min="0.01" step="0.01" value={width()} onInput={(event) => setWidth(event.currentTarget.valueAsNumber)} /></label>
      <label>Thickness (mm)<input type="number" min="0.01" step="0.01" value={thickness()} onInput={(event) => setThickness(event.currentTarget.valueAsNumber)} /></label>
      <label>Quantity<input type="number" min="1" step="1" value={quantity()} onInput={(event) => setQuantity(event.currentTarget.valueAsNumber)} /></label>
      <label>Optional rate (₹/kg)<input type="number" min="0" step="0.01" inputmode="decimal" value={rate()} placeholder="Enter quoted rate" onInput={(event) => setRate(event.currentTarget.value)} /></label>
    </div>
    {result() ? <div class="ssp-result" role="status" aria-live="polite">
      Selected density: <strong>{result()!.density.toLocaleString("en-IN")} kg/m³</strong><br />
      Weight per sheet/plate: <strong>{result()!.weightPerSheet.toFixed(4)} kg</strong><br />
      Total theoretical weight: <strong>{result()!.totalWeight.toFixed(4)} kg</strong>
      {result()!.estimatedCost !== undefined && <><br />Estimated material cost from your user-entered rate: <strong>₹{result()!.estimatedCost!.toFixed(2)}</strong></>}
    </div> : <div class="ssp-error" role="alert">Enter finite positive dimensions and a whole-number quantity. An optional rate cannot be negative.</div>}
    <p class="ssp-note"><strong>Formula:</strong> weight = length × width × thickness × density ÷ 1,000,000,000. This theoretical result does not account for actual dimensional tolerances, perforations, patterned surfaces, cut-outs, coatings or processing losses. Confirm commercial weight and billing basis in the quotation.</p>
  </div>;
}

export default function SSSheetSupplierVadodara() {
  return <>
    <Title>SS Sheet &amp; Plate Supplier in Vadodara | CMI</Title>
    <Meta name="description" content="Creative Metal Industries supplies stainless steel sheets and plates in Vadodara. Enquire for SS 304, 316L, dimensions, finishes and pricing." />
    <Meta name="robots" content="index, follow, max-image-preview:large" />
    <Link rel="canonical" href={canonical} />
    <Meta property="og:type" content="website" />
    <Meta property="og:title" content="SS Sheet & Plate Supplier in Vadodara | CMI" />
    <Meta property="og:description" content="Send stainless steel sheet or plate requirements with grade, standard, dimensions, finish, quantity and delivery details." />
    <Meta property="og:url" content={canonical} />

    <Meta name="twitter:card" content="summary_large_image" />
    <Meta name="twitter:title" content="Stainless Steel Sheet Dealer in Vadodara and Baroda | CMI" />
    <Meta name="twitter:description" content="Specification-led SS sheet and plate quotations for Vadodara buyers." />
    <script type="application/ld+json" innerHTML={structuredData} />

    <PageLayout active="Products" currentPath="/ss-sheet-supplier-vadodara" breadcrumb={[{ label: "Home", href: "/" }, { label: "Stainless Steel Sheet & Plate Supplier in Vadodara" }]}>
      <article class="ssp-page">
        <section class="ssp-hero"><div class="ssp-wrap ssp-hero-grid"><div>
          <p class="ssp-eyebrow">Vadodara · stainless flat products · specification-led</p>
          <h1>Stainless Steel Sheet &amp; Plate Supplier in Vadodara</h1>
          <p class="ssp-lead">Creative Metal Industries handles local enquiries for stainless steel sheets and plates, including SS 304 and SS 316L requirements. Send the product form, grade, standard, thickness, width, length, finish, quantity, processing, documentation and delivery location for an order-specific quotation.</p>
          <div class="ssp-actions"><a class="ssp-button ssp-primary" href="/#contact">Request an SS Flat-Product Quote</a><a class="ssp-button" href="tel:+919998280619">Call +91 99982 80619</a><a class="ssp-button" href="https://wa.me/919998280619?text=Hello%2C%20I%20need%20an%20SS%20sheet%20or%20plate%20quotation.%20Grade%3A%20%0AStandard%3A%20%0ADimensions%3A%20%0AFinish%3A%20%0AQuantity%3A%20%0ADocuments%3A%20%0ADelivery%3A%20" target="_blank" rel="noopener noreferrer">WhatsApp RFQ</a></div>
        </div><img src="/img/SS-Sheets.png" width="800" height="450" alt="Stacked stainless steel sheets for a Vadodara quotation" fetchpriority="high" decoding="async" /></div></section>

        <section><div class="ssp-wrap"><h2>Stainless Steel Sheets and Plates We Supply</h2><p class="ssp-muted">These forms route buyer enquiries; this is not a live inventory list and does not represent a fixed dimensional range or guaranteed processing. Confirm by enquiry which grade, form, dimensions and finish can be offered.</p><div class="ssp-cards"><For each={PRODUCTS}>{(product, index) => <article class="ssp-card"><img src={product.image} width="800" height="450" alt={product.alt} loading={index() === 0 ? "eager" : "lazy"} decoding="async" /><div><h3>{product.title}</h3><p>{product.body}</p><a href="/#contact">Enquire for this product →</a></div></article>}</For></div></div></section>

        <section class="ssp-alt"><div class="ssp-wrap ssp-two"><div><h2>Stainless Steel Grades and Material Specifications</h2><p><strong>ASTM A240/A240M</strong> is the product specification for applicable chromium and chromium-nickel stainless steel plate, sheet and strip. <strong>ASTM A480/A480M</strong> provides applicable general requirements, including ordering and dimensional provisions. State both the grade and governing specification in the purchase enquiry.</p><p>Grade, product form and finish are separate fields. The quotation and material documents should identify the offered grade and specification rather than relying on a broad “stainless steel” description.</p></div><div><h2>SS 304 vs SS 316L Sheets and Plates</h2><p>SS 304 is widely specified for general fabrication where its corrosion resistance and fabrication characteristics suit the service. Low-carbon 316L contains molybdenum and may improve pitting resistance in some chloride environments.</p><p>SS 316L is not universally corrosion-proof or automatically suitable for every marine, chemical or chloride service. Select material from actual concentration, temperature, crevices, cleaning, welding, stress and design-life requirements.</p></div></div></section>

        <section><div class="ssp-wrap"><h2>Stainless Steel Surface Finishes</h2><div class="ssp-finish-grid"><article><h3>2B</h3><p>A common cold-rolled, annealed, pickled and lightly rolled surface. Confirm the governing finish definition and appearance requirement.</p></article><article><h3>BA</h3><p>Bright annealed sheet has a brighter reflective appearance. Reflectivity varies with material and processing.</p></article><article><h3>No. 1</h3><p>A hot-rolled, heat-treated and descaled surface commonly associated with plate and heavier flat-product requirements.</p></article><article><h3>No. 4</h3><p>A directional mechanically polished finish. State grit, roughness or an agreed visual sample where appearance matters.</p></article><article><h3>Hairline</h3><p>A fine directional decorative finish whose commercial description alone may not define grain or roughness.</p></article><article><h3>Mirror finish</h3><p>A highly reflective polished finish. Agree visual acceptance, direction, protection and measurable surface requirements.</p></article></div><p class="ssp-note">Decorative finish descriptions may require a reference sample or measurable surface requirement. Also state any protective-film and handling requirement for order-specific confirmation.</p></div></section>

        <section class="ssp-alt"><div class="ssp-wrap ssp-two"><div><h2>Sheet and Plate Dimensions</h2><p>State nominal thickness, width and length in millimetres, together with tolerances, edge condition and flatness requirements where relevant. Nominal thickness is the ordered designation; actual measured thickness may vary within the applicable specification and agreed tolerance.</p><p>This page does not use a universal thickness cut-off to define sheet versus plate. Confirm product-form terminology against the governing specification, manufacturing route, producer documentation and purchase order.</p></div><div><h2>Cold-Rolled and Hot-Rolled Products</h2><p>Cold-rolled sheets are commonly selected where surface condition and closer dimensional control are important. Hot-rolled, heat-treated and descaled plate is commonly specified for thicker industrial fabrication. Neither route alone establishes grade, corrosion suitability or availability.</p><img src="/img/SS-Sheets.png" width="800" height="450" alt="Stainless steel flat sheets illustrating a sheet or plate requirement" loading="lazy" decoding="async" /></div></div></section>

        <section><div class="ssp-wrap"><h2>Stainless Steel Sheet Weight Calculator</h2><p class="ssp-muted">Estimate solid rectangular mass for early material planning. Use certified dimensions and the agreed commercial mass basis for procurement.</p><SheetWeightCalculator /></div></section>

        <section class="ssp-alt"><div class="ssp-wrap ssp-two"><div><h2>Stainless Steel Sheet Price Factors</h2><ul><li>Grade and governing material specification</li><li>Product form, thickness, width and length</li><li>Cold-rolled or hot-rolled route and surface finish</li><li>Quantity, nesting, scrap and processing requirements</li><li>Certificate, traceability and inspection scope</li><li>Packing, freight, delivery location and commercial terms</li></ul><p>No current SS sheet price per kg is published. Enter only a supplier-quoted rate in the calculator or request a dated quotation.</p></div><div><h2>Industrial and Fabrication Applications</h2><p>Stainless flat products may be specified for process equipment, tanks, enclosures, food and pharmaceutical equipment, architectural panels, kitchens, ducting and general fabrication. Grade, thickness, finish and fabrication route must be selected for the actual exposure, cleaning, loading and regulatory requirements.</p></div></div></section>

        <section><div class="ssp-wrap ssp-two"><div><h2>Material Documentation and Inspection</h2><p>State material test certificate, heat traceability, PMI, supplementary testing, third-party inspection or source requirements in the enquiry. These are not universal across every source and must be confirmed for the specific order before acceptance.</p><p>Compare certificates, markings and inspection results with the purchase specification. A generic website grade list is not a substitute for order documentation.</p></div><div><h2>How to Order Stainless Steel Sheets and Plates</h2><ol><li>Identify sheet, plate or cut blank.</li><li>State grade and governing standard.</li><li>Provide nominal thickness, width and length.</li><li>Define finish, surface protection and edge condition.</li><li>State quantity and processing requirements.</li><li>List documentation and inspection requirements.</li><li>Provide delivery location and requested timing.</li></ol></div></div></section>

        <section class="ssp-alt"><div class="ssp-wrap ssp-faq"><h2>Frequently Asked Questions</h2><For each={FAQS}>{(faq) => <details><summary>{faq.q}</summary><p>{faq.a}</p></details>}</For></div></section>

        <section class="ssp-cta"><div class="ssp-wrap"><h2>Request a Quotation</h2><p>Send grade, product form, standard, thickness, width, length, surface finish, quantity, processing, documentation and delivery location.</p><div class="ssp-actions ssp-center"><a class="ssp-button ssp-white" href="/#contact">Use Enquiry Form</a><a class="ssp-button ssp-white" href="tel:+919998280619">Call +91 99982 80619</a><a class="ssp-button ssp-white" href="mailto:creativemetalind@gmail.com">Email Requirement</a></div></div></section>

        <section><div class="ssp-wrap"><h2>Related Stainless Steel Pages</h2><div class="ssp-links"><a href="/stainless-steel-supplier-vadodara">Stainless steel supplier in Vadodara</a><a href="/ss-pipe-supplier">Stainless steel pipe supplier in India</a><a href="/ss-430-sheet-supplier-india">SS 430 sheet specialist page</a><a href="/ss-310s-plate-supplier-india">SS 310S plate specialist page</a><a href="/duplex-2205-plate-supplier-india">Duplex 2205 plate specialist page</a></div><p class="ssp-office"><strong>Verified office:</strong> F-3, 1st Floor, Loha Bhavan, Lakkadpitha Road, Sultanpura, Vadodara 390001. Confirm warehouse, pickup, business hours and delivery arrangements directly; the office address does not establish those capabilities.</p></div></section>
      </article>
    </PageLayout>

    <style>{`
      .ssp-page{background:#fff;color:#374151}.ssp-page section{padding:4.5rem 1.5rem}.ssp-wrap{max-width:1100px;margin:0 auto}.ssp-alt{background:#fff8f0}.ssp-hero{background:linear-gradient(135deg,#fff8f0,#fff);padding-top:5rem!important}.ssp-hero-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(280px,.65fr);gap:3rem;align-items:center}.ssp-hero img,.ssp-card img,.ssp-two img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:14px}.ssp-eyebrow{text-transform:uppercase;letter-spacing:.08em;color:#b45309;font-weight:800;font-size:.78rem}.ssp-page h1{font-size:clamp(2.1rem,5vw,3.5rem);margin:.75rem 0 1rem;color:#111827}.ssp-page h2{font-size:clamp(1.55rem,3vw,2.15rem);margin:0 0 1rem;color:#111827}.ssp-page h3{color:#111827}.ssp-lead{font-size:1.08rem;line-height:1.8}.ssp-muted{color:#596579}.ssp-actions{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.5rem}.ssp-button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:.75rem 1.15rem;border:1px solid #e8821a;border-radius:8px;color:#b94f09;font-weight:800}.ssp-primary{background:#e8821a;color:#fff}.ssp-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;margin-top:1.5rem}.ssp-card{border:1px solid #eadfd4;border-radius:14px;overflow:hidden;background:#fff}.ssp-card div{padding:1.15rem}.ssp-card p{font-size:.9rem;line-height:1.65}.ssp-card a,.ssp-page section a:not(.ssp-button){color:#b45309;font-weight:700;text-decoration:underline;text-underline-offset:3px}.ssp-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3rem}.ssp-page p,.ssp-page li{line-height:1.75}.ssp-page ul,.ssp-page ol{padding-left:1.25rem}.ssp-finish-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem}.ssp-finish-grid article{border:1px solid #eadfd4;border-radius:12px;padding:1rem}.ssp-finish-grid h3{margin-top:0}.ssp-calculator{background:#fff;border:1px solid #ead7c3;border-radius:14px;padding:1.5rem;margin-top:1.5rem}.ssp-inputs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;margin:1.25rem 0}.ssp-inputs label{font-weight:700}.ssp-inputs input,.ssp-inputs select{display:block;width:100%;margin-top:.35rem;padding:.7rem;border:1px solid #cbd5e1;border-radius:7px;background:#fff}.ssp-result{padding:1rem;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:8px}.ssp-error{padding:1rem;background:#fff1f2;border:1px solid #fecdd3;border-radius:8px;color:#9f1239}.ssp-note{font-size:.88rem;color:#596579}.ssp-faq{max-width:900px}.ssp-faq details{border:1px solid #eadfd4;border-radius:10px;padding:1rem 1.2rem;margin:.75rem 0;background:#fff}.ssp-faq summary{font-weight:800;cursor:pointer;color:#111827}.ssp-cta{background:#c75b0a!important;color:#fff;text-align:center}.ssp-cta h2{color:#fff}.ssp-center{justify-content:center}.ssp-white{border-color:#fff;color:#fff}.ssp-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.75rem}.ssp-links a{border:1px solid #eadfd4;border-radius:8px;padding:1rem}.ssp-office{margin-top:2rem;padding:1rem;background:#fff8f0;border-left:4px solid #e8821a}@media(max-width:900px){.ssp-hero-grid,.ssp-two{grid-template-columns:1fr}.ssp-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.ssp-finish-grid,.ssp-links{grid-template-columns:repeat(2,minmax(0,1fr))}.ssp-hero-grid img{max-width:560px}.ssp-inputs{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.ssp-page section{padding:3rem 1rem}.ssp-cards,.ssp-finish-grid,.ssp-links,.ssp-inputs{grid-template-columns:1fr}.ssp-actions{flex-direction:column}.ssp-button{width:100%}.ssp-page h1{font-size:2.15rem}}
    `}</style>
  </>;
}
