import { Title, Meta, Link } from "@solidjs/meta";
import { For } from "solid-js";
import { PageLayout } from "../components/Layout";

const canonical = "https://www.creativemetalind.com/ss-pipe-supplier";

const PIPE_TYPES = [
  {
    title: "Seamless Stainless Steel Pipes",
    image: "/products/items/ss-seamless-pipe.jpg",
    width: 800,
    height: 600,
    alt: "Seamless stainless steel pipes",
    body: "Seamless pipe is made without a longitudinal weld seam. Specify it when the purchase specification or project design requires seamless construction; do not assume it is automatically stronger or safer for every service.",
    href: "/ss-seamless-pipe-supplier-india",
    link: "Review seamless stainless steel pipe requirements",
    enquiry: "seamless%20stainless%20steel%20pipe",
  },
  {
    title: "Welded Stainless Steel Pipes",
    image: "/products/items/ss-welded-pipe.jpg",
    width: 800,
    height: 600,
    alt: "Welded stainless steel pipes",
    body: "Welded pipe is formed from plate, sheet or strip and joined along a longitudinal seam. State the applicable product standard, manufacturing route and any weld examination or inspection clauses required by the order.",
    href: "/#contact",
    link: "Send a welded pipe requirement",
    enquiry: "welded%20stainless%20steel%20pipe",
  },
  {
    title: "Duplex and Super Duplex Pipes",
    image: "/img/super-duplex-steel.png",
    width: 440,
    height: 290,
    alt: "Duplex and super duplex stainless steel products",
    body: "Duplex grades use different product standards and material-selection criteria from austenitic grades. Specify the exact UNS designation, service conditions, dimensions, testing and project clauses.",
    href: "/super-duplex-2507-pipe-supplier",
    link: "Review Super Duplex 2507 pipe enquiries",
    enquiry: "duplex%20or%20super%20duplex%20pipe",
  },
];

const GRADE_ROWS = [
  ["Austenitic pipe", "TP304 / TP304L", "ASTM A312/A312M", "General fabrication and process-piping enquiries; select against the actual medium, temperature and fabrication requirements."],
  ["Austenitic pipe", "TP316 / TP316L", "ASTM A312/A312M", "Molybdenum-bearing grades often considered where improved pitting resistance is required; not universally suitable for seawater or every chloride service."],
  ["Austenitic pipe", "TP321 / TP347", "ASTM A312/A312M", "Stabilized-grade enquiries where the project specification addresses fabrication or elevated-temperature exposure."],
  ["Austenitic pipe", "TP310 / TP310S", "ASTM A312/A312M", "Heat-resistant grade family; suitability depends on temperature, atmosphere, loading and design conditions."],
  ["Austenitic pipe", "TP317L / N08904 (904L)", "ASTM A312/A312M", "Special corrosion-service enquiries requiring exact grade identity and engineering review."],
  ["Duplex pipe", "S31803 / S32205 (2205)", "ASTM A790/A790M", "Duplex pipe enquiry; specify UNS grade, condition, dimensions, testing and service requirements."],
  ["Super duplex pipe", "S32750 / S32760", "ASTM A790/A790M", "Project-specific super duplex enquiry; grade substitution and corrosion suitability require engineering approval."],
];

const COMPARISON = [
  ["Manufacturing route", "Produced without a longitudinal weld seam", "Formed and longitudinally welded using a route permitted by the applicable standard"],
  ["Selection basis", "Use where the design or purchase specification requires seamless pipe", "Use where the design and product standard permit the specified welded construction"],
  ["Inspection focus", "Confirm product-standard tests, dimensions and required documents", "Also identify weld-related examination or project clauses where required"],
  ["Pressure suitability", "Requires engineering calculation from grade, actual dimensions, temperature, allowances, joining and design code", "Requires the same complete engineering review; welded construction is not automatically unsuitable"],
];

const FAQS = [
  {
    q: "What information should I send to an SS pipe supplier in India?",
    a: "State seamless or welded construction, exact grade, applicable product-standard edition, NPS or outside diameter, schedule or wall thickness, length, quantity, end preparation, inspection and documentation requirements, and the delivery destination. The quotation should confirm the offered scope and current availability.",
  },
  {
    q: "Does pipe schedule determine the allowable working pressure?",
    a: "No. Schedule identifies a dimensional wall-thickness series for a given nominal pipe size; it does not independently establish allowable pressure. Pressure design also depends on material grade, actual wall and tolerance, outside diameter, temperature, corrosion or mechanical allowance, joint factors, design code and service conditions.",
  },
  {
    q: "Is seamless stainless steel pipe always stronger than welded pipe?",
    a: "No. Neither construction should be treated as universally stronger or safer. The governing standard, grade, dimensions, manufacturing quality, inspection, design calculation and service conditions determine whether seamless or welded pipe is appropriate.",
  },
  {
    q: "Is SS 316L suitable for seawater and chloride service?",
    a: "Not universally. SS 316L may offer improved pitting resistance over 304 in some environments, but chloride concentration, temperature, crevices, flow, oxygen, cleaning chemistry and design can make it unsuitable. Obtain a corrosion and materials review for the actual service.",
  },
  {
    q: "Are MTCs, PMI and third-party inspection included with every order?",
    a: "No universal document or inspection commitment is made on this page. State the required material certificate, traceability, PMI, NDT or third-party inspection clauses in the enquiry. Applicability, arrangements and documents must be confirmed for the offered product and order.",
  },
  {
    q: "How is stainless steel pipe price per kg determined?",
    a: "Pricing varies with grade, seamless or welded route, size, wall thickness or schedule, length, quantity, finish, ends, testing, documentation, inspection, packing, taxes and delivery destination. Request a current quotation rather than relying on a fixed online rate.",
  },
];

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: "Stainless Steel Pipe Supplier in India",
      description: "National stainless steel pipe category page for seamless, welded, austenitic and duplex pipe enquiries.",
      isPartOf: { "@id": "https://www.creativemetalind.com/#website" },
      about: { "@id": "https://www.creativemetalind.com/#organization" },
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
      primaryImageOfPage: "https://www.creativemetalind.com/products/items/ss-seamless-pipe.jpg",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.creativemetalind.com/" },
        { "@type": "ListItem", position: 2, name: "Stainless Steel Pipe Supplier in India", item: canonical },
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

export default function SSPipeSupplierPage() {
  return (
    <>
      <Title>SS Pipe Supplier in India | Stainless Steel Pipes | CMI</Title>
      <Meta name="description" content="Creative Metal Industries supplies seamless and welded stainless steel pipes in India. Enquire for grades, sizes, schedules, specifications and pricing." />
      <Meta name="robots" content="index, follow, max-image-preview:large" />
      <Link rel="canonical" href={canonical} />
      <Meta property="og:type" content="website" />
      <Meta property="og:title" content="SS Pipe Supplier in India | Stainless Steel Pipes | CMI" />
      <Meta property="og:description" content="Send seamless or welded stainless steel pipe requirements with the grade, standard, dimensions, quantity, documents and delivery destination." />
      <Meta property="og:url" content={canonical} />
      <Meta property="og:image" content="https://www.creativemetalind.com/og-image.jpg" />
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:title" content="SS Pipe Supplier in India | Stainless Steel Pipes | CMI" />
      <Meta name="twitter:description" content="Specification-led stainless steel pipe enquiries for industrial buyers in India." />
      <Meta name="twitter:image" content="https://www.creativemetalind.com/og-image.jpg" />
      <script type="application/ld+json" innerHTML={structuredData} />

      <PageLayout
        active="Products"
        currentPath="/ss-pipe-supplier"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Stainless Steel Pipe Supplier in India" }]}
      >
        <style>{`
          .ssp-section{padding:4rem 1.5rem}.ssp-wrap{max-width:1080px;margin:0 auto}.ssp-muted{color:#4b5563;line-height:1.75}.ssp-hero{padding:4.5rem 1.5rem 4rem;background:linear-gradient(135deg,#fff7ed,#fff);border-bottom:1px solid #e5e7eb}.ssp-hero-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(260px,.6fr);gap:2.5rem;align-items:center}.ssp-hero h1{font-size:clamp(2rem,5vw,3.35rem);line-height:1.1;margin:.55rem 0 1rem;color:#111827}.ssp-hero img{display:block;width:100%;height:auto;border-radius:16px;border:1px solid #e5e7eb}.ssp-kicker{color:#b45309;font-weight:800;text-transform:uppercase;letter-spacing:.06em;font-size:.78rem}.ssp-actions{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.25rem}.ssp-button{display:inline-flex;align-items:center;justify-content:center;padding:.75rem 1.1rem;border-radius:8px;font-weight:700;text-decoration:none}.ssp-primary{background:var(--amber-d);color:#fff}.ssp-secondary{background:#fff;color:#b45309;border:1px solid #E8821A}.ssp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1.25rem}.ssp-card{background:#fff;border:1px solid #e5e7eb;border-radius:14px;overflow:hidden;box-shadow:0 4px 18px rgba(17,24,39,.06)}.ssp-card>img{display:block;width:100%;height:190px;object-fit:cover;background:#f3f4f6}.ssp-card-body{padding:1.25rem}.ssp-card h3{font-size:1.08rem;color:#111827;margin:0 0 .65rem}.ssp-link{color:#b45309;font-weight:700;text-decoration:none}.ssp-bg{background:#f9fafb}.ssp-section h2{font-size:clamp(1.45rem,3vw,2.05rem);color:#111827;margin:0 0 .8rem}.ssp-table{overflow-x:auto;border:1px solid #e5e7eb;border-radius:12px;background:#fff}.ssp-table table{width:100%;min-width:760px;border-collapse:collapse}.ssp-table th{background:#111827;color:#fff;text-align:left;padding:.8rem}.ssp-table td{padding:.8rem;border-top:1px solid #e5e7eb;vertical-align:top}.ssp-note{background:#fff7ed;border-left:4px solid #E8821A;padding:1rem 1.2rem;line-height:1.7}.ssp-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.25rem}.ssp-checklist{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.8rem;list-style:none;padding:0}.ssp-checklist li{background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:1rem}.ssp-steps{counter-reset:step;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:1rem}.ssp-step{counter-increment:step;border:1px solid #e5e7eb;border-radius:12px;padding:1.2rem;background:#fff}.ssp-step:before{content:counter(step);display:flex;width:2rem;height:2rem;border-radius:50%;align-items:center;justify-content:center;background:#E8821A;color:#fff;font-weight:800;margin-bottom:.7rem}.ssp-faq details{border:1px solid #e5e7eb;border-radius:10px;padding:1rem 1.2rem;margin-bottom:.8rem;background:#fff}.ssp-faq summary{font-weight:700;color:#111827;cursor:pointer}.ssp-faq p{color:#4b5563;line-height:1.7}.ssp-cta{padding:2rem;border-radius:18px;background:linear-gradient(135deg,#111827,#374151);color:#fff}.ssp-cta h2{color:#fff}.ssp-resource{display:flex;align-items:flex-start;gap:1rem;padding:1.2rem;border:1px solid #fed7aa;background:#fff7ed;border-radius:12px}@media(max-width:760px){.ssp-section{padding:3rem 1rem}.ssp-hero{padding:3.25rem 1rem}.ssp-hero-grid,.ssp-two{grid-template-columns:1fr}.ssp-hero img{max-width:420px}.ssp-button{width:100%}.ssp-card>img{height:175px}}
        `}</style>

        <section class="ssp-hero">
          <div class="ssp-wrap ssp-hero-grid">
            <div>
              <div class="ssp-kicker">National · industrial · specification-led pipe enquiries</div>
              <h1>Stainless Steel Pipe Supplier in India</h1>
              <p class="ssp-muted">Creative Metal Industries handles enquiries for seamless and welded stainless steel pipes for industrial requirements in India. Send the pipe type, grade, product standard, dimensions, quantity, inspection and documentation requirements, and delivery destination for an order-specific quotation.</p>
              <div class="ssp-actions">
                <a class="ssp-button ssp-primary" href="/#contact">Request a Stainless Steel Pipe Quotation</a>
                <a class="ssp-button ssp-secondary" href="tel:+919998280619">Call +91 99982 80619</a>
                <a class="ssp-button ssp-secondary" href="https://wa.me/919998280619?text=Hello%2C%20I%20need%20a%20stainless%20steel%20pipe%20quotation." target="_blank" rel="noopener noreferrer">WhatsApp RFQ</a>
              </div>
            </div>
            <img src="/products/items/ss-seamless-pipe.jpg" width="800" height="600" alt="Stainless steel pipes for an industrial quotation" fetchpriority="high" decoding="async" />
          </div>
        </section>

        <section class="ssp-section" aria-labelledby="types-heading">
          <div class="ssp-wrap">
            <h2 id="types-heading">Stainless Steel Pipe Types</h2>
            <p class="ssp-muted">Choose the construction required by the applicable purchase specification and engineering design. These cards route to available specialist information; they do not represent current stock.</p>
            <div class="ssp-grid">
              <For each={PIPE_TYPES}>{(type) => (
                <article class="ssp-card">
                  <img src={type.image} width={type.width} height={type.height} alt={type.alt} loading="lazy" decoding="async" />
                  <div class="ssp-card-body">
                    <h3>{type.title}</h3><p class="ssp-muted">{type.body}</p>
                    <a class="ssp-link" href={type.href}>{type.link} →</a>
                    <div class="ssp-actions"><a class="ssp-button ssp-secondary" href={`https://wa.me/919998280619?text=Hello%2C%20please%20quote%20${type.enquiry}.`} target="_blank" rel="noopener noreferrer">Enquire about this pipe type</a></div>
                  </div>
                </article>
              )}</For>
            </div>
            <p class="ssp-muted">For broader local enquiries across sheets, plates, fittings, flanges and bars, use the <a class="ssp-link" href="/stainless-steel-supplier-vadodara">stainless steel supplier in Vadodara</a> page.</p>
          </div>
        </section>

        <section class="ssp-section ssp-bg" aria-labelledby="grades-heading">
          <div class="ssp-wrap">
            <h2 id="grades-heading">Stainless Steel Pipe Grades and Specifications</h2>
            <p class="ssp-muted">ASTM A312/A312M covers applicable seamless, straight-seam welded and heavily cold-worked austenitic stainless steel pipe. ASTM A790/A790M covers applicable seamless and straight-seam welded ferritic/austenitic stainless steel pipe. Use the edition and supplementary requirements specified by the purchaser.</p>
            <div class="ssp-table"><table><thead><tr><th>Pipe family</th><th>Grade references</th><th>Product standard</th><th>Procurement context</th></tr></thead><tbody><For each={GRADE_ROWS}>{(row) => <tr><td>{row[0]}</td><td><strong>{row[1]}</strong></td><td>{row[2]}</td><td>{row[3]}</td></tr>}</For></tbody></table></div>
            <p class="ssp-muted"><small>Grade references are not a stock list. Confirm the exact designation, standard edition, pipe construction, dimensions, condition, documents and current availability for the order.</small></p>
          </div>
        </section>

        <section class="ssp-section" aria-labelledby="dimensions-heading">
          <div class="ssp-wrap">
            <h2 id="dimensions-heading">Stainless Steel Pipe Sizes, Schedules and Wall Thickness</h2>
            <div class="ssp-two">
              <div><h3>Nominal size and outside diameter</h3><p class="ssp-muted">NPS or NB is a nominal designation. For most sizes it is not the measured outside diameter. State the governing dimensional standard and do not substitute an OD-only tube requirement for an NPS pipe requirement.</p></div>
              <div><h3>Schedule and wall thickness</h3><p class="ssp-muted">A schedule is a dimensional wall-thickness series associated with an NPS. State the schedule when specified, or provide the required nominal or minimum wall thickness and tolerance basis.</p></div>
            </div>
            <p class="ssp-note"><strong>Schedule is not a pressure rating.</strong> Allowable pressure requires engineering calculation using material grade and allowable stress, actual dimensions and tolerances, temperature, corrosion and mechanical allowances, joining or weld factors, service conditions and the governing design code.</p>
            <p class="ssp-muted">ASME B36.19M is commonly referenced for stainless steel pipe dimensions. ASME B36.10M may be applicable where the purchase specification calls for dimensions covered there. Confirm the applicable edition and dimensional designation rather than inferring availability from a chart.</p>
            <div class="ssp-resource"><span aria-hidden="true">📐</span><div><strong>Existing dimensional reference</strong><p class="ssp-muted">The company’s <a class="ssp-link" href="/products#ss-pipe-schedule-chart">stainless steel pipe dimensional reference</a> contains an SS pipe wall-thickness chart. Treat it as a purchasing aid only and verify values against the applicable current ASME dimensional standard and purchase specification.</p></div></div>
          </div>
        </section>

        <section class="ssp-section ssp-bg" aria-labelledby="comparison-heading">
          <div class="ssp-wrap">
            <h2 id="comparison-heading">Seamless vs Welded Stainless Steel Pipe</h2>
            <p class="ssp-muted">The appropriate route is determined by the governing product standard, piping class, engineering design, dimensions, service and inspection requirements—not by a blanket claim that one construction is always superior.</p>
            <div class="ssp-table"><table><thead><tr><th>Factor</th><th>Seamless pipe</th><th>Welded pipe</th></tr></thead><tbody><For each={COMPARISON}>{(row) => <tr><td><strong>{row[0]}</strong></td><td>{row[1]}</td><td>{row[2]}</td></tr>}</For></tbody></table></div>
          </div>
        </section>

        <section class="ssp-section" aria-labelledby="selection-heading">
          <div class="ssp-wrap">
            <h2 id="selection-heading">Choosing the Appropriate Stainless Steel Pipe Grade</h2>
            <p class="ssp-muted">Start with the project material specification and service environment. Consider fluid chemistry, chloride concentration, temperature, pressure design, flow, crevices, cleaning media, fabrication, welding, heat treatment, mechanical loads and the applicable code. Do not substitute grades without purchaser and engineering approval.</p>
            <div class="ssp-grid">
              <article class="ssp-card-body ssp-card"><h3>304 / 304L</h3><p class="ssp-muted">Common austenitic grades for many general fabrication and process services. The low-carbon variant may be selected where welding and sensitization control are relevant.</p></article>
              <article class="ssp-card-body ssp-card"><h3>316 / 316L</h3><p class="ssp-muted">Molybdenum-bearing grades often considered for improved pitting resistance, but not universally suitable for seawater or all chloride exposure.</p></article>
              <article class="ssp-card-body ssp-card"><h3>Duplex families</h3><p class="ssp-muted">Different strength, fabrication and corrosion considerations apply. Specify the exact UNS designation and obtain project-specific materials approval.</p></article>
            </div>
            <p><a class="ssp-link" href="/ss-304-316l-pipe-supplier-india">Review SS 304/304L and 316/316L pipe procurement distinctions →</a></p>
          </div>
        </section>

        <section class="ssp-section ssp-bg" aria-labelledby="price-heading">
          <div class="ssp-wrap">
            <h2 id="price-heading">Stainless Steel Pipe Price and Quotation Factors</h2>
            <p class="ssp-muted">An SS pipe price per kg or per length depends on the exact order. Grade and alloy surcharge, seamless or welded route, NPS or OD, wall thickness, schedule, length, quantity, surface and end finish, testing, documentation, inspection, packing, taxes and freight can all affect the quotation.</p>
            <p class="ssp-note">No fixed market price, discount, ready-stock quantity, dispatch time or guaranteed delivery is published here. Request a current quotation that identifies the offered product, commercial basis and delivery arrangement.</p>
          </div>
        </section>

        <section class="ssp-section" aria-labelledby="documents-heading">
          <div class="ssp-wrap">
            <h2 id="documents-heading">Material Test Certificates and Inspection Requirements</h2>
            <p class="ssp-muted">List document and inspection clauses in the RFQ before ordering. Depending on the offered product and purchase specification, buyers may request a material certificate type, heat or lot traceability, chemical and mechanical test records, hydrostatic or permitted nondestructive electric test records, weld examination, PMI, third-party inspection, marking and packing requirements.</p>
            <p class="ssp-note">These are purchaser requirements to state—not universal CMI guarantees. The quotation must confirm which certificates, tests, traceability and inspection arrangements apply to the offered pipe.</p>
          </div>
        </section>

        <section class="ssp-section ssp-bg" aria-labelledby="applications-heading">
          <div class="ssp-wrap">
            <h2 id="applications-heading">Industrial Applications</h2>
            <p class="ssp-muted">Stainless steel pipe may be specified in chemical and process plants, food and beverage systems, pharmaceutical facilities, water treatment, power and utilities, oil and gas facilities, general engineering and fabrication. Suitability depends on the actual service, design code and project material specification.</p>
            <ul class="ssp-checklist"><li>Chemical and process piping</li><li>Food and beverage systems</li><li>Pharmaceutical and utility systems</li><li>Water-treatment projects</li><li>Power and industrial maintenance</li><li>General engineering and fabrication</li></ul>
          </div>
        </section>

        <section class="ssp-section" aria-labelledby="order-heading">
          <div class="ssp-wrap">
            <h2 id="order-heading">How to Order Stainless Steel Pipes</h2>
            <div class="ssp-steps">
              <div class="ssp-step"><strong>Define the pipe</strong><p class="ssp-muted">Seamless or welded, exact grade, product standard and edition.</p></div>
              <div class="ssp-step"><strong>Define dimensions</strong><p class="ssp-muted">NPS/NB or OD, schedule or wall, tolerance basis, length and ends.</p></div>
              <div class="ssp-step"><strong>Define quantity</strong><p class="ssp-muted">Pieces, total length or weight basis, plus any cutting requirement.</p></div>
              <div class="ssp-step"><strong>Define compliance</strong><p class="ssp-muted">Certificates, tests, inspection, marking and project clauses.</p></div>
              <div class="ssp-step"><strong>Define logistics</strong><p class="ssp-muted">Delivery city/postcode or destination port and requested date.</p></div>
            </div>
            <p class="ssp-muted">Review the quotation to ensure it explicitly confirms the offered grade and pipe form, standard, dimensions, source where required, documentation, current availability, lead time, commercial terms and delivery arrangement.</p>
          </div>
        </section>

        <section class="ssp-section ssp-bg ssp-faq" aria-labelledby="faq-heading">
          <div class="ssp-wrap" style="max-width:820px"><h2 id="faq-heading">Frequently Asked Questions</h2><For each={FAQS}>{(faq) => <details><summary>{faq.q}</summary><p>{faq.a}</p></details>}</For></div>
        </section>

        <section class="ssp-section" aria-labelledby="quote-heading">
          <div class="ssp-wrap ssp-cta">
            <h2 id="quote-heading">Request a Stainless Steel Pipe Quotation</h2>
            <p>Send the pipe type, grade, product-standard edition, nominal size or OD, schedule or wall thickness, length, quantity, ends, inspection and documentation requirements, and delivery destination.</p>
            <div class="ssp-actions">
              <a class="ssp-button ssp-primary" href="/#contact">Open the enquiry form</a>
              <a class="ssp-button ssp-secondary" href="tel:+919998280619">Call sales</a>
              <a class="ssp-button ssp-secondary" href="https://wa.me/919998280619?text=Hello%2C%20please%20quote%20stainless%20steel%20pipe.%20Type%3A%20%0AGrade%3A%20%0AStandard%3A%20%0ANPS%20or%20OD%3A%20%0ASchedule%20or%20wall%3A%20%0ALength%3A%20%0AQuantity%3A%20%0AEnds%3A%20%0AInspection%2Fdocuments%3A%20%0ADelivery%20destination%3A%20" target="_blank" rel="noopener noreferrer">Send RFQ on WhatsApp</a>
            </div>
          </div>
        </section>

        <section class="ssp-section ssp-bg" aria-labelledby="specialists-heading">
          <div class="ssp-wrap"><h2 id="specialists-heading">Specialist Stainless and Duplex Pipe Pages</h2><div class="ssp-grid">
            <a class="ssp-card-body ssp-card ssp-link" href="/ss-seamless-pipe-supplier-india">Stainless steel seamless pipe requirements</a>
            <a class="ssp-card-body ssp-card ssp-link" href="/ss-304-316l-pipe-supplier-india">SS 304, 304L, 316 and 316L pipe enquiries</a>
            <a class="ssp-card-body ssp-card ssp-link" href="/ss-310-pipe-supplier-india">SS 310 and 310S pipe enquiries</a>
            <a class="ssp-card-body ssp-card ssp-link" href="/ss-321-pipe-supplier-india">SS 321 pipe enquiries</a>
            <a class="ssp-card-body ssp-card ssp-link" href="/duplex-steel-supplier-vadodara">Duplex 2205 product enquiries</a>
            <a class="ssp-card-body ssp-card ssp-link" href="/super-duplex-2507-pipe-supplier">Super Duplex 2507 pipe enquiries</a>
          </div></div>
        </section>
      </PageLayout>
    </>
  );
}
