import type { Article } from "./articles";
import { serviceFocus } from "./service-focus.mjs";

type InquiryPath = {
  title: string;
  text: string;
  serviceSlug: string;
  query: string;
  linkLabel?: string;
  quoteLabel?: string;
};

export const inquiryPaths: Record<string, InquiryPath> = {
  "mapping-inventory-export-fields-another-system-consumes-them": {
    title: "What should I include in a warehouse quote request?",
    text: "Send a sample report with dummy item codes, the units per case and how often you need stock updates. Ask whether the storage rate includes that report or if a custom file costs extra.",
    serviceSlug: "warehousing-fulfillment-canada", query: "warehousing",
    linkLabel: "warehousing and inventory control in Canada", quoteLabel: "Request a storage quote",
  },
  "perfect-order-versus-correct-line-accuracy": {
    title: "Comparing pick and pack quotes?",
    text: "Give each 3PL your monthly order count, typical lines per order and units per line. Ask how they report errors and who pays for a replacement shipment if the warehouse ships the wrong item.",
    serviceSlug: "warehousing-fulfillment-canada", query: "fulfillment",
    linkLabel: "order fulfillment in Canada", quoteLabel: "Get a pick and pack quote",
  },
  "comparing-first-pick-quote-flat-per-unit-fee": {
    title: "What should I send for a pick and pack quote?",
    text: "Group a month of orders by item count. Include an example with three units of the same SKU and ask whether the warehouse would bill one pick or three.",
    serviceSlug: "warehousing-fulfillment-canada", query: "fulfillment",
    linkLabel: "order fulfillment in Canada", quoteLabel: "Get a pick and pack quote",
  },
  "preparing-marketplace-bound-inventory-without-assumptions": {
    title: "What does a Canadian FBA prep centre need to quote a shipment?",
    text: "Send the warehouse your current shipment plan, written prep instructions, units per SKU and a photo of the incoming packaging. Separate the units ready for dispatch from those that need inspection, labels or repacking so you can compare prep charges on the same basis.",
    serviceSlug: "fba-ecommerce-prep-canada", query: "fba",
  },
  "telling-unreadable-barcode-apart-mis-mapped-code": {
    title: "Does the barcode need replacing before FBA dispatch?",
    text: "For an Amazon shipment, compare the scan result with the seller-approved SKU and label file first. If the code reads correctly but points to the wrong item, resolve the mapping before requesting a relabeling quote. Include a sample photo and the affected unit count.",
    serviceSlug: "fba-ecommerce-prep-canada", query: "fba",
  },
  "repeatable-kitting-workflow-fluctuating-order-volumes": {
    title: "How should I price a kit for marketplace orders?",
    text: "Send the component list, the number of finished sets and a photo of one approved kit. For FBA prep, specify which label belongs on the finished set and how to handle leftover components. Ask for separate prices for assembly, materials and labeling.",
    serviceSlug: "fba-ecommerce-prep-canada", query: "fba",
  },
  "specifying-permission-open-supplier-sealed-outer-packaging": {
    title: "Can a sealed case go straight to marketplace prep?",
    text: "If the seller wants individual units prepared for FBA, confirm permission to open the case before scheduling work. Share the units per case, the required label and the instructions for resealing or holding a partial case.",
    serviceSlug: "fba-ecommerce-prep-canada", query: "fba",
  },
  "recording-container-seal-discrepancy-against-arrival-document": {
    title: "What changes if a seal discrepancy delays a cross-dock transfer?",
    text: "Keep the inbound load on hold until the authorized party confirms the next step. Give the receiving dock the shipment reference and the outbound pickup window. Ask when the pickup must be rescheduled and what waiting or staging charges could apply.",
    serviceSlug: "transportation-cross-docking-canada", query: "crossdock",
  },
  "exception-reports-for-inventory-operations": {
    title: "What should a 3PL show in an inventory exception report?",
    text: "Ask for a sample showing the affected SKU, location, quantity on hold, decision owner and next review time. To compare warehouse quotes, confirm which reports are included and whether recounts or extra checks are billed separately.",
    serviceSlug: "warehousing-fulfillment-canada", query: "warehousing",
  },
  "practical-3pl-quote-brief-preparation": {
    title: "Only have three months of sales data?",
    text: "Send weekly order volume, units per order, product dimensions and peak pallet counts for those months. Label any launch or promotion separately. Ask for a quote at both normal and peak volume so an unusual week does not set the budget.",
    serviceSlug: "warehousing-fulfillment-canada", query: "warehousing",
  },
  "preparing-inbound-shipments-for-warehouse-receiving": {
    title: "Do the packing list and bill of lading disagree?",
    text: "For a shipment from China, first check whether the Chinese supplier counted inner cartons while the carrier counted outer cases or pallets. Request a corrected breakdown against the shipment reference. Send the warehouse both counts and flag any unresolved difference before the truck arrives.",
    serviceSlug: "warehousing-fulfillment-canada", query: "warehousing",
  },
  "matching-unmarked-inner-cartons-product-relying-appearance": {
    title: "What can identify unmarked inner cartons?",
    text: "For a mixed shipment from China, ask the supplier for a packing record linking each outer carton number to its contents. Keep the inner cartons grouped with the marked case. If the record permits more than one SKU, hold those units for confirmation before labeling.",
    serviceSlug: "warehousing-fulfillment-canada", query: "warehousing",
  },
  "specifying-which-lot-pick-picking-instruction": {
    title: "Need a quote for pick and pack?",
    text: "Send your monthly order count, average items per order and any lot-selection rules.",
    serviceSlug: "warehousing-fulfillment-canada", query: "fulfillment",
    quoteLabel: "Request a fulfillment quote",
  },
  "cross-docking-coordination-short-transfer-window": {
    title: "How do I get a cross-docking quote for a tight transfer window?",
    text: "Send the inbound arrival window, the outbound pickup cutoff and the number of pallets or cartons for each destination. Flag any freight that needs sorting or relabeling before pickup.",
    serviceSlug: "transportation-cross-docking-canada", query: "crossdock",
    quoteLabel: "Request a cross-docking quote",
  },
  "coordinating-cross-docking-short-transfer-window": {
    title: "What if damage is found just before pickup?",
    text: "Separate the affected cartons, photograph the damage and record the quantities against the load reference. Use the agreed escalation contact to confirm whether the balance can travel separately. Update the carrier before the pickup cutoff.",
    serviceSlug: "transportation-cross-docking-canada", query: "crossdock",
  },
  "what-to-record-at-each-carrier-handoff-so-exceptions-do-not-disappear": {
    title: "What should the freight forwarder pass to the warehouse?",
    text: "Before the handoff, share the shipment reference, delivering carrier, expected piece count and appointment. Ask the receiving team to confirm the actual count and note any open discrepancy against that same reference.",
    serviceSlug: "transportation-cross-docking-canada", query: "crossdock",
  },
  "assembling-shipment-evidence-freight-discrepancy-review": {
    title: "Reporting carton damage to a freight forwarder?",
    text: "Send the shipment reference, the number of affected cartons and the receiving note. Pair an overview photo with close-ups showing each carton mark and the visible damage. Separate what the receiver saw from any assumption about when it happened.",
    serviceSlug: "transportation-cross-docking-canada", query: "transportation",
  },
  "packing-photo-instructions-match-images-parcels": {
    title: "Need packing photos for selected orders?",
    text: "For a fulfillment quote, specify which SKUs need photos, what must be visible before sealing and how the images should be matched to a shipment. Include the expected number of affected orders.",
    serviceSlug: "warehousing-fulfillment-canada", query: "fulfillment",
  },
  "carton-pallet-standards-outbound-operations": {
    title: "Planning an outbound handling job?",
    text: "Share carton and pallet counts, dimensions, labeling needs and the next destination so the receiving and dispatch work can be scoped.",
    serviceSlug: "transportation-cross-docking-canada", query: "crossdock",
  },
  "cross-docking-faster-canadian-distribution": {
    title: "Check the fit for your next transfer",
    text: "Send the origin, destination, freight profile and inbound/outbound windows. Handling requirements and timing need to be confirmed for the specific movement.",
    serviceSlug: "transportation-cross-docking-canada", query: "crossdock",
  },
  "building-clear-warehouse-returns-disposition-process": {
    title: "Scope the returns work before it arrives",
    text: "Include expected volume, inspection instructions, the person who approves exceptions and the permitted inventory outcomes.",
    serviceSlug: "warehousing-fulfillment-canada", query: "warehousing",
  },
  "how-to-scope-returns-inspection-work-before-it-begins": {
    title: "Turn the inspection scope into an inquiry",
    text: "Share the product profile, return volume, required checks and decision contact so the work can be discussed without assuming a disposition outcome.",
    serviceSlug: "warehousing-fulfillment-canada", query: "warehousing",
  },
};

const quoteInputs: Record<string, string> = {
  warehousing: "Include incoming pallets or cartons per month, peak inventory and how long goods typically stay in storage.",
  fulfillment: "Share monthly orders, items per order, packaging instructions and any returns or wholesale requirements.",
  fba: "List units per SKU and the labels, packaging and destination splits in your current shipment plan.",
  crossdock: "Include the loading method, carton or pallet count by destination, arrival window and outbound pickup times.",
  transportation: "Send pickup and delivery postal codes, shipment dimensions and weight, dock access and appointment windows.",
  "3pl": "Send your inbound volume, peak stock, typical order and delivery postal codes. Ask for separate receiving, storage, fulfillment and delivery costs.",
};

// Only called with articles returned by the release-aware public selector.
export function articleInquiryPath(article: Pick<Article, "slug" | "publishedAt" | "briefId" | "searchIntent">): InquiryPath | undefined {
  const curated = inquiryPaths[article.slug];
  if (curated) return curated;
  if (article.publishedAt < "2026-12-27" || !article.briefId || !article.searchIntent) return;

  const focus = serviceFocus({ id: article.briefId, readerQuestion: article.searchIntent });
  if (!focus || !quoteInputs[focus.key]) return;
  const { serviceSlug, query, linkLabel, quoteLabel } = focus;
  return { title: "What to send for a quote", text: quoteInputs[focus.key], serviceSlug, query, linkLabel, quoteLabel };
}

export const featuredServiceInsights: Record<string, string[]> = {
  "transportation-cross-docking-canada": [
    "carton-pallet-standards-outbound-operations",
    "cross-docking-coordination-short-transfer-window",
  ],
  "fba-ecommerce-prep-canada": [
    "preparing-marketplace-bound-inventory-without-assumptions",
    "telling-unreadable-barcode-apart-mis-mapped-code",
    "carton-pallet-standards-outbound-operations",
  ],
  "warehousing-fulfillment-canada": [
    "practical-3pl-quote-brief-preparation",
    "carton-pallet-standards-outbound-operations",
  ],
};
