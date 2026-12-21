/**
 * /ss-310-pipe-supplier-india
 * Target: "SS 310 pipe supplier India", "SS 310S high temperature pipe",
 * "stainless steel 310 seamless pipe India"
 */
import { Title, Meta, Link } from "@solidjs/meta";
import { RelatedPages } from "../components/RelatedPages";

const GRADES = [
  { grade: "SS 310", designation: "TP310 / project-specified designation", distinction: "Confirm composition limits and product specification", enquiry: "Grade, standard, dimensions, quantity and service conditions" },
  { grade: "SS 310S", designation: "TP310S", distinction: "Lower-carbon 310-family designation", enquiry: "Confirm the required designation rather than substituting 310" },
  { grade: "SS 310H", designation: "TP310H", distinction: "Controlled-carbon 310-family designation", enquiry: "Use only when required by the governing project specification" },
  { grade: "310-family alternatives", designation: "Project-specific", distinction: "Do not assume equivalence with TP310/TP310S/TP310H", enquiry: "Provide the complete material designation and standard" },
];

const FAQS = [
  { q: "What is the maximum temperature for SS 310/310S pipe?", a: "The service temperature for SS 310/310S depends on the grade, environment, design and applicable specification. Have a qualified engineer confirm suitability for the intended operating conditions. Product details shown on this page are enquiry references and require technical confirmation." },
  { q: "What is the difference between SS 310, 310S and 310H?", a: "SS 310, 310S and 310H have distinct composition and application requirements. Confirm the required grade against the governing specification and service conditions with a qualified technical professional. The grades shown here are enquiry references; confirm whether a specific grade can be offered for your order." },
  { q: "What sizes of SS 310 pipe can I enquire about?", a: "The size and schedule details shown on this page are enquiry references, not a stock commitment. Include your required grade, dimensions, schedule and quantity so the team can confirm whether the specification can be offered for your order." },
  { q: "Which industries use SS 310 pipe in India?", a: "SS 310-family materials may be specified for elevated-temperature applications. The correct grade and product form depend on service conditions and the governing specification; confirm material suitability with a qualified engineer." },
  { q: "What is the price of SS 310 pipe in India?", a: "No fixed price is published. Pricing depends on the confirmed grade, product form, dimensions, quantity and order requirements. Contact Creative Metal Industries with your specification to request a quotation. Availability, source and terms must be confirmed for the specific order." },
];

const SCHEMA = JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://www.creativemetalind.com"},{"@type":"ListItem","position":2,"name":"SS 310 Pipe Supplier India","item":"https://www.creativemetalind.com/ss-310-pipe-supplier-india"}]}]});
const FAQ_SCHEMA = JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQS.map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))});

export default function Ss310PipeSupplierIndia() {
  return (
    <>
      <Title>SS 310 &amp; 310S Pipe Supplier in India | Grade Enquiries</Title>
      <Meta name="robots" content="index, follow, max-image-preview:large" />
      <Meta name="description" content="SS 310 and 310S pipe supplier enquiries in India. Send the grade designation, pipe standard, dimensions, quantity, service conditions and document requirements." />
      <Link rel="canonical" href="https://www.creativemetalind.com/ss-310-pipe-supplier-india" />
      <Meta property="og:title" content="SS 310 & 310S Pipe Supplier in India | Grade Enquiries" />
      <Meta property="og:type" content="website" />
      <Meta property="og:description" content="Enquire about SS 310 pipe specifications for high-temperature applications. Share your grade, dimensions and order requirements to request a quotation." />
      <Meta property="og:url" content="https://www.creativemetalind.com/ss-310-pipe-supplier-india" />
      <Meta property="og:image" content="https://www.creativemetalind.com/og-image.jpg" />
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:title" content="SS 310 & 310S Pipe Supplier in India | Grade Enquiries" />
      <Meta name="twitter:description" content="Enquire about SS 310 pipe specifications. Confirm the requested grade, dimensions, availability and order terms for a quotation." />
      <script type="application/ld+json" innerHTML={SCHEMA} />
      <script type="application/ld+json" innerHTML={FAQ_SCHEMA} />

      <nav style={{background:"#fff","border-bottom":"1px solid #e5e7eb",padding:"1rem 1.5rem",display:"flex","align-items":"center",gap:"1rem"}}>
        <a href="/"><img src="/logo_cmi.png" alt="Creative Metal Industries — SS 310 Pipe Supplier India" width="140" height="71" /></a>
        <div style={{flex:1}} />
        <a href="/#contact" style={{background:"#E8821A",color:"#fff",padding:"0.5rem 1.2rem","border-radius":"6px","font-weight":"700","font-size":"0.85rem","text-decoration":"none"}}>Get Quote</a>
      </nav>
      <div style={{background:"#f9fafb","border-bottom":"1px solid #e5e7eb",padding:"0.6rem 1.5rem","font-size":"0.82rem",color:"#6b7280"}}>
        <a href="/" style={{color:"#E8821A","text-decoration":"none"}}>Home</a><span style={{margin:"0 0.5rem"}}>{"\u203A"}</span>
        <span>SS 310 Pipe Supplier India</span>
      </div>

      <main id="main-content" tabindex="-1" style={{"max-width":"960px",margin:"0 auto",padding:"3rem 1.5rem"}}>
        <div style={{"margin-bottom":"2.5rem","text-align":"center"}}>
          <h1 style={{"font-size":"clamp(1.8rem,4vw,2.6rem)","font-weight":"800",color:"#111827",margin:"0 0 1rem","line-height":"1.2"}}>
            SS 310 &amp; 310S Pipe Supplier in India
          </h1>
          <p style={{"font-size":"1.05rem",color:"#374151","line-height":"1.8","max-width":"750px",margin:"0 auto"}}>
            This page is dedicated to SS 310-family pipe grade enquiries. Send the exact designation required by the project, pipe standard, seamless or welded form, dimensions, quantity, service conditions and documentation clauses. Material suitability and any proposed grade substitution require engineering approval.
          </p>
        </div>

        {/* Grade Table */}
        <h2 style={{"font-size":"1.4rem","font-weight":"700",color:"#111827",margin:"2.5rem 0 1rem","border-bottom":"2px solid #E8821A","padding-bottom":"0.5rem"}}>SS 310, 310S and 310H Enquiry Distinctions</h2>
        <div style={{overflow:"auto",border:"1px solid #e5e7eb","border-radius":"10px","margin-bottom":"2rem"}}>
          <table style={{width:"100%","border-collapse":"collapse","font-size":"0.85rem","min-width":"800px"}}>
            <thead><tr style={{background:"linear-gradient(135deg,#E8821A,#d85c2a)",color:"#fff"}}><th style={{padding:"0.7rem 0.8rem","text-align":"left"}}>Grade family</th><th style={{padding:"0.7rem 0.8rem"}}>Designation reference</th><th style={{padding:"0.7rem 0.8rem"}}>Procurement distinction</th><th style={{padding:"0.7rem 0.8rem"}}>Information to provide</th></tr></thead>
            <tbody>
              {GRADES.map((g,i) => (
                <tr style={{background:i%2===0?"#fff":"#f9fafb"}}><td style={{padding:"0.6rem 0.8rem","font-weight":"700"}}>{g.grade}</td><td style={{padding:"0.6rem 0.8rem"}}>{g.designation}</td><td style={{padding:"0.6rem 0.8rem"}}>{g.distinction}</td><td style={{padding:"0.6rem 0.8rem",color:"#4b5563"}}>{g.enquiry}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Specifications */}
        <h2 style={{"font-size":"1.4rem","font-weight":"700",color:"#111827",margin:"2.5rem 0 1rem","border-bottom":"2px solid #E8821A","padding-bottom":"0.5rem"}}>Specifications & Technical Details</h2>
        <div style={{display:"grid","grid-template-columns":"repeat(auto-fit,minmax(280px,1fr))",gap:"1rem","margin-bottom":"2rem"}}>
          {[
            {label:"Pipe standard",value:"State the governing ASTM/ASME or project specification and edition"},
            {label:"Exact grade",value:"Specify TP310, TP310S, TP310H or the complete project designation"},
            {label:"Pipe form",value:"State seamless or welded exactly as required by the project"},
            {label:"Dimensions",value:"Provide NPS or outside diameter, wall thickness or schedule, and length"},
            {label:"Service conditions",value:"Provide design temperature, process environment and applicable design code for engineering review"},
            {label:"Testing",value:"List required tests and acceptance clauses; confirm applicability per order"},
            {label:"Documentation",value:"Specify required certificates and inspection documents; confirm scope for the specific order"},
            {label:"Source",value:"Confirm the offered source and supporting documentation for the specific order"},
          ].map(s => (
            <div style={{background:"#f9fafb",border:"1px solid #e5e7eb","border-radius":"8px",padding:"1rem"}}>
              <span style={{"font-size":"0.78rem",color:"#6b7280","text-transform":"uppercase","letter-spacing":"0.05em"}}>{s.label}</span>
              <p style={{"font-size":"0.92rem","font-weight":"700",color:"#111827",margin:"0.25rem 0 0"}}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Applications */}
        <h2 style={{"font-size":"1.4rem","font-weight":"700",color:"#111827",margin:"2.5rem 0 1rem","border-bottom":"2px solid #E8821A","padding-bottom":"0.5rem"}}>Elevated-Temperature Project Enquiries</h2>
        <div style={{background:"#f9fafb",border:"1px solid #e5e7eb","border-radius":"10px",padding:"1.5rem","margin-bottom":"2rem"}}>
          <p style={{"font-size":"0.92rem",color:"#374151","line-height":"1.9",margin:0}}>SS 310-family materials may be considered in projects involving elevated-temperature oxidation conditions, but this page does not assign a maximum service temperature or approve the material for a specific furnace, kiln, petrochemical or power application. Provide the complete operating conditions and governing design documents so the responsible engineer can confirm grade and product-form suitability.</p>
        </div>

        <p style={{"font-size":"0.92rem",color:"#4b5563","line-height":"1.8","margin-bottom":"2rem"}}>For general stainless-steel pipe enquiries, visit the <a href="/ss-pipe-supplier" style={{color:"#E8821A","font-weight":"600"}}>national SS pipe supplier page</a>. For seamless-only requirements, use the <a href="/ss-seamless-pipe-supplier-india" style={{color:"#E8821A","font-weight":"600"}}>SS seamless pipe page</a>.</p>

        <h2 style={{"font-size":"1.4rem","font-weight":"700",color:"#111827",margin:"2.5rem 0 1rem","border-bottom":"2px solid #E8821A","padding-bottom":"0.5rem"}}>Service Data to Include in an SS 310-Family RFQ</h2>
        <ul style={{"font-size":"0.92rem",color:"#374151","line-height":"1.9","padding-left":"1.25rem"}}>
          <li>Exact TP/UNS or project grade designation, with no substitution unless the buyer approves it.</li>
          <li>Governing product standard and edition, plus the applicable design code and project clauses.</li>
          <li>Seamless or welded pipe form, NPS/NB or outside diameter, wall thickness or schedule, length and ends.</li>
          <li>Design and operating temperature, including whether service is continuous, intermittent or cyclic.</li>
          <li>Process atmosphere or media and other service conditions needed for the buyer's engineering review.</li>
          <li>Required tests, certificates and inspection clauses copied from the purchase specification.</li>
          <li>Quantity, destination and requested date for order-specific commercial and logistics review.</li>
        </ul>
        <p style={{"font-size":"0.88rem",color:"#4b5563","line-height":"1.7","margin-bottom":"2rem"}}>
          Review the quotation for the offered grade, pipe form, standard, dimensions, documentation, source when required, availability, lead time and commercial terms. This page does not approve SS 310-family material for a particular temperature or process environment.
        </p>

        {/* FAQ */}
        <h2 style={{"font-size":"1.4rem","font-weight":"700",color:"#111827",margin:"2.5rem 0 1rem","border-bottom":"2px solid #E8821A","padding-bottom":"0.5rem"}}>Frequently Asked Questions — SS 310 Pipe</h2>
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
          <h2 style={{color:"#fff","font-size":"1.5rem","font-weight":"800","margin-bottom":"0.75rem"}}>Enquire About SS 310/310S Pipe Requirements</h2>
          <p style={{color:"rgba(255,255,255,0.9)","margin-bottom":"1.5rem"}}>Send your specification to request a quotation and confirm availability, documentation and delivery terms for the order.</p>
          <div style={{display:"flex",gap:"1rem","justify-content":"center","flex-wrap":"wrap"}}>
            <a href="tel:+919998280619" style={{background:"#fff",color:"#E8821A","font-weight":"800",padding:"0.75rem 1.5rem","border-radius":"8px","text-decoration":"none"}}>📞 +91 99982 80619</a>
            <a href="https://wa.me/919998280619?text=Hi%2C+I+need+SS+310+pipe+quote" target="_blank" rel="noopener" style={{background:"#25D366",color:"#fff","font-weight":"800",padding:"0.75rem 1.5rem","border-radius":"8px","text-decoration":"none"}}>💬 WhatsApp</a>
            <a href="/#contact" style={{background:"rgba(255,255,255,0.15)",color:"#fff",border:"2px solid rgba(255,255,255,0.5)","font-weight":"700",padding:"0.75rem 1.5rem","border-radius":"8px","text-decoration":"none"}}>Send Enquiry →</a>
          </div>
        </div>

        {/* Internal Links */}
        <div style={{"margin-top":"3rem"}}>
          <h3 style={{"font-size":"1.1rem","font-weight":"700",color:"#111827","margin-bottom":"1rem"}}>Related Products</h3>
          <div style={{display:"grid","grid-template-columns":"repeat(auto-fit,minmax(200px,1fr))",gap:"0.75rem"}}>
            {[
              {href:"/ss-310s-plate-supplier-india", label:"SS 310S Plate Supplier"},
              {href:"/ss-321-pipe-supplier-india", label:"SS 321 Pipe (Stabilized)"},
              {href:"/ss-904l-pipe-supplier-india", label:"SS 904L Pipe (Acid Resistant)"},
              {href:"/alloy-steel-pipe-supplier-india", label:"Alloy Steel P91/P22 Pipe"},
              {href:"/inconel-pipe-supplier-india", label:"Inconel 625/600 Pipe"},
              {href:"/duplex-steel-supplier-vadodara", label:"Duplex 2205/2507 Supplier"},
            ].map(l => (
              <a href={l.href} style={{background:"#f9fafb",border:"1px solid #e5e7eb","border-radius":"8px",padding:"0.75rem 1rem","font-size":"0.85rem","font-weight":"600",color:"#E8821A","text-decoration":"none"}}>{l.label} →</a>
            ))}
          </div>
        </div>
      
        <RelatedPages currentPath="/ss-310-pipe-supplier-india" />
      </main>

      <footer style={{background:"#111827",color:"#9ca3af",padding:"2rem 1.5rem","text-align":"center","font-size":"0.82rem"}}>
        <p style={{"margin-bottom":"0.5rem"}}><strong style={{color:"#fff"}}>Creative Metal Industries</strong> — SS 310 Pipe Supplier India | Vadodara, Gujarat</p>
        <p style={{margin:0}}>F-3, Loha Bhavan, Lakkadpitha Rd, Vadodara 390001 | <a href="tel:+919998280619" style={{color:"#E8821A"}}>+91 99982 80619</a> | <a href="https://www.creativemetalind.com" style={{color:"#E8821A"}}>creativemetalind.com</a></p>
      </footer>
    </>
  );
}
