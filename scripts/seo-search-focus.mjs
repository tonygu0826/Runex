import { serviceFocus } from "../app/insights/service-focus.mjs";
import { normalizeWords } from "./seo-quality.mjs";

// Service pages cover broad buying intent. An article tackles ONE narrower
// decision with its own evidence. Use natural language rather than exact-match
// strings for readers, including Canadian and US spellings.
const subjects = {
  "3pl": /\b(3pl|third[- ]party logistics|logistics providers?)\b/i,
  warehousing: /\b(warehous(?:e|es|ing)|pallet storage|storage|receiving|inventory control)\b/i,
  fulfillment: /\b(fulfil{1,2}ment|picking|pick[- ]and[- ]pack|packing orders?|order picking)\b/i,
  fba: /\b(fba|fnsku|marketplace (?:prep|preparation|labels?|orders?|returns?))\b/i,
  crossdock: /\b(cross[- ]?dock(?:ing)?|container (?:handling|unloading)|unload(?:ing)?|palleti[sz](?:e|ing|ation))\b/i,
  transportation: /\b(transport(?:ation)?|delivery|deliveries|trucking|freight|carrier|ltl|pickup|parcel shipping)\b/i,
};

const topics = {
  "3pl": "selecting a Canadian third-party logistics provider or comparing 3PL quotes",
  warehousing: "outsourced warehousing and storage, or receiving supplier shipments in Canada",
  fulfillment: "Canadian order fulfillment services and pick and pack quotes",
  fba: "Canadian FBA prep quotes and marketplace inventory preparation",
  crossdock: "cross-docking (moving freight to an outbound load with little or no storage), container unloading, palletizing or receiving goods after release. Unloading a container alone is not cross-docking",
  transportation: "comparing delivery options and freight quotes in Canada",
};

export function searchTarget(brief) {
  const focus = serviceFocus(brief);
  if (!focus) return undefined;
  return {
    shortTail: focus.shortTail,
    service: focus.linkLabel,
    buyerNeed: topics[focus.key],
    longTailQuestion: brief.readerQuestion,
  };
}

export const searchInstructions = `Use the selected brief's searchTarget throughout. The short-tail topic belongs to the Canadian service page. Use a natural form of its service name in your keyAnswer and in the body. Use Canada or Canadian only as a buyer context. Never copy a keyword list or force a location into a heading.
Use the terms Canadian and US buyers use when requesting a quote. Describe the actual work in plain English; explain unfamiliar warehouse terms and avoid literal translations or internal process labels.
The long-tail question is the specific buyer decision to answer. Put its distinguishing terms in the title, answer it directly in the opening and demonstrate the decision in the body using the supplied evidence. Include one specific phrase of at least four space-separated words in keywords using at least two distinguishing terms from that question. Keep that phrase when writing the article. State what a buyer should send, compare, calculate or confirm before choosing a provider. Avoid general service overviews and unsupported claims. Write the answer directly without pasting a search query into a sentence. For comparisons, define what each measure counts. Check the direction of any claimed change using the same inputs and a small hypothetical example. If a change depends on assumptions, make them explicit. The site adds the service and quote links. Do not write links or a sales pitch.`;

const generic = new Set(normalizeWords("could how where there would need needs should send provider canadian canada warehouse warehousing fulfillment fulfilment 3pl logistics service services compare quote"));

function decisionTerms(question) {
  const words = [...new Set(normalizeWords(question))];
  const specific = words.filter(word => !generic.has(word));
  return specific.length >= 2 ? specific : words;
}

// Keyword fields, a repeated question and a generated CTA cannot substitute
// for a useful answer. Validate the approved plan and recheck the actual text
// after all replacements, before the generator writes anything.
export function checkSearchFocus(brief, content) {
  const focus = serviceFocus(brief);
  if (!focus) throw new Error("No service matches the reader question. Select a service-specific brief.");
  const terms = decisionTerms(brief.readerQuestion);
  const hits = text => {
    const present = new Set(normalizeWords(text));
    return terms.filter(term => present.has(term)).length;
  };
  const service = subjects[focus.key];
  const { title, keyAnswer, sections } = content;
  if (!hits(title) || !hits(keyAnswer) || hits(title + " " + keyAnswer) < 2) {
    throw new Error("Address the distinguishing terms of the long-tail buyer question in both title and keyAnswer: " + brief.readerQuestion);
  }
  if (!service.test(keyAnswer)) {
    throw new Error("Name the service naturally in the direct answer: " + focus.linkLabel + ". Keep the approved buyer question.");
  }
  const phrase = content.keywords.find(keyword => keyword.trim().split(/\s+/).length >= 4 && hits(keyword) >= 2);
  if (!phrase) {
    throw new Error("Include a natural long-tail keyword phrase of at least four words with two specific terms from the buyer question: " + brief.readerQuestion);
  }
  if (!sections) return phrase;
  const prose = sections.flatMap(section => section.paragraphs).join(" ");
  if (!service.test(prose) || hits(prose) < 2) {
    throw new Error("Explain the service and the specific long-tail decision in the article paragraphs: " + focus.linkLabel + " — " + brief.readerQuestion);
  }
  if (!/\b(ask|compare|calculate|confirm|send|share|check|request|list|verify|measure|estimate|test|count|price|specify|identify|agree|provide|record|match|separate)\b/i.test(prose)) {
    throw new Error("Include a concrete action the buyer can take to scope, compare or verify the work in the article paragraphs.");
  }
  const exact = focus.shortTail.toLowerCase();
  if (prose.toLowerCase().split(exact).length > 3) throw new Error("Avoid repeating the exact search phrase. Use natural service wording.");
  return phrase;
}
