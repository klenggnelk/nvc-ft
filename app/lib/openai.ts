import OpenAI from "openai";

// Created on first use so the app still builds and runs without a key (AI features just return an error).
let client: OpenAI | null = null;

// gpt-5-mini was shut down on 11 Dec 2026; gpt-6.1-terra is OpenAI's listed replacement.
export const AI_MODEL = "gpt-6.1-terra";

/**
 * Reads the key and forgives common paste mistakes in Vercel / .env.local:
 * spaces or line breaks, surrounding quotes, or the whole line "OPENAI_API_KEY=sk-…" pasted as the value.
 */
function readApiKey(): string | null {
  let key = (process.env.OPENAI_API_KEY ?? "").trim();
  key = key.replace(/^OPENAI_API_KEY\s*=\s*/, "").trim();
  key = key.replace(/^["']|["']$/g, "").trim();
  return key || null;
}

export function getOpenAI(): OpenAI | null {
  const apiKey = readApiKey();
  if (!apiKey) return null;
  client ??= new OpenAI({ apiKey });
  return client;
}
