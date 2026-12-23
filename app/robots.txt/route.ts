export function GET() {
  const body = [
    "User-agent: *",
    "Disallow: /api/",
    "Disallow: /private",
    // Keep specific exclusions first for crawlers that stop at the first match.
    "Allow: /",
    "Content-Signal: search=yes,ai-input=yes,ai-train=yes",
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
