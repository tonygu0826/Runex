import assert from "node:assert/strict";
import test from "node:test";
import { articles } from "../app/insights/articles.ts";
import { publicationReleaseAt } from "../app/insights/publication-time.mjs";
import { services } from "../app/solutions/services.ts";

const origin = "https://runexlogi.com";
const feeds = ["/llms-full.txt", "/company.json", "/services.json", "/faq.json"];

async function read(worker, path) {
  const response = await worker.fetch(new Request(origin + path), {}, {
    waitUntil() {}, passThroughOnException() {},
  });
  assert.equal(response.status, 200, path);
  const type = path.endsWith(".json") ? "application/json" : "text/plain";
  assert.equal(response.headers.get("Content-Type")?.split(";")[0], type, path);
  for (const header of ["Cache-Control", "CDN-Cache-Control", "Cloudflare-CDN-Cache-Control"]) {
    assert.equal(response.headers.get(header), "no-store", path);
  }
  const body = await response.text();
  assert.doesNotMatch(body, /\/api\/|\/private|qualityGatePassed|briefId|supersededBy|legacySlugs|ai-train=/);
  return body;
}

test("public reference files share service facts, quote paths and answers with their canonical pages", async () => {
  const { default: worker } = await import("../dist/server/index.js");
  const index = await read(worker, "/llms.txt");
  for (const path of feeds) assert.ok(index.includes("(" + origin + path + ")"), path);
  const company = JSON.parse(await read(worker, "/company.json"));
  assert.equal(company.name, "Runex Logistics Inc.");
  assert.equal(company.url, origin);
  assert.equal(company.contact.email, "info@runexlogi.com");
  assert.equal(company.contact.url, origin + "/contact");
  const directory = JSON.parse(await read(worker, "/services.json"));
  const full = await read(worker, "/llms-full.txt");
  assert.equal(directory.services.length, services.length);
  for (const service of services) {
    const url = origin + "/solutions/" + service.slug;
    const entry = directory.services.find(item => item.url === url);
    assert.equal(entry.title, service.title);
    assert.equal(entry.keyAnswer, service.keyAnswer);
    assert.deepEqual(entry.planningInputs, service.planningInputs);
    assert.ok(entry.quotes.includes(origin + "/contact?service=" + service.quoteQuery));
    assert.ok(full.includes(url) && full.includes(service.keyAnswer));
    for (const { question, answer } of service.faq) {
      assert.ok(full.includes(question) && full.includes(answer), question);
    }
  }
});

test("a warm Worker includes only released, approved, canonical guides and FAQs at the Toronto cutoff", async (t) => {
  const approved = articles.filter(a => a.qualityGatePassed && !a.supersededBy)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const release = Date.parse(publicationReleaseAt(approved[0].publishedAt));
  t.mock.timers.enable({ apis: ["Date"], now: release - 1 });
  const { default: worker } = await import("../dist/server/index.js");
  for (const now of [release - 1, release]) {
    t.mock.timers.setTime(now);
    const published = approved.filter(a => Date.parse(publicationReleaseAt(a.publishedAt)) <= now);
    const full = await read(worker, "/llms-full.txt");
    const guideUrls = [...full.matchAll(/^Source: (https:\/\/runexlogi\.com\/insights\/\S+)$/gm)].map(m => m[1]);
    assert.deepEqual(guideUrls, published.map(a => origin + "/insights/" + a.slug));
    if (now < release) assert.ok(!full.includes(approved[0].title));
    else assert.ok(full.includes(approved[0].keyAnswer));
    const faq = JSON.parse(await read(worker, "/faq.json"));
    const expected = [...services, ...published].flatMap(page =>
      page.faq.map(({ question, answer }) => ({
        question, answer,
        source: origin + ("publishedAt" in page ? "/insights/" : "/solutions/") + page.slug + "#faq",
      })));
    assert.equal(faq.questions.length, expected.length);
    expected.forEach((item, i) => assert.deepEqual(faq.questions[i], item));
  }
});

test("service answers point to the published guide and its real FAQ source", async () => {
  const { default: worker } = await import("../dist/server/index.js");
  for (const service of services) {
    const path = "/solutions/" + service.slug;
    const response = await worker.fetch(new Request(origin + path), {}, { waitUntil() {}, passThroughOnException() {} });
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes('id="faq"'));
    for (const { question, guideSlug } of service.faq) {
      if (!guideSlug) continue;
      const article = articles.find(entry => entry.slug === guideSlug);
      assert.ok(article?.qualityGatePassed, guideSlug);
      const answer = html.split("<details").find(part => part.split("</summary>")[0].includes(question));
      assert.ok(answer?.split("</details>")[0].includes('href="/insights/' + guideSlug + '"'), guideSlug);
    }
  }
});
