import "server-only";

/**
 * AI connection. Two providers are supported; the server picks one from its environment variables.
 *
 *   Claude (Anthropic):   ANTHROPIC_API_KEY=...        optional: ANTHROPIC_MODEL=claude-haiku-5-5
 *   Hugging Face:         HF_API_KEY=...               optional: HF_MODEL=meta-llama/Llama-3.1-8B-Instruct
 *
 * Set AI_PROVIDER to "anthropic" or "huggingface" to force one. If it is not set, Claude is used when
 * ANTHROPIC_API_KEY exists, otherwise Hugging Face. Keys stay on the server and are never sent to the browser.
 */

export type Provider = "anthropic" | "huggingface";

const hasAnthropic = () => !!process.env.ANTHROPIC_API_KEY;
const hasHf = () => !!process.env.HF_API_KEY;

export function aiProvider(): Provider {
  const forced = process.env.AI_PROVIDER?.toLowerCase();
  if (forced === "anthropic" || forced === "huggingface") return forced;
  return hasAnthropic() ? "anthropic" : "huggingface";
}

export const aiConfigured = () => (aiProvider() === "anthropic" ? hasAnthropic() : hasHf());

export const aiModel = () =>
  aiProvider() === "anthropic"
    ? process.env.ANTHROPIC_MODEL || "claude-haiku-5-5"
    : process.env.HF_MODEL || "meta-llama/Llama-3.1-8B-Instruct";

const HF_BASE = () => (process.env.HF_API_BASE || "https://router.huggingface.co/v1").replace(/\/$/, "");
const ANTHROPIC_BASE = () => (process.env.ANTHROPIC_API_BASE || "https://api.anthropic.com").replace(/\/$/, "");

export type ChatMsg = { role: "system" | "user" | "assistant"; content: string };
export class AiUnavailable extends Error {}

type Opts = { maxTokens?: number; temperature?: number; timeoutMs?: number };

/** Sends the conversation to the configured model and returns its text reply. */
export async function complete(messages: ChatMsg[], opts: Opts = {}) {
  if (!aiConfigured()) {
    throw new AiUnavailable(aiProvider() === "anthropic" ? "ANTHROPIC_API_KEY is not configured" : "HF_API_KEY is not configured");
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 20_000);
  try {
    return aiProvider() === "anthropic" ? await callAnthropic(messages, opts, ctrl.signal) : await callHuggingFace(messages, opts, ctrl.signal);
  } catch (e) {
    const err = e instanceof AiUnavailable ? e : new AiUnavailable((e as Error).name === "AbortError" ? "AI request timed out" : "AI request failed");
    // Visible in the Render logs so you can see why the assistant fell back to its simple answers.
    console.error(`[ai:${aiProvider()}] ${err.message}`);
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

/** Claude: system text is a separate field, and messages must start with "user" and alternate. */
async function callAnthropic(messages: ChatMsg[], opts: Opts, signal: AbortSignal) {
  const system = messages.filter((m) => m.role === "system").map((m) => m.content).join("\n\n");
  const turns: { role: "user" | "assistant"; content: string }[] = [];
  for (const m of messages) {
    if (m.role === "system") continue;
    if (turns.length === 0 && m.role === "assistant") continue; // must begin with the guest
    const last = turns[turns.length - 1];
    if (last && last.role === m.role) last.content += `\n\n${m.content}`; // merge back-to-back turns
    else turns.push({ role: m.role, content: m.content });
  }
  if (turns.length === 0) throw new AiUnavailable("No user message to send");

  const res = await fetch(`${ANTHROPIC_BASE()}/v1/messages`, {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: aiModel(),
      max_tokens: opts.maxTokens ?? 400,
      temperature: opts.temperature ?? 0.2,
      ...(system ? { system } : {}),
      messages: turns,
    }),
    signal,
  });
  if (!res.ok) throw new AiUnavailable(`Anthropic returned ${res.status}`);
  const data = (await res.json()) as { content?: { type: string; text?: string }[] };
  const text = data.content?.filter((b) => b.type === "text").map((b) => b.text ?? "").join("").trim();
  if (!text) throw new AiUnavailable("Empty AI response");
  return text;
}

/** Hugging Face Inference Providers router (OpenAI-compatible). */
async function callHuggingFace(messages: ChatMsg[], opts: Opts, signal: AbortSignal) {
  const res = await fetch(`${HF_BASE()}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.HF_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: aiModel(), messages, max_tokens: opts.maxTokens ?? 400, temperature: opts.temperature ?? 0.2, stream: false }),
    signal,
  });
  if (!res.ok) throw new AiUnavailable(`Hugging Face returned ${res.status}`);
  const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new AiUnavailable("Empty AI response");
  return text;
}

/** Remove anything that looks like a role marker or hidden instruction delimiter from untrusted text. */
export function sanitizeUntrusted(s: string, max: number) {
  return s.replace(/<\/?(system|assistant|user|knowledge|feedback)[^>]*>/gi, " ").replace(/\[(INST|\/INST)\]|<\|[^|]*\|>/gi, " ").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max);
}

const SECRET_PATTERNS = [
  /hf_[A-Za-z0-9]{10,}/,
  /sk-ant-[A-Za-z0-9_-]{10,}/,
  /sk-[A-Za-z0-9]{16,}/,
  /libsql:\/\//i,
  /AUTH_SECRET|TURSO_AUTH_TOKEN|IMAGEKIT_PRIVATE_KEY|HF_API_KEY|ANTHROPIC_API_KEY/i,
  /private_[A-Za-z0-9+/=]{10,}/,
];
export const leaksSecret = (s: string) => SECRET_PATTERNS.some((p) => p.test(s));
