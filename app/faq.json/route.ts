import { baseUrl, feedHeaders, publishedGuides } from "../public-knowledge";
import { services } from "../solutions/services";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export function GET() {
  const pages = [
    ...services.map(({ slug, faq }) => ({ source: baseUrl + "/solutions/" + slug + "#faq", faq })),
    ...publishedGuides().map(({ slug, faq }) => ({ source: baseUrl + "/insights/" + slug + "#faq", faq })),
  ];
  const questions = pages.flatMap(({ source, faq }) =>
    faq.map(({ question, answer }) => ({ question, answer, source })),
  );
  return Response.json({ questions }, { headers: feedHeaders });
}
