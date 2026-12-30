import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, SiteFooter, SiteHeader } from "../components/site-chrome";
import { services } from "./services";

export const metadata: Metadata = {
  title: "Canadian 3PL Services | Storage, FBA Prep & Cross-Docking",
  description: "Compare Canadian warehousing, e-commerce fulfillment, FBA prep and cross-docking. See what to include in a Runex quote for each destination.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Runex Logistics solutions",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        provider: { "@type": "Organization", name: "Runex Logistics Inc.", url: "https://runexlogi.com" },
        areaServed: { "@type": "Country", name: "Canada" },
        url: `https://runexlogi.com/solutions/${service.slug}`,
      },
    })),
  };

  return (
    <main className="interior-page">
      <SiteHeader current="Solutions" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      <section className="page-hero">
        <p className="eyebrow"><span /> Connected logistics services</p>
        <h1>3PL solutions in Canada.</h1>
        <p>Need to store pallets, ship online orders or prepare inventory for Amazon FBA? If the next truck is already booked, ask about cross-docking instead of storage.</p>
      </section>

      <section className="detail-section" aria-labelledby="solutions-heading">
        <div className="detail-intro">
          <div>
            <p className="eyebrow dark"><span /> What we handle</p>
            <h2 id="solutions-heading">How do I compare 3PL providers in Canada?</h2>
          </div>
          <p>Ask Runex and other third-party logistics providers to quote the same month of shipments. For <Link href="/solutions/warehousing-fulfillment-canada">warehousing and order fulfillment</Link>, compare receiving fees, pallet storage at peak volume, order preparation and delivery to the same postal codes. If you want one 3PL contract, confirm who books each carrier and who handles a missed pickup.</p>
        </div>
        <div className="detail-grid">
          {services.map((service) => (
            <article className="detail-card" key={service.slug}>
              <span>{service.number}</span>
              <h2>{service.shortTitle}</h2>
              <p>{service.summary}</p>
              <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <Link href={`/solutions/${service.slug}`}>Explore {service.shortTitle.toLowerCase()} <Arrow /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="workflow-band" aria-labelledby="workflow-heading">
        <div>
          <p className="eyebrow"><span /> How it works</p>
          <h2 id="workflow-heading">How to compare a 3PL quote by destination.</h2>
        </div>
        <ol>
          <li><b>01</b><span><strong>Map the route</strong>List the origin, city, province and postal code for each delivery.</span></li>
          <li><b>02</b><span><strong>Split the load</strong>Show how many pallets, cartons or orders go to each destination.</span></li>
          <li><b>03</b><span><strong>Separate charges</strong>Compare receiving, storage and handling separately from delivery.</span></li>
          <li><b>04</b><span><strong>Confirm the dock</strong>Check capacity, the receiving address and appointment requirements before dispatch.</span></li>
        </ol>
      </section>

      <section className="page-cta">
        <div><small>READY TO PLAN THE WORKFLOW?</small><h2>Where is your freight going in Canada?</h2></div>
        <Link className="button button-primary" href="/contact">Request a 3PL quote <Arrow /></Link>
      </section>
      <SiteFooter />
    </main>
  );
}
