export type ServiceSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LogisticsService = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  description: string;
  summary: string;
  keyAnswer: string;
  items: string[];
  idealFor: string[];
  planningInputs: string[];
  quoteExample: string;
  quoteQuery: string;
  quoteLabel: string;
  sections: ServiceSection[];
  faq: Array<{ question: string; answer: string }>;
};

export const services: LogisticsService[] = [
  {
    slug: "warehousing-fulfillment-canada",
    number: "01",
    quoteExample: "We receive 12 pallets a month, hold up to 25 and ship 400 orders to Calgary and Edmonton. Each order averages two items. Please separate receiving, monthly storage, first and additional picks, packaging and delivery by postal code.",
    quoteQuery: "warehousing",
    quoteLabel: "Request a warehouse quote",
    title: "Warehousing and fulfillment in Canada",
    shortTitle: "Warehousing & fulfillment",
    metaTitle: "3PL Warehousing & Fulfillment in Canada | Runex Logistics",
    description: "Compare Canadian 3PL costs for receiving, storage, pick and pack, and returns. Request a Runex quote based on your pallet counts and monthly order mix.",
    summary: "Outsource receiving, storage, inventory control and order fulfillment in Canada. Share your inbound volume and order mix for a warehouse quote.",
    keyAnswer: "Runex provides Canadian 3PL services for importers, distributors and direct-to-consumer brands. We receive and store inventory, pick and pack orders, stage outbound shipments and process returns. For US brands holding stock in Canada, the first decision is which products to keep locally and how often to replenish them.",
    items: ["Inbound receiving", "Storage and inventory control", "Pick and pack", "Outbound staging", "Returns processing"],
    idealFor: ["Importers and distributors", "Direct-to-consumer brands", "Businesses adding warehouse capacity", "Operations with changing order volume"],
    planningInputs: ["Product list with SKU counts, carton dimensions and weights", "Monthly inbound pallets or loose cartons and peak storage needs", "Typical and peak order volume, lines per order and units per line", "Destination postal codes, packaging instructions and expected returns"],
    sections: [
      {
        heading: "Receive inventory against a clear plan",
        paragraphs: [
          "Expected quantities, pallet or carton details, handling instructions and timing are documented before freight arrives. The receiving team can then verify what was delivered and separate visible exceptions before they affect available inventory.",
          "That first check creates a reliable starting point for storage, fulfillment and future outbound work.",
        ],
      },
      {
        heading: "Store, pick and pack with inventory control",
        paragraphs: [
          "Inventory is placed into an agreed storage workflow based on product profile, turnover and handling requirements. Physical stock and inventory records remain aligned as goods are received, moved, picked, returned or prepared.",
          "A defined pick-and-pack process keeps product selection, packaging, labeling and exception handling consistent as order volume changes.",
        ],
        bullets: ["Pallet and carton storage", "Inventory movement", "Order picking", "Packing and labeling", "Replenishment support"],
      },
      {
        heading: "Connect outbound staging and returns",
        paragraphs: [
          "Completed orders are staged according to the outbound plan so the transportation handoff receives the correct quantity and documentation.",
          "Returned inventory follows a separate inspection and disposition process before it can re-enter available stock.",
        ],
      },
    ],
    faq: [
      { question: "What does a fulfillment warehouse handle?", answer: "A fulfillment warehouse receives and stores inventory, then picks, packs and stages customer or wholesale orders. It may also handle labeling, replenishment and returns." },
      { question: "How much does warehousing and fulfillment cost?", answer: "Cost depends on receiving volume, storage footprint, inventory turnover, order activity, packaging and special handling. Compare each provider against the same month of orders. Check whether storage is billed per pallet or by space, whether the first pick is included, and how minimum charges and returns affect the total." },
      { question: "What should a supplier in China confirm before shipping to a Canadian warehouse?", answer: "Get the receiving address, appointment process, carton marks and packing list format from the warehouse before dispatch. Ask your Chinese supplier to match each carton to its SKU and quantity, then send the warehouse the final list and the local delivery contact. Flag any discrepancies before booking the dock." },
      { question: "Can Runex support both storage and order fulfillment?", answer: "Yes. Storage, inventory control, pick and pack, staging and transportation coordination can be connected in one operating plan." },
    ],
  },
  {
    slug: "fba-ecommerce-prep-canada",
    number: "02",
    quoteExample: "Our Vancouver supplier is sending 24 cartons with 600 units across three SKUs. All 600 need FNSKU labels and 200 also need poly bags. Please quote receiving, labour and materials separately, then price dispatch by the destinations in our Amazon shipment plan.",
    quoteQuery: "fba",
    quoteLabel: "Request an FBA prep quote",
    title: "Amazon FBA prep in Canada",
    shortTitle: "FBA & e-commerce prep",
    metaTitle: "Amazon FBA Prep in Canada | Labeling & Packing | Runex",
    description: "Get an Amazon FBA prep quote in Canada for FNSKU labeling, poly bagging, kitting and carton preparation. Share unit counts and your shipment plan.",
    summary: "Prepare marketplace inventory in Canada with inspection, FNSKU labeling, poly bagging and carton preparation. Get a quote by SKU for Amazon FBA or other e-commerce orders.",
    keyAnswer: "FBA and e-commerce preparation turns inbound inventory into shipment-ready units, cartons or pallets. Runex can connect receiving, quantity verification, inspection, labeling, repacking, quality control, staging and dispatch while using the seller's current marketplace shipment plan as the final reference.",
    items: ["Inbound verification", "Inspection and labeling", "Kitting and repacking", "Carton and pallet prep", "Dispatch staging"],
    idealFor: ["Marketplace sellers importing into Canada", "Brands needing labeling or repacking", "Inventory with product-specific preparation", "Sellers planning replenishment shipments"],
    planningInputs: ["Product/SKU list, unit counts and inbound carton or pallet profile", "Current marketplace shipment plan and destination", "Labels, packaging, inspection and kitting instructions", "Expected arrival, target dispatch date and exception contact"],
    sections: [
      {
        heading: "Verify inventory before preparation",
        paragraphs: [
          "Expected products, quantities and preparation instructions are matched to the physical freight before work begins. Mixed products, unreadable labels or visible damage move into an exception process instead of continuing automatically.",
          "Identifying missing information early protects the shipment schedule and prevents repeated rework.",
        ],
      },
      {
        heading: "Prepare units, cartons and pallets",
        paragraphs: [
          "Preparation can include inspection, product labels, covering conflicting barcodes, bagging, bundling, kitting, protective material, repacking, carton labels and pallet work according to confirmed instructions.",
          "For unusual products, photos or an approved sample make the process easier to repeat and quality-check.",
        ],
        bullets: ["Product inspection", "Labeling and relabeling", "Kitting and bundling", "Repacking and protection", "Carton and pallet preparation"],
      },
      {
        heading: "Quality-check, stage and dispatch",
        paragraphs: [
          "A final check confirms that the requested work was completed on the correct quantity and that shipment destinations remain separated.",
          "Marketplace requirements can change, so the current seller-account instructions and shipment plan always take priority over a generic checklist.",
        ],
      },
    ],
    faq: [
      { question: "What information is needed for an FBA prep quote?", answer: "Send the product and SKU list, unit and carton counts, arrival timing, required prep steps and current marketplace shipment plan. Flag inspection, kitting, repacking, storage or returns work so the scope can be discussed separately." },
      { question: "How are FBA preparation costs and timing confirmed?", answer: "The work depends on product quantities, prep instructions, packaging and inspection needs, storage and dispatch requirements. Request an itemized scope and confirm timing for your shipment before booking transport; this page does not promise a fixed price or turnaround." },
      { question: "Where in Canada can my shipment be handled?", answer: "Include the inbound origin and planned Canadian destination in your inquiry. Confirm the receiving location and onward transport arrangement with Runex before routing freight." },
      { question: "Can the prep team cover an existing barcode with an FNSKU label?", answer: "Send the current label file and a photo of the unit showing all barcodes. Confirm which code must scan for each SKU and which codes may be covered. Ask for a sample scan before covering conflicting barcodes or relabeling the batch." },
      { question: "How do I get a quote for poly bagging?", answer: "Share the unpacked dimensions, unit count, bag specification and label placement for each SKU. Confirm whether bagging is suitable for the product, who supplies the bags and how materials and labour will be priced before sending inventory." },
      { question: "What services are included in FBA preparation?", answer: "Common services include receiving, quantity checks, inspection, labeling, repacking, protective preparation, carton or pallet preparation, staging and dispatch coordination." },
      { question: "Who confirms current marketplace requirements?", answer: "The seller's current marketplace account and shipment plan should be the final reference because requirements can vary by product, shipment and destination." },
      { question: "Can an FBA prep warehouse handle returns?", answer: "Returns can follow an agreed process for receiving, inspection, relabeling, repacking, restocking or another disposition." },
    ],
  },
  {
    slug: "transportation-cross-docking-canada",
    number: "03",
    quoteExample: "We have 14 pallets arriving on one trailer. Eight go to Toronto and six to Mississauga. The second pickup is the next morning. Please separate unloading, sorting, overnight staging for six pallets and delivery to each address.",
    quoteQuery: "crossdock",
    quoteLabel: "Request a cross-docking quote",
    title: "Transportation and cross-docking in Canada",
    shortTitle: "Transportation & cross-docking",
    metaTitle: "Cross-Docking & Container Unloading in Canada | Runex",
    description: "Plan container unloading, cross-docking and local distribution in Canada. Request a quote by load type, destination count and pickup window.",
    summary: "Unload floor-loaded containers or transfer pallets between trucks in Canada. Plan sorting, staging and local delivery by destination and pickup window.",
    keyAnswer: "Cross-docking connects inbound unloading with sorting, consolidation, brief staging and onward transportation. It works best when quantities, destinations, pickup timing and exception rules are confirmed before arrival, giving every warehouse and carrier handoff a clear owner.",
    items: ["Inbound unloading", "Sorting and consolidation", "Short-term staging", "Pickup and transfer coordination", "Delivery scheduling"],
    idealFor: ["Import freight with confirmed destinations", "Warehouse-to-warehouse transfers", "Time-sensitive distribution", "Hybrid loads combining transfer and storage"],
    planningInputs: ["Origin, destination and receiving appointment constraints", "Pallet/carton counts, dimensions, weight and whether freight is floor-loaded", "Unloading, sorting, repalletizing or short-term storage needs", "Inbound/outbound time windows, documents and exception contact"],
    sections: [
      {
        heading: "Plan inbound and outbound together",
        paragraphs: [
          "Expected freight, pallet or carton counts, sorting instructions, outbound destinations and pickup timing should be confirmed before the inbound vehicle arrives.",
          "A connected plan makes it easier to identify true exceptions and keep time-sensitive freight moving.",
        ],
      },
      {
        heading: "Unload, sort, consolidate and stage",
        paragraphs: [
          "Freight can move through unloading, destination sorting, consolidation or deconsolidation, pallet handling and short-term outbound staging according to the agreed workflow.",
          "If part of a load is not ready to move, that inventory can enter a separate storage process instead of holding the complete transfer.",
        ],
        bullets: ["Container or trailer unloading", "Destination sorting", "Consolidation and deconsolidation", "Pallet handling", "Short-term staging"],
      },
      {
        heading: "Coordinate pickup, transfer and delivery",
        paragraphs: [
          "Transportation planning is connected to what the warehouse has actually received, prepared and staged. Confirmed quantities, access requirements and appointment details reduce avoidable dock delays.",
          "When timing changes, the operating plan identifies the next action and who communicates the revised expectation.",
        ],
      },
    ],
    faq: [
      { question: "What should I send for a cross-docking quote?", answer: "Include origin and destination, pallet or carton counts, dimensions, weight, loading method, handling tasks and inbound/outbound windows. Identify any appointment restrictions, paperwork and the contact who can approve exceptions." },
      { question: "Who handles a shipment from China after customs release in Canada?", answer: "Agree with your freight forwarder who will confirm release, arrange the local move and send the delivery reference and arrival time. Give the warehouse the packing list and destination split for unloading and sorting. Confirm the outbound carrier and pickup window separately. A warehouse booking does not include international freight or customs clearance by default." },
      { question: "How does a floor-loaded container affect the quote?", answer: "Share the number and weight of loose cartons, the SKU mix and the pallet count needed for each destination. Ask for unloading, sorting, pallet materials and any waiting or temporary storage to be priced separately so you can compare the same work." },
      { question: "Can I book a same-day transfer or assume a fixed handling rate?", answer: "Confirm the handling scope, receiving location, timing and quote for the specific movement before dispatch. Sorting, unloading, pallet work, temporary storage and transport coordination can change the work required; this page does not promise a fixed rate or same-day availability." },
      { question: "What if outbound transport is not ready?", answer: "Flag that uncertainty before arrival. The plan needs to distinguish freight ready to transfer from freight requiring a separate storage workflow, and identify who decides the next step." },
      { question: "What is the difference between cross-docking and warehousing?", answer: "Cross-docking prioritizes fast inbound-to-outbound transfer with little storage. Warehousing receives inventory into storage so it can wait, be controlled, picked or prepared later." },
      { question: "Can one shipment use cross-docking and storage?", answer: "Yes. Freight with a confirmed outbound plan can transfer quickly while the remaining inventory enters storage." },
      { question: "Can one provider coordinate the warehouse and transportation?", answer: "Yes. A connected provider can align warehouse readiness with pickup, transfer and delivery planning while keeping responsibility for updates clear." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
