import { serviceFocus } from "../app/insights/service-focus.mjs";

// One slot per publication date, not per workflow invocation. A backup run or
// reserve batch should not move today's target to a different business topic.
const slots = [
  ["quote", "3pl"], ["ecommerce", "fba"], ["import", "warehousing"], ["transport", "crossdock"], ["quote", "warehousing"],
  ["ecommerce", "fulfillment"], ["operations", "warehousing"], ["import", "crossdock"], ["quote", "fulfillment"], ["ecommerce", "fba"],
  ["transport", "transportation"], ["quote", "crossdock"], ["import", "warehousing"], ["ecommerce", "fulfillment"], ["quote", "3pl"],
  ["operations", "fulfillment"], ["transport", "crossdock"], ["import", "warehousing"], ["ecommerce", "fba"], ["quote", "warehousing"],
];
const cycle = slots.map(([intent]) => intent);

function targetSlot(publicationDate) {
  const day = Date.parse(publicationDate + "T00:00:00Z") / 86_400_000;
  if (!Number.isInteger(day)) throw new Error("Expected a publication date.");
  return slots[((day % slots.length) + slots.length) % slots.length];
}

export function targetIntent(publicationDate) {
  return targetSlot(publicationDate)[0];
}

// Only the curated batch carries explicit tags. Classify earlier and reviewed
// automatic briefs from the buyer question, never from the generated answer.
export function briefIntent(brief) {
  if (brief.intent) return brief.intent;
  const question = [brief.area, brief.readerQuestion].join(" ");
  if (/\b(importers?|imported (?:goods|stock|cartons|freight)|import (?:cargo|shipment|freight)|factory|factories|china|overseas|forwarder)\b/i.test(question)) return "import";
  if (/\b(quotes?|quoting|pricing|price|freight rate|fees?|billed|billing|charges?|costs?|monthly warehouse minimum|pay-as-used|volume discount)\b/i.test(question)) return "quote";
  if (/\b(deliver(?:y|ies)|transport|cross[- ]?dock(?:ing)?|freight|routes?|pickup|unloading|truck|ltl|trailer|blind shipment|return trip)\b/i.test(question)) return "transport";
  if (/\b(fba|marketplace|e-?commerce|online|seller|returns?|returned|exchanges?|bundles?|gift|subscription|checkout|preorder|retail|personali[sz]ed)\b/i.test(question)) return "ecommerce";
  return "operations";
}

export function buyerShortlist(eligible, publicationDate) {
  const [intent, service] = targetSlot(publicationDate);
  const focused = eligible.filter(brief => serviceFocus(brief));
  const matching = focused.filter(brief => briefIntent(brief) === intent);
  const commercial = focused.filter(brief => briefIntent(brief) !== "operations");
  const candidates = [matching, commercial, focused].find(group => group.length);
  if (!candidates) return [];
  // Resolve a missing service independently of the rotated brief order.
  // A backup may see different questions but still targets the same work.
  const available = new Set(candidates.map(brief => serviceFocus(brief).key));
  const chosen = available.has(service) ? service : [...available].sort()[0];
  const paired = candidates.filter(brief => serviceFocus(brief).key === chosen);
  const buyerDecisions = paired.filter(brief => brief.intent || brief.review?.buyerFit);
  return (buyerDecisions.length ? buyerDecisions : paired).slice(0, 6);
}

// Guide replenishment toward missing topics in the target reserve.
// This is only a prompt hint: it does not approve candidates or skip review.
export function refillIntent(unused, attempt, target) {
  const counts = new Map();
  for (const brief of unused) {
    const intent = briefIntent(brief);
    counts.set(intent, (counts.get(intent) || 0) + 1);
  }
  const missing = [];
  for (let slot = 0; slot < target; slot++) {
    const intent = cycle[slot % cycle.length];
    const count = counts.get(intent) || 0;
    if (count > 0) counts.set(intent, count - 1);
    else missing.push(intent);
  }
  const choices = missing.length ? missing : cycle;
  return choices[attempt % choices.length];
}
