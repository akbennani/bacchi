"use client";

import Link from "next/link";
import { useState } from "react";
import { SommelierIcon } from "@/components/sommelier-icon";
import { useLanguage } from "@/lib/i18n/language-context";
import type { WineContext } from "@/lib/bacchi-persona";
import { RichText } from "@/components/rich-text";

type Labels = {
  askBacchiLabel: string;
  thinking: string;
  continueInChatLabel: string;
};

/**
 * "Ask Bacchi" widget: a big, tappable sommelier emoticon shown next to a
 * specific wine. On click it opens a floating mini-window right at that
 * spot (not pushed into the page flow) and immediately fetches a short,
 * unprompted sommelier introduction for that wine (no typing required),
 * with a link to continue the full conversation.
 */
export function AskBacchiWidget({ wine, labels }: { wine: WineContext; labels: Labels }) {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [intro, setIntro] = useState<string | null>(null);
  const [error, setError] = useState(false);

  async function handleToggle() {
    const next = !open;
    setOpen(next);
    if (!next || intro || loading) return;
    setLoading(true);
    setError(false);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "wineIntro", language, wineContext: wine, messages: [] }),
      });
      const data = await response.json();
      if (!response.ok || !data.reply) {
        setError(true);
      } else {
        setIntro(data.reply);
      }
    } catch {
      setError(true);
    }
    setLoading(false);
  }

  const chatHref = `/chat?wineName=${encodeURIComponent(wine.name)}&wineProducer=${encodeURIComponent(wine.producer)}&wineGrape=${encodeURIComponent(wine.grape)}`;

  return (
    <div className="relative inline-block">
      <button
        onClick={handleToggle}
        aria-label={labels.askBacchiLabel}
        title={labels.askBacchiLabel}
        className="flex h-11 w-11 items-center justify-center rounded-full transition-transform hover:scale-110"
      >
        <SommelierIcon className="h-11 w-11" />
      </button>

      {open && (
        <div className="absolute left-1/2 top-full z-10 mt-2 w-72 -translate-x-1/2 rounded-2xl border-2 border-bacchi-ink bg-white p-4 shadow-lg">
          <div className="flex items-start gap-3">
            <SommelierIcon className="h-8 w-8 shrink-0" />
            {loading ? (
              <p className="text-sm italic text-bacchi-ink/50">{labels.thinking}</p>
            ) : error ? (
              <p className="text-sm text-bacchi-ink/70">
                Bacchi is even niet bereikbaar. Probeer het later opnieuw.
              </p>
            ) : (
              <p className="text-sm text-bacchi-ink/90"><RichText text={intro ?? ""} /></p>
            )}
          </div>
          {!loading && (
            <Link
              href={chatHref}
              className="mt-3 inline-block text-xs font-semibold uppercase tracking-wide text-bacchi-red hover:underline"
            >
              {labels.continueInChatLabel} &rarr;
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
