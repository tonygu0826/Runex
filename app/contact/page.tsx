import type { Metadata } from "next";
import { Arrow, SiteFooter, SiteHeader } from "../components/site-chrome";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Request a Canadian 3PL Quote | Contact Runex Logistics",
  description: "Request a quote for Canadian warehousing, order fulfillment, Amazon FBA prep or cross-docking. Include shipment volume, postal codes and timing.",
  alternates: { canonical: "/contact" },
};

const briefItems = [
  "What products or freight do you handle?",
  "How does inventory arrive: pallets, cartons or containers?",
  "What storage, preparation or fulfillment work is required?",
  "Which cities, provinces and postal codes do you ship from and to?",
  "What volume, timing or special handling should we plan for?",
];

export default function ContactPage() {
  return (
    <main className="interior-page contact-page">
      <SiteHeader current="Contact" />

      <section className="page-hero contact-hero">
        <p className="eyebrow"><span /> Contact Runex</p>
        <h1>Request a Canadian 3PL quote.</h1>
        <p>Tell us where your freight starts, where it needs to go and what happens in between. Estimates are fine for a first quote.</p>
      </section>

      <section className="contact-main" aria-labelledby="contact-heading">
        <div className="contact-direct">
          <p className="eyebrow dark"><span /> Start a conversation</p>
          <h2 id="contact-heading">What service do you need?</h2>
          <p>For multiple destinations, include a separate quantity and delivery window for each stop. Confirm the receiving location with Runex before sending freight.</p>
          <ContactForm />
          <a className="contact-link light contact-email-link" href="mailto:info@runexlogi.com?subject=Runex%20Logistics%20Quote%20Request">
            <span><small>PREFER EMAIL?</small><strong>info@runexlogi.com</strong></span>
            <i><Arrow /></i>
          </a>
        </div>
        <aside className="project-brief">
          <small>WHAT TO INCLUDE</small>
          <h2>A useful project brief</h2>
          <ul>{briefItems.map((item) => <li key={item}>{item}</li>)}</ul>
        </aside>
      </section>

      <section className="response-band">
        <div><b>01</b><span><strong>You share the requirement</strong>Describe the freight, volume, workflow and timing.</span></div>
        <div><b>02</b><span><strong>We clarify the operation</strong>Identify handling details, exceptions and delivery needs.</span></div>
        <div><b>03</b><span><strong>We map the next step</strong>Build a practical service plan around the requirement.</span></div>
      </section>

      <SiteFooter />
    </main>
  );
}
