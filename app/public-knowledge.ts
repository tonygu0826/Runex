import { getPublishedArticles } from "./insights/publications";
import { services } from "./solutions/services";

export const baseUrl = "https://runexlogi.com";

export const company = {
  name: "Runex Logistics Inc.",
  url: baseUrl,
  source: baseUrl + "/about",
  areaServed: "Canada",
  description: "Canadian warehousing, fulfillment, FBA preparation and transportation services.",
  contact: { url: baseUrl + "/contact", email: "info@runexlogi.com", language: "English" },
};

// Project only public fields. The raw article archive also contains drafts,
// editorial notes, superseded records and material scheduled for future release.
export const serviceIndex = services.map((service) => ({
  title: service.title,
  url: baseUrl + "/solutions/" + service.slug,
  summary: service.summary,
  keyAnswer: service.keyAnswer,
  items: service.items,
  idealFor: service.idealFor,
  planningInputs: service.planningInputs,
  quotes: [...new Set([service.quoteQuery, ...service.sections.flatMap(({ quote }) => quote ? [quote.query] : [])])]
    .map((query) => company.contact.url + "?service=" + encodeURIComponent(query)),
}));

export function publishedGuides() {
  return getPublishedArticles().filter((article) => article.qualityGatePassed);
}

export const feedHeaders = {
  "Cache-Control": "no-store",
  "CDN-Cache-Control": "no-store",
  "Cloudflare-CDN-Cache-Control": "no-store",
};

export function textFeed(lines: string[]) {
  return new Response(lines.join("\n"), {
    headers: { ...feedHeaders, "Content-Type": "text/plain; charset=utf-8" },
  });
}
