import assert from "node:assert/strict";
import test from "node:test";
import {
  geminiRequestSettings,
  requestGeminiContent,
  retryDelayForAttempt,
  waitBeforeRetry,
} from "../scripts/seo-gemini-client.mjs";

const request = {
  ...geminiRequestSettings({ GEMINI_API_KEY: "test-key", GEMINI_MODEL: "" }),
  messages: [{ role: "system", content: "JSON only" }, { role: "user", content: "Plan" }],
};

test("uses Gemini JSON mode, keeps the key out of URLs and prompts, and preserves repair context", async () => {
  const content = await requestGeminiContent({
    ...request,
    messages: [...request.messages, { role: "assistant", content: "draft" },
      { role: "user", content: "too long" }, { role: "user", content: "fix" }],
    maxTokens: 2_000,
    fetchImpl: async (url, options) => {
      assert.equal(url, "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent");
      assert.equal(options.headers["x-goog-api-key"], "test-key");
      assert.equal(options.redirect, "error");
      assert.ok(options.signal instanceof AbortSignal);
      const body = JSON.parse(options.body);
      assert.deepEqual(body.systemInstruction, { parts: [{ text: "JSON only" }] });
      assert.deepEqual(body.contents, [
        { role: "user", parts: [{ text: "Plan" }] },
        { role: "model", parts: [{ text: "draft" }] },
        { role: "user", parts: [{ text: "too long" }, { text: "fix" }] },
      ]);
      assert.deepEqual(body.generationConfig, { responseMimeType: "application/json", maxOutputTokens: 2_000 });
      assert.ok(!options.body.includes(request.apiKey));
      return Response.json({ candidates: [{ finishReason: "STOP", content: { parts: [
        { thought: true, text: "ignored" }, { text: '{"title":' }, { text: '"Test"}' },
      ] } }] });
    },
  });
  assert.equal(content, '{"title":"Test"}');
});

test("refuses blocked, truncated, or empty candidates even with a parseable JSON prefix", async () => {
  for (const candidate of [undefined, { finishReason: "STOP", content: { parts: [] } },
    ...["SAFETY", "MAX_TOKENS"].map(finishReason => ({ finishReason, content: { parts: [{ text: "{}" }] } }))]) {
    await assert.rejects(requestGeminiContent({ ...request,
      fetchImpl: async () => Response.json({ candidates: candidate ? [candidate] : [] }),
    }), /blocked or incomplete|no content/);
  }
});

test("permanent request errors do not retry or echo the provider body", async () => {
  for (const status of [400, 401, 402, 403, 404, 408, 429, 503]) {
    await assert.rejects(requestGeminiContent({
      ...request, fetchImpl: async () => new Response("private test-key", { status }),
    }), error => {
      assert.equal(error.retryable, [408, 429, 503].includes(status));
      assert.ok(error.message.includes(String(status)));
      assert.doesNotMatch(error.message, /private|test-key/);
      return true;
    });
  }
});

test("aborts both stalled requests and stalled success bodies", async () => {
  for (const stallBody of [false, true]) {
    let signal;
    await assert.rejects(requestGeminiContent({
      ...request,
      timeoutMs: 20,
      fetchImpl: async (_url, options) => {
        signal = options.signal;
        const stall = () => new Promise(() => {});
        return stallBody ? { ok: true, json: stall } : stall();
      },
    }), /Gemini request timed out after 20 ms/);
    assert.ok(signal.aborted);
  }
});

test("requires Gemini credentials, a model ID and positive request settings", () => {
  const env = { GEMINI_API_KEY: "test-key" };
  assert.throws(() => geminiRequestSettings({ GEMINI_API_KEY: "  " }), /GEMINI_API_KEY/);
  assert.throws(() => geminiRequestSettings({ ...env, GEMINI_MODEL: "gemini-bad/path?key" }), /model ID/);
  const defaults = geminiRequestSettings(env);
  assert.equal(defaults.timeoutMs, 120_000);
  assert.equal(defaults.retryDelayMs, 5_000);
  assert.deepEqual(geminiRequestSettings({ ...env, GEMINI_REQUEST_TIMEOUT_MS: "90000", GEMINI_RETRY_DELAY_MS: "3000" }),
    { ...defaults, timeoutMs: 90_000, retryDelayMs: 3_000 });
  assert.deepEqual(geminiRequestSettings({ ...env, GEMINI_REQUEST_TIMEOUT_MS: "invalid", GEMINI_RETRY_DELAY_MS: "0" }), defaults);
});

test("applies bounded linear backoff between generation attempts", async () => {
  const delays = [];
  assert.equal(retryDelayForAttempt(1, 5_000), 5_000);
  assert.equal(retryDelayForAttempt(2, 5_000), 10_000);
  await waitBeforeRetry(2, 5_000, async (delayMs) => delays.push(delayMs));
  assert.deepEqual(delays, [10_000]);
});
