/**
 * /duplex-2205-plate-supplier-india
 * Target: "Duplex 2205 plate supplier India", "S31803 plate",
 * "duplex stainless steel 2205 plate India"
 */
import { Title, Meta, Link } from "@solidjs/meta";
import { PageLayout } from "../components/Layout";

import { createMemo, createSignal, Show } from "solid-js";
import { calculateDuplexPlateWeight } from "../lib/stainless-flat-weight";

const title = "Duplex 2205 Plate Supplier in India | UNS S32205";
const heading = "Duplex 2205 Plate Supplier in India";
const origin = "https://www.creativemetalind.com";
const url = origin + "/duplex-2205-plate-supplier-india";
const image = "/img/duplex-2205-flat-products.webp";
const description = "Enquire for Duplex 2205 plates from CMI. ASTM A240 UNS S31803 and S32205 requirements, dimensions, documentation and pricing.";

function PlateEstimator() {
  const fields = ["Length (mm)", "Width (mm)", "Thickness (mm)", "Quantity (plates)", "Optional rate (₹/kg)"];
  const [values, setValues] = createSignal(["2000", "1000", "10", "5", ""]);
  const estimate = createMemo(() => {
    const [length, width, thickness, count, rate] = values();
    return calculateDuplexPlateWeight(+length, +width, +thickness, +count, rate === "" ? undefined : +rate);
  });
  const format = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
  return <section aria-labelledby="estimate" style={{background:"#f9fafb", padding:"1.5rem", "border-radius":"10px"}}>
    <h2 id="estimate">Duplex 2205 plate weight and cost calculator</h2>
    <p>Enter finished rectangular dimensions in millimetres. The calculator converts the volume to cubic metres and multiplies by a nominal duplex 2205 density of 7800 kg/m³. Thickness tolerances and cut allowances can change the actual mass. Theoretical weight is a material estimate, not a structural design tool or certified billing weight. Enter your own rate to estimate material cost before cutting, freight and GST.</p>
    <div style={{display:"grid", gap:"1rem", "grid-template-columns":"repeat(auto-fit,minmax(min(100%, 180px),1fr))"}}>
      {fields.map((label, i) => <label>{label}<input type="number" min={i === 3 ? 1 : 0} step={i === 3 ? 1 : "any"} required={i < 4} value={values()[i]} onInput={e => { const value = e.currentTarget.validity.badInput ? "NaN" : e.currentTarget.value; setValues(previous => previous.map((old, j) => j === i ? value : old)); }} style={{display:"block", width:"100%", padding:"0.5rem"}} /></label>)}
    </div>
    <p aria-live="polite"><Show when={estimate()} fallback="Enter positive dimensions, a whole number of plates and a non-negative rate or leave the rate blank.">{r => <>Per plate: <strong>{format.format(r().weightPerPlate)} kg</strong> · Total: <strong>{format.format(r().totalWeight)} kg</strong>{r().estimatedCost != null && <> · Estimated material cost: ₹{format.format(r().estimatedCost!)}</>}</>}</Show></p>
  </section>;
}

const FAQS = [
  { q: "What details should I provide for a Duplex 2205 plate enquiry?", a: "Provide the grade and designation shown in your project documents, applicable plate specification, required thickness and width, quantity, delivery destination and any inspection or documentation clauses. State whether cutting or other processing is required so it can be addressed in the enquiry." },
  { q: "Can I substitute S31803 and S32205?", a: "Do not assume grade equivalence or substitute one designation for another. Follow the project specification and have the responsible engineer approve any proposed substitution." },
  { q: "Is Duplex 2205 plate currently in stock?", a: "Current availability is not confirmed by this page. Include the required designation, plate specification, dimensions and quantity in an enquiry for order-specific review." },
];

const SCHEMA = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": url + "#webpage", url, name: title, description, image: origin + image,
      publisher: { "@id": origin + "/#organization" }, isPartOf: { "@id": origin + "/#website" }, breadcrumb: { "@id": url + "#breadcrumb" } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
      { "@type": "ListItem", position: 2, name: heading, item: url }
    ] }
  ]
});
const FAQ_SCHEMA = JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQS.map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))});

export default function Duplex2205PlateSupplierIndia() {
  return (
    <>
      <Title>{title}</Title>
      <Meta name="robots" content="index, follow, max-image-preview:large" />
      <Meta name="description" content={description} />
      <Link rel="canonical" href="https://www.creativemetalind.com/duplex-2205-plate-supplier-india" />
      <Meta property="og:title" content={title} />
      <Meta property="og:type" content="website" />
      <Meta property="og:description" content={description} />
      <Meta property="og:url" content="https://www.creativemetalind.com/duplex-2205-plate-supplier-india" />

      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:title" content={title} />
      <Meta name="twitter:description" content={description} />

      <script type="application/ld+json" innerHTML={SCHEMA} />
      <script type="application/ld+json" innerHTML={FAQ_SCHEMA} />

      <PageLayout active="Products" breadcrumb={[{ label: "Home", href: "/" }, { label: heading }]}>
      <article style={{"max-width":"960px",margin:"0 auto",padding:"3rem 1.5rem"}}>
        <div style={{"margin-bottom":"2.5rem","text-align":"center"}}>
          <h1 style={{"font-size":"clamp(1.8rem,4vw,2.6rem)","font-weight":"800",color:"#111827",margin:"0 0 1rem","line-height":"1.2"}}>
            {heading}
          </h1>
          <p style={{"font-size":"1.05rem",color:"#374151","line-height":"1.8","max-width":"750px",margin:"0 auto"}}>
            Send Creative Metal Industries your plate schedule or cutting list for an order-specific quotation. Identify UNS S31803 or S32205 and any inspection hold points so the offer addresses the material your project requires.
          </p>
          <a href="/#contact">Request a Duplex 2205 plate quotation →</a>
        </div>

        <h2 style={{"font-size":"1.4rem","font-weight":"700",color:"#111827",margin:"2.5rem 0 1rem","border-bottom":"2px solid #E8821A","padding-bottom":"0.5rem"}}>Prepare a Duplex 2205 Plate Enquiry</h2>
        <div style={{background:"#f9fafb",border:"1px solid #e5e7eb","border-radius":"10px",padding:"1.5rem","margin-bottom":"2rem"}}>
          <p style={{"font-size":"0.92rem",color:"#374151","line-height":"1.8",margin:0}}>Include the project-designated grade/UNS, plate specification and edition, thickness, width and length, quantity, inspection clauses, required certificates, destination and requested delivery date. State delivery condition separately from surface finish: for example, an annealed condition and a pickled finish. Identify whether tolerances apply to the parent plate or finished blank.</p>
        </div>

        <figure><img src={image} alt="Overlapping flat metal sheets with exposed edges" width="640" height="640" decoding="async" fetchpriority="high" style={{width:"100%", height:"220px", "object-fit":"cover"}} /><figcaption>Illustration of flat material; not a photograph of a certified heat or current inventory.</figcaption></figure>
        <section>
          <h2>Which 2205 designation belongs on the purchase order?</h2>
          <p>Duplex 2205 has a ferritic/austenitic microstructure. It contains both ferrite and austenite, not a fixed 50:50 phase ratio. Chemistry, heat treatment and the welding thermal cycle affect the balance. If phase balance is an acceptance criterion, specify the sampling location, method and limits.</p>
          <p>UNS S32205 has tighter chromium, molybdenum and nitrogen minima than S31803: 22.0% Cr, 3.0% Mo and 0.14% N by mass versus 21.0%, 2.5% and 0.08%, respectively. EN 1.4462 is the European designation commonly associated with 2205. Neither that designation nor the name “2205” establishes dual certification. If both UNS grades are required, ask for both on the mill certificate and check the heat against each ordered specification.</p>
          <h2>Order plate to a flat-product standard</h2>
          <ul>
            <li><strong>ASTM A240/A240M:</strong> specify the plate grade and edition. ASTM A480/A480M supplies general requirements, including applicable dimensional tolerances; state any tighter drawing tolerance.</li>
            <li><strong>ASME SA-240/SA-240M:</strong> for code work, use the material specification and edition required by the vessel design. Do not accept an ASTM-only certificate without code review.</li>
            <li><strong>EN 10088-2:</strong> technical delivery conditions for corrosion-resistant flat products for general purposes. Specify the steel number, finish and delivery condition; this is not a blanket pressure-equipment approval.</li>
          </ul>
          <p>ASTM A790 is for duplex pipe, A789 for tubing, and A182 F51/F60 for forged piping components. None is a plate purchase specification, even when the alloy family matches.</p>
          <h2>2205, 316L or super duplex 2507?</h2>
          <p>Compared with austenitic 316L, 2205 generally offers higher yield strength and better resistance to chloride stress corrosion cracking (SCC), but it is not immune. Super duplex 2507 generally offers greater resistance to chloride pitting than 2205. PREN (pitting resistance equivalent number) ranks nominal chemistries using chromium, molybdenum and nitrogen; it does not predict service life or an allowable chloride concentration.</p>
          <p>Have the responsible engineer assess temperature, chloride concentration, pH, crevices and tensile stresses before changing grades or reducing thickness. Obtain fabrication approval for forming and the qualified welding procedure, including heat input, interpass temperature and post-weld surface treatment.</p>
          <h2>Inspection and traceability before cutting</h2>
          <p>If ASTM A923 testing for detrimental intermetallic phases is required, agree the applicable method, sampling and acceptance criteria before quotation. Specify ultrasonic testing (UT) coverage and acceptance class, positive material identification (PMI) method, and Charpy impact test temperature, orientation and energy where required. Routine handheld XRF does not verify nitrogen or replace a heat analysis.</p>
          <p>Ask how heat numbers transfer from parent plate to each blank, and match the marking plan to the certificate’s heat chemistry, mechanical results and delivery condition. Separate mandatory tests in the ordered edition from supplementary or witnessed tests agreed before release.</p>
        </section>
        <PlateEstimator />
        <section>
          <h2>Duplex 2205 plate price per kg: comparing quotations</h2>
          <ol>
            <li><strong>Match the specification.</strong> If the drawing calls for ASTM A240/A240M, quote its edition and the exact UNS designation. Ask for written clarification if the drawing says only “2205”.</li>
            <li><strong>Define the deliverable.</strong> Distinguish a full parent plate from cut blanks. Attach the drawing, finished dimensions, tolerance, edge condition and quantity per size. Ask whether the quoted weight includes offcuts.</li>
            <li><strong>Check traceability.</strong> Specify any EN 10204 3.1 inspection document or third-party witness requirement before ordering. Match heat numbers on the plate or cut pieces to the mill test certificate.</li>
            <li><strong>Compare landed cost.</strong> Request separate figures for material, cutting, packing, freight to your PIN code and GST. Confirm actual versus theoretical billing weight, offer validity and dispatch date.</li>
          </ol>
          <p><strong>Example RFQ:</strong> Please quote five 2000 × 1000 × 10 mm plates, UNS S32205, to the specification and edition on the attached drawing. Confirm heat traceability, inspection documents, billing weight and freight to the delivery PIN code.</p>
          <h3>Specification and supplier references</h3>
          <p>For producer data, consult <a href="https://www.atimaterials.com/Products/Pages/ati-2205.aspx">ATI’s 2205 plate chemistry and physical properties</a> and <a href="https://www.outokumpu.com/en/products/product-ranges/forta">Outokumpu’s Forta duplex grades</a>. Producer data is a selection aid, not a certificate for the offered heat.</p>
          <p><a href="https://store.astm.org/a0240_a0240m-26.html">ASTM’s A240/A240M-26 listing</a> identifies the plate, sheet and strip specification. Use the edition required by the purchase order.</p>
        </section>

        {/* FAQ */}
        <h2 style={{"font-size":"1.4rem","font-weight":"700",color:"#111827",margin:"2.5rem 0 1rem","border-bottom":"2px solid #E8821A","padding-bottom":"0.5rem"}}>Frequently Asked Questions — Duplex 2205 Plate</h2>
        <div style={{display:"flex","flex-direction":"column",gap:"1rem","margin-bottom":"2rem"}}>
          {FAQS.map(f => (
            <details style={{background:"#f9fafb",border:"1px solid #e5e7eb","border-radius":"10px",padding:"1.1rem 1.4rem"}}>
              <summary style={{"font-weight":"700","font-size":"0.95rem",color:"#111827",cursor:"pointer"}}>{f.q}</summary>
              <p style={{"font-size":"0.9rem",color:"#374151","line-height":"1.7","margin-top":"0.75rem","margin-bottom":0}}>{f.a}</p>
            </details>
          ))}
        </div>

        {/* CTA */}
        <div style={{background:"linear-gradient(135deg,#E8821A,#d85c2a)","border-radius":"12px",padding:"2.5rem","text-align":"center","margin-top":"3rem"}}>
          <h2 style={{color:"#fff","font-size":"1.5rem","font-weight":"800","margin-bottom":"0.75rem"}}>Need Duplex 2205 Plates? Send an Enquiry</h2>
          <p style={{color:"rgba(255,255,255,0.9)","margin-bottom":"1.5rem"}}>Send the project specification and plate dimensions for an order-specific enquiry.</p>
          <div style={{display:"flex",gap:"1rem","justify-content":"center","flex-wrap":"wrap"}}>
            <a href="tel:+919998280619" style={{background:"#fff",color:"#a94d08","font-weight":"800",padding:"0.75rem 1.5rem","border-radius":"8px","text-decoration":"none"}}>📞 +91 99982 80619</a>
            <a href="https://wa.me/919998280619?text=Hi%2C+I+need+Duplex+2205+plate+quote" target="_blank" rel="noopener" style={{background:"#25D366",color:"#111827","font-weight":"800",padding:"0.75rem 1.5rem","border-radius":"8px","text-decoration":"none"}}>💬 WhatsApp</a>
            <a href="/#contact" style={{background:"rgba(255,255,255,0.15)",color:"#fff",border:"2px solid rgba(255,255,255,0.5)","font-weight":"700",padding:"0.75rem 1.5rem","border-radius":"8px","text-decoration":"none"}}>Send Enquiry →</a>
          </div>
        </div>

        {/* Internal Links */}
        <div style={{"margin-top":"3rem"}}>
          <h3 style={{"font-size":"1.1rem","font-weight":"700",color:"#111827","margin-bottom":"1rem"}}>Related Products</h3>
          <div style={{display:"grid","grid-template-columns":"repeat(auto-fit,minmax(200px,1fr))",gap:"0.75rem"}}>
            {[
              {href:"/ss-sheet-supplier-vadodara", label:"Stainless steel sheet"},
              {href:"/duplex-steel-supplier-vadodara", label:"Duplex steel enquiries"},
              {href:"/ss-pipe-supplier", label:"Stainless steel pipe"},
              {href:"/super-duplex-2507-pipe-supplier", label:"Super Duplex 2507 Pipe"},
              {href:"/products", label:"All metal products"},
            ].map(l => (
              <a href={l.href} style={{background:"#f9fafb",border:"1px solid #e5e7eb","border-radius":"8px",padding:"0.75rem 1rem","font-size":"0.85rem","font-weight":"600",color:"#a94d08","text-decoration":"none"}}>{l.label} →</a>
            ))}
          </div>
        </div>

      </article>
      </PageLayout>
    </>
  );
}
