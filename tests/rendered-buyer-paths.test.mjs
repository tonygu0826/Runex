import assert from "node:assert/strict";
import test from "node:test";
import { articleInquiryPath } from "../app/insights/inquiry-paths.ts";
import { publicationReleaseAt } from "../app/insights/publication-time.mjs";
import { buyerBriefs } from "../scripts/seo-buyer-briefs.mjs";

test("warehouse comparison guides keep FAQ sources, service links and quote choices aligned", async t => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.parse(publicationReleaseAt("2026-12-28")) });
  const { default: worker } = await import("../dist/server/index.js");
  const origin = "https://runexlogi.com";
  const read = async path => {
    const response = await worker.fetch(new Request(origin + path), {}, { waitUntil() {}, passThroughOnException() {} });
    assert.equal(response.status, 200, path);
    return response.text();
  };
  const storage = "/solutions/warehousing-fulfillment-canada";
  const service = await read(storage);
  const { questions } = JSON.parse(await read("/faq.json"));
  for (const [slug, query] of [
    ["perfect-order-versus-correct-line-accuracy", "fulfillment"],
    ["mapping-inventory-export-fields-another-system-consumes-them", "warehousing"],
  ]) {
    const path = "/insights/" + slug;
    assert.ok(service.includes('href="' + path + '"'), path);
    const article = (await read(path)).match(/<article>([\s\S]*?)<\/article>/)?.[1] ?? "";
    assert.ok(article.includes('href="' + storage + '"'));
    const targets = [...article.matchAll(/href="\/contact\?service=([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(targets, [query, query]);
    const answers = questions.filter(item => item.source === origin + path + "#faq");
    assert.ok(answers.length >= 2 && answers.length <= 3);
    const faq = article.match(/<section[^>]*id="faq"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
    assert.equal((faq.match(/<details>/g) ?? []).length, answers.length);
  }
});

test("buyer guidance links the planned question to a matching service and quote", () => {
  for (const [id, service, query, details] of [
    ["fba-seller-label-separation", "fba-ecommerce-prep-canada", "fba", /units per SKU/],
    ["transfer-connection-buffer", "transportation-cross-docking-canada", "crossdock", /outbound pickup times/],
    ["fulfilment-pilot-order-selection", "warehousing-fulfillment-canada", "fulfillment", /items per order/],
    ["hourly-receiving-break-even", "warehousing-fulfillment-canada", "warehousing", /peak inventory/],
    ["delivery-frequency-tradeoff", "transportation-cross-docking-canada", "transportation", /postal codes/],
    ["wholesale-retail-order-mix", "", "", /inbound volume/],
  ]) {
    const { readerQuestion } = buyerBriefs.find(b => b.id === id);
    const post = { slug: "example", publishedAt: "2026-12-28", briefId: id, searchIntent: readerQuestion };
    const path = articleInquiryPath(post);
    assert.equal(path?.serviceSlug, service, id);
    assert.equal(path.query, query, id);
    assert.match(path.text, details);
    assert.ok(path.linkLabel && path.quoteLabel);
    assert.equal(articleInquiryPath({ ...post, publishedAt: "2026-12-26" }), undefined);
    assert.equal(articleInquiryPath({ ...post, searchIntent: undefined }), undefined);
    assert.equal(articleInquiryPath({ ...post, briefId: undefined }), undefined);
    assert.equal(articleInquiryPath({ ...post, slug: "cross-docking-coordination-short-transfer-window" }).query, "crossdock");
  }
});

test("the queued pick quote guide exposes its tailored fulfillment links only after release", async t => {
  const release = Date.parse(publicationReleaseAt("2026-12-27"));
  t.mock.timers.enable({ apis: ["Date"], now: release - 1 });
  const { default: worker } = await import("../dist/server/index.js");
  const render = () => worker.fetch(
    new Request("http://localhost/insights/comparing-first-pick-quote-flat-per-unit-fee", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  const before = await render();
  assert.equal(before.status, 404);
  assert.doesNotMatch(await before.text(), /bill one pick or three/);
  t.mock.timers.setTime(release);
  const after = await render();
  assert.equal(after.status, 200);
  const article = (await after.text()).match(/<article>([\s\S]*?)<\/article>/)?.[1] ?? "";
  assert.match(article, /bill one pick or three/);
  assert.match(article, /href="\/solutions\/warehousing-fulfillment-canada"/);
  assert.match(article, /order fulfillment in Canada/);
  assert.deepEqual([...article.matchAll(/href="\/contact\?service=([^"]+)"/g)].map(m => m[1]), ["fulfillment", "fulfillment"]);
  assert.match(article, /Get a pick and pack quote/);
});
