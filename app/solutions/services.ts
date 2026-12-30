export type ServiceSection = {
  heading: string;
  navLabel?: string;
  paragraphs: string[];
  bullets?: string[];
  quote?: { query: string; label: string };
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
  faq: Array<{ question: string; answer: string; quoteLabel?: string; guideSlug?: string }>;
};

export const services: LogisticsService[] = [
  {
    slug: "warehousing-fulfillment-canada",
    number: "01",
    quoteExample: "We receive 12 pallets a month, hold up to 25 and ship 400 orders to Calgary and Edmonton. Each order averages two items. Please separate receiving, monthly storage, first and additional picks, packaging and delivery by postal code.",
    quoteQuery: "warehousing",
    quoteLabel: "Request a storage quote",
    title: "Warehousing and fulfillment in Canada",
    shortTitle: "Warehousing & fulfillment",
    metaTitle: "Warehousing & Order Fulfillment Services in Canada | Runex",
    description: "Compare Canadian 3PL costs for pallet storage, pick and pack, and returns. Get a storage or order fulfillment quote based on your stock and monthly orders.",
    summary: "Runex offers warehousing and order fulfillment services in Canada. Need space for pallets or cartons? Ask for storage rates. Shipping orders to customers? Get a pick and pack quote based on a typical month.",
    keyAnswer: "Runex provides Canadian 3PL services for importers, distributors and direct-to-consumer brands. We receive and store inventory, pick and pack orders, stage outbound shipments and process returns. For US brands holding stock in Canada, the first decision is which products to keep locally and how often to replenish them.",
    items: ["Inbound receiving", "Storage and inventory control", "Pick and pack", "Outbound staging", "Returns processing"],
    idealFor: ["Importers and distributors", "Direct-to-consumer brands", "Businesses adding warehouse capacity", "Operations with changing order volume"],
    planningInputs: ["Product list with SKU counts, carton dimensions and weights", "Monthly inbound pallets or loose cartons and peak storage needs", "Typical and peak order volume, lines per order and units per line", "Destination postal codes, packaging instructions and expected returns"],
    sections: [
      {
        heading: "Can one warehouse store pallets and replenish pick locations?",
        navLabel: "Pallet storage and replenishment",
        paragraphs: [
          "Runex receives pallets and cartons, checks quantities against your packing list and sets aside damaged or unexpected goods for review. Reserve stock can stay on pallets while the team moves cartons to the picking area as needed.",
          "List the SKUs to keep in reserve, the cartons per pallet and the replenishment trigger. For example, ask us to move a full carton when a pick location drops below ten units.",
        ],
        quote: { query: "warehousing", label: "Plan warehouse receiving" },
      },
      {
        heading: "Can retail and wholesale orders share the same stock?",
        navLabel: "Pick and pack for retail and wholesale",
        paragraphs: [
          "Yes. Runex can pick and pack direct-to-consumer orders and stage full cases or pallets for wholesale customers from the same inventory in Canada.",
          "For a fulfillment quote, list monthly parcel orders and items per order separately from wholesale cases or pallets. Include retailer labels, appointment requirements and returns instructions for each channel.",
        ],
        bullets: ["Pallet and carton storage", "Inventory movement", "Order picking", "Packing and labeling", "Replenishment support"],
        quote: { query: "fulfillment", label: "Get a pick and pack quote" },
      },
      {
        heading: "When can a returned item go back into stock?",
        navLabel: "Returns and restocking",
        paragraphs: [
          "Give the warehouse your inspection checklist. For example, you might let staff put a sealed carton back into available stock but ask them to set aside an opened kit until they count the parts.",
          "Ask how the inventory report separates returns on hold from units ready to sell. If a case contains 12 units, make sure the report shows whether a return of one means one case or one unit.",
        ],
      },
    ],
    faq: [
      { question: "Do I need a warehouse in Calgary to ship orders to Calgary customers?", answer: "No. Compare the total cost of shipping the same orders from each proposed warehouse. Send delivery postal codes, parcel weights and dimensions, your peak pallet count and the delivery times your customers expect. Ask for storage, pick and pack, and shipping costs separately. If you need stock held in Calgary, confirm the receiving address and available space with Runex before sending it.", quoteLabel: "Request a storage quote" },
      { question: "How can I compare order accuracy at two fulfillment warehouses?", answer: "Ask both warehouses how many complete orders shipped without an error. One wrong item in a five-line order means four of five lines were correct, but the customer still received an incorrect order. Check whether each provider counts mistakes corrected before shipping.", guideSlug: "perfect-order-versus-correct-line-accuracy" },
      { question: "How do I check a warehouse inventory report before moving my stock?", answer: "Ask for a sample inventory file. Match each warehouse item code to your SKU, check whether quantities are in cases or units, and confirm how the file shows stock on hold. Import a test file before switching reports.", guideSlug: "mapping-inventory-export-fields-another-system-consumes-them" },
      { question: "What does a pick and pack warehouse in Canada handle?", answer: "A fulfillment warehouse receives and stores inventory, then picks, packs and stages customer or wholesale orders. It may also handle labeling, replenishment and returns." },
      { question: "Can a US brand handle Canadian returns without sending every item back across the border?", answer: "Ask Runex to quote Canadian returns processing separately from order fulfillment. For each SKU, specify what the warehouse may restock after inspection and what needs approval. For example, a sealed unit may qualify for resale under your policy, while an opened bundle can stay on hold until you confirm its contents. Include expected monthly returns and who can release a hold.", guideSlug: "restocking-part-returned-bundle-double-counting" },
      { question: "How much does warehousing and fulfillment cost?", answer: "Cost depends on receiving volume, storage footprint, inventory turnover, order activity, packaging and special handling. Compare each provider against the same month of orders. Check whether storage is billed per pallet or by space, whether the first pick is included, and how minimum charges and returns affect the total." },
      { question: "What should a supplier in China confirm before shipping to a Canadian warehouse?", answer: "Get the receiving address, appointment process, carton marks and packing list format from the warehouse before dispatch. Ask your Chinese supplier to match each carton to its SKU and quantity, then send the warehouse the final list and the local delivery contact. Flag any discrepancies before booking the dock." },
      { question: "What should a US importer send for a Canadian warehouse quote?", answer: "Send the monthly number of pallets or loose cartons, peak stock level, carton weights and dimensions, and delivery postal codes. To compare outsourced warehousing solutions in Canada, ask each provider to price receiving, storage and outbound handling separately for the same quantities.", quoteLabel: "Get a storage quote" },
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
    metaTitle: "Amazon FBA Prep Centre in Canada | Labeling & Packing | Runex",
    description: "Get an Amazon FBA prep quote in Canada for FNSKU labeling, poly bagging, kitting and carton preparation. Share unit counts and your shipment plan.",
    summary: "Runex prepares marketplace inventory in Canada for Amazon FBA. Get a quote by SKU for inspection, FNSKU labeling, poly bagging and carton preparation before shipping.",
    keyAnswer: "Runex checks incoming inventory against your packing list and prepares it for Amazon FBA in Canada. Send your current shipment plan so the team can confirm which units need inspection, labeling or repacking and which cartons go to each destination.",
    items: ["Inbound verification", "Inspection and labeling", "Kitting and repacking", "Carton and pallet prep", "Dispatch staging"],
    idealFor: ["Marketplace sellers importing into Canada", "Brands needing labeling or repacking", "Inventory with product-specific preparation", "Sellers planning replenishment shipments"],
    planningInputs: ["Product/SKU list, unit counts and inbound carton or pallet profile", "Current marketplace shipment plan and destination", "Labels, packaging, inspection and kitting instructions", "Expected arrival, target dispatch date and exception contact"],
    sections: [
      {
        heading: "Can Runex inspect and label Amazon FBA inventory in Canada?",
        navLabel: "FBA inspection and labeling",
        paragraphs: [
          "Runex can verify incoming quantities, inspect units and apply FNSKU labels using the seller’s current shipment plan. For each SKU, list how many units need labels only and how many also need bagging or repacking.",
          "Send a packaging photo and flag any exceptions before dispatch. Agree on who can approve rework if the team finds mixed products, unreadable barcodes or visible damage.",
        ],
        quote: { query: "fba", label: "Get an FBA prep quote" },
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
        heading: "What should I check before the carrier picks up my FBA shipment?",
        navLabel: "Final check before pickup",
        paragraphs: [
          "Ask what the prep centre includes in its quality control checks. Does quantity verification cover individual units or just cartons? Can the team scan a label and compare one packed unit with your approved sample?",
          "Agree on who handles dispatch coordination. If Amazon assigns two destinations, keep the cartons separated by destination and give the carrier a count for each stop. Make a final check against the latest shipment plan in Seller Central before pickup.",
        ],
      },
    ],
    faq: [
      { question: "What does an Amazon FBA prep centre in Canada need for a quote?", answer: "Send the product and SKU list, unit and carton counts, arrival timing, required prep steps and current marketplace shipment plan. Flag inspection, kitting, repacking, storage or returns work so the scope can be discussed separately." },
      { question: "What should a US seller confirm before sending inventory to a Canadian FBA prep centre?", answer: "Before dispatch, confirm who will arrange customs clearance and delivery to the Canadian warehouse. Send Runex the latest shipment plan, a packing list and one example of each label. For a mixed shipment, separate units that need product inspection or relabelling from sealed cases ready for forwarding. Agree on what to do if the first sample fails inspection before authorizing work on the batch.", quoteLabel: "Request an FBA prep quote", guideSlug: "approving-first-rework-sample-batch-processing" },
      { question: "How are FBA preparation costs and timing confirmed?", answer: "The work depends on product quantities, prep instructions, packaging and inspection needs, storage and dispatch requirements. Request an itemized scope and confirm timing for your shipment before booking transport; this page does not promise a fixed price or turnaround." },
      { question: "Which address should I give my supplier for FBA prep in Canada?", answer: "If your goods need labeling or repacking, confirm the receiving location and appointment with Runex before your supplier ships. Send your supplier the prep centre’s address. The Amazon fulfillment centre in your shipment plan is the destination after prep. Include the inbound origin, carton count and each assigned destination when asking for a quote.", quoteLabel: "Get an FBA prep quote" },
      { question: "Can the prep team cover an existing barcode with an FNSKU label?", answer: "Send the current label file and a photo of the unit showing all barcodes. Confirm which code must scan for each SKU and which codes may be covered. Ask for a sample scan before covering conflicting barcodes or relabeling the batch." },
      { question: "How do I get a quote for poly bagging?", answer: "Share the unpacked dimensions, unit count, bag specification and label placement for each SKU. Confirm whether bagging is suitable for the product, who supplies the bags and how materials and labour will be priced before sending inventory." },
      { question: "What services are included in FBA preparation?", answer: "Common services include receiving, quantity checks, inspection, labeling, repacking, protective preparation, carton or pallet preparation, staging and dispatch coordination.", guideSlug: "repeatable-kitting-workflow-fluctuating-order-volumes" },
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
    summary: "Runex coordinates cross-docking in Canada. Transfer pallets between trucks, or request container unloading and palletizing services for loose cartons going to several destinations.",
    keyAnswer: "With cross-docking, freight moves from the inbound truck to the next truck with little or no storage. Sealed pallets may only need unloading and reloading. Loose cartons may need sorting, palletizing and wrapping before pickup. Tell Runex what arrives, where it goes and when the next truck is due.",
    items: ["Inbound unloading", "Sorting and consolidation", "Short-term staging", "Pickup and transfer coordination", "Delivery scheduling"],
    idealFor: ["Import freight with confirmed destinations", "Warehouse-to-warehouse transfers", "Time-sensitive distribution", "Hybrid loads combining transfer and storage"],
    planningInputs: ["Origin, destination and receiving appointment constraints", "Pallet/carton counts, dimensions, weight and whether freight is floor-loaded", "Unloading, sorting, repalletizing or short-term storage needs", "Inbound/outbound time windows, documents and exception contact"],
    sections: [
      {
        heading: "What should a US shipper confirm before a Canadian cross-dock transfer?",
        navLabel: "Transfers from the US",
        paragraphs: [
          "Confirm the Canadian receiving location and appointment with Runex before dispatch. Send the inbound carrier’s arrival window, each outbound pickup time and the quantity for each destination.",
          "Name the person who can approve temporary staging or reschedule a pickup if the inbound truck arrives late.",
        ],
        quote: { query: "crossdock", label: "Request a cross-docking quote" },
      },
      {
        heading: "Can Runex unload one container for several Canadian destinations?",
        navLabel: "Container unloading and sorting",
        paragraphs: [
          "Runex can unload a container, sort cartons by destination and stage each shipment for its own pickup. Tell us how the freight is loaded, the carton or pallet count for each stop and the pickup windows.",
          "If only part of the load can leave on arrival, identify which goods need storage and for how long. Ask for separate prices for unloading, pallet materials, staging and delivery.",
        ],
        bullets: ["Container or trailer unloading", "Destination sorting", "Consolidation and deconsolidation", "Pallet handling", "Short-term staging"],
        quote: { query: "crossdock", label: "Plan a multi-stop transfer" },
      },
      {
        heading: "Do I need a cross-dock in Calgary or just a delivery?",
        navLabel: "Delivery or transfer in Calgary",
        paragraphs: [
          "If one truck can deliver the whole load to a single Calgary address, ask for a direct delivery quote first. If the receiver can only take a smaller truck, ask what it would cost to transfer the pallets and book local delivery.",
          "For example, if 8 pallets go to Calgary and 4 to Airdrie, compare a two-stop truckload with a transfer to two local trucks. Include both postal codes, delivery appointments and any liftgate requirements. Confirm the transfer address and availability with Runex before dispatch.",
        ],
        quote: { query: "transportation", label: "Get a delivery quote" },
      },
    ],
    faq: [
      { question: "What do I need to book cross-docking for a Calgary shipment?", answer: "Tell Runex whether the truck must unload in Calgary or Calgary is only the final destination. Send the trailer arrival time, pallet count, weights and outbound pickup window. For a floor-loaded container, include the loose carton count and how to sort and palletize it. Confirm the dock address, capacity and appointment before sending the driver.", quoteLabel: "Request a cross-docking quote" },
      { question: "What should I send for a cross-docking quote?", answer: "Include origin and destination, pallet or carton counts, dimensions, weight, loading method, handling tasks and inbound/outbound windows. Identify any appointment restrictions, paperwork and the contact who can approve exceptions." },
      { question: "How do I plan a cross-dock transfer from the US to several Canadian destinations?", answer: "Confirm border release and the inbound appointment with your carrier or broker. Give Runex the trailer reference, loading method, carton or pallet counts by destination and each pickup window. If 8 of 14 pallets leave on arrival and 6 leave tomorrow, ask for the transfer of all 14 and overnight staging of only 6 to be quoted separately. Confirm available space before dispatch.", quoteLabel: "Request a cross-docking quote", guideSlug: "what-to-record-at-each-carrier-handoff-so-exceptions-do-not-disappear" },
      { question: "Who handles the warehouse handoff after customs release in Canada?", answer: "For a shipment from China, ask your freight forwarder to confirm release and identify who will deliver the freight. Confirm the receiving appointment with Runex and send the packing list, delivery reference, unloading instructions and quantities for storage or onward delivery. Arrange international freight and customs clearance separately unless your agreement expressly includes them.", quoteLabel: "Plan the warehouse handoff" },
      { question: "How does a floor-loaded container affect the quote?", answer: "Share the number and weight of loose cartons, the SKU mix and the pallet count needed for each destination. Ask for unloading, sorting, pallet materials and any waiting or temporary storage to be priced separately so you can compare the same work." },
      { question: "Can I book a same-day transfer or assume a fixed handling rate?", answer: "Confirm the handling scope, receiving location, timing and quote for the specific movement before dispatch. Sorting, unloading, pallet work, temporary storage and transport coordination can change the work required; this page does not promise a fixed rate or same-day availability." },
      { question: "What if the next truck is late?", answer: "Call the receiving dock before arrival. Ask how long the pallets can wait, when temporary storage charges start and who can approve a new pickup time." },
      { question: "What is the difference between cross-docking and warehousing?", answer: "Choose cross-docking when you already know where the freight goes and the next truck is booked. Choose warehousing when stock needs to stay on hand for future orders." },
      { question: "Can one shipment use cross-docking and storage?", answer: "Yes. Freight with a confirmed outbound plan can transfer quickly while the remaining inventory enters storage." },
      { question: "Who books the next truck?", answer: "Confirm whether Runex or your carrier will book the pickup. Give the dock team the driver’s pickup reference, the number of pallets for each stop and a contact for schedule changes." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
