// Shared by the planner and the public article. Only reviewed questions and
// brief IDs determine routing. Generated labels and URLs are never trusted.
const warehouse = "warehousing-fulfillment-canada";
const transfer = "transportation-cross-docking-canada";

function focus(key, shortTail, linkLabel, serviceSlug, quoteLabel) {
  return { key, shortTail, linkLabel, serviceSlug, quoteLabel, query: key === "3pl" ? "" : key };
}

const services = {
  "3pl": focus("3pl", "3PL Canada", "3PL services in Canada", "", "Request a 3PL quote"),
  warehousing: focus("warehousing", "Warehousing Canada", "warehousing services in Canada", warehouse, "Request a storage quote"),
  fulfillment: focus("fulfillment", "Fulfillment Canada", "order fulfillment in Canada", warehouse, "Get a pick and pack quote"),
  fba: focus("fba", "FBA prep Canada", "Amazon FBA prep in Canada", "fba-ecommerce-prep-canada", "Request an FBA prep quote"),
  crossdock: focus("crossdock", "Cross docking Canada", "cross-docking in Canada", transfer, "Request a cross-docking quote"),
  transportation: focus("transportation", "Freight delivery Canada", "transportation services in Canada", transfer, "Request a transportation quote"),
};

// For questions that compare two services, route to the work being priced.
// Never change an archived question or its evidence to adjust its priority.
const assignments = new Map(Object.entries({
  "3pl": ["launch-cost-payback", "warehouse-cutover-balance", "wholesale-retail-order-mix", "peak-period-fee-window"],
  warehousing: [
    "warehouse-location-parcel-spend", "monthly-minimum-shortfall", "dock-to-stock-milestones",
    "slow-stock-exit-options", "reserved-space-utilisation", "stockout-hidden-demand",
    "partial-pallet-consolidation", "inbound-shortage-evidence", "lot-trace-exercise",
    "factory-inspection-sampling", "import-carton-channel-allocation", "factory-pallet-rebuild",
    "packing-waste-disposal", "multi-carton-imported-sets", "factory-carton-mark-key", "competing-import-arrivals",
  ],
  fulfillment: [
    "unit-of-measure-conversions", "sku-alias-mapping", "first-pick-price-comparison",
    "packing-material-allowance", "volume-tier-breakpoints", "kitting-batch-economics",
    "merchant-carrier-account-cost", "reserve-bin-sizing", "virtual-bundle-availability",
    "gift-order-paperwork", "subscription-box-lock", "store-ready-display-build",
    "exchange-stock-reservation", "repair-parts-harvest", "repair-queue-age",
    "return-rate-cohorts", "order-accuracy-denominator", "retail-prepack-size-curve",
    "personalised-order-pairing", "refund-without-return", "failed-delivery-retry", "preorder-release-date", "serial-mismatch-return",
  ],
  fba: ["barcode-cover-map", "marketplace-removal-sorting"],
  crossdock: [
    "temporary-staging-capacity", "dock-door-workload", "floor-load-pallet-supply",
    "import-receiving-priority", "empty-container-collection", "trailer-drop-or-live",
  ],
  transportation: [
    "parcel-versus-ltl", "parcel-box-rightsizing", "backhaul-empty-packaging", "delivery-unload-scope", "freight-waiting-time", "pickup-route-feasibility",
    "remote-delivery-calendar", "customer-collection-release", "blind-shipment-documents",
  ],
}).flatMap(([key, ids]) => ids.map(id => [id, services[key]])));

export function serviceFocus({ id, readerQuestion }) {
  if (!readerQuestion?.trim()) return undefined;
  if (assignments.has(id)) return assignments.get(id);
  const question = readerQuestion.toLowerCase();
  if (/\b(fba|fnsku|marketplace (?:prep|preparation|labels?|labelling|labeling))\b/.test(question)) return services.fba;
  if (/\b(cross[- ]?dock(?:ing)?|unload(?:ing)?|floor[- ]loaded|palleti[sz]ing)\b/.test(question)) return services.crossdock;
  if (/\b(fulfil{1,2}ment|pick(?:ing)? and pack(?:ing)?|pick[- ]and[- ]pack|packing|kitting|returns?|returned|order accuracy|order picking)\b/.test(question)) return services.fulfillment;
  if (/\b(3pl|third[- ]party logistics)\b/.test(question)) return services["3pl"];
  if (/\b(warehous(?:e|es|ing)|receiving|storage|inventory|pallet space|replenishment)\b/.test(question)) return services.warehousing;
  if (/\b(carrier|ltl|parcel|pickup|deliver(?:y|ies)|freight|trucks?|transportation)\b/.test(question)) return services.transportation;
  return undefined;
}
