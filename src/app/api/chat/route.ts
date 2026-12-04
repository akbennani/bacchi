import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { BACCHI_SYSTEM_PROMPT } from "@/lib/bacchi-persona";

const MODEL = "claude-opus-5-5";
const MAX_MESSAGES = 30;
const MAX_CHARS = 2000;

function isValidMessages(value: unknown): value is Anthropic.MessageParam[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string"
    )
  );
}

export async function POST(request: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY ontbreekt in de omgevingsvariabelen." },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }

  const messages = (body as { messages?: unknown })?.messages;
  if (!isValidMessages(messages)) {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }

  // Keep the conversation bounded, and start with a user turn as the API requires
  // (the UI's welcome message is an assistant turn).
  const trimmed = messages
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: String(m.content).slice(0, MAX_CHARS) }));
  while (trimmed.length && trimmed[0].role !== "user") trimmed.shift();
  if (!trimmed.length) {
    return NextResponse.json({ error: "Ongeldig verzoek." }, { status: 400 });
  }

  const client = new Anthropic();
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 4000,
    system: BACCHI_SYSTEM_PROMPT,
    output_config: { effort: "low" }, // chat: snappy answers
    // If a request is declined by a safety classifier, let the API retry it on
    // Anthropic's recommended fallback model instead of returning nothing.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    messages: trimmed,
  });

  const encoder = new TextEncoder();
  const responseBody = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
      } catch (error) {
        if (error instanceof Anthropic.AuthenticationError) {
          console.error("Invalid ANTHROPIC_API_KEY");
        } else if (error instanceof Anthropic.RateLimitError) {
          console.error("Anthropic rate limit hit");
        } else if (error instanceof Anthropic.APIError) {
          console.error(`Anthropic API error ${error.status}:`, error.message);
        } else {
          console.error("Chat stream failed", error);
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(responseBody, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
