"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { useLanguage } from "@/lib/i18n/language-context";
import type { WineContext } from "@/lib/bacchi-persona";
import { RichText } from "@/components/rich-text";
import { PickCards } from "@/components/pick-cards";
import type { Pick } from "@/lib/picks";

type ChatMessage = { role: "user" | "assistant"; content: string; picks?: Pick[] };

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

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const askedFromUrl = useRef(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  async function sendMessage(text: string = input) {
    const content = text.trim();
    if (!content || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // Only role and content go to the API; cards stay in the UI.
          messages: nextMessages.map(({ role, content }) => ({ role, content })),
          language,
          wineContext,
        }),
      });
      const data = await response.json();
      setMessages([
        ...nextMessages,
        { role: "assistant", content: data.reply || data.error || "", picks: data.picks ?? [] },
      ]);
    } catch {
      setMessages([...nextMessages, { role: "assistant", content: chat.thinking }]);
    } finally {
      setLoading(false);
    }
  }

  // A question typed on the homepage arrives as ?q=... and is sent right away.
  useEffect(() => {
    const q = searchParams.get("q");
    if (q && !askedFromUrl.current) {
      askedFromUrl.current = true;
      sendMessage(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-6 py-10">
        <h1 className="font-display text-4xl tracking-wide">
          {chat.titlePre} <span className="text-bacchi-red">{chat.titleRed}</span>
        </h1>
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto rounded-2xl border-2 border-bacchi-ink bg-white p-5">
          {messages.map((message, index) => (
            <div key={index} className="bacchi-rise flex flex-col gap-3">
              <div
                className={
                  message.role === "user"
                    ? "ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-bacchi-ink px-4 py-2 text-bacchi-cream"
                    : "mr-auto max-w-[80%] rounded-2xl rounded-bl-sm bg-bacchi-cream px-4 py-2"
                }
              >
                <RichText text={message.content} />
              </div>
              {message.picks && <PickCards picks={message.picks} />}
            </div>
          ))}
          {loading && (
            <p className="mr-auto flex items-center gap-1 text-bacchi-ink/50" aria-label={chat.thinking}>
              <span className="italic">{chat.thinking}</span>
              <span className="bacchi-dot size-1.5 rounded-full bg-bacchi-red" />
              <span className="bacchi-dot size-1.5 rounded-full bg-bacchi-red [animation-delay:0.15s]" />
              <span className="bacchi-dot size-1.5 rounded-full bg-bacchi-red [animation-delay:0.3s]" />
            </p>
          )}
          <div ref={bottomRef} />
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
            onClick={() => sendMessage()}
            disabled={loading}
          >
            {chat.send}
          </button>
        </div>
      </main>
    </>
  );
}
