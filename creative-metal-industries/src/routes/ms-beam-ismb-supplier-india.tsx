import { Title, Meta, Link } from "@solidjs/meta";
import { For, createMemo, createSignal } from "solid-js";
import { PageLayout } from "../components/Layout";
import { calculateBeamWeight } from "../lib/beam-weight";

const canonical = "https://www.creativemetalind.com/ms-beam-ismb-supplier-india";

const BEAM_TYPES = [
  { title: "ISMB", body: "Indian Standard Medium Weight Beam is a specific rolled-section series. State the complete designation shown on the drawing; do not use “I-beam” as a substitute for an exact section." },
  { title: "ISLB", body: "Indian Standard Light Weight Beam is a distinct series. Confirm whether this exact designation is required and whether it can be quoted for the order." },
  { title: "ISWB", body: "Indian Standard Wide Flange Beam is not interchangeable with ISMB. Section properties and dimensions must match the structural documents." },
  { title: "ISHB", body: "Indian Standard Heavy Weight Beam is another distinct series. It should be identified by its complete section designation and material requirement." },
  { title: "Parallel flange sections", body: "Parallel-flange beams and columns follow their producer or applicable standard designations. They are not automatically equivalent to tapered-flange ISMB sections." },
];

const FAQS = [
  { q: "Is an ISMB number a material grade?", a: "No. ISMB 150, ISMB 200, ISMB 250 and ISMB 300 are section designations, not material grades. State the required IS 2062 grade and quality designation separately." },
  { q: "Where can I find an ISMB beam size or weight chart?", a: "Use the applicable IS 808 edition and an authorized producer catalogue for section dimensions and nominal mass. Repository reference charts may help prepare an enquiry, but procurement and billing values must be confirmed against the offered producer data and order documents." },
  { q: "Does the calculator identify the correct ISMB mass?", a: "No. The buyer enters nominal mass in kg/m from the drawing, applicable standard table or offered producer catalogue. The calculator multiplies that value by length and quantity; it does not derive exact mass from simplified geometry." },
  { q: "Does an ISMB designation determine beam load capacity?", a: "No. Section designation does not by itself establish structural load capacity. The responsible structural engineer must consider grade, span, restraint, loading, connections, stability, design code and service conditions." },
  { q: "How is MS beam pricing determined?", a: "Quotation depends on section series and designation, material grade, nominal unit mass, length, quantity, source, processing, documentation, freight and current commercial terms. Request a dated order-specific quotation." },
  { q: "Can MTC or inspection documents be requested?", a: "List the required certificate, heat or lot traceability, inspection and source clauses in the enquiry. Their applicability and availability must be confirmed for the offered material and order." },
];

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: "MS Beam & ISMB Supplier in India", description: "Procurement guidance for mild-steel beams and ISMB section enquiries in India.", isPartOf: { "@id": "https://www.creativemetalind.com/#website" }, about: { "@id": "https://www.creativemetalind.com/#organization" }, breadcrumb: { "@id": `${canonical}#breadcrumb` }, primaryImageOfPage: "https://www.creativemetalind.com/img-orig/ms_beam.webp" },
    { "@type": "BreadcrumbList", "@id": `${canonical}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.creativemetalind.com" },
      { "@type": "ListItem", position: 2, name: "MS Beam & ISMB Supplier in India", item: canonical },
    ] },
    { "@type": "FAQPage", "@id": `${canonical}#faq`, mainEntity: FAQS.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) },
  ],
});

function BeamWeightCalculator() {
  const [mass, setMass] = createSignal(25);
  const [length, setLength] = createSignal(6);
  const [quantity, setQuantity] = createSignal(10);
  const [rate, setRate] = createSignal("");
  const result = createMemo(() => calculateBeamWeight(mass(), length(), quantity(), rate().trim() === "" ? undefined : Number(rate())));

  return <div class="beam-calculator" aria-labelledby="beam-calculator-heading">
    <h3 id="beam-calculator-heading">Nominal-Mass Beam Weight Calculator</h3>
    <p class="beam-muted">Enter nominal section mass from the applicable standard table, drawing or offered producer catalogue. This is not a rolled-section geometry calculator.</p>
    <div class="beam-inputs">
      <label>Nominal mass (kg/m)<input type="number" min="0.01" step="0.01" value={mass()} onInput={(event) => setMass(event.currentTarget.valueAsNumber)} /></label>
      <label>Length per beam (m)<input type="number" min="0.01" step="0.01" value={length()} onInput={(event) => setLength(event.currentTarget.valueAsNumber)} /></label>
      <label>Quantity<input type="number" min="1" step="1" value={quantity()} onInput={(event) => setQuantity(event.currentTarget.valueAsNumber)} /></label>
      <label>Optional rate (₹/kg)<input type="number" min="0" step="0.01" inputmode="decimal" value={rate()} placeholder="Enter quoted rate" onInput={(event) => setRate(event.currentTarget.value)} /></label>
    </div>
    {result() ? <div class="beam-result" role="status" aria-live="polite">Weight per beam: <strong>{result()!.weightPerBeam.toFixed(2)} kg</strong><br />Total nominal weight: <strong>{result()!.totalWeight.toFixed(2)} kg</strong>{result()!.estimatedCost !== undefined && <><br />Estimated material cost from your user-entered rate: <strong>₹{result()!.estimatedCost!.toFixed(2)}</strong></>}</div> : <div class="beam-error" role="alert">Enter finite positive mass and length values and a whole-number quantity. An optional rate cannot be negative.</div>}
    <p class="beam-note"><strong>Formula:</strong> weight per beam = nominal mass in kg/m × length in m; total weight = weight per beam × quantity. Nominal section mass is a reference value. Actual supplied or billing weight may follow producer tolerances, weighment and agreed commercial terms.</p>
  </div>;
}

function BeamDiagram() {
  return <figure class="beam-diagram"><div class="beam-shape" role="img" aria-label="Simplified I-section diagram identifying flanges, web, overall depth and flange width"><span class="beam-top">Flange</span><span class="beam-web-label">Web</span><span class="beam-bottom">Flange</span><span class="beam-depth">Overall depth</span><span class="beam-width">Flange width</span></div><figcaption>Concept diagram only—not to scale. Web thickness, flange thickness, root radii and taper require the applicable section table.</figcaption></figure>;
}

export default function MSBeamIsmbSupplierIndia() {
  return <>
    <Title>MS Beam &amp; ISMB Supplier in India | CMI</Title>
    <Meta name="description" content="Creative Metal Industries supplies MS beams and ISMB sections in India. Enquire for beam sizes, material grades, section weights and pricing." />
    <Meta name="robots" content="index, follow, max-image-preview:large" />
    <Link rel="canonical" href={canonical} />
    <Meta property="og:type" content="website" />
    <Meta property="og:title" content="MS Beam & ISMB Supplier in India | CMI" />
    <Meta property="og:description" content="Send beam designation, grade, length, quantity, nominal mass and delivery requirements for an order-specific quotation." />
    <Meta property="og:url" content={canonical} />

    <Meta name="twitter:card" content="summary_large_image" />
    <Meta name="twitter:title" content="MS Beam & ISMB Supplier in India | CMI" />
    <Meta name="twitter:description" content="Specification-led structural steel beam enquiries for Indian buyers." />
    <script type="application/ld+json" innerHTML={structuredData} />

    <PageLayout active="Products" currentPath="/ms-beam-ismb-supplier-india" breadcrumb={[{ label: "Home", href: "/" }, { label: "MS Beam & ISMB Supplier in India" }]}>
      <article class="beam-page">
        <section class="beam-hero"><div class="beam-wrap beam-hero-grid"><div><p class="beam-eyebrow">India · structural steel beams · specification-led</p><h1>MS Beam &amp; ISMB Supplier in India</h1><p class="beam-lead">Creative Metal Industries handles mild-steel I-beam and ISMB enquiries for Indian projects. Send the exact section designation, material grade, governing specification, length, quantity, nominal unit mass, documentation, processing and delivery destination for an order-specific quotation.</p><div class="beam-actions"><a class="beam-button beam-primary" href="/#contact">Request an ISMB Quotation</a><a class="beam-button" href="tel:+919998280619">Call +91 99982 80619</a><a class="beam-button" href="https://wa.me/919998280619?text=Hello%2C%20I%20need%20an%20MS%20beam%20quotation.%20Section%3A%20%0AGrade%3A%20%0ALength%3A%20%0AQuantity%3A%20%0ANominal%20mass%3A%20%0ADocuments%3A%20%0ADelivery%3A%20" target="_blank" rel="noopener noreferrer">WhatsApp RFQ</a></div></div><img src="/img-orig/ms_beam.webp" width="500" height="320" alt="Stacked rolled steel I-sections for a beam enquiry" fetchpriority="high" decoding="async" /></div></section>

        <section><div class="beam-wrap beam-two"><div><h2>What Is an ISMB Steel Beam?</h2><p>ISMB identifies the Indian Standard Medium Weight Beam section series. A complete designation identifies a section from that series; it does not state the material grade. ISMB 150, ISMB 200, ISMB 250 and ISMB 300 are section designations, not material grades.</p><p>Every I-shaped or H-shaped rolled member is not an ISMB. Confirm the exact series and designation from the structural drawing or bill of quantities.</p></div><BeamDiagram /></div></section>

        <section class="beam-alt"><div class="beam-wrap"><h2>Structural Steel Beam Types</h2><p class="beam-muted">These are procurement categories, not a claim that every series or designation is available. CMI must confirm the offered scope for each enquiry.</p><div class="beam-cards"><For each={BEAM_TYPES}>{(type) => <article><h3>{type.title}</h3><p>{type.body}</p></article>}</For></div></div></section>

        <section><div class="beam-wrap beam-two"><div><h2>ISMB Beam Sizes and Section Designations</h2><p>Use the complete designation exactly as shown on the engineering documents. The designation is associated with section geometry and properties in the applicable dimensional reference; it is not a substitute for grade, length or quantity.</p><p>For enquiries mentioning ISMB 150, 200, 250 or 300, also state the required IS 2062 grade and quality designation, applicable editions, length and producer restrictions. Availability must be confirmed in the quotation.</p></div><div><h2>Beam Material Grades and Applicable Standards</h2><p><strong>IS 2062</strong> provides material requirements for applicable hot-rolled structural steel grades and qualities. <strong>IS 808</strong> provides dimensions and section properties for applicable hot-rolled beams, columns, channels and angles.</p><p>Material grade and section designation are independent purchasing fields. State the required editions and project-specific clauses; a standard number alone does not certify a particular supply.</p></div></div></section>

        <section class="beam-alt"><div class="beam-wrap"><h2>ISMB Beam Dimensions and Weight References</h2><p>A complete section reference may include <strong>overall depth</strong>, <strong>flange width</strong>, <strong>web thickness</strong>, <strong>flange thickness</strong>, root radius, flange slope and <strong>nominal section mass</strong>. Use the applicable IS 808 edition or authorized producer catalogue as the procurement source.</p><p>The repository’s <a href="/products">structural reference charts</a> can help prepare an enquiry, but values must be checked against the applicable published edition and offered producer data before purchase or billing. Conflicting public tables are not reproduced here.</p></div></section>

        <section><div class="beam-wrap"><h2>Steel Beam Weight Calculator</h2><p class="beam-muted">Use a verified nominal mass per metre supplied by your drawing, standard table or producer. The default numbers demonstrate the mathematics only and do not represent a particular ISMB size or current price.</p><BeamWeightCalculator /></div></section>

        <section class="beam-alt"><div class="beam-wrap beam-two"><div><h2>I-Beam vs H-Beam</h2><p>“I-beam” and “H-beam” are broad trade descriptions, not complete procurement specifications. ISMB, ISWB, ISHB and parallel-flange sections have different geometries and properties. Similar appearance does not make them interchangeable.</p><p>The responsible structural engineer must approve any substitution. Section designation does not by itself establish structural load capacity; span, grade, restraint, loading, connections, stability and design code all matter.</p></div><div><h2>MS Beam Pricing Factors</h2><ul><li>Section series and exact designation</li><li>Material grade and quality designation</li><li>Nominal mass, required length and quantity</li><li>Producer or approved-source restrictions</li><li>Cutting, drilling or other processing requirements</li><li>Documentation, inspection, packing and freight</li></ul><p>No fabricated ISMB beam price per kg is published. Request a dated quotation or enter only a supplier-quoted rate in the calculator.</p></div></div></section>

        <section><div class="beam-wrap beam-two"><div><h2>Construction and Structural Fabrication Applications</h2><p>Structural beams may be specified for building frames, industrial sheds, platforms, mezzanines, equipment supports, bridges, gantries and general fabrication. The project engineer must determine the section, orientation, connections, corrosion protection and suitability for actual loads and service conditions.</p></div><div><h2>Material Documentation and Inspection</h2><p>State material test certificate, grade, heat or lot traceability, dimensions, identification, inspection and source requirements in the purchase enquiry. Documentation is not universal across every source and must be confirmed for the offered material and order.</p><p>Do not apply piping-specific testing or certification language to structural beams unless an independently applicable project specification expressly requires it.</p></div></div></section>

        <section class="beam-alt"><div class="beam-wrap"><h2>How to Order ISMB Beams</h2><ol class="beam-order"><li>Provide the complete beam section designation.</li><li>State material grade and governing specification.</li><li>State required length and quantity.</li><li>Provide nominal unit mass where relevant to the BOQ.</li><li>List cutting, drilling or other processing requirements.</li><li>List MTC, traceability and inspection requirements.</li><li>Provide delivery destination and requested commercial timing.</li></ol></div></section>

        <section><div class="beam-wrap beam-faq"><h2>Frequently Asked Questions</h2><For each={FAQS}>{(faq) => <details><summary>{faq.q}</summary><p>{faq.a}</p></details>}</For></div></section>

        <section class="beam-cta"><div class="beam-wrap"><h2>Request a Quotation</h2><p>Send section designation, material grade, governing specification, length, quantity, nominal unit mass, processing, documentation and delivery destination.</p><div class="beam-actions beam-center"><a class="beam-button beam-white" href="/#contact">Use Enquiry Form</a><a class="beam-button beam-white" href="tel:+919998280619">Call +91 99982 80619</a><a class="beam-button beam-white" href="mailto:creativemetalind@gmail.com">Email BOQ</a></div></div></section>

        <section><div class="beam-wrap"><h2>Related Structural Steel Pages</h2><div class="beam-links"><a href="/ms-angle-channel-supplier-vadodara">MS angle and channel supplier in Vadodara</a><a href="/ms-channel-ismc-supplier-india">ISMC channel supplier in India</a><a href="/ms-flat-bar-supplier-india">MS flat bar supplier in India</a><a href="/ms-plate-supplier-india">MS plate supplier in India</a><a href="/products">Structural steel reference charts</a></div></div></section>
      </article>
    </PageLayout>

    <style>{`
      .beam-page{background:#fff;color:#374151}.beam-page section{padding:4.5rem 1.5rem}.beam-wrap{max-width:1100px;margin:0 auto}.beam-alt{background:#fff8f0}.beam-hero{background:linear-gradient(135deg,#fff8f0,#fff);padding-top:5rem!important}.beam-hero-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(280px,.65fr);gap:3rem;align-items:center}.beam-hero img{width:100%;aspect-ratio:25/16;object-fit:cover;border-radius:14px}.beam-eyebrow{text-transform:uppercase;letter-spacing:.08em;color:#b45309;font-weight:800;font-size:.78rem}.beam-page h1{font-size:clamp(2.1rem,5vw,3.5rem);margin:.75rem 0 1rem;color:#111827}.beam-page h2{font-size:clamp(1.55rem,3vw,2.15rem);margin:0 0 1rem;color:#111827}.beam-page h3{color:#111827}.beam-lead{font-size:1.08rem;line-height:1.8}.beam-muted{color:#596579}.beam-actions{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.5rem}.beam-button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:.75rem 1.15rem;border:1px solid #e8821a;border-radius:8px;color:#b94f09;font-weight:800}.beam-primary{background:#e8821a;color:#fff}.beam-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3rem;align-items:center}.beam-page p,.beam-page li{line-height:1.75}.beam-page ul,.beam-page ol{padding-left:1.25rem}.beam-page section a:not(.beam-button){color:#b45309;font-weight:700;text-decoration:underline;text-underline-offset:3px}.beam-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1rem;margin-top:1.5rem}.beam-cards article{border:1px solid #eadfd4;border-radius:12px;padding:1rem;background:#fff}.beam-cards p{font-size:.9rem}.beam-diagram{margin:0}.beam-shape{position:relative;width:min(300px,80%);height:260px;margin:2rem auto;background:linear-gradient(to bottom,#4b5563 0 16%,transparent 16% 84%,#4b5563 84%);border-left:44px solid transparent;border-right:44px solid transparent}.beam-shape:before{content:"";position:absolute;left:calc(50% - 17px);top:16%;width:34px;height:68%;background:#6b7280}.beam-shape span{position:absolute;font-weight:800;color:#111827}.beam-top{top:-28px;left:42%}.beam-bottom{bottom:-28px;left:42%}.beam-web-label{top:46%;left:56%}.beam-depth{left:-115px;top:46%;transform:rotate(-90deg)}.beam-width{top:-52px;left:30%}.beam-diagram figcaption{text-align:center;font-size:.85rem;color:#596579}.beam-calculator{border:1px solid #ead7c3;border-radius:14px;padding:1.5rem;margin-top:1.5rem}.beam-inputs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;margin:1.25rem 0}.beam-inputs label{font-weight:700}.beam-inputs input{display:block;width:100%;margin-top:.35rem;padding:.7rem;border:1px solid #cbd5e1;border-radius:7px}.beam-result{padding:1rem;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:8px}.beam-error{padding:1rem;background:#fff1f2;border:1px solid #fecdd3;border-radius:8px;color:#9f1239}.beam-note{font-size:.88rem;color:#596579}.beam-order{columns:2;column-gap:3rem}.beam-faq{max-width:900px}.beam-faq details{border:1px solid #eadfd4;border-radius:10px;padding:1rem 1.2rem;margin:.75rem 0}.beam-faq summary{font-weight:800;cursor:pointer;color:#111827}.beam-cta{background:#c75b0a!important;color:#fff;text-align:center}.beam-cta h2{color:#fff}.beam-center{justify-content:center}.beam-white{border-color:#fff;color:#fff}.beam-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.75rem}.beam-links a{border:1px solid #eadfd4;border-radius:8px;padding:1rem}@media(max-width:900px){.beam-hero-grid,.beam-two{grid-template-columns:1fr}.beam-hero-grid img{max-width:560px}.beam-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.beam-inputs,.beam-links{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.beam-page section{padding:3rem 1rem}.beam-cards,.beam-inputs,.beam-links{grid-template-columns:1fr}.beam-order{columns:1}.beam-actions{flex-direction:column}.beam-button{width:100%}.beam-page h1{font-size:2.15rem}.beam-depth{left:-100px}}
    `}</style>
  </>;
}
