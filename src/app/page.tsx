"use client";

import { Fragment, useEffect, useRef, useState } from "react";

type ChatMessage = { role: "user" | "assistant"; content: string };

const SUGGESTIONS: { label: string; items: string[] }[] = [
  {
    label: "De fles",
    items: [
      "Welke wijn past bij een romige pasta met paddenstoelen?",
      "Een goede rode wijn onder de €15 voor vanavond?",
      "Ik hou van Sauvignon Blanc. Wat moet ik nog meer proberen?",
    ],
  },
  {
    label: "De tafel",
    items: [
      "Een eerlijke bistro in Amsterdam voor een eerste date?",
      "Waar eet ik goed en betaalbaar in Lyon?",
    ],
  },
  {
    label: "Het bed",
    items: ["Een klein hotel met karakter voor een weekend Parijs?"],
  },
];

// Minimal formatting: **bold** and line breaks, nothing else.
function renderText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || loading) return;

    const history: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(history);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "Er ging iets mis. Probeer het opnieuw.");
      }

      setMessages([...history, { role: "assistant", content: "" }]);
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: reply }]);
      }
      if (!reply) throw new Error("Bacchi bleef stil. Probeer het opnieuw.");
    } catch (err) {
      setMessages(history);
      setError(err instanceof Error ? err.message : "Er ging iets mis.");
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function reset() {
    setMessages([]);
    setError(null);
    setInput("");
    inputRef.current?.focus();
  }

  const isEmpty = messages.length === 0;
  const lastIsStreaming =
    loading && messages[messages.length - 1]?.role === "assistant";

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-ink bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-baseline justify-between px-5 py-4">
          <button onClick={reset} className="text-left">
            <span className="font-serif text-3xl font-black tracking-tight">
              Bacchi
            </span>
            <span className="ml-3 hidden font-serif text-sm italic text-muted sm:inline">
              sommelier &amp; horecagids
            </span>
          </button>
          {!isEmpty && (
            <button
              onClick={reset}
              className="text-xs font-medium uppercase tracking-widest text-muted hover:text-wine"
            >
              Nieuw gesprek
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5">
        {isEmpty ? (
          <section className="py-10 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-wine">
              Wijn · Eten · Slapen
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] font-black tracking-tight sm:text-7xl">
              Wat drinken we,
              <br />
              <span className="italic font-normal text-wine">en waar?</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Bacchi is je sommelier en horecagids in één. Vraag welke fles
              bij je gerecht past, waar je vanavond eet of in welk hotel je
              slaapt. Eerlijk advies, met een mening.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {SUGGESTIONS.map((group) => (
                <div key={group.label}>
                  <h2 className="border-b border-ink pb-2 font-serif text-lg italic">
                    {group.label}
                  </h2>
                  <ul className="mt-3 flex flex-col gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <button
                          onClick={() => sendMessage(item)}
                          className="w-full rounded-md border border-line bg-white/50 px-3 py-2 text-left text-sm leading-snug transition hover:border-wine hover:bg-white hover:text-wine"
                        >
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="flex flex-col gap-6 py-8" aria-live="polite">
            {messages.map((message, index) =>
              message.role === "user" ? (
                <div key={index} className="flex justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-ink px-4 py-3 whitespace-pre-wrap text-paper">
                    {message.content}
                  </p>
                </div>
              ) : (
                <div key={index} className="flex gap-3">
                  <div
                    aria-hidden
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-wine font-serif text-lg font-black text-paper"
                  >
                    B
                  </div>
                  <div className="min-w-0 flex-1 pt-1.5 leading-relaxed whitespace-pre-wrap">
                    {renderText(message.content)}
                  </div>
                </div>
              )
            )}
            {loading && !lastIsStreaming && (
              <div className="flex items-center gap-3 text-muted">
                <div className="flex size-9 items-center justify-center rounded-full bg-wine font-serif text-lg font-black text-paper">
                  B
                </div>
                <span className="flex gap-1" aria-label="Bacchi denkt na">
                  <span className="typing-dot size-1.5 rounded-full bg-wine" />
                  <span className="typing-dot size-1.5 rounded-full bg-wine [animation-delay:0.15s]" />
                  <span className="typing-dot size-1.5 rounded-full bg-wine [animation-delay:0.3s]" />
                </span>
              </div>
            )}
            <div ref={bottomRef} />
          </section>
        )}
      </main>

      <footer className="sticky bottom-0 border-t border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto max-w-3xl px-5 py-4">
          {error && (
            <p role="alert" className="mb-3 text-sm text-wine">
              {error}
            </p>
          )}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
            }}
            className="flex items-end gap-2 rounded-xl border border-ink bg-white px-3 py-2 focus-within:ring-2 focus-within:ring-wine/30"
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder="Welke wijn, welk restaurant, welk hotel?"
              aria-label="Je vraag aan Bacchi"
              className="max-h-40 flex-1 resize-none bg-transparent py-1.5 outline-none placeholder:text-muted/70 field-sizing-content"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-lg bg-wine px-4 py-2 text-sm font-semibold text-paper transition hover:bg-ink disabled:opacity-40"
            >
              Vraag
            </button>
          </form>
          <p className="mt-2 text-center text-[11px] text-muted">
            Bacchi is een AI en kan zich vergissen. Check openingstijden en
            prijzen even zelf. Drink met mate.
          </p>
        </div>
      </footer>
    </div>
  );
}
