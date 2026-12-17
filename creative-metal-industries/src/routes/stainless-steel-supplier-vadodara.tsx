import { Title, Meta, Link } from "@solidjs/meta";
import { For } from "solid-js";
import { PageLayout } from "../components/Layout";

const canonical = "https://www.creativemetalind.com/stainless-steel-supplier-vadodara";

const PRODUCTS = [
  {
    name: "Stainless Steel Pipes and Tubes",
    image: "/img/ss_seamless_pipes.jpeg",
    width: 274,
    height: 184,
    alt: "Stainless steel seamless pipes for an industrial enquiry",
    description: "Specify seamless or welded construction, pipe or tube, grade, governing standard, outside diameter or NPS, wall thickness or schedule, length and quantity.",
    grades: "Common enquiries: 304/304L and 316/316L",
    href: "/ss-pipe-supplier",
    linkLabel: "Review stainless steel pipe options",
    enquiry: "Stainless%20steel%20pipe%20or%20tube",
  },
  {
    name: "Stainless Steel Sheets and Plates",
    image: "/img/SS-Sheets.png",
    width: 800,
    height: 450,
    alt: "Stainless steel sheets and plates",
    description: "State grade, sheet or plate, thickness, width, length, finish, quantity and any cutting or processing requirement for quotation review.",
    grades: "Common enquiries: 304/304L, 316/316L and form-specific grades",
    href: "/ss-sheet-supplier-vadodara",
    linkLabel: "View the Vadodara sheet and plate page",
    enquiry: "Stainless%20steel%20sheet%20or%20plate",
  },
  {
    name: "Stainless Steel Fittings and Flanges",
    image: "/img/ss_buttweld_fittings.jpg",
    width: 512,
    height: 512,
    alt: "Stainless steel buttweld fittings",
    description: "For fittings, provide type, size, schedule and end connection. For flanges, add pressure class, facing and dimensional standard.",
    grades: "Common enquiries: 304/304L and 316/316L",
    href: "/products",
    linkLabel: "Browse listed fitting and flange categories",
    enquiry: "Stainless%20steel%20fittings%20or%20flanges",
  },
  {
    name: "Stainless Steel Bars",
    image: "/img/CRS-Bars-vadodara.webp",
    width: 800,
    height: 535,
    alt: "Metal round and section bars",
    description: "State round, square, flat or hex form; grade; diameter or across-flats dimension; condition; length; quantity and applicable bar specification.",
    grades: "Grade and condition require order-specific confirmation",
    href: "/products",
    linkLabel: "Browse the company product range",
    enquiry: "Stainless%20steel%20bars",
  },
];

const SPECIFICATIONS = [
  ["Seamless and welded austenitic stainless steel pipe", "ASTM A312/A312M", "Grade, manufacturing route, NPS, schedule or wall, length, ends and edition"],
  ["General-service seamless and welded austenitic stainless steel tube", "ASTM A269/A269M", "Grade, OD, wall, length, condition, finish and edition"],
  ["Chromium and chromium-nickel stainless steel plate, sheet and strip", "ASTM A240/A240M", "Grade, form, thickness, width, length, finish and edition"],
  ["Wrought austenitic stainless steel piping fittings", "ASTM A403/A403M", "Grade/class, fitting type, dimensions, schedule and edition"],
  ["Forged or rolled alloy and stainless steel flanges and fittings", "ASTM A182/A182M", "Grade, component type, size, class, facing and edition"],
  ["Stainless steel bars and shapes", "ASTM A276/A276M", "Grade, shape, dimensions, condition, finish and edition"],
];

const FAQS = [
  {
    q: "What stainless steel products can I enquire about in Vadodara?",
    a: "Creative Metal Industries accepts enquiries for stainless steel pipes, tubes, sheets, plates, fittings, flanges and bars. Supply scope and current availability are confirmed against the grade, product standard, dimensions, quantity and delivery requirement in each enquiry.",
  },
  {
    q: "Can I request SS 304 and SS 316L in Vadodara?",
    a: "Yes, the website accepts enquiries for SS 304/304L and SS 316/316L product forms. Availability is not implied by this page; identify the exact grade, product form, applicable standard, dimensions and quantity for an order-specific quotation.",
  },
  {
    q: "What information is needed for a stainless steel quotation?",
    a: "Provide the product form, exact grade, applicable standard and edition, dimensions, quantity, finish or end preparation, delivery destination, requested date and documentation or inspection requirements. These details allow the offered scope, source, documents, availability and commercial terms to be stated clearly.",
  },
  {
    q: "Are material certificates and inspection documents included?",
    a: "Documentation is product- and order-specific. State any material certificate, heat traceability, test report, inspection or third-party requirement in the enquiry. The quotation should confirm which documents and inspection arrangements apply; this page does not promise them universally.",
  },
  {
    q: "Where are the office and warehouse locations?",
    a: "The listed office is at F-3, 1st Floor, Loha Bhavan, Lakkadpitha Road, Sultanpura, Vadodara 390001. The website lists the warehouse and yard at 386/B, GIDC Estate, Makarpura, Vadodara. Call before visiting or arranging collection so the correct location and timing can be confirmed.",
  },
  {
    q: "How is stainless steel pricing calculated?",
    a: "Quotation pricing depends on product form, grade, applicable standard, dimensions, quantity, finish, processing, documentation, inspection, packing, taxes and delivery destination. Request a current order-specific quotation rather than relying on a fixed website price.",
  },
];

const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: "Stainless Steel Supplier in Vadodara",
      description: "Buyer guidance for stainless steel pipes, sheets, plates, fittings, flanges and bars in Vadodara.",
      isPartOf: { "@id": "https://www.creativemetalind.com/#website" },
      about: { "@id": "https://www.creativemetalind.com/#organization" },
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.creativemetalind.com/" },
        { "@type": "ListItem", position: 2, name: "Stainless Steel Supplier in Vadodara", item: canonical },
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://www.creativemetalind.com/#localbusiness",
      name: "Creative Metal Industries",
      parentOrganization: { "@id": "https://www.creativemetalind.com/#organization" },
      url: "https://www.creativemetalind.com/",
      telephone: "+919998280619",
      email: "creativemetalind@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "F-3, 1st Floor, Loha Bhavan, Lakkadpitha Road, Sultanpura",
        addressLocality: "Vadodara",
        addressRegion: "Gujarat",
        postalCode: "390001",
        addressCountry: "IN",
      },
      openingHours: "Mo-Sa 09:00-19:00",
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

export default function StainlessSteelSupplierVadodara() {
  return (
    <>
      <Title>Stainless Steel Supplier in Vadodara | CMI</Title>
      <Meta name="description" content="Creative Metal Industries supplies stainless steel pipes, sheets, plates, fittings and flanges in Vadodara. Enquire for SS grades, sizes and pricing." />
      <Meta name="robots" content="index, follow, max-image-preview:large" />
      <Link rel="canonical" href={canonical} />
      <Meta property="og:type" content="website" />
      <Meta property="og:title" content="Stainless Steel Supplier in Vadodara | CMI" />
      <Meta property="og:description" content="Enquire about stainless steel pipes, sheets, plates, fittings, flanges and bars for industrial requirements in Vadodara." />
      <Meta property="og:url" content={canonical} />
      <Meta property="og:image" content="https://www.creativemetalind.com/og-image.jpg" />
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:title" content="Stainless Steel Supplier in Vadodara | CMI" />
      <Meta name="twitter:description" content="Specification-led stainless steel product enquiries for buyers in Vadodara and Gujarat." />
      <Meta name="twitter:image" content="https://www.creativemetalind.com/og-image.jpg" />
      <script type="application/ld+json" innerHTML={structuredData} />

      <PageLayout
        active="Products"
        currentPath="/stainless-steel-supplier-vadodara"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Stainless Steel Supplier in Vadodara" }]}
      >
        <style>{`
          .ssv-section{padding:4rem 1.5rem}.ssv-wrap{max-width:1080px;margin:0 auto}.ssv-muted{color:#4b5563;line-height:1.75}.ssv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:1.25rem}.ssv-card{background:#fff;border:1px solid #e5e7eb;border-radius:14px;overflow:hidden;box-shadow:0 4px 18px rgba(17,24,39,.06)}.ssv-card img{display:block;width:100%;height:180px;object-fit:cover;background:#f3f4f6}.ssv-card-body{padding:1.25rem}.ssv-card h3{margin:0 0 .65rem;color:#111827;font-size:1.08rem}.ssv-link{color:#b45309;font-weight:700;text-decoration:none}.ssv-actions{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1rem}.ssv-button{display:inline-flex;align-items:center;justify-content:center;padding:.72rem 1.1rem;border-radius:8px;font-weight:700;text-decoration:none}.ssv-button-primary{background:#E8821A;color:#fff}.ssv-button-secondary{border:1px solid #E8821A;color:#b45309;background:#fff}.ssv-table{overflow-x:auto;border:1px solid #e5e7eb;border-radius:12px}.ssv-table table{width:100%;min-width:760px;border-collapse:collapse}.ssv-table th{background:#111827;color:#fff;text-align:left;padding:.8rem}.ssv-table td{padding:.8rem;border-top:1px solid #e5e7eb;vertical-align:top}.ssv-checklist{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.8rem;padding:0;list-style:none}.ssv-checklist li{padding:1rem;background:#fff7ed;border:1px solid #fed7aa;border-radius:10px}.ssv-contact{background:linear-gradient(135deg,#111827,#374151);color:#fff;border-radius:18px;padding:2rem}.ssv-contact a{color:#fff}.ssv-faq details{background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:1rem 1.2rem;margin-bottom:.8rem}.ssv-faq summary{font-weight:700;cursor:pointer;color:#111827}.ssv-faq p{color:#4b5563;line-height:1.7}.ssv-kicker{color:#b45309;font-weight:800;text-transform:uppercase;letter-spacing:.06em;font-size:.78rem}.ssv-hero{background:linear-gradient(135deg,#fff7ed,#fff);padding:4.5rem 1.5rem 4rem;border-bottom:1px solid #e5e7eb}.ssv-hero h1{font-size:clamp(2rem,5vw,3.4rem);line-height:1.1;margin:.6rem 0 1rem;color:#111827}.ssv-hero p{font-size:1.08rem;max-width:800px}.ssv-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.5rem}.ssv-note{border-left:4px solid #E8821A;padding:1rem 1.2rem;background:#fff7ed}.ssv-section h2{font-size:clamp(1.45rem,3vw,2.1rem);color:#111827;margin:0 0 .8rem}.ssv-section h3{color:#111827}.ssv-bg{background:#f9fafb}.ssv-cta-strip{display:flex;gap:1rem;flex-wrap:wrap;margin-top:1.5rem}@media(max-width:700px){.ssv-section{padding:3rem 1rem}.ssv-hero{padding:3.25rem 1rem}.ssv-two{grid-template-columns:1fr}.ssv-card img{height:160px}.ssv-button{width:100%}}
        `}</style>

        <section class="ssv-hero">
          <div class="ssv-wrap">
            <div class="ssv-kicker">Vadodara · Gujarat · Industrial stainless steel enquiries</div>
            <h1>Stainless Steel Supplier in Vadodara</h1>
            <p class="ssv-muted">
              Creative Metal Industries handles local enquiries for stainless steel pipes, tubes, sheets, plates, fittings, flanges and bars. Buyers can submit the required grade, product-form standard, dimensions, quantity, documentation and delivery destination for an order-specific quotation.
            </p>
            <div class="ssv-cta-strip">
              <a class="ssv-button ssv-button-primary" href="/#contact">Request a Stainless Steel Quotation</a>
              <a class="ssv-button ssv-button-secondary" href="tel:+919998280619">Call +91 99982 80619</a>
              <a class="ssv-button ssv-button-secondary" href="https://wa.me/919998280619?text=Hello%2C%20I%20need%20a%20stainless%20steel%20quotation%20in%20Vadodara." target="_blank" rel="noopener noreferrer">WhatsApp requirement</a>
            </div>
          </div>
        </section>

        <section class="ssv-section" aria-labelledby="products-heading">
          <div class="ssv-wrap">
            <h2 id="products-heading">Stainless Steel Products We Supply</h2>
            <p class="ssv-muted">Use these product routes to prepare a complete enquiry. The listed grades are common enquiry references, not a statement of current stock or fixed dimensional availability.</p>
            <div class="ssv-grid">
              <For each={PRODUCTS}>{(product) => (
                <article class="ssv-card">
                  <img src={product.image} width={product.width} height={product.height} alt={product.alt} loading="lazy" decoding="async" />
                  <div class="ssv-card-body">
                    <h3>{product.name}</h3>
                    <p class="ssv-muted">{product.description}</p>
                    <p><strong>{product.grades}</strong></p>
                    <a class="ssv-link" href={product.href}>{product.linkLabel} →</a>
                    <div class="ssv-actions">
                      <a class="ssv-button ssv-button-secondary" href={`https://wa.me/919998280619?text=Hello%2C%20I%20need%20a%20quotation%20for%20${product.enquiry}%20in%20Vadodara.`} target="_blank" rel="noopener noreferrer">Enquire about this product</a>
                    </div>
                  </div>
                </article>
              )}</For>
            </div>
          </div>
        </section>

        <section class="ssv-section ssv-bg" aria-labelledby="standards-heading">
          <div class="ssv-wrap">
            <h2 id="standards-heading">Stainless Steel Grades and Specifications</h2>
            <p class="ssv-muted">SS 304/304L and 316/316L are common austenitic grades, while other grades may be specified for particular fabrication, corrosion or temperature conditions. Standards apply to defined product forms; always state the required edition and project clauses.</p>
            <div class="ssv-table">
              <table>
                <thead><tr><th>Product form</th><th>Applicable reference</th><th>Information for the enquiry</th></tr></thead>
                <tbody>
                  <For each={SPECIFICATIONS}>{(row) => <tr><td>{row[0]}</td><td><strong>{row[1]}</strong></td><td>{row[2]}</td></tr>}</For>
                </tbody>
              </table>
            </div>
            <p class="ssv-muted"><small>Standards shown are procurement references for the described forms. They do not establish CMI inventory, product certification or compliance for a particular order.</small></p>
          </div>
        </section>

        <section class="ssv-section" aria-labelledby="grade-choice-heading">
          <div class="ssv-wrap">
            <h2 id="grade-choice-heading">Choosing Between SS 304 and SS 316L</h2>
            <div class="ssv-two">
              <article class="ssv-card-body ssv-card"><h3>SS 304 / 304L</h3><p class="ssv-muted">Commonly considered for general fabrication, food equipment and many indoor or mildly corrosive services. The low-carbon 304L variant may be specified where welding and sensitization control are relevant.</p></article>
              <article class="ssv-card-body ssv-card"><h3>SS 316 / 316L</h3><p class="ssv-muted">Contains molybdenum and is often considered where improved resistance to pitting in chloride-bearing conditions is required. The actual environment, concentration, temperature, cleaning regime and design must be reviewed.</p></article>
            </div>
            <p class="ssv-note">Grade selection is an engineering decision. Neither grade is universally corrosion-proof, and 316L is not automatically suitable for every chloride, chemical or elevated-temperature service.</p>
            <p><a class="ssv-link" href="/ss-304-316l-pipe-supplier-india">Compare SS 304/304L and 316/316L pipe enquiry requirements →</a></p>
          </div>
        </section>

        <section class="ssv-section ssv-bg" aria-labelledby="industries-heading">
          <div class="ssv-wrap">
            <h2 id="industries-heading">Industries We Serve in Vadodara and Gujarat</h2>
            <p class="ssv-muted">Stainless steel is specified across chemical and process equipment, pharmaceuticals, food processing, water treatment, power, utilities, general engineering and fabrication. Product selection must follow the buyer’s service conditions, design code and approved material specification.</p>
            <ul class="ssv-checklist"><li>Chemical and process equipment</li><li>Pharmaceutical and hygienic systems</li><li>Food-processing equipment</li><li>Water and utility projects</li><li>Power and industrial maintenance</li><li>Fabrication and engineering</li></ul>
          </div>
        </section>

        <section class="ssv-section" aria-labelledby="quality-heading">
          <div class="ssv-wrap">
            <h2 id="quality-heading">Material Documentation and Quality Assurance</h2>
            <p class="ssv-muted">State documentation requirements before quotation: material certificate type, heat or lot traceability, chemical and mechanical test records, marking, inspection stage, third-party inspection, and any project-specific test clauses. Applicability and availability depend on the offered product and source and must be confirmed in the quotation.</p>
            <div class="ssv-note"><strong>Procurement check:</strong> match the certificate grade, standard, dimensions and heat or lot identification to the offered material. Do not assume a universal MTC, PMI or third-party inspection commitment from this page.</div>
          </div>
        </section>

        <section class="ssv-section ssv-bg" aria-labelledby="why-heading">
          <div class="ssv-wrap">
            <h2 id="why-heading">Why Choose Creative Metal Industries</h2>
            <p class="ssv-muted">The page is designed to route a broad local stainless steel requirement to the correct product-specific discussion. Buyers receive clearer review when they provide the complete specification rather than only a grade name.</p>
            <ul class="ssv-checklist"><li>Vadodara office and listed Makarpura warehouse/yard</li><li>Separate routes for pipe, seamless pipe, 304/316L pipe and sheet/plate intent</li><li>Telephone, WhatsApp and online enquiry channels</li><li>Order-specific review of availability, documentation and delivery</li></ul>
          </div>
        </section>

        <section class="ssv-section" aria-labelledby="pricing-heading">
          <div class="ssv-wrap">
            <h2 id="pricing-heading">Stainless Steel Pricing and Quotation Process</h2>
            <p class="ssv-muted">Stainless steel pricing varies with grade, product form, dimensions, quantity, finish, processing, documentation, inspection, packing, taxes and freight. No fixed price or discount is promised on this page.</p>
            <ol class="ssv-muted"><li>Send the product form, grade and applicable standard.</li><li>Add complete dimensions, quantity, finish, ends or processing.</li><li>State delivery destination, requested date and documentation requirements.</li><li>Review the quotation for offered scope, source where relevant, current availability, commercial terms and delivery arrangement.</li></ol>
          </div>
        </section>

        <section class="ssv-section ssv-bg" aria-labelledby="location-heading">
          <div class="ssv-wrap">
            <h2 id="location-heading">Warehouse Location and Delivery Options</h2>
            <div class="ssv-two">
              <div><h3>Office</h3><p class="ssv-muted">F-3, 1st Floor, Loha Bhavan, Lakkadpitha Road, Sultanpura, Vadodara 390001, Gujarat, India.</p></div>
              <div><h3>Warehouse and yard</h3><p class="ssv-muted">The company website lists 386/B, GIDC Estate, Makarpura, Vadodara. Call before visiting or arranging collection to confirm the correct location, access and timing.</p></div>
            </div>
            <p class="ssv-muted">Delivery and collection options depend on material, quantity, packing, destination and transporter arrangements. Include the delivery postcode and required date in the enquiry; timing is confirmed only in the quotation.</p>
            <p><strong>Hours:</strong> Monday–Saturday, 9:00 AM–7:00 PM &nbsp;·&nbsp; <a class="ssv-link" href="mailto:creativemetalind@gmail.com">creativemetalind@gmail.com</a> &nbsp;·&nbsp; <a class="ssv-link" href="tel:+919825506110">+91 98255 06110</a></p>
          </div>
        </section>

        <section class="ssv-section ssv-faq" aria-labelledby="faq-heading">
          <div class="ssv-wrap" style="max-width:820px">
            <h2 id="faq-heading">Frequently Asked Questions</h2>
            <For each={FAQS}>{(faq) => <details><summary>{faq.q}</summary><p>{faq.a}</p></details>}</For>
          </div>
        </section>

        <section class="ssv-section" aria-labelledby="quote-heading">
          <div class="ssv-wrap ssv-contact">
            <h2 id="quote-heading" style="color:#fff">Request a Stainless Steel Quotation</h2>
            <p>To receive a useful response, include: required product, exact material grade, applicable standard and edition, dimensions, quantity, finish or ends, delivery destination, requested date, documentation requirements and your contact information.</p>
            <div class="ssv-cta-strip">
              <a class="ssv-button ssv-button-primary" href="/#contact">Open the enquiry form</a>
              <a class="ssv-button ssv-button-secondary" style="background:#fff" href="tel:+919998280619">Call sales</a>
              <a class="ssv-button ssv-button-secondary" style="background:#fff" href="https://wa.me/919998280619?text=Hello%2C%20I%20need%20a%20stainless%20steel%20quotation.%20Product%3A%20%0AGrade%3A%20%0AStandard%3A%20%0ADimensions%3A%20%0AQuantity%3A%20%0ADelivery%20destination%3A%20%0ADocuments%3A%20" target="_blank" rel="noopener noreferrer">Send RFQ on WhatsApp</a>
            </div>
          </div>
        </section>

        <section class="ssv-section ssv-bg" aria-labelledby="related-heading">
          <div class="ssv-wrap">
            <h2 id="related-heading">Choose the Right Stainless Steel Page</h2>
            <div class="ssv-grid">
              <a class="ssv-card-body ssv-card ssv-link" href="/ss-pipe-supplier">National stainless steel pipe supplier enquiries</a>
              <a class="ssv-card-body ssv-card ssv-link" href="/ss-seamless-pipe-supplier-india">Stainless steel seamless pipe requirements</a>
              <a class="ssv-card-body ssv-card ssv-link" href="/ss-304-316l-pipe-supplier-india">SS 304 and 316L pipe grade enquiries</a>
              <a class="ssv-card-body ssv-card ssv-link" href="/ss-sheet-supplier-vadodara">Stainless steel sheet and plate enquiries in Vadodara</a>
            </div>
          </div>
        </section>
      </PageLayout>
    </>
  );
}
