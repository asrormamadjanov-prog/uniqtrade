import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Boxes, Cable, ChevronRight, CircleDot, Cog, Factory, Globe2, PackageCheck, Search, ShieldCheck, Truck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { content, images } from "@/lib/content";

const capabilities = [
  { icon: Search, title: "Global sourcing", text: "Supplier identification and procurement support for specified industrial parts and equipment." },
  { icon: Cog, title: "Technical understanding", text: "Working from OEM references, equipment models, drawings and technical specifications." },
  { icon: ShieldCheck, title: "Requirement review", text: "Review of available product data, origin information and commercial documentation." },
  { icon: Truck, title: "Delivery coordination", text: "Coordination of purchasing and delivery requirements in line with agreed terms." },
];

const steps = [
  ["01", "Submit your requirement", "Share the OEM part number, equipment model, drawing or specification."],
  ["02", "Technical review", "We clarify the application, quantity and critical technical parameters."],
  ["03", "Source identification", "We identify potential manufacturers and supply channels."],
  ["04", "Commercial proposal", "You receive available technical, pricing and delivery information."],
  ["05", "Order coordination", "Following approval, we coordinate procurement and shipment."],
];

export default function Home() {
  const c = content.en;
  return <>
    <SiteHeader lang="en" />
    <main className="premium-home">
      <section className="ph-hero">
        <div className="ph-hero-photo"><Image src={images.hero} alt="Industrial compressor and process equipment" fill priority sizes="100vw" /></div>
        <div className="ph-hero-shade" />
        <div className="ph-container ph-hero-inner">
          <div className="ph-kicker"><span /> U.S.-BASED INDUSTRIAL SUPPLY COMPANY</div>
          <h1>Keeping industry<br /><em>moving forward.</em></h1>
          <p className="ph-hero-lead">Industrial spare parts, equipment and procurement support — sourced around your technical requirements.</p>
          <div className="ph-actions">
            <Link href="/contact" className="ph-button ph-button-accent">Discuss your requirement <ArrowUpRight size={17} /></Link>
            <Link href="/products" className="ph-button ph-button-ghost">Explore product range <ArrowRight size={17} /></Link>
          </div>
          <div className="ph-hero-foot"><span>UNIQ TRADE INCORPORATED</span><span>INDUSTRIAL PROCUREMENT · SOURCING · SUPPLY</span></div>
        </div>
      </section>

      <section className="ph-intro">
        <div className="ph-container ph-intro-grid">
          <div className="ph-section-index"><span>01 / COMPANY</span><div className="ph-index-line" /></div>
          <div>
            <p className="ph-overline">THE UNIQ TRADE APPROACH</p>
            <h2>More than a parts supplier.<br /><span>A procurement partner.</span></h2>
            <p className="ph-body-large">UNIQ TRADE INCORPORATED is a U.S.-based trading company focused on sourcing and supplying spare parts and components for demanding industrial applications.</p>
            <p className="ph-body">We help translate equipment requirements into practical sourcing activity — from identifying a suitable supply channel to coordinating procurement and delivery.</p>
            <Link href="/about" className="ph-text-link">Discover UNIQ TRADE <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="ph-products">
        <div className="ph-container">
          <div className="ph-section-head">
            <div><p className="ph-overline">02 / PRODUCT PORTFOLIO</p><h2>Parts that keep<br /><span>operations running.</span></h2></div>
            <div className="ph-head-aside"><p>Focused supply categories for critical industrial equipment, maintenance requirements and plant operations.</p><Link href="/products" className="ph-text-link">View all categories <ArrowUpRight size={16} /></Link></div>
          </div>
          <div className="ph-product-grid">
            {c.products.map(([title, description, image], i) => (
              <Link href="/products" className="ph-product-card" key={title}>
                <div className="ph-product-image"><Image src={image} alt={title} fill sizes="(max-width: 700px) 100vw, 33vw" /><span className="ph-product-number">0{i + 1}</span><span className="ph-product-arrow"><ArrowUpRight size={18} /></span></div>
                <div className="ph-product-copy"><h3>{title}</h3><p>{description}</p><span className="ph-card-link">Explore category <ChevronRight size={14} /></span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ph-industries">
        <div className="ph-container">
          <div className="ph-section-head ph-light-head">
            <div><p className="ph-overline">03 / INDUSTRIES</p><h2>Built around<br /><span>industrial demand.</span></h2></div>
            <p className="ph-head-description">Procurement support for operators, maintenance teams, engineering contractors and industrial buyers.</p>
          </div>
          <div className="ph-industry-grid">
            {c.industries.map(([title, description, image], i) => (
              <Link href="/industries" className="ph-industry-card" key={title}>
                <Image src={image} alt={title} fill sizes="(max-width: 700px) 100vw, 50vw" />
                <div className="ph-industry-shade" /><span className="ph-industry-number">0{i + 1}</span>
                <div className="ph-industry-copy"><h3>{title}</h3><p>{description}</p><span>Industry overview <ArrowUpRight size={15} /></span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ph-capabilities">
        <div className="ph-container ph-cap-grid">
          <div className="ph-cap-sticky"><p className="ph-overline">04 / OUR CAPABILITIES</p><h2>From technical<br />request to<br /><span>coordinated supply.</span></h2><p className="ph-body">A structured approach designed to make industrial procurement clearer, more traceable and easier to manage.</p><Link href="/why-uniq" className="ph-text-link">Why work with us <ArrowUpRight size={16} /></Link></div>
          <div className="ph-cap-list">
            {capabilities.map(({icon: Icon, title, text}, i) => <div className="ph-cap-item" key={title}><span className="ph-cap-number">0{i + 1}</span><div className="ph-cap-icon"><Icon size={22} strokeWidth={1.5} /></div><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="ph-cap-arrow" size={18} /></div>)}
            <div className="ph-cap-note"><BadgeCheck size={19} /><span>Every enquiry is assessed against the information and documentation available for the requested item.</span></div>
          </div>
        </div>
      </section>

      <section className="ph-process">
        <div className="ph-container">
          <div className="ph-section-head ph-light-head">
            <div><p className="ph-overline">05 / HOW WE WORK</p><h2>A clear route<br /><span>to the right supply.</span></h2></div>
            <p className="ph-head-description">A transparent workflow, with technical and commercial details clarified before an order is confirmed.</p>
          </div>
          <div className="ph-steps">{steps.map(([n, title, text]) => <div className="ph-step" key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
          <Link href="/how-we-work" className="ph-light-link">See our process <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="ph-quote">
        <div className="ph-quote-image"><Image src={images.compressor} alt="Industrial compressor installation" fill sizes="100vw" /></div><div className="ph-quote-overlay" />
        <div className="ph-container ph-quote-content"><p className="ph-overline">06 / START A CONVERSATION</p><h2>Have a part number?<br /><em>Let's find the right source.</em></h2><p>Send us your equipment model, OEM reference, drawing or specification. Our team will review the requirement and advise on the next steps.</p><Link href="/contact" className="ph-button ph-button-accent">Submit an RFQ <ArrowUpRight size={17} /></Link></div>
      </section>
    </main>
    <SiteFooter lang="en" />
  </>;
}
