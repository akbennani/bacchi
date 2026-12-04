"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { useLanguage } from "@/lib/i18n/language-context";
import type { WineContext } from "@/lib/bacchi-persona";
import { RichText } from "@/components/rich-text";

type ChatMessage = { role: "user" | "assistant"; content: string };

export default function ChatPage() {
  return (
    <Suspense fallback={null}>
      <ChatContent />
    </Suspense>
  );
}

function ChatContent() {
  const { language, dictionary } = useLanguage();
  const { chat } = dictionary;
  const searchParams = useSearchParams();

  const wineContext: WineContext | undefined = searchParams.get("wineName")
    ? {
        name: searchParams.get("wineName") ?? "",
        producer: searchParams.get("wineProducer") ?? "",
        grape: searchParams.get("wineGrape") ?? "",
      }
    : undefined;

  const greeting = wineContext
    ? `${chat.greeting} (${wineContext.name}, ${wineContext.producer})`
    : chat.greeting;

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: greeting },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMessages((prev) => (prev.length === 1 ? [{ role: "assistant", content: greeting }] : prev));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [greeting]);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: input },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: nextMessages, language, wineContext }),
    });
    const data = await response.json();

    setMessages([
      ...nextMessages,
      { role: "assistant", content: data.reply ?? data.error },
    ]);
    setLoading(false);
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 px-6 py-10">
        <h1 className="font-display text-4xl tracking-wide">
          {chat.titlePre} <span className="text-bacchi-red">{chat.titleRed}</span>
        </h1>
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto rounded-2xl border-2 border-bacchi-ink bg-white p-5">
          {messages.map((message, index) => (
            <div
              key={index}
              className={
                message.role === "user"
                  ? "ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-bacchi-ink px-4 py-2 text-bacchi-cream"
                  : "mr-auto max-w-[80%] rounded-2xl rounded-bl-sm bg-bacchi-cream px-4 py-2"
              }
            >
              <RichText text={message.content} />
            </div>
          ))}
          {loading && (
            <p className="mr-auto italic text-bacchi-ink/50">{chat.thinking}</p>
          )}
        </div>
        <div className="flex gap-2">
          <input
            className="flex-1 rounded-full border-2 border-bacchi-ink px-4 py-2 focus:outline-none"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && sendMessage()}
            placeholder={chat.placeholder}
          />
          <button
            className="rounded-full bg-bacchi-red px-6 py-2 font-semibold text-bacchi-cream transition-transform hover:scale-105 disabled:opacity-50"
            onClick={sendMessage}
            disabled={loading}
          >
            {chat.send}
          </button>
        </div>
      </main>
    </>
  );
}
