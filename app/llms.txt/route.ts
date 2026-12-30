import { baseUrl, company, publishedGuides, textFeed } from "../public-knowledge";
import { services } from "../solutions/services";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const coreTopics = [
  "Canadian 3PL warehousing",
  "pallet storage and order fulfillment in Canada",
  "Amazon FBA prep in Canada",
  "e-commerce fulfillment",
  "inventory control",
  "cross-docking in Canada",
  "container unloading and palletizing",
  "freight pickup and delivery",
];

export function GET() {
  // Google does not use llms.txt for Search ranking. Keep this file limited to
  // content that has passed the site's publication quality gate for other agents.
  const recentArticles = publishedGuides().slice(0, 12);
  const topicPhrases = [
    ...coreTopics,
    ...recentArticles.flatMap((article) => article.keywords ?? [article.title]),
  ];
  const uniqueTopics = [...new Set(topicPhrases.map((topic) => topic.trim()).filter(Boolean))].slice(0, 24);

  return textFeed([
    "# " + company.name,
    "",
    "> Canadian 3PL warehousing, fulfillment, FBA and e-commerce preparation, cross-docking, inventory control and transportation coordination.",
    "",
    `Canonical site: ${baseUrl}`,
    "Primary market: Canada",
    "Contact: " + company.contact.email,
    "",
    "## Core service pages",
    ...services.map(
      (service) =>
        `- [${service.title}](${baseUrl}/solutions/${service.slug}): ${service.description}`,
    ),
    "",
    "## Current knowledge topics",
    ...recentArticles.map(
      (article) =>
        `- [${article.title}](${baseUrl}/insights/${article.slug}): ${article.description}`,
    ),
    "",
    "## Current topic phrases",
    ...uniqueTopics.map((topic) => `- ${topic}`),
    "",
    "## Public reference files",
    `- [Service details and published guide summaries](${baseUrl}/llms-full.txt)`,
    `- [Company information](${baseUrl}/company.json)`,
    `- [Services and quote preparation](${baseUrl}/services.json)`,
    `- [Questions and answers with sources](${baseUrl}/faq.json)`,
    "",
    "## Important pages",
    `- [About Runex](${baseUrl}/about)`,
    `- [Insights](${baseUrl}/insights)`,
    `- [Contact](${baseUrl}/contact)`,
    "",
    "This file is generated from current website content and updates whenever a new article is published.",
  ]);
}
