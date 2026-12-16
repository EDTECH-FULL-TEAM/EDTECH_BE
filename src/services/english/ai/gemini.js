'use strict';

/**
 * Gemini adapter (REST generateContent with structured JSON output). The key is sent only in the x-goog-api-key
 * header; nothing about the student (id, name, email) is sent. Errors become AiError codes the service maps to the
 * rules fallback: AI_TIMEOUT, AI_RATE_LIMITED, AI_AUTH, AI_BLOCKED, AI_BAD_RESPONSE, AI_UNAVAILABLE.
 */

class AiError extends Error {
  constructor(code, message, { status = null } = {}) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

async function generate({ system, user, schema }, { key, model, baseUrl, timeoutMs, fetchImpl = globalThis.fetch }) {
  if (!key) throw new AiError('AI_AUTH', 'No AI key configured');
  let res;
  try {
    res = await fetchImpl(`${baseUrl}/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: 'user', parts: [{ text: user }] }],
        generationConfig: { temperature: 0.2, responseMimeType: 'application/json', responseJsonSchema: schema },
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (e) {
    if (e?.name === 'TimeoutError' || e?.name === 'AbortError') throw new AiError('AI_TIMEOUT', 'The AI did not answer in time');
    throw new AiError('AI_UNAVAILABLE', 'The AI service could not be reached');
  }
  if (!res.ok) {
    const code = res.status === 429 ? 'AI_RATE_LIMITED' : res.status === 401 || res.status === 403 ? 'AI_AUTH' : res.status >= 500 ? 'AI_UNAVAILABLE' : 'AI_BAD_RESPONSE';
    throw new AiError(code, `The AI service answered ${res.status}`, { status: res.status });
  }
  let data;
  try {
    data = await res.json();
  } catch {
    throw new AiError('AI_BAD_RESPONSE', 'The AI service sent an unreadable answer');
  }
  const cand = data?.candidates?.[0];
  if (!cand || ['SAFETY', 'BLOCKLIST', 'PROHIBITED_CONTENT', 'SPII', 'RECITATION'].includes(cand.finishReason) || data?.promptFeedback?.blockReason) {
    throw new AiError('AI_BLOCKED', 'The AI declined to answer');
  }
  const text = (cand.content?.parts || []).map((p) => p.text || '').join('');
  if (!text) throw new AiError('AI_BAD_RESPONSE', 'The AI sent an empty answer');
  return { text, model: data.modelVersion || model };
}

module.exports = { generate, AiError };
