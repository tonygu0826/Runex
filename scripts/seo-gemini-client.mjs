const DEFAULT_REQUEST_TIMEOUT_MS = 120_000;
const DEFAULT_RETRY_DELAY_MS = 5_000;

function positiveInteger(value, fallback) {
  const parsed = Number.parseInt(String(value ?? ""), 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export function geminiRequestSettings(env = process.env) {
  const apiKey = env.GEMINI_API_KEY?.trim();
  if (!apiKey) throw new Error("GEMINI_API_KEY is missing. Set the Runex Actions secret before generating content.");
  const model = env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
  if (!/^gemini-[a-z0-9][a-z0-9.-]*$/.test(model)) throw new Error("GEMINI_MODEL must be a Gemini model ID.");
  return {
    apiKey, model,
    timeoutMs: positiveInteger(env.GEMINI_REQUEST_TIMEOUT_MS, DEFAULT_REQUEST_TIMEOUT_MS),
    retryDelayMs: positiveInteger(env.GEMINI_RETRY_DELAY_MS, DEFAULT_RETRY_DELAY_MS),
  };
}

export function retryDelayForAttempt(attempt, baseDelayMs) {
  return Math.max(0, attempt) * Math.max(0, baseDelayMs);
}

export async function waitBeforeRetry(attempt, baseDelayMs, sleep = (delayMs) => new Promise((resolve) => setTimeout(resolve, delayMs))) {
  const delayMs = retryDelayForAttempt(attempt, baseDelayMs);
  if (delayMs > 0) await sleep(delayMs);
  return delayMs;
}

function geminiBody(messages, maxTokens) {
  const contents = [];
  const systemInstruction = { parts: [] };
  for (const { role, content } of messages) {
    if (role === "system") {
      systemInstruction.parts.push({ text: content });
      continue;
    }
    const speaker = role === "assistant" ? "model" : "user";
    if (contents.at(-1)?.role !== speaker) contents.push({ role: speaker, parts: [] });
    contents.at(-1).parts.push({ text: content });
  }
  return {
    systemInstruction: systemInstruction.parts.length ? systemInstruction : undefined,
    contents,
    generationConfig: { responseMimeType: "application/json", maxOutputTokens: maxTokens },
  };
}

export async function requestGeminiContent({
  apiKey,
  model,
  messages,
  maxTokens = 8_000,
  timeoutMs = DEFAULT_REQUEST_TIMEOUT_MS,
  fetchImpl = fetch,
}) {
  const controller = new AbortController();
  let timeoutId;
  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      controller.abort();
      reject(new Error(`Gemini request timed out after ${timeoutMs} ms.`));
    }, timeoutMs);
  });

  try {
    return await Promise.race([
      (async () => {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
        const response = await fetchImpl(url, {
          method: "POST",
          redirect: "error",
          headers: { "x-goog-api-key": apiKey, "Content-Type": "application/json" },
          body: JSON.stringify(geminiBody(messages, maxTokens)),
          signal: controller.signal,
        });
        // The same deadline covers headers AND the response body. A server can
        // send headers immediately and then stall while generating its answer.
        if (!response.ok) {
          // Error bodies can contain sensitive data. Never copy them to logs,
          // future prompts or the committed editorial history.
          const status = response.status;
          const retryable = status === 408 || status === 429 || status >= 500;
          const hint = retryable ? "Check quota or service availability." : "Check GEMINI_API_KEY, model access and billing.";
          const error = new Error(`Gemini request failed (${status}). ${hint}`);
          error.retryable = retryable;
          throw error;
        }
        const candidate = (await response.json())?.candidates?.[0];
        if (candidate?.finishReason !== "STOP") throw new Error("Gemini returned a blocked or incomplete response.");
        const text = candidate.content?.parts?.filter(part => !part.thought && typeof part.text === "string")
          .map(part => part.text).join("");
        if (!text?.trim()) throw new Error("Gemini returned no content.");
        return text;
      })(),
      timeoutPromise,
    ]);
  } catch (error) {
    if (controller.signal.aborted) throw new Error(`Gemini request timed out after ${timeoutMs} ms.`);
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
