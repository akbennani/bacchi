import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import {
  getSystemPrompt,
  getWineIntroPrompt,
  getWineFilterPrompt,
  type WineContext,
  type FilterableWine,
} from "@/lib/bacchi-persona";
import type { Language } from "@/lib/i18n/dictionaries";
import { PICKS_SCHEMA, enrichPicks, selectionPrompt, type RawPick } from "@/lib/picks";

type ChatMessage = { role: "user" | "assistant"; content: string };

const MODEL = "claude-opus-5-5";
const MAX_MESSAGES = 30;
const MAX_CHARS = 2000;

// Bounded history that starts with a user turn, as the Messages API requires.
function cleanMessages(messages: unknown): ChatMessage[] {
  if (!Array.isArray(messages)) return [];
  const valid: ChatMessage[] = messages
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim()
    )
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (valid.length && valid[0].role !== "user") valid.shift();
  return valid;
}

async function ask(
  client: Anthropic,
  system: string,
  messages: ChatMessage[],
  schema?: Record<string, unknown>
): Promise<string> {
  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 4000,
    system,
    messages,
    output_config: schema
      ? { effort: "low", format: { type: "json_schema", schema } }
      : { effort: "low" },
    // If a safety classifier declines, let the API retry on Anthropic's
    // recommended fallback model instead of returning nothing.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
  });
  if (response.stop_reason === "refusal") return "";
  return response.content
    .map((block) => (block.type === "text" ? block.text : ""))
    .join("");
}

function errorResponse(error: unknown) {
  if (error instanceof Anthropic.AuthenticationError) {
    console.error("Invalid ANTHROPIC_API_KEY");
  } else if (error instanceof Anthropic.RateLimitError) {
    console.error("Anthropic rate limit hit");
  } else if (error instanceof Anthropic.APIError) {
    console.error(`Anthropic API error ${error.status}:`, error.message);
  } else {
    console.error("Chat request failed", error);
  }
  return NextResponse.json(
    { error: "Bacchi is even niet bereikbaar. Probeer het zo nog eens." },
    { status: 502 }
  );
}

export async function POST(request: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY ontbreekt in de omgevingsvariabelen." },
      { status: 500 }
    );
  }

  let body: {
    messages?: unknown;
    language?: Language;
    wineContext?: WineContext;
    mode?: "wineIntro" | "wineFilter";
    catalog?: FilterableWine[];
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }

  const { language = "nl", wineContext, mode, catalog } = body;
  const messages = cleanMessages(body.messages);
  const client = new Anthropic();

  try {
    if (mode === "wineIntro" && wineContext) {
      const reply = await ask(client, getWineIntroPrompt(language, wineContext), [
        { role: "user", content: "Vertel me over deze wijn." },
      ]);
      return NextResponse.json({ reply });
    }

    if (mode === "wineFilter" && Array.isArray(catalog)) {
      if (!messages.length) {
        return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
      }
      const raw = await ask(client, getWineFilterPrompt(language, catalog), messages, {
        type: "object",
        properties: {
          reply: { type: "string" },
          matchingIds: { type: "array", items: { type: "string" } },
        },
        required: ["reply", "matchingIds"],
        additionalProperties: false,
      });
      try {
        const parsed = JSON.parse(raw) as { reply?: string; matchingIds?: string[] };
        const validIds = new Set(catalog.map((wine) => wine.id));
        const matchingIds = (parsed.matchingIds ?? []).filter((id) => validIds.has(id));
        return NextResponse.json({ reply: parsed.reply ?? "", matchingIds });
      } catch {
        return NextResponse.json({ error: "Kon het antwoord niet verwerken." }, { status: 500 });
      }
    }

    if (!messages.length) {
      return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
    }
    const userMessageCount = messages.filter((m) => m.role === "user").length;
    const raw = await ask(
      client,
      getSystemPrompt(language, userMessageCount, wineContext) + selectionPrompt(language),
      messages,
      PICKS_SCHEMA as unknown as Record<string, unknown>
    );
    try {
      const parsed = JSON.parse(raw) as { reply?: string; picks?: RawPick[] };
      return NextResponse.json({
        reply: parsed.reply ?? "",
        picks: enrichPicks(parsed.picks ?? [], language),
      });
    } catch {
      // Refusal or unparsable output: show whatever text came back, no cards.
      return NextResponse.json({ reply: raw, picks: [] });
    }
  } catch (error) {
    return errorResponse(error);
  }
}
