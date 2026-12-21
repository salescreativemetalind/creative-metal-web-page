import { Title, Meta, Link } from "@solidjs/meta";
import { For, createMemo, createSignal } from "solid-js";
import { PageLayout } from "../components/Layout";
import { calculateIdealAngleWeight } from "../lib/angle-weight";

const canonical = "https://www.creativemetalind.com/ms-angle-channel-supplier-vadodara";

const SECTIONS = [
  {
    title: "MS Equal Angles",
    image: "/products/items/ms-angle.jpg",
    alt: "Mild steel equal angle section",
    body: "Equal angles have legs of the same nominal dimension. State both leg size and thickness, together with grade, length and quantity.",
    href: "/products",
    link: "Review structural reference charts",
  },
  {
    title: "MS Unequal Angles",
    image: "/products/items/ms-angle.jpg",
    alt: "Mild steel unequal angle section for a structural enquiry",
    body: "Unequal angles have different nominal leg dimensions. Identify the long leg, short leg and thickness exactly as shown in the project documents.",
    href: "/#contact",
    link: "Send an unequal-angle enquiry",
  },
  {
    title: "ISMC Channels",
    image: "/products/items/ms-channel.jpg",
    alt: "Mild steel channel section",
    body: "An ISMC designation identifies a channel section, not a material grade. Include the complete section designation and the required material grade in the RFQ.",
    href: "/ms-channel-ismc-supplier-india",
    link: "Review the ISMC channel specialist page",
  },
  {
    title: "Related Structural Sections",
    image: "/products/items/ms-beam.jpg",
    alt: "Structural steel beam sections",
    body: "Separate pages cover ISMB beams, flat bars and plates so their product-specific requirements remain distinct from local angle and channel intent.",
    href: "/ms-beam-ismb-supplier-india",
    link: "Review structural beam requirements",
  },
];

const FAQS = [
  {
    q: "What information is needed for an MS angle quotation?",
    a: "State equal or unequal angle, both leg dimensions, thickness, material grade, applicable standard, length, quantity, documentation requirements and delivery location. Availability and offered nominal mass are confirmed in the quotation.",
  },
  {
    q: "What is the difference between an equal and unequal angle?",
    a: "An equal angle has two nominal legs of the same dimension. An unequal angle has one longer and one shorter leg. The project designer should select the section and orientation; the supplier should not infer structural suitability from geometry alone.",
  },
  {
    q: "Is ISMC a steel grade?",
    a: "No. ISMC is a channel section designation. The material grade is specified separately, commonly through the applicable IS 2062 grade and quality designation or another project requirement.",
  },
  {
    q: "Does the angle calculator give the certified section weight?",
    a: "No. It uses an idealized sharp-corner formula and steel density factor to estimate theoretical mass. Actual rolled sections include root and toe radii and permitted dimensional variation. Use the applicable standard table, manufacturer data and order documents for procurement.",
  },
  {
    q: "How is MS angle or channel pricing determined?",
    a: "Pricing depends on section type, designation, dimensions, material grade, length, quantity, source, documentation, processing and delivery requirements, as well as the current commercial basis. Request an order-specific quotation rather than relying on an old per-kilogram web price.",
  },
  {
    q: "Can material test certificates or specific sources be requested?",
    a: "List the required certificate, traceability, inspection and source clauses in the enquiry. Their applicability and availability must be confirmed for the offered material and order; this page does not promise universal certification or mill authorization.",
  },
];

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: "MS Angle & Channel Supplier in Vadodara",
      description: "Local procurement guidance for mild-steel equal and unequal angles and ISMC channels in Vadodara.",
      isPartOf: { "@id": "https://www.creativemetalind.com/#website" },
      about: { "@id": "https://www.creativemetalind.com/#organization" },
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
      primaryImageOfPage: "https://www.creativemetalind.com/products/items/ms-angle.jpg",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.creativemetalind.com" },
        { "@type": "ListItem", position: 2, name: "MS Angle & Channel Supplier in Vadodara", item: canonical },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
});

function AngleWeightCalculator() {
  const [legA, setLegA] = createSignal(50);
  const [legB, setLegB] = createSignal(50);
  const [thickness, setThickness] = createSignal(6);

  const result = createMemo(() => calculateIdealAngleWeight(legA(), legB(), thickness()));

  return (
    <div class="mac-calculator" aria-labelledby="angle-calculator-heading">
      <h3 id="angle-calculator-heading">Approximate MS Angle Weight Calculator</h3>
      <p class="mac-muted">Enter nominal dimensions in millimetres. This formula models a sharp-corner angle of uniform thickness and must not be used for channels or beams.</p>
      <div class="mac-inputs">
        <label>First leg, a (mm)<input type="number" min="0.1" step="0.1" value={legA()} onInput={(event) => setLegA(event.currentTarget.valueAsNumber)} /></label>
        <label>Second leg, b (mm)<input type="number" min="0.1" step="0.1" value={legB()} onInput={(event) => setLegB(event.currentTarget.valueAsNumber)} /></label>
        <label>Thickness, t (mm)<input type="number" min="0.1" step="0.1" value={thickness()} onInput={(event) => setThickness(event.currentTarget.valueAsNumber)} /></label>
      </div>
      {result() ? (
        <div class="mac-result" role="status" aria-live="polite">
          Approximate area: <strong>{result()!.area.toFixed(2)} mm²</strong><br />
          Approximate theoretical weight: <strong>{result()!.weight.toFixed(3)} kg/m</strong>
        </div>
      ) : (
        <div class="mac-error" role="alert">Enter positive dimensions and keep thickness smaller than both leg dimensions.</div>
      )}
      <p class="mac-note"><strong>Formula:</strong> A = t × (a + b − t); W = A × 0.00785. Actual rolled angles have root and toe radii, rolling tolerances and manufacturer-specific nominal masses. Confirm procurement weight from the applicable IS 808 table, source data and order documents.</p>
    </div>
  );
}

export default function MSAngleChannelSupplierVadodara() {
  return (
    <>
      <Title>MS Angle &amp; Channel Supplier in Vadodara | CMI</Title>
      <Meta name="description" content="Creative Metal Industries supplies MS angles and ISMC channels in Vadodara. Enquire for section sizes, grades, weights, pricing and delivery." />
      <Meta name="robots" content="index, follow, max-image-preview:large" />
      <Link rel="canonical" href={canonical} />
      <Meta property="og:type" content="website" />
      <Meta property="og:title" content="MS Angle & Channel Supplier in Vadodara | CMI" />
      <Meta property="og:description" content="Send MS equal angle, unequal angle or ISMC channel requirements with section, grade, length, quantity and delivery details." />
      <Meta property="og:url" content={canonical} />
      <Meta name="twitter:title" content="MS Angle & Channel Supplier in Vadodara | CMI" />
      <Meta name="twitter:description" content="Specification-led MS angle and channel enquiries for buyers in Vadodara and Baroda." />
      <script type="application/ld+json" innerHTML={structuredData} />

      <PageLayout active="Products" currentPath="/ms-angle-channel-supplier-vadodara" breadcrumb={[{ label: "Home", href: "/" }, { label: "MS Angle & Channel Supplier in Vadodara" }]}>
        <article class="mac-page">
          <section class="mac-hero">
            <div class="mac-wrap mac-hero-grid">
              <div>
                <p class="mac-eyebrow">Vadodara · structural-steel enquiries · specification-led</p>
                <h1>MS Angle &amp; Channel Supplier in Vadodara</h1>
                <p class="mac-lead">Creative Metal Industries handles local enquiries for mild-steel equal angles, unequal angles and ISMC channels. Send the section designation or leg dimensions, material grade, specification, length, quantity, documents and delivery location for an order-specific quotation.</p>
                <div class="mac-actions">
                  <a class="mac-button mac-primary" href="/#contact">Request an MS Section Quotation</a>
                  <a class="mac-button" href="tel:+919998280619">Call +91 99982 80619</a>
                  <a class="mac-button" href="https://wa.me/919998280619?text=Hello%2C%20I%20need%20an%20MS%20angle%20or%20channel%20quotation.%20Section%3A%20%0AGrade%3A%20%0ADimensions%3A%20%0ALength%3A%20%0AQuantity%3A%20%0ADocuments%3A%20%0ADelivery%3A%20" target="_blank" rel="noopener noreferrer">WhatsApp RFQ</a>
                </div>
              </div>
              <img src="/products/items/ms-angle.jpg" width="800" height="600" alt="Mild steel angle section for a Vadodara quotation" fetchpriority="high" decoding="async" />
            </div>
          </section>

          <section><div class="mac-wrap">
            <h2>Mild Steel Sections We Supply</h2>
            <p class="mac-muted">These categories help buyers route an enquiry; they do not represent live stock or fixed dimensional availability.</p>
            <div class="mac-cards"><For each={SECTIONS}>{(section, index) => (
              <article class="mac-card">
                <img src={section.image} width="800" height="600" alt={section.alt} loading={index() === 0 ? "eager" : "lazy"} decoding="async" />
                <div><h3>{section.title}</h3><p>{section.body}</p><a href={section.href}>{section.link} →</a></div>
              </article>
            )}</For></div>
          </div></section>

          <section class="mac-alt"><div class="mac-wrap mac-two">
            <div><h2>MS Angle Sizes and Specifications</h2><p>Describe an angle as leg a × leg b × thickness, followed by length. For equal angles, a and b are the same nominal dimension; for unequal angles they differ. State whether dimensions and mass are to follow the applicable IS 808 section designation and edition.</p><p>Do not treat a website size example as inventory. The quotation should identify the offered dimensions, nominal mass, tolerances and source.</p></div>
            <div><h2>Equal Angle vs Unequal Angle</h2><p>An equal angle has two nominally equal legs. An unequal angle has a long and short leg, and orientation may matter in the design. Neither geometry proves load capacity or suitability: section selection, connections, unsupported length, loads and design code require review by the responsible structural engineer.</p></div>
          </div></section>

          <section><div class="mac-wrap mac-two">
            <div><h2>ISMC Channel Dimensions and Specifications</h2><p>ISMC is a channel section designation. A channel is described through its designation and associated depth, flange, web, radii and nominal mass in the applicable dimensional standard. It is not a steel grade. State the required ISMC designation, material grade, length and tolerances in the RFQ.</p><p>For national channel-specific requirements, use the <a href="/ms-channel-ismc-supplier-india">ISMC channel supplier page</a>.</p></div>
            <div><h2>Applicable Material Grades and Standards</h2><p><strong>IS 2062</strong> defines requirements for applicable hot-rolled structural steel material grades and qualities. <strong>IS 808</strong> provides dimensions and section properties for hot-rolled beams, columns, channels and angle sections. Grade and section designation are separate purchasing fields; confirm the current applicable editions and any project-specific clauses.</p></div>
          </div></section>

          <section class="mac-alt"><div class="mac-wrap">
            <h2>MS Angle Weight and Material Estimation</h2>
            <p class="mac-muted">Use theoretical weight for early quantity estimation only. Purchase quantities and commercial billing should use the agreed nominal or actual mass basis in the quotation.</p>
            <AngleWeightCalculator />
          </div></section>

          <section><div class="mac-wrap mac-two">
            <div><h2>MS Angle and Channel Price Factors</h2><ul><li>Equal angle, unequal angle or channel section</li><li>Leg dimensions, thickness or ISMC designation</li><li>Material grade and quality designation</li><li>Length, quantity and cutting requirements</li><li>Certificate, traceability and inspection scope</li><li>Delivery location, freight and commercial terms</li></ul><p>No fixed per-kilogram price is published because the offered basis must be confirmed for the order.</p></div>
            <div><h2>Construction and Industrial Fabrication Applications</h2><p>Angles and channels may be specified for frames, supports, platforms, racks, equipment bases, stairs, trusses and general fabrication. The project designer must determine section capacity, bracing, connections, corrosion protection and suitability for the actual loads and environment.</p></div>
          </div></section>

          <section class="mac-alt"><div class="mac-wrap mac-two">
            <div><h2>Ordering Structural Steel in Vadodara</h2><ol><li>Identify equal angle, unequal angle or ISMC channel.</li><li>Provide leg dimensions and thickness or the complete channel designation.</li><li>State material grade, standard and edition.</li><li>State length, quantity and any cutting requirement.</li><li>List MTC, traceability or inspection requirements.</li><li>Provide the delivery location and requested commercial timing.</li></ol></div>
            <div><h2>Material Documentation and Quality</h2><p>State any material test certificate, heat traceability, BIS marking, inspection or source requirement in the purchase enquiry. Certification and documentation are not universal across every source or order and must be confirmed before acceptance. Compare the quotation and documents with the project specification.</p><p>The verified public office is F-3, 1st Floor, Loha Bhavan, Lakkadpitha Road, Sultanpura, Vadodara 390001. Warehouse location, pickup, business hours and delivery arrangements should be confirmed directly rather than inferred from the office address.</p></div>
          </div></section>

          <section><div class="mac-wrap mac-faq"><h2>Frequently Asked Questions</h2><For each={FAQS}>{(faq) => <details><summary>{faq.q}</summary><p>{faq.a}</p></details>}</For></div></section>

          <section class="mac-cta"><div class="mac-wrap"><h2>Request an MS Angle or Channel Quotation</h2><p>Send the section type, leg dimensions or channel designation, thickness, grade, standard, length, quantity, documentation and delivery location.</p><div class="mac-actions mac-center"><a class="mac-button mac-white" href="/#contact">Use Enquiry Form</a><a class="mac-button mac-white" href="tel:+919998280619">Call +91 99982 80619</a><a class="mac-button mac-white" href="mailto:creativemetalind@gmail.com">Email Requirement</a></div></div></section>

          <section><div class="mac-wrap"><h2>Related Structural Steel Pages</h2><div class="mac-links"><a href="/ms-channel-ismc-supplier-india">ISMC channel supplier in India</a><a href="/ms-beam-ismb-supplier-india">ISMB beam supplier in India</a><a href="/ms-flat-bar-supplier-india">MS flat bar supplier in India</a><a href="/ms-plate-supplier-india">MS plate supplier in India</a><a href="/products">Structural section reference charts</a></div></div></section>
        </article>
      </PageLayout>

      <style>{`
        .mac-page{background:#fff;color:#374151}.mac-page section{padding:4.5rem 1.5rem}.mac-wrap{max-width:1100px;margin:0 auto}.mac-alt{background:#fff8f0}.mac-hero{background:linear-gradient(135deg,#fff8f0,#fff);padding-top:5rem!important}.mac-hero-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(280px,.65fr);gap:3rem;align-items:center}.mac-hero img,.mac-card img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px}.mac-eyebrow{text-transform:uppercase;letter-spacing:.08em;color:#b45309;font-weight:800;font-size:.78rem}.mac-page h1{font-size:clamp(2.1rem,5vw,3.5rem);margin:.75rem 0 1rem;color:#111827}.mac-page h2{font-size:clamp(1.55rem,3vw,2.15rem);margin:0 0 1rem;color:#111827}.mac-page h3{color:#111827}.mac-lead{font-size:1.08rem;line-height:1.8}.mac-muted{color:#596579}.mac-actions{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.5rem}.mac-button{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:.75rem 1.15rem;border:1px solid #e8821a;border-radius:8px;color:#b94f09;font-weight:800}.mac-primary{background:#b45309;color:#fff}.mac-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;margin-top:1.5rem}.mac-card{border:1px solid #eadfd4;border-radius:14px;overflow:hidden;background:#fff}.mac-card div{padding:1.15rem}.mac-card p{font-size:.9rem;line-height:1.65}.mac-card a,.mac-page section a:not(.mac-button){color:#b45309;font-weight:700;text-decoration:underline;text-underline-offset:3px}.mac-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3rem}.mac-page p,.mac-page li{line-height:1.75}.mac-page ul,.mac-page ol{padding-left:1.25rem}.mac-calculator{background:#fff;border:1px solid #ead7c3;border-radius:14px;padding:1.5rem;margin-top:1.5rem}.mac-inputs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;margin:1.25rem 0}.mac-inputs label{font-weight:700;color:#374151}.mac-inputs input{display:block;width:100%;margin-top:.35rem;padding:.7rem;border:1px solid #b9c0c9;border-radius:6px;font:inherit}.mac-inputs input:focus{outline:3px solid rgba(232,130,26,.3);border-color:#e8821a}.mac-result{background:#ecfdf5;border:1px solid #86efac;border-radius:8px;padding:1rem;color:#14532d}.mac-error{background:#fff1f2;border:1px solid #fda4af;border-radius:8px;padding:1rem;color:#9f1239}.mac-note{font-size:.86rem;margin-top:1rem}.mac-faq{max-width:820px}.mac-faq details{border:1px solid #e5e7eb;border-radius:10px;padding:1rem 1.15rem;margin:.75rem 0}.mac-faq summary{cursor:pointer;font-weight:800;color:#111827}.mac-faq details p{margin:.75rem 0 0}.mac-cta{background:linear-gradient(135deg,#e8821a,#c6532c);text-align:center;color:#fff}.mac-cta h2{color:#fff}.mac-center{justify-content:center}.mac-white{background:#fff;color:#a94308;border-color:#fff}.mac-links{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:.75rem}.mac-links a{border:1px solid #eadfd4;border-radius:8px;padding:1rem;background:#fff8f0}.mac-page table{max-width:100%}@media(max-width:900px){.mac-hero-grid,.mac-two{grid-template-columns:1fr}.mac-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.mac-hero-grid img{max-width:560px}.mac-page section{padding:3.5rem 1.5rem}}@media(max-width:600px){.mac-cards,.mac-inputs{grid-template-columns:1fr}.mac-actions{flex-direction:column}.mac-button{width:100%}.mac-page section{padding:3rem 1rem}.mac-hero{padding-top:3.5rem!important}}
      `}</style>
    </>
  );
}
