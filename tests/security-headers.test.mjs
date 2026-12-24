import assert from "node:assert/strict";
import test from "node:test";
import worker from "../dist/server/index.js";

function render(url, init = {}) {
  return worker.fetch(
    new Request(url, { headers: { accept: "text/html" }, ...init }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("public pages restrict framing and active content while allowing the site, Ads and analytics", async () => {
  for (const path of ["/contact", "/insights"]) {
    const response = await render("https://runexlogi.com" + path);
    const headers = response.headers;
    assert.equal(response.status, 200);
    assert.equal(headers.get("strict-transport-security"), "max-age=31536000");
    assert.equal(headers.get("x-content-type-options"), "nosniff");
    assert.equal(headers.get("x-frame-options"), "DENY");
    assert.equal(headers.get("referrer-policy"), "strict-origin-when-cross-origin");
    assert.ok(headers.get("permissions-policy")?.includes("camera=()"));
    const policy = new Map(headers.get("content-security-policy").split(";").map(rule => {
      const [name, ...values] = rule.trim().split(/\s+/);
      return [name, values];
    }));
    assert.deepEqual(policy.get("frame-ancestors"), ["'none'"]);
    assert.deepEqual(policy.get("form-action"), ["'self'"]);
    assert.deepEqual(policy.get("object-src"), ["'none'"]);
    assert.deepEqual(policy.get("script-src-attr"), ["'none'"]);
    const scripts = policy.get("script-src");
    assert.ok(!scripts.includes("'unsafe-eval'") && !scripts.includes("*"));
    const page = await response.text();
    assert.match(page, /<h1\b/);
    const pixel = page.match(/https:\/\/bzrcdn\.openai\.com\/sdk\/oaiq\.min\.js/);
    assert.ok(pixel && scripts.includes(new URL(pixel[0]).origin));
    assert.ok(scripts.includes("'self'") && scripts.includes("https://static.cloudflareinsights.com"));
    for (const origin of ["'self'", "https://bzr.openai.com", "https://cloudflareinsights.com"]) {
      assert.ok(policy.get("connect-src").includes(origin));
    }
    if (path === "/insights") assert.equal(headers.get("cloudflare-cdn-cache-control"), "no-store");
  }
});

test("HSTS stays on the production HTTPS host and the inquiry endpoint keeps JSON errors", async () => {
  const redirect = await render("http://runexlogi.com/contact");
  assert.equal(redirect.status, 301);
  assert.equal(redirect.headers.has("strict-transport-security"), false);

  for (const origin of ["https://runexlogi.com", "https://preview.example", "http://localhost"]) {
    const response = await render(origin + "/api/contact", { method: "POST", body: "invalid" });
    assert.equal(response.status, 415);
    assert.equal(response.headers.has("strict-transport-security"), origin === "https://runexlogi.com");
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.match(response.headers.get("content-type"), /^application\/json/);
    assert.equal((await response.json()).ok, false);
  }
});
