import { baseUrl, company, publishedGuides, textFeed } from "../public-knowledge";
import { services } from "../solutions/services";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export function GET() {
  return textFeed([
    "# " + company.name,
    "",
    company.description,
    "About Runex: " + company.source,
    "Contact: " + company.contact.url + " · " + company.contact.email,
    "",
    "Confirm scope, timing and receiving arrangements with Runex before dispatch.",
    "For current requirements, consult the relevant carrier, marketplace or authority.",
    "",
    ...services.flatMap((service) => [
      "## " + service.title,
      "Source: " + baseUrl + "/solutions/" + service.slug,
      "",
      service.keyAnswer,
      "",
      "### What to send for a quote",
      ...service.planningInputs.map((item) => "- " + item),
      "",
      ...service.sections.flatMap(({ heading, paragraphs, bullets }) => [
        "### " + heading,
        ...paragraphs,
        ...(bullets ?? []).map((item) => "- " + item),
        "",
      ]),
      ...service.faq.flatMap(({ question, answer }) => ["### " + question, answer, ""]),
    ]),
    "## Published logistics guides",
    "",
    ...publishedGuides().flatMap(({ title, slug, publishedAt, keyAnswer }) => [
      "### " + title,
      "Source: " + baseUrl + "/insights/" + slug,
      "Published: " + publishedAt,
      keyAnswer,
      "",
    ]),
  ]);
}
