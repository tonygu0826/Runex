// One slot per publication date, not per workflow invocation. A backup run or
// reserve batch should not move today's target to a different business topic.
const cycle = [
  "quote", "ecommerce", "import", "transport", "quote",
  "ecommerce", "operations", "import", "quote", "ecommerce",
  "transport", "quote", "import", "ecommerce", "quote",
  "operations", "transport", "import", "ecommerce", "quote",
];

export function targetIntent(publicationDate) {
  const day = Date.parse(publicationDate + "T00:00:00Z") / 86_400_000;
  if (!Number.isInteger(day)) throw new Error("Expected a publication date.");
  return cycle[((day % cycle.length) + cycle.length) % cycle.length];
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
  const target = targetIntent(publicationDate);
  const matching = eligible.filter(brief => briefIntent(brief) === target);
  // After the dedicated pool runs out, prefer other buyer decisions to general
  // operations. Never reject the last remaining usable question for its mix.
  if (matching.length) return matching.slice(0, 6);
  const commercial = eligible.filter(brief => briefIntent(brief) !== "operations");
  return (commercial.length ? commercial : eligible).slice(0, 6);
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
