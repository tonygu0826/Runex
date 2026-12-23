// Cloudflare prepends its managed training policy. Keep the two search
// exceptions more specific than the managed "/" rule (RFC 9309 §2.2.2).
// Do not grant a blanket exception to mixed-purpose crawlers.
const searchPaths = [
  "/$", "/solutions$", "/solutions/", "/insights$", "/insights?",
  "/insights/", "/about$", "/contact$", "/privacy-policy$",
  "/sitemap.xml$", "/llms.txt$", "/_next/static/",
];

const signal = "Content-Signal: search=yes,ai-input=yes,ai-train=no,use=reference";

export function GET() {
  const body = [
    "User-agent: *",
    "Allow: /",
    signal,
    "",
    "# Public search and cited answers only; no model training.",
    "User-agent: Baiduspider",
    "User-agent: PetalBot",
    "Disallow: /",
    ...searchPaths.map((path) => "Allow: " + path),
    signal,
    "",
    "Sitemap: https://runexlogi.com/sitemap.xml",
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
