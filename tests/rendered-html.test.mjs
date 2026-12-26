import assert from "node:assert/strict";
import test from "node:test";

const productionCanonical =
  /<link(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']https:\/\/runexlogi\.com\/["'])[^>]*>/i;

async function render(pathname) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the production canonical URL", async () => {
  const response = await render("/");

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  assert.match(await response.text(), productionCanonical);
});

test("initializes the OpenAI Ads pixel exactly once", async () => {
  const response = await render("/");
  const html = await response.text();
  const head = html.match(/<head>([\s\S]*?)<\/head>/i)?.[1] ?? "";

  assert.equal(response.status, 200);
  assert.equal(
    (head.match(/https:\/\/bzrcdn\.openai\.com\/sdk\/oaiq\.min\.js/g) ?? []).length,
    1,
  );
  assert.equal(
    (head.match(/9MPjBuNd4aM4F6unct8oQ8/g) ?? []).length,
    2,
  );
  assert.match(head, /oaiq\(["']init["']/);
});

test("does not emit build-machine font URLs", async () => {
  const response = await render("/");
  const html = await response.text();

  assert.doesNotMatch(html, /\/workspace\//);
  assert.doesNotMatch(html, /<link[^>]+rel=["']preload["'][^>]+as=["']font["']/i);
});

test("redirects public HTTP requests to HTTPS", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-https-redirect`);
  const { default: worker } = await import(workerUrl.href);
  const response = await worker.fetch(new Request("http://runexlogi.com/contact"), {}, { waitUntil() {}, passThroughOnException() {} });

  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), "https://runexlogi.com/contact");
});

for (const [pathname, heading, canonical] of [
  ["/solutions", "3PL solutions in Canada.", "https://runexlogi.com/solutions"],
  ["/about", "Logistics built around operational clarity.", "https://runexlogi.com/about"],
  ["/contact", "Request a Canadian 3PL quote.", "https://runexlogi.com/contact"],
]) {
  test(`renders the standalone ${pathname} page`, async () => {
    const response = await render(pathname);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, new RegExp(heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.match(html, new RegExp(`href=["']${canonical.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`));
  });
}

for (const [slug, heading] of [
  ["warehousing-fulfillment-canada", "Warehousing and fulfillment in Canada"],
  ["fba-ecommerce-prep-canada", "Amazon FBA prep in Canada"],
  ["transportation-cross-docking-canada", "Transportation and cross-docking in Canada"],
]) {
  test(`renders the focused service page for ${slug}`, async () => {
    const pathname = `/solutions/${slug}`;
    const response = await render(pathname);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, new RegExp(`<h1[^>]*>${heading}</h1>`));
    assert.match(html, /"@type":"Service"/);
    assert.match(html, /"@type":"BreadcrumbList"/);
    assert.match(html, /What to send for a quote/);
    assert.match(html, /RELATED OPERATIONAL INSIGHTS/);
    assert.match(html, /href=["']\/insights\//);
  });
}

test("lists the three focused service pages in the sitemap", async () => {
  const response = await render("/sitemap.xml");
  const body = await response.text();

  assert.equal(response.status, 200);
  for (const slug of [
    "warehousing-fulfillment-canada",
    "fba-ecommerce-prep-canada",
    "transportation-cross-docking-canada",
  ]) {
    assert.match(body, new RegExp(`https://runexlogi\\.com/solutions/${slug}`));
  }
});


test("renders Insights as a paginated vertical article list", async () => {
  const response = await render("/insights");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /class=["']article-index-list["']/);
  assert.match(html, /aria-label=["']Insights pagination["']/);
  assert.match(html, /aria-current=["']page["'][^>]*>1<\/a>/);
  assert.doesNotMatch(html, /class=["']article-index-grid["']/);
});

test("gives each Insights pagination page its own canonical URL", async () => {
  const response = await render("/insights?page=2");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /rel=["']canonical["'][^>]*href=["']https:\/\/runexlogi\.com\/insights\?page=2["']/);
});


test("serves an automatically updated AI content guide", async () => {
  const response = await render("/llms.txt");
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/plain\b/i);
  assert.match(body, /# Runex Logistics Inc\./);
  assert.match(body, /## Core service pages/);
  assert.match(body, /## Current knowledge topics/);
  assert.doesNotMatch(body, /Kitting and Light Assembly to Simplify Fulfillment/);
  assert.match(body, /info@runexlogi\.com/);
});


test("connects an insight to its service and related guidance", async () => {
  const response = await render("/insights/planning-overflow-storage-without-losing-inventory-visibility");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /AI-assisted drafting and automated editorial checks/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.doesNotMatch(html, /"@type":"FAQPage"/);
  assert.match(html, /name=["']robots["'][^>]*content=["']noindex, follow["']/);
  assert.match(html, /href=["']\/solutions\/warehousing-fulfillment-canada["']/);
  assert.match(html, /USEFUL NEXT STEPS/);
});

for (const [oldSlug, newSlug] of [
  [
    "how-to-define-inventory-statuses-so-warehouse-teams-know-what-they-can-a",
    "defining-inventory-statuses-for-warehouse-control",
  ],
  [
    "defining-inventory-statuses-to-keep-warehouse-decisions-moving",
    "defining-inventory-statuses-for-warehouse-control",
  ],
  [
    "when-volume-shifts-a-practical-way-to-adjust-warehouse-capacity-without",
    "warehouse-capacity-planning-for-volume-shifts",
  ],
  [
    "preparing-inbound-shipments-for-a-smoother-warehouse-receiving-experienc",
    "preparing-inbound-shipments-for-warehouse-receiving",
  ],
  [
    "returns-disposition-workflow-decision-ownership",
    "how-to-scope-returns-inspection-work-before-it-begins",
  ],
  [
    "building-a-returns-disposition-workflow-with-clear-decision-ownership",
    "how-to-scope-returns-inspection-work-before-it-begins",
  ],
]) {
  test(`redirects the legacy insight slug ${oldSlug}`, async () => {
    const response = await render(`/insights/${oldSlug}`);

    assert.ok([307, 308].includes(response.status));
    assert.equal(response.headers.get("location"), `http://localhost/insights/${newSlug}`);
  });
}

test("lists only the canonical inventory-status article", async () => {
  const response = await render("/insights?page=2");
  const html = await response.text();

  assert.doesNotMatch(html, /Defining Inventory Statuses to Keep Warehouse Decisions Moving/);
});

test("keeps legacy insight slugs out of the sitemap", async () => {
  const response = await render("/sitemap.xml");
  const body = await response.text();

  assert.match(body, /defining-inventory-statuses-for-warehouse-control/);
  assert.doesNotMatch(body, /how-to-define-inventory-statuses-so-warehouse-teams-know-what-they-can-a/);
  assert.doesNotMatch(body, /defining-inventory-statuses-to-keep-warehouse-decisions-moving/);
  assert.match(body, /how-to-scope-returns-inspection-work-before-it-begins/);
  assert.doesNotMatch(body, /returns-disposition-workflow-decision-ownership/);
  assert.doesNotMatch(body, /building-a-returns-disposition-workflow-with-clear-decision-ownership/);
});

test("renders native mobile navigation and responsive hero assets", async () => {
  const html = await (await render("/")).text();
  assert.match(html, /<details[^>]*class="mobile-menu"/);
  assert.match(html, /<summary[^>]*aria-label="Toggle navigation"/);
  assert.match(html, /aria-label="Mobile primary navigation"/);
  assert.match(html, /hero-production-640\.webp 640w/);
  assert.match(html, /hero-production-1586\.webp 1586w/);
  assert.match(html, /fetchPriority="high"|fetchpriority="high"/);
  assert.doesNotMatch(html, /hero-production\.png/);
});

test("service quote paths preselect the relevant requested work", async () => {
  for (const [slug, query] of [["warehousing-fulfillment-canada", "warehousing"], ["fba-ecommerce-prep-canada", "fba"], ["transportation-cross-docking-canada", "crossdock"]]) {
    const html = await (await render(`/solutions/${slug}`)).text();
    assert.match(html, new RegExp(`href="/contact\\?service=${query}"`));
    assert.match(html, /What to include/);
    assert.match(html, /Example quote request:/);
  }
});

test("published pallet guides link directly to one another without duplicate or self links", async () => {
  const guides = [
    "carton-pallet-standards-outbound-operations",
    "confirming-pallet-footprint-details-transport-booking",
    "recording-mixed-inbound-pallet-carton-separation",
  ];
  for (const slug of guides) {
    const html = await (await render("/insights/" + slug)).text();
    const related = html.match(/class="article-related-links">([\s\S]*?)<\/div>/)?.[1] ?? "";
    const targets = [...related.matchAll(/href="\/insights\/([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(targets).size, 3, slug);
    assert.equal(targets.length, 3, slug);
    for (const guide of guides) assert.equal(targets.includes(guide), guide !== slug, slug);
  }
});

test("only the revised evidence-reviewed priority guide becomes indexable", async () => {
  const slug = "carton-pallet-standards-outbound-operations";
  const html = await (await render(`/insights/${slug}`)).text();
  assert.match(html, /four cartons in the layer/);
  assert.match(html, /UPS Canada/);
  assert.doesNotMatch(html, /content="noindex, follow"/);
  assert.match(html, new RegExp(`href="https://runexlogi.com/insights/${slug}"`));
  const sitemap = await (await render("/sitemap.xml")).text();
  assert.match(sitemap, new RegExp(slug));
  for (const legacy of ["cross-docking-faster-canadian-distribution", "building-clear-warehouse-returns-disposition-process"]) {
    const legacyHtml = await (await render(`/insights/${legacy}`)).text();
    assert.match(legacyHtml, /content="noindex, follow"/);
    assert.doesNotMatch(sitemap, new RegExp(legacy));
  }
});

test("articles send readers to the relevant service without losing the email option", async () => {
  for (const [slug, service, detail] of [
    ["practical-3pl-quote-brief-preparation", "warehousing", "weekly order volume"],
    ["preparing-marketplace-bound-inventory-without-assumptions", "fba", "units per SKU"],
    ["telling-unreadable-barcode-apart-mis-mapped-code", "fba", "resolve the mapping"],
    ["recording-container-seal-discrepancy-against-arrival-document", "crossdock", "waiting or staging charges"],
    ["exception-reports-for-inventory-operations", "warehousing", "quantity on hold"],
    ["packing-photo-instructions-match-images-parcels", "fulfillment", "fulfillment quote"],
    ["coordinating-cross-docking-short-transfer-window", "crossdock", "affected cartons"],
    ["assembling-shipment-evidence-freight-discrepancy-review", "transportation", "freight forwarder"],
  ]) {
    const response = await render("/insights/" + slug);
    assert.equal(response.status, 200, slug);
    const article = (await response.text()).match(/<article>([\s\S]*?)<\/article>/)?.[1] || "";
    assert.ok(article.includes(detail), slug);
    if (slug === "preparing-marketplace-bound-inventory-without-assumptions") {
      // The warehouse brief must stand on its own even when related links rotate.
      assert.match(article, /<p>[^<]*\bwarehouse\b[^<]*\binstructions\b[^<]*\bunits per SKU\b[^<]*<\/p>/i);
    }
    const links = [...article.matchAll(/href="\/contact\?service=([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(links, [service, service], slug);
    assert.match(article, /mailto:info@runexlogi.com/);
  }
});

test("all crawlers may search, use and train on published pages but not APIs", async () => {
  const response = await render("/robots.txt");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/plain/i);
  const rules = await response.text();
  const values = name => [...rules.matchAll(new RegExp("^" + name + ":\\s*(.+)$", "gim"))]
    .map(match => match[1].trim());
  assert.deepEqual(values("User-agent"), ["*"]);
  assert.deepEqual(values("Content-Signal"), ["search=yes,ai-input=yes,ai-train=yes"]);
  assert.deepEqual(values("Sitemap"), ["https://runexlogi.com/sitemap.xml"]);
  assert.deepEqual(values("Allow"), ["/"]);
  const excluded = values("Disallow");
  for (const prefix of excluded) {
    assert.ok(rules.indexOf("Disallow: " + prefix) < rules.indexOf("Allow: /"), prefix);
  }
  const allowed = path => !excluded.some(prefix => path.startsWith(prefix));
  const sitemap = await (await render("/sitemap.xml")).text();
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
  assert.ok(paths.includes("/") && paths.some(path => path.startsWith("/insights/")));
  for (const path of [...paths, "/insights?page=2", "/sitemap.xml", "/llms.txt"]) {
    assert.ok(allowed(path), path);
  }
  for (const path of ["/api/contact", "/api/seo-status", "/private"]) {
    assert.equal(allowed(path), false, path);
  }
});

test("guide quote links follow the specific job without changing category defaults", async () => {
  for (const [slug, service, label, detail] of [
    ["cross-docking-coordination-short-transfer-window", "crossdock", "Request a cross-docking quote", "outbound pickup cutoff"],
    ["specifying-which-lot-pick-picking-instruction", "fulfillment", "Request a fulfillment quote", "lot-selection rules"],
    ["handling-supplier-dimension-weight-changes-existing-sku", "warehousing"],
    ["checking-timed-out-carrier-booking-rebooking", "transportation"],
  ]) {
    const response = await render("/insights/" + slug);
    assert.equal(response.status, 200, slug);
    const article = (await response.text()).match(/<article>([\s\S]*?)<\/article>/)?.[1] || "";
    const links = [...article.matchAll(/href="\/contact\?service=([^"]+)"[^>]*>([^<]*)/g)];
    assert.deepEqual(links.map(m => m[1]), label ? [service, service] : [service], slug);
    if (label) {
      assert.ok(article.includes(detail), slug);
      assert.deepEqual(links.map(m => m[2].trim()), [label, label], slug);
    }
  }
});

test("the e-commerce section separates fulfillment from Amazon replenishment", async () => {
  const home = await (await render("/")).text();
  const brand = home.match(/E-COMMERCE BRANDS([\s\S]*?)<\/article>/)?.[1] ?? "";
  assert.match(brand, /href="\/solutions\/warehousing-fulfillment-canada"[^>]*>Fulfill customer orders/);
  assert.match(brand, /href="\/solutions\/fba-ecommerce-prep-canada"[^>]*>Prepare stock for Amazon FBA/);
});

test("storage and pick and pack have distinct quote choices in the relevant sections", async () => {
  const page = await (await render("/solutions/warehousing-fulfillment-canada")).text();
  for (const id of ["service-page-hero", "quote-preparation"]) {
    const section = page.match(new RegExp(`<section[^>]*(?:class="[^"]*|id=")${id}"[^>]*>([\\s\\S]*?)</section>`))?.[1] ?? "";
    assert.match(section, /href="\/contact\?service=warehousing"[^>]*>Request a storage quote/);
    assert.match(section, /href="\/contact\?service=fulfillment"[^>]*>Get a pick and pack quote/);
  }
  const orders = page.match(/<section[^>]*id="section-2"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  assert.match(orders, /wholesale orders/);
  assert.match(orders, /href="\/contact\?service=fulfillment"/);
  assert.doesNotMatch(orders, /service=warehousing/);
});
