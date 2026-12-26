import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Arrow, SiteFooter, SiteHeader } from "../../components/site-chrome";
import { getService } from "../../solutions/services";
import { getArticle, getPublishedArticles } from "../publications";
import { articleInquiryPath } from "../inquiry-paths";

type PageProps = { params: Promise<{ slug: string }> };

const palletGuides = [
  "carton-pallet-standards-outbound-operations",
  "confirming-pallet-footprint-details-transport-booking",
  "recording-mixed-inbound-pallet-carton-separation",
];

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: `${article.title} | Runex Logistics`,
    description: article.description,
    alternates: { canonical: `/insights/${article.slug}` },
    robots: article.qualityGatePassed ? undefined : { index: false, follow: true },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      modifiedTime: article.modifiedAt ?? article.publishedAt,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  if (slug !== article.slug) redirect(`/insights/${article.slug}`);

  const inquiryPath = articleInquiryPath(article);
  const articleUrl = `https://runexlogi.com/insights/${article.slug}`;
  const serviceByCategory: Record<string, string> = {
    "3PL & Warehousing": "warehousing-fulfillment-canada",
    "Fulfillment": "warehousing-fulfillment-canada",
    "FBA & E-commerce": "fba-ecommerce-prep-canada",
    "Distribution": "transportation-cross-docking-canada",
    "Supply Chain": "transportation-cross-docking-canada",
  };
  const relatedService = getService(inquiryPath?.serviceSlug ?? serviceByCategory[article.category]);
  const serviceHref = relatedService ? `/solutions/${relatedService.slug}` : "/solutions";
  const quoteQuery = inquiryPath?.query ?? (
    article.category === "Fulfillment" ? "fulfillment" :
    article.category === "Distribution" ? "transportation" :
    article.category === "Supply Chain" ? undefined : relatedService?.quoteQuery
  );
  const quoteHref = quoteQuery ? `/contact?service=${quoteQuery}` : "/contact";
  const candidates = getPublishedArticles()
    .filter((item) => item.slug !== article.slug && item.qualityGatePassed && item.category === article.category);
  if (palletGuides.includes(article.slug)) {
    // Keep the complementary pallet guides first, then the newest articles.
    candidates.sort((a, b) => Number(palletGuides.includes(b.slug)) - Number(palletGuides.includes(a.slug)));
  }
  const relatedArticles = candidates.slice(0, 3);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.publishedAt,
      dateModified: article.modifiedAt ?? article.publishedAt,
      mainEntityOfPage: articleUrl,
      inLanguage: "en-CA",
      isAccessibleForFree: true,
      author: { "@type": "Organization", "@id": "https://runexlogi.com/#organization", name: "Runex Logistics Inc.", url: "https://runexlogi.com/about" },
      publisher: { "@type": "Organization", "@id": "https://runexlogi.com/#organization", name: "Runex Logistics Inc.", url: "https://runexlogi.com", logo: { "@type": "ImageObject", url: "https://runexlogi.com/runex-mark.svg" } },
      ...(article.sources?.length ? { citation: article.sources.map((source) => source.url) } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://runexlogi.com" },
        { "@type": "ListItem", position: 2, name: "Insights", item: "https://runexlogi.com/insights" },
        { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
      ],
    },
  ];

  return (
    <main className="article-page">
      <SiteHeader current="Insights" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <header className="article-hero">
          <Link className="article-back" href="/insights">← All insights</Link>
          <p className="eyebrow"><span /> {article.category}</p>
          <h1>{article.title}</h1>
          <p>{article.description}</p>
          <div><time dateTime={article.publishedAt}>{article.publishedAt}</time><span>{article.readTime}</span><span>Runex Logistics Inc.</span></div>
          <p className="article-review">Runex uses AI-assisted drafting and automated editorial checks. Confirm current carrier, marketplace and regulatory requirements with the relevant authority.</p>
        </header>
        <div className="article-layout">
          <aside>
            <small>IN THIS GUIDE</small>
            <a href="#key-answer">Quick answer</a>
            {article.sections.map((section, index) => <a href={`#section-${index + 1}`} key={section.heading}>0{index + 1} {section.heading}</a>)}
          </aside>
          <div className="article-body">
            <section className="key-answer" aria-labelledby="key-answer"><small>QUICK ANSWER</small><h2 id="key-answer">What you need to know</h2><p>{article.keyAnswer}</p></section>
            {inquiryPath && (
              <section className="article-inquiry" aria-label="Plan this work with Runex">
                <h2>{inquiryPath.title}</h2>
                <p>{inquiryPath.text}</p>
                <p>
                  <Link href={serviceHref}>Review {inquiryPath.linkLabel ?? relatedService?.shortTitle ?? "the service scope"}</Link>
                  {inquiryPath.quoteLabel ? ". " : " or "}
                  <Link href={quoteHref}>{inquiryPath.quoteLabel ?? "send your requirements"}</Link>.
                </p>
              </section>
            )}
            {article.sections.map((section, index) => (
              <section id={`section-${index + 1}`} className="article-section" key={section.heading}>
                <span>0{index + 1}</span><h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              </section>
            ))}
            {article.operationalBasis?.length ? <section className="article-section" aria-labelledby="operational-basis-title"><small>OPERATIONAL BASIS</small><h2 id="operational-basis-title">What this guide is grounded in</h2><ul>{article.operationalBasis.map((item) => <li key={item}>{item}</li>)}</ul></section> : null}
            {article.sources?.length ? <section className="article-section" aria-labelledby="sources-title"><small>SOURCES</small><h2 id="sources-title">References</h2><ul>{article.sources.map((source) => <li key={source.url}><a href={source.url} rel="nofollow noopener noreferrer">{source.name}</a></li>)}</ul></section> : null}
            {article.faq.length ? <section className="article-faq" id="faq" aria-labelledby="faq-title"><small>FREQUENTLY ASKED QUESTIONS</small><h2 id="faq-title">Common questions</h2>{article.faq.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section> : null}

            <section className="article-next-steps" aria-labelledby="next-steps-title">
              <small>USEFUL NEXT STEPS</small>
              <h2 id="next-steps-title">Connect this guidance to your operation</h2>
              {(relatedService || inquiryPath) && (
                <Link className="article-service-link" href={serviceHref}>
                  <span>RELATED SERVICE</span>
                  <strong>{relatedService?.title ?? "3PL services in Canada"}</strong>
                  <Arrow />
                </Link>
              )}
              {relatedArticles.length > 0 && (
                <div className="article-related-links">
                  {relatedArticles.map((item) => (
                    <Link href={`/insights/${item.slug}`} key={item.slug}>
                      <span>{item.category}</span>
                      <strong>{item.title}</strong>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            <section className="article-contact">
              <div>
                <small>PLANNING A SHIPMENT?</small>
                <h2>Request a logistics quote</h2>
                <p>Share your quantities, destinations and timing in the form or <a href="mailto:info@runexlogi.com?subject=Runex%20Logistics%20Inquiry"><u>email our team</u></a>.</p>
              </div>
              <Link className="button button-primary" href={quoteHref}>
                {inquiryPath?.quoteLabel ?? "Get a Quote"} <Arrow />
              </Link>
            </section>
          </div>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
