"use client";

import { Fragment, useEffect, useRef, useState } from "react";

type ChatMessage = { role: "user" | "assistant"; content: string };

const WELCOME: ChatMessage = {
  role: "assistant",
  content:
    "Hoi, ik ben Bacchi, je sommelier en horecagids. Zoek je een wijn, een restaurant of een hotel?",
};

const SUGGESTIONS = [
  "Welke wijn past bij een romige pasta met paddenstoelen?",
  "Een goede rode wijn onder de €15 voor vanavond?",
  "Een eerlijke bistro in Amsterdam voor een eerste date?",
  "Een klein hotel met karakter voor een weekend Parijs?",
];

// Render **bold** from the model's replies; everything else stays plain text.
function renderText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || loading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content },
    ];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "Er ging iets mis. Probeer het opnieuw.");
      }

      // Show the reply as it streams in.
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setMessages([...nextMessages, { role: "assistant", content: reply }]);
      }
      if (!reply) throw new Error("Bacchi bleef stil. Probeer het opnieuw.");
    } catch (err) {
      setMessages(nextMessages);
      setError(err instanceof Error ? err.message : "Er ging iets mis.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setMessages([WELCOME]);
    setError(null);
    setInput("");
  }

  const hasConversation = messages.length > 1;
  const isStreaming =
    loading && messages[messages.length - 1]?.role === "assistant";

  return (
    <main className="mx-auto flex h-dvh w-full max-w-2xl flex-col gap-4 p-6">
      <div className="flex items-baseline justify-between">
        <h1 className="text-2xl font-semibold">Bacchi</h1>
        {hasConversation && (
          <button
            className="text-sm text-gray-500 underline-offset-4 hover:underline"
            onClick={reset}
          >
            Nieuw gesprek
          </button>
        )}
      </div>
      <div
        className="flex flex-1 flex-col gap-3 overflow-y-auto rounded-lg border p-4"
        aria-live="polite"
      >
        {messages.map((message, index) => (
          <p
            key={index}
            className={`whitespace-pre-wrap ${
              message.role === "user" ? "text-right" : ""
            }`}
          >
            <span className="font-medium">
              {message.role === "user" ? "Jij: " : "Bacchi: "}
            </span>
            {renderText(message.content)}
          </p>
        ))}
        {!hasConversation && (
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                className="rounded border px-3 py-1.5 text-left text-sm hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
                onClick={() => sendMessage(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
        {loading && !isStreaming && (
          <p className="italic text-gray-500">Bacchi denkt na...</p>
        )}
        <div ref={bottomRef} />
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          sendMessage(input);
        }}
      >
        <input
          className="min-w-0 flex-1 rounded border px-3 py-2"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Welke wijn, welk restaurant, welk hotel?"
          aria-label="Je vraag aan Bacchi"
        />
        <button
          type="submit"
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-black"
          disabled={loading || !input.trim()}
        >
          Verstuur
        </button>
      </form>
    </main>
  );
}
