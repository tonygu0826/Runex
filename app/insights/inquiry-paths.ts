// Focused paths for existing operational guides. No changes to article evidence,
// publication quality gates, canonical URLs or the automatic editorial pool.
export const inquiryPaths: Record<string, { title: string; text: string; serviceSlug: string; query: string }> = {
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

export const featuredServiceInsights: Record<string, string[]> = {
  "transportation-cross-docking-canada": [
    "carton-pallet-standards-outbound-operations",
    "cross-docking-coordination-short-transfer-window",
  ],
  "fba-ecommerce-prep-canada": ["carton-pallet-standards-outbound-operations"],
  "warehousing-fulfillment-canada": [
    "practical-3pl-quote-brief-preparation",
    "carton-pallet-standards-outbound-operations",
  ],
};
