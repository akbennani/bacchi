import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import {
  getSystemPrompt,
  getWineIntroPrompt,
  getWineFilterPrompt,
  type WineContext,
  type FilterableWine,
} from "@/lib/bacchi-persona";
import type { Language } from "@/lib/i18n/dictionaries";

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(request: NextRequest) {
  const { messages, language, wineContext, mode, catalog } = (await request.json()) as {
    messages: ChatMessage[];
    language?: Language;
    wineContext?: WineContext;
    mode?: "wineIntro" | "wineFilter";
    catalog?: FilterableWine[];
  };

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY ontbreekt in de omgevingsvariabelen." },
      { status: 500 }
    );
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  if (mode === "wineIntro" && wineContext) {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: getWineIntroPrompt(language ?? "nl", wineContext) },
        { role: "user", content: "Vertel me over deze wijn." },
      ],
    });
    const reply = completion.choices[0]?.message?.content ?? "";
    return NextResponse.json({ reply });
  }

  if (mode === "wineFilter" && catalog) {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: getWineFilterPrompt(language ?? "nl", catalog) },
        ...messages,
      ],
    });
    const raw = completion.choices[0]?.message?.content ?? "{}";
    try {
      const parsed = JSON.parse(raw) as { reply?: string; matchingIds?: string[] };
      const validIds = new Set(catalog.map((wine) => wine.id));
      const matchingIds = (parsed.matchingIds ?? []).filter((id) => validIds.has(id));
      return NextResponse.json({ reply: parsed.reply ?? "", matchingIds });
    } catch {
      return NextResponse.json({ error: "Kon het antwoord niet verwerken." }, { status: 500 });
    }
  }

  const userMessageCount = messages.filter((m) => m.role === "user").length;
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: getSystemPrompt(language ?? "nl", userMessageCount, wineContext) },
      ...messages,
    ],
  });

  const reply = completion.choices[0]?.message?.content ?? "";
  return NextResponse.json({ reply });
}

