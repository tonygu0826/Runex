import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { buyerBriefs } from "../scripts/seo-buyer-briefs.mjs";
import { briefIntent, buyerShortlist, refillIntent, targetIntent } from "../scripts/seo-buyer-mix.mjs";
import { inspectEditorialPool } from "../scripts/seo-editorial-health.mjs";
import { extractExistingArticleSignals, slugifyTitle } from "../scripts/seo-quality.mjs";
import { validateTopicPlan } from "../scripts/seo-topic-planner.mjs";
import { planFor } from "./fixtures/seo-plans.mjs";

test("the published-date mix spans year boundaries and consumes 20 different buyer questions", () => {
  const pending = [...buyerBriefs];
  const counts = {};
  for (let i = 0; i < 20; i++) {
    const date = new Date(Date.UTC(2026, 11, 25 + i)).toISOString().slice(0, 10);
    const shortlist = buyerShortlist(pending, date);
    assert.ok(shortlist.length && shortlist.every(b => b.intent === targetIntent(date)));
    const selected = shortlist[0];
    counts[selected.intent] = (counts[selected.intent] || 0) + 1;
    pending.splice(pending.indexOf(selected), 1);
  }
  assert.deepEqual(counts, { quote: 6, ecommerce: 5, import: 4, transport: 3, operations: 2 });
  assert.equal(pending.length, buyerBriefs.length - 20);
});

test("missing mix never strands another brief and refill targets the shortage", () => {
  const date = "2026-12-25";
  const remaining = buyerBriefs.filter(b => b.intent !== targetIntent(date));
  assert.equal(refillIntent(remaining, 0, 20), targetIntent(date));
  assert.ok(buyerShortlist(remaining, date).every(b => b.intent !== "operations"));
  assert.deepEqual(buyerShortlist(remaining.slice(-1), date), remaining.slice(-1));
  assert.equal(briefIntent({ area: "comparing warehouse quotes" }), "quote");
  assert.equal(briefIntent({ area: "order quantities imported into a spreadsheet" }), "operations");
  assert.equal(briefIntent({ readerQuestion: "Which supplier marks identify goods from China?" }), "import");
});

test("buyer plans pass original gates against the December archive and other reserved questions", async () => {
  const source = await readFile(new URL("../app/insights/articles.ts", import.meta.url), "utf8");
  const marker = "export const articles: Article[] = [";
  const first = source.lastIndexOf("\n  {", source.indexOf('"briefId": "split-order-notification-contents"'));
  assert.ok(first > source.indexOf(marker));
  const archive = source.slice(0, source.indexOf(marker) + marker.length) + source.slice(first);
  const coverage = extractExistingArticleSignals(archive);
  assert.equal(coverage.length, 141);
  const { unused } = inspectEditorialPool(archive);
  // Future automated additions must not change this historical test set.
  const other = unused.filter(b => !buyerBriefs.includes(b) && (!b.review || b.review.at < "2026-12-23"));
  for (const b of other) coverage.push(b.reviewedPlan || planFor(b));
  for (const b of buyerBriefs) {
    assert.ok(unused.includes(b), b.id);
    const plan = validateTopicPlan(planFor(b), [b], coverage);
    coverage.unshift({ ...plan, slug: slugifyTitle(plan.title, 64, plan.keywords) });
  }
});
