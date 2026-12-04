"use client";

import { useState } from "react";
import { SommelierIcon } from "@/components/sommelier-icon";
import { useLanguage } from "@/lib/i18n/language-context";
import type { FilterableWine } from "@/lib/bacchi-persona";
import { RichText } from "@/components/rich-text";

type ChatMessage = { role: "user" | "assistant"; content: string };

type Labels = {
  heading: string;
  placeholder: string;
  send: string;
  thinking: string;
  resetLabel: string;
};

/**
 * "Ask Bacchi" filter widget shown above the wine list. The user has a
 * running conversation with Bacchi about what they feel like, and every
 * message narrows down which wines from the catalogue remain a match.
 */
export function WineFilterChat({
  catalog,
  labels,
  onFilterChange,
}: {
  catalog: FilterableWine[];
  labels: Labels;
  onFilterChange: (matchingIds: string[] | null) => void;
}) {
  const { language } = useLanguage();
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function handleSend() {
    const text = input.trim();
    if (!text || loading) return;
    const nextHistory: ChatMessage[] = [...history, { role: "user", content: text }];
    setHistory(nextHistory);
    setInput("");
    setLoading(true);
    setError(false);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "wineFilter", language, catalog, messages: nextHistory }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(true);
      } else {
        setHistory([...nextHistory, { role: "assistant", content: data.reply ?? "" }]);
        onFilterChange(data.matchingIds ?? null);
      }
    } catch {
      setError(true);
    }
    setLoading(false);
  }

  function handleReset() {
    setHistory([]);
    setInput("");
    setError(false);
    onFilterChange(null);
  }

  return (
    <div className="border-2 border-bacchi-ink bg-white p-4">
      <div className="flex items-center gap-2">
        <SommelierIcon className="h-8 w-8 shrink-0" />
        <h2 className="font-display text-lg tracking-wide">{labels.heading}</h2>
      </div>

      {history.length > 0 && (
        <div className="mt-3 max-h-48 space-y-2 overflow-y-auto text-sm">
          {history.map((message, index) => (
            <p
              key={index}
              className={message.role === "user" ? "text-bacchi-ink/70" : "text-bacchi-ink/90"}
            >
              <span className="font-semibold">{message.role === "user" ? "Jij" : "Bacchi"}:</span>{" "}
              <RichText text={message.content} />
            </p>
          ))}
        </div>
      )}

      {loading && <p className="mt-2 text-sm italic text-bacchi-ink/50">{labels.thinking}</p>}
      {error && (
        <p className="mt-2 text-sm text-bacchi-ink/70">
          Bacchi is even niet bereikbaar. Probeer het later opnieuw.
        </p>
      )}

      <div className="mt-3 flex gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") handleSend();
          }}
          placeholder={labels.placeholder}
          className="flex-1 border-2 border-bacchi-ink bg-bacchi-cream px-3 py-2 text-sm focus:outline-none"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="rounded-full bg-bacchi-red px-4 py-2 text-xs font-semibold uppercase tracking-wide text-bacchi-cream transition-transform hover:scale-105 disabled:opacity-50"
        >
          {labels.send}
        </button>
        {history.length > 0 && (
          <button
            onClick={handleReset}
            className="rounded-full border-2 border-bacchi-ink px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors hover:bg-bacchi-ink hover:text-bacchi-cream"
          >
            {labels.resetLabel}
          </button>
        )}
      </div>
    </div>
  );
}
