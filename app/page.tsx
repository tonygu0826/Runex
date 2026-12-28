import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, SiteFooter, SiteHeader } from "./components/site-chrome";

const title = "Canadian 3PL Warehousing, Fulfillment & FBA Prep | Runex";
const description = "Get a Canadian 3PL quote for pallet storage, order fulfillment, Amazon FBA prep or cross-docking. Share shipment volumes and destination postal codes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", title, description, url: "https://runexlogi.com/", siteName: "Runex Logistics Inc." },
};

const serviceCards = [
  {
    number: "01",
    title: "Warehousing & fulfillment",
    text: "Store pallets and cartons in Canada. Ship online orders and wholesale cases from the same stock, and restock returned items after inspection.",
    label: "Storage to delivery",
    linkLabel: "Pallet storage and order fulfillment",
    href: "/solutions/warehousing-fulfillment-canada",
  },
  {
    number: "02",
    title: "Amazon FBA prep",
    text: "Check incoming units, apply FNSKU labels and prepare cartons for the destinations in your Amazon shipment plan.",
    label: "Marketplace ready",
    linkLabel: "Amazon FBA prep in Canada",
    href: "/solutions/fba-ecommerce-prep-canada",
  },
  {
    number: "03",
    title: "Cross-docking & transport",
    text: "Unload containers, sort cartons by destination and move freight from one truck to another without putting it into storage.",
    label: "Transfers and delivery",
    linkLabel: "Cross-docking and delivery",
    href: "/solutions/transportation-cross-docking-canada",
  },
];

const solutionCards = [
  {
    type: "IMPORTERS & DISTRIBUTORS",
    title: "Keep inbound freight moving",
    text: "Importing goods from China or elsewhere? Send pre-sold pallets straight to customers. Keep the rest in short- or long-term storage for future orders.",
    links: [
      { label: "Plan unloading and distribution", href: "/solutions/transportation-cross-docking-canada" },
      { label: "Store inventory in Canada", href: "/solutions/warehousing-fulfillment-canada" },
    ],
  },
  {
    type: "E-COMMERCE BRANDS",
    title: "Where are you shipping next?",
    text: "For orders going to customers, choose pick and pack. For stock going to Amazon, choose FBA prep.",
    links: [
      { label: "Fulfill customer orders", href: "/solutions/warehousing-fulfillment-canada" },
      { label: "Prepare stock for Amazon FBA", href: "/solutions/fba-ecommerce-prep-canada" },
    ],
  },
  {
    type: "GROWING OPERATIONS",
    title: "Plan for peak inventory",
    text: "Need flexible warehouse space? Compare your usual pallet count with peak inventory so we can plan storage capacity and replenishment.",
    links: [{ label: "Explore warehouse storage", href: "/solutions/warehousing-fulfillment-canada" }],
  },
];

export default function Home() {
  return (
    <main id="top">
      <SiteHeader current="Home" />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow"><span /> Storage, distribution and FBA prep</p>
          <h1 id="hero-title">Canadian 3PL warehousing and fulfillment.</h1>
          <p className="hero-copy">
            Store pallets, fulfill online orders or prepare stock for Amazon FBA. Runex also coordinates cross-docking and transportation across Canada.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/contact">Get a Quote <Arrow /></Link>
            <Link className="button button-secondary" href="/solutions">Explore Solutions <Arrow /></Link>
          </div>
        </div>
        <div className="hero-image">
          <picture>
            <source type="image/webp" srcSet="/hero-production-640.webp 640w, /hero-production-960.webp 960w, /hero-production-1586.webp 1586w" sizes="(max-width: 980px) 100vw, 50vw" />
            <img src="/hero-production.jpg" alt="Distribution warehouse illustration with forklift and loading dock" width={1586} height={992} fetchPriority="high" decoding="async" />
          </picture>
          <div className="image-status">
            <span className="pulse" />
            <div><small>OPERATIONAL STATUS</small><strong>READY TO MOVE</strong></div>
          </div>
        </div>
        <div className="capability-rail" aria-label="Core capabilities">
          <div><b>01</b><span>Warehousing<br />& 3PL</span></div>
          <div><b>02</b><span>FBA Prep<br />& Fulfillment</span></div>
          <div><b>03</b><span>Transportation<br />& Distribution</span></div>
          <p><span>ONE TEAM</span> From dock to destination</p>
        </div>
      </section>

      <section className="services section-shell" id="services" aria-labelledby="services-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark"><span /> What we do</p>
            <h2 id="services-title">3PL services in Canada</h2>
          </div>
          <p>Runex coordinates receiving, inventory control, order preparation and distribution. Choose a service to see what it covers and what to send for a quote.</p>
        </div>
        <div className="service-grid">
          {serviceCards.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-meta"><span>{service.number}</span><small>{service.label}</small></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link href={service.href}>{service.linkLabel} <Arrow /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="solutions section-shell" id="solutions" aria-labelledby="solutions-title">
        <div className="solutions-intro">
          <p className="eyebrow"><span /> Built around your operation</p>
          <h2 id="solutions-title">What happens after your freight arrives?</h2>
          <p>Use the next destination and the time your goods will spend in the warehouse to plan the work.</p>
        </div>
        <div className="solution-list">
          {solutionCards.map((solution, index) => (
            <article key={solution.type}>
              <span>0{index + 1}</span>
              <div><small>{solution.type}</small><h3>{solution.title}</h3></div>
              <div className="solution-options">
                <p>{solution.text}</p>
                {solution.links.map(({ href, label }) => (
                  <Link key={href} href={href}>{label} <Arrow /></Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="operations" aria-labelledby="operations-title">
        <div className="operations-copy">
          <p className="eyebrow"><span /> One connected workflow</p>
          <h2 id="operations-title">From arrival to final delivery, every step has an owner.</h2>
          <p>Runex keeps warehouse work and transportation aligned, so freight does not sit waiting for the next team to take over.</p>
          <Link className="button button-primary" href="/contact">Plan your workflow <Arrow /></Link>
        </div>
        <div className="process" aria-label="Runex logistics process">
          <div><b>01</b><span /><h3>Receive</h3><p>Confirm arrival and match freight to the operating plan.</p></div>
          <div><b>02</b><span /><h3>Prepare</h3><p>Store, inspect, label, pick or cross-dock as required.</p></div>
          <div><b>03</b><span /><h3>Move</h3><p>Coordinate pickup, transfer and delivery with fewer handoffs.</p></div>
          <div><b>04</b><span /><h3>Confirm</h3><p>Close the loop with clear shipment and delivery updates.</p></div>
        </div>
      </section>

      <section className="about section-shell" id="about" aria-labelledby="about-title">
        <div className="about-panel">
          <div className="about-number">
            <div className="about-logo" aria-label="Runex Logistics Inc.">
              <img src="/runex-mark.svg" alt="" width="112" height="112" />
              <span><strong>RUNEX</strong><b>LOGISTICS INC.</b></span>
            </div>
            <small>RUNEX STANDARD</small>
          </div>
          <div className="about-copy">
            <p className="eyebrow dark"><span /> Why Runex</p>
            <h2 id="about-title">Responsive enough for daily operations. Structured enough for growth.</h2>
            <p>We built Runex around a simple idea: clients should not have to chase different providers to understand what is happening with their freight.</p>
            <div className="principles">
              <div><b>01</b><h3>Clear communication</h3><p>Direct answers and one team responsible for the next step.</p></div>
              <div><b>02</b><h3>Operational flexibility</h3><p>Warehouse and delivery plans that adjust to changing volume.</p></div>
              <div><b>03</b><h3>Reliable execution</h3><p>Practical processes designed to keep work moving.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div>
          <p className="eyebrow"><span /> Start a conversation</p>
          <h2 id="contact-title">Request a Canadian 3PL quote.</h2>
          <p>Send your origin, destination postal codes, shipment volume and target dates. Estimates are welcome.</p>
        </div>
        <a className="contact-link" href="mailto:info@runexlogi.com?subject=Runex%20Logistics%20Quote%20Request">
          <span><small>EMAIL OUR TEAM</small><strong>info@runexlogi.com</strong></span>
          <i><Arrow /></i>
        </a>
      </section>

      <SiteFooter />
    </main>
  );
}
