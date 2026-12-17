import { Title, Meta, Link } from "@solidjs/meta";
import { For, createMemo, createSignal } from "solid-js";
import { PageLayout } from "../components/Layout";
import { calculateFlatBarWeight } from "../lib/flat-bar-weight";

const canonical = "https://www.creativemetalind.com/ms-flat-bar-supplier-india";

const FORMS = [
  { title: "Hot-rolled flat bar", body: "A rolled rectangular long product. State width, thickness, length, grade, edge condition and surface requirements rather than relying on the general trade name." },
  { title: "MS patti", body: "MS patti is a common trade term for mild-steel flat bar. The enquiry still needs dimensions, material specification and quantity." },
  { title: "Cut flat or plate strip", body: "A strip cut from plate may have sheared, sawn or thermally cut edges and is not automatically equivalent to a rolled flat bar. Identify the required product form and edge condition." },
  { title: "Bright or cold-finished flat", body: "Cold-finished or bright flats may have different dimensional, surface and material requirements. Confirm the governing specification instead of treating them as hot-rolled IS 2062 flats." },
];

const FAQS = [
  { q: "What information identifies an MS flat bar?", a: "State product form, width, thickness, length, material grade, governing specification, quantity, edge and surface condition, processing, documentation and delivery destination." },
  { q: "Is MS patti different from MS flat bar?", a: "MS patti is commonly used as a trade term for a mild-steel flat bar. Because trade language can be ambiguous, the purchase order should still define width, thickness, length, grade and product form." },
  { q: "Is SAE 1018 or SAE 1020 the same as IS 2062 E250?", a: "No automatic equivalence should be assumed. SAE 1018 and SAE 1020 belong to a different designation system and are not automatically equivalent to an IS 2062 grade. Use the material specification required by the drawing and verify any proposed substitution." },
  { q: "Does the calculator provide certified actual weight?", a: "No. It estimates ideal rectangular weight from nominal dimensions and 7,850 kg/m³ density. Rolling tolerances, edge shape, surface condition and actual dimensions can change mass. Confirm the quotation's theoretical or actual billing basis." },
  { q: "How is MS flat bar price per kg determined?", a: "Pricing depends on product form, dimensions, grade, length, quantity, source, surface and edge requirements, processing, documentation, packing, freight and current commercial terms. Request a dated quotation." },
  { q: "Can material documents or inspection be requested?", a: "List certificate, traceability, dimensional inspection and source clauses in the enquiry. Their applicability and availability must be confirmed for the offered material and order." },
];

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: "MS Flat Bar Supplier in India", description: "Procurement guidance for mild-steel flat bar enquiries in India.", isPartOf: { "@id": "https://www.creativemetalind.com/#website" }, about: { "@id": "https://www.creativemetalind.com/#organization" }, breadcrumb: { "@id": `${canonical}#breadcrumb` }, primaryImageOfPage: "https://www.creativemetalind.com/img-orig/ms-flat-bar.webp" },
    { "@type": "BreadcrumbList", "@id": `${canonical}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.creativemetalind.com" },
      { "@type": "ListItem", position: 2, name: "MS Flat Bar Supplier in India", item: canonical },
    ] },
    { "@type": "FAQPage", "@id": `${canonical}#faq`, mainEntity: FAQS.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) },
  ],
});

function FlatBarCalculator() {
  const [width, setWidth] = createSignal(50);
  const [thickness, setThickness] = createSignal(6);
  const [length, setLength] = createSignal(6);
  const [quantity, setQuantity] = createSignal(10);
  const [rate, setRate] = createSignal("");
  const result = createMemo(() => calculateFlatBarWeight(width(), thickness(), length(), quantity(), rate().trim() === "" ? undefined : Number(rate())));

  return <div class="flat-calculator" aria-labelledby="flat-calculator-heading">
    <h3 id="flat-calculator-heading">Approximate MS Flat Bar Weight</h3>
    <p class="flat-muted">This ideal rectangular calculation uses nominal steel density of 7,850 kg/m³. Enter a quoted rate only if you want a material-cost estimate.</p>
    <div class="flat-inputs">
      <label>Width (mm)<input type="number" min="0.01" step="0.01" value={width()} onInput={(event) => setWidth(event.currentTarget.valueAsNumber)} /></label>
      <label>Thickness (mm)<input type="number" min="0.01" step="0.01" value={thickness()} onInput={(event) => setThickness(event.currentTarget.valueAsNumber)} /></label>
      <label>Length per bar (m)<input type="number" min="0.01" step="0.01" value={length()} onInput={(event) => setLength(event.currentTarget.valueAsNumber)} /></label>
      <label>Quantity<input type="number" min="1" step="1" value={quantity()} onInput={(event) => setQuantity(event.currentTarget.valueAsNumber)} /></label>
      <label>Optional rate (₹/kg)<input type="number" min="0" step="0.01" inputmode="decimal" value={rate()} placeholder="Enter quoted rate" onInput={(event) => setRate(event.currentTarget.value)} /></label>
    </div>
    {result() ? <div class="flat-result" role="status" aria-live="polite">Cross-sectional area: <strong>{result()!.area.toFixed(2)} mm²</strong><br />Weight per metre: <strong>{result()!.weightPerMetre.toFixed(3)} kg/m</strong><br />Weight per bar: <strong>{result()!.weightPerBar.toFixed(2)} kg</strong><br />Total theoretical weight: <strong>{result()!.totalWeight.toFixed(2)} kg</strong>{result()!.estimatedCost !== undefined && <><br />Estimated material cost from your user-entered rate: <strong>₹{result()!.estimatedCost!.toFixed(2)}</strong></>}</div> : <div class="flat-error" role="alert">Enter finite positive dimensions and a whole-number quantity. An optional rate cannot be negative.</div>}
    <p class="flat-note"><strong>Formula:</strong> area = width × thickness; kg/m = width × thickness × 0.00785; weight per bar = kg/m × length. This approximate result assumes ideal rectangular geometry. Manufacturing tolerances, actual cross-section, edge condition and billing terms can change supplied mass.</p>
  </div>;
}

export default function MSFlatBarSupplierIndia() {
  return <>
    <Title>MS Flat Bar Supplier in India | Mild Steel Flats | CMI</Title>
    <Meta name="description" content="Creative Metal Industries supplies mild steel flat bars in India. Enquire for IS 2062 grades, widths, thicknesses, lengths and pricing." />
    <Meta name="robots" content="index, follow, max-image-preview:large" />
    <Link rel="canonical" href={canonical} />
    <Meta property="og:type" content="website" />
    <Meta property="og:title" content="MS Flat Bar Supplier in India | Mild Steel Flats | CMI" />
    <Meta property="og:description" content="Send MS flat or patti requirements with product form, dimensions, grade, quantity, documents and destination." />
    <Meta property="og:url" content={canonical} />

    <Meta name="twitter:card" content="summary_large_image" />
    <Meta name="twitter:title" content="MS Flat Bar Supplier in India | CMI" />
    <Meta name="twitter:description" content="Specification-led mild steel flat bar enquiries for Indian buyers." />
    <script type="application/ld+json" innerHTML={structuredData} />

    <PageLayout active="Products" currentPath="/ms-flat-bar-supplier-india" breadcrumb={[{ label: "Home", href: "/" }, { label: "MS Flat Bar Supplier in India" }]}>
      <article class="flat-page">
        <section class="flat-hero"><div class="flat-wrap flat-hero-grid"><div><p class="flat-eyebrow">India · mild steel flats · specification-led</p><h1>MS Flat Bar Supplier in India</h1><p class="flat-lead">Creative Metal Industries handles national enquiries for mild-steel flat bars and MS patti. Send the product form, width, thickness, length, material grade, governing material specification, quantity, surface and edge requirements, processing, documentation and delivery destination for an order-specific quotation.</p><div class="flat-actions"><a class="flat-button flat-primary" href="/#contact">Request an MS Flat Quotation</a><a class="flat-button" href="tel:+919998280619">Call +91 99982 80619</a><a class="flat-button" href="https://wa.me/919998280619?text=Hello%2C%20I%20need%20an%20MS%20flat%20bar%20quotation.%20Form%3A%20%0AWidth%3A%20%0AThickness%3A%20%0ALength%3A%20%0AGrade%3A%20%0AQuantity%3A%20%0ADocuments%3A%20%0ADelivery%3A%20" target="_blank" rel="noopener noreferrer">WhatsApp RFQ</a></div></div><img src="/img-orig/ms-flat-bar.webp" width="500" height="371" alt="Stacked mild steel flat bars for a procurement enquiry" fetchpriority="high" decoding="async" /></div></section>

        <section><div class="flat-wrap flat-two"><div><h2>What Is a Mild Steel Flat Bar?</h2><p>A mild-steel flat bar is a long rectangular steel product described primarily by width × thickness, followed by length. “MS patti” is a common trade term, but it is not a complete technical specification.</p><p>Width, thickness and length are nominal ordering dimensions. Actual dimensions, straightness, edge condition and surface condition may vary within the applicable manufacturing and purchase tolerances.</p></div><figure class="flat-diagram"><div role="img" aria-label="Rectangular flat bar concept diagram showing width, thickness and length"><span class="flat-top">Width</span><span class="flat-side">Thickness</span><span class="flat-long">Length</span></div><figcaption>Concept diagram only—not to scale. State dimensions and tolerances in the purchase enquiry.</figcaption></figure></div></section>

        <section class="flat-alt"><div class="flat-wrap"><h2>MS Flat Bar Types and Product Forms</h2><p class="flat-muted">These categories help define an enquiry; they do not represent live stock or guaranteed processing.</p><div class="flat-cards"><For each={FORMS}>{(form) => <article><h3>{form.title}</h3><p>{form.body}</p></article>}</For></div></div></section>

        <section><div class="flat-wrap flat-two"><div><h2>Flat Bar Dimensions and Specifications</h2><p>Describe the section as width × thickness in millimetres, then state length in metres or millimetres. Also identify dimensional tolerance, straightness, end condition, edge condition and surface condition where they affect fabrication or acceptance.</p><p>Cross-sectional area for an ideal rectangle is width × thickness. A nominal size does not prove actual measured dimensions, mass, stock availability or structural performance.</p></div><div><h2>Material Grades and Applicable Standards</h2><p><strong>IS 2062</strong> provides material requirements for applicable hot-rolled structural steel products and grades. It should not be treated as a complete statement of dimensions, tolerances, edge condition or product availability.</p><p><strong>SAE 1018 and SAE 1020 belong to a different designation system</strong> and are not automatically equivalent to an IS 2062 grade. Do not substitute grade systems without review of chemistry, mechanical requirements, delivery condition and the governing design or purchase specification.</p></div></div></section>

        <section class="flat-alt"><div class="flat-wrap"><h2>MS Flat Bar Weight Calculator</h2><p class="flat-muted">Use this theoretical result for early quantity planning. It does not establish structural suitability or certified billing weight.</p><FlatBarCalculator /></div></section>

        <section><div class="flat-wrap flat-two"><div><h2>MS Flat Bar Size and Weight Reference</h2><p>The <a href="/products">MS flat reference table on the products page</a> uses width × thickness and values rounded from ideal rectangular geometry at 7,850 kg/m³. It is a theoretical estimating aid, not an inventory list or certified manufacturer mass table.</p><p>Confirm offered dimensions, tolerances, nominal or actual billing basis and source documentation before purchase. The separate ISMB table is unrelated to flat-bar calculations and is not promoted here as an authoritative beam reference.</p></div><div><h2>Hot Rolled vs Other Flat Bar Product Forms</h2><p>Hot-rolled flat bar normally has rolled edges and a mill surface. Plate strip may be cut from flat plate and can have sheared, sawn or thermally cut edges. Bright or cold-finished flat may have different tolerances, surface and material specifications.</p><p>These forms are not automatically interchangeable. State the required route, edge condition, surface condition and dimensional acceptance criteria.</p></div></div></section>

        <section class="flat-alt"><div class="flat-wrap flat-two"><div><h2>Industrial and Fabrication Applications</h2><p>Flat bars may be specified for brackets, cleats, frames, supports, clamps, gates, grills, machinery components and general fabrication. These examples do not guarantee structural suitability, weldability, bendability, corrosion performance or mechanical properties.</p><p>The responsible designer or fabricator must select the product form, grade, dimensions, connections, coating and fabrication procedure for the actual application.</p></div><div><h2>MS Flat Bar Price Factors</h2><ul><li>Rolled flat, plate strip, bright flat or another product form</li><li>Width, thickness, length and dimensional tolerance</li><li>Material grade and governing specification</li><li>Quantity, source and billing-weight basis</li><li>Edge, surface and processing requirements</li><li>Documentation, packing, freight and delivery destination</li></ul><p>No current MS flat bar price per kg is published. Request a dated quotation or enter only a supplier-quoted rate in the calculator.</p></div></div></section>

        <section><div class="flat-wrap flat-two"><div><h2>Material Documentation and Quality Requirements</h2><p>State material test certificate, grade, heat or lot traceability, dimensional inspection, source and identification requirements in the enquiry. Documentation and inspection are not universal and must be confirmed for the offered material and order.</p><p>Do not apply pipe-specific pressure tests or corrosion-service certificates to flat bars unless an independently applicable project specification expressly requires them.</p></div><div><h2>How to Order MS Flat Bars</h2><ol><li>Identify rolled flat, MS patti, cut plate strip or another product form.</li><li>State width, thickness and required length.</li><li>State material grade and governing material specification.</li><li>Provide quantity and theoretical or actual billing preference.</li><li>Define surface, edge and processing requirements.</li><li>List documentation and inspection requirements.</li><li>Provide delivery destination and required commercial timing.</li></ol></div></div></section>

        <section class="flat-alt"><div class="flat-wrap flat-faq"><h2>Frequently Asked Questions</h2><For each={FAQS}>{(faq) => <details><summary>{faq.q}</summary><p>{faq.a}</p></details>}</For></div></section>

        <section class="flat-cta"><div class="flat-wrap"><h2>Request a Quotation</h2><p>Send product form, width, thickness, length, grade, governing specification, quantity, surface, processing, documentation and delivery destination.</p><div class="flat-actions flat-center"><a class="flat-button flat-white" href="/#contact">Use Enquiry Form</a><a class="flat-button flat-white" href="tel:+919998280619">Call +91 99982 80619</a><a class="flat-button flat-white" href="mailto:creativemetalind@gmail.com">Email Requirement</a></div></div></section>

        <section><div class="flat-wrap"><h2>Related Structural Steel Pages</h2><div class="flat-links"><a href="/ms-angle-channel-supplier-vadodara">MS angle and channel supplier in Vadodara</a><a href="/ms-beam-ismb-supplier-india">MS beam and ISMB supplier in India</a><a href="/ms-channel-ismc-supplier-india">ISMC channel supplier in India</a><a href="/ms-plate-supplier-india">MS plate supplier in India</a><a href="/products">Structural steel reference charts</a></div></div></section>
      </article>
    </PageLayout>

    <style>{`
      .flat-page{background:#fff;color:#374151}.flat-page section{padding:4.5rem 1.5rem}.flat-wrap{max-width:1100px;margin:0 auto}.flat-alt{background:#fff8f0}.flat-hero{background:linear-gradient(135deg,#fff8f0,#fff);padding-top:5rem!important}.flat-hero-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(280px,.65fr);gap:3rem;align-items:center}.flat-hero img{width:100%;aspect-ratio:500/371;object-fit:cover;border-radius:14px}.flat-eyebrow{text-transform:uppercase;letter-spacing:.08em;color:#b45309;font-weight:800;font-size:.78rem}.flat-page h1{font-size:clamp(2.1rem,5vw,3.5rem);margin:.75rem 0 1rem;color:#111827}.flat-page h2{font-size:clamp(1.55rem,3vw,2.15rem);margin:0 0 1rem;color:#111827}.flat-page h3{color:#111827}.flat-lead{font-size:1.08rem;line-height:1.8}.flat-muted{color:#596579}.flat-actions{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.5rem}.flat-button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:.75rem 1.15rem;border:1px solid #e8821a;border-radius:8px;color:#b94f09;font-weight:800}.flat-primary{background:#e8821a;color:#fff}.flat-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3rem;align-items:center}.flat-page p,.flat-page li{line-height:1.75}.flat-page ul,.flat-page ol{padding-left:1.25rem}.flat-page section a:not(.flat-button){color:#b45309;font-weight:700;text-decoration:underline;text-underline-offset:3px}.flat-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;margin-top:1.5rem}.flat-cards article{border:1px solid #eadfd4;border-radius:12px;padding:1rem;background:#fff}.flat-cards p{font-size:.9rem}.flat-diagram{margin:0}.flat-diagram>div{position:relative;width:min(360px,85%);height:115px;margin:3rem auto;background:linear-gradient(160deg,#4b5563,#9ca3af);border-radius:4px;transform:skewY(-5deg);box-shadow:14px 14px 0 #d1d5db}.flat-diagram span{position:absolute;font-weight:800;color:#111827;transform:skewY(5deg)}.flat-top{top:-38px;left:42%}.flat-diagram .flat-side{right:0;top:42%;background:#fff;padding:0 .3rem;border-radius:2px}.flat-long{bottom:-45px;left:42%}.flat-diagram figcaption{text-align:center;font-size:.85rem;color:#596579}.flat-calculator{background:#fff;border:1px solid #ead7c3;border-radius:14px;padding:1.5rem;margin-top:1.5rem}.flat-inputs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1rem;margin:1.25rem 0}.flat-inputs label{font-weight:700}.flat-inputs input{display:block;width:100%;margin-top:.35rem;padding:.7rem;border:1px solid #cbd5e1;border-radius:7px}.flat-result{padding:1rem;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:8px}.flat-error{padding:1rem;background:#fff1f2;border:1px solid #fecdd3;border-radius:8px;color:#9f1239}.flat-note{font-size:.88rem;color:#596579}.flat-faq{max-width:900px}.flat-faq details{border:1px solid #eadfd4;border-radius:10px;padding:1rem 1.2rem;margin:.75rem 0;background:#fff}.flat-faq summary{font-weight:800;cursor:pointer;color:#111827}.flat-cta{background:#c75b0a!important;color:#fff;text-align:center}.flat-cta h2{color:#fff}.flat-center{justify-content:center}.flat-white{border-color:#fff;color:#fff}.flat-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.75rem}.flat-links a{border:1px solid #eadfd4;border-radius:8px;padding:1rem}@media(max-width:900px){.flat-hero-grid,.flat-two{grid-template-columns:1fr}.flat-hero-grid img{max-width:500px}.flat-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.flat-inputs{grid-template-columns:repeat(2,minmax(0,1fr))}.flat-links{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.flat-page section{padding:3rem 1rem}.flat-cards,.flat-inputs,.flat-links{grid-template-columns:1fr}.flat-actions{flex-direction:column}.flat-button{width:100%}.flat-page h1{font-size:2.15rem}}
    `}</style>
  </>;
}
