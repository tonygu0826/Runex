import assert from "node:assert/strict";
import test from "node:test";
import { serviceFocus } from "../app/insights/service-focus.mjs";
import { buyerBriefs } from "../scripts/seo-buyer-briefs.mjs";
import { buyerShortlist } from "../scripts/seo-buyer-mix.mjs";
import { checkSearchFocus, searchTarget } from "../scripts/seo-search-focus.mjs";
import { inspectEditorialPool } from "../scripts/seo-editorial-health.mjs";
import { rotateBriefs } from "../scripts/seo-topic-planner.mjs";
import { historicalSource } from "./fixtures/seo-archive.mjs";

test("all six services reach the shortlist in a full cycle and each brief retains its specific buyer question", () => {
  const selected = new Set();
  for (let i = 0; i < 20; i++) {
    const date = new Date(Date.UTC(2026, 11, 28 + i)).toISOString().slice(0, 10);
    const list = buyerShortlist(buyerBriefs, date);
    const backup = buyerShortlist(rotateBriefs(buyerBriefs, "3"), date);
    assert.ok(list.length && list.length <= 6);
    const key = serviceFocus(list[0]).key;
    for (const brief of [...list, ...backup]) {
      assert.equal(serviceFocus(brief).key, key);
      assert.equal(searchTarget(brief).longTailQuestion, brief.readerQuestion);
      assert.match(searchTarget(brief).shortTail, /Canada/);
    }
    selected.add(key);
  }
  assert.deepEqual([...selected].sort(), ["3pl", "crossdock", "fba", "fulfillment", "transportation", "warehousing"]);
});

test("unsuitable legacy reviews stay in history but do not inflate the usable reserve", () => {
  const generic = {
    id: "auto-general-report", area: "An internal handoff",
    readerQuestion: "Which team should choose the footer of a monthly report?",
    evidence: ["First check what the report is meant to cover.", "Then confirm which changes were requested."],
    review: { approved: true },
  };
  const health = inspectEditorialPool(historicalSource, [generic, buyerBriefs[0]]);
  assert.equal(health.remaining, 1);
  assert.equal(health.held, 1);
  assert.equal(health.consumed, 0);
  assert.deepEqual(buyerShortlist([generic], "2026-12-28"), []);
  assert.deepEqual(buyerShortlist([generic, buyerBriefs[0]], "2026-12-28"), [buyerBriefs[0]]);
});

test("a service name alone cannot stand in for the specific FBA question or the answer", () => {
  const brief = buyerBriefs.find(b => b.id === "marketplace-destination-split");
  const draft = {
    title: "How a destination split changes an FBA prep quote",
    keywords: ["FBA prep for several destinations", "carton costs", "split shipment"],
    keyAnswer: "An FBA prep quote can change when a split creates more cartons for the same units.",
    sections: [{ paragraphs: ["Compare the extra cartons and staging needed for each FBA destination before approving the split."] }],
  };
  assert.equal(checkSearchFocus(brief, draft), draft.keywords[0]);
  assert.throws(() => checkSearchFocus(brief, { ...draft, title: "A guide to Canadian logistics" }), /distinguishing terms/);
  assert.throws(() => checkSearchFocus(brief, { ...draft, keyAnswer: "A split can change how units move." }), /service naturally/);
  assert.throws(() => checkSearchFocus(brief, { ...draft, sections: [{ paragraphs: ["Ask for FBA prep Canada. ".repeat(4) + "Compare split units."] }] }), /repeating/);
});
