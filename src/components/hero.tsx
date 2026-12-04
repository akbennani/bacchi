"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/language-context";

export function Hero() {
  const { dictionary } = useLanguage();
  const { hero } = dictionary;
  const router = useRouter();
  const [question, setQuestion] = useState("");

  function ask(text: string) {
    const q = text.trim();
    if (!q) return;
    router.push(`/chat?q=${encodeURIComponent(q)}`);
  }

  return (
    <section className="border-b-2 border-bacchi-ink px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="bacchi-rise font-display text-5xl leading-[1.05] tracking-wide sm:text-7xl">
          {hero.titleLine1}
          <br />
          {hero.titleLine2Pre}
          <span className="text-bacchi-red">{hero.titleLine2Red}</span>
          {hero.titleLine2Post}
        </h1>
        <p className="mx-auto mt-4 text-sm font-semibold uppercase tracking-wide text-bacchi-red">
          {hero.tagline}
        </p>
        <p className="mx-auto mt-6 max-w-xl text-lg text-bacchi-ink/80">
          {hero.subtitle}
        </p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            ask(question);
          }}
          className="bacchi-rise mx-auto mt-10 flex max-w-2xl items-center gap-2 rounded-full border-2 border-bacchi-ink bg-white p-2 pl-6 shadow-[6px_6px_0_0_var(--bacchi-ink)] transition-shadow focus-within:shadow-[6px_6px_0_0_var(--bacchi-red)]"
          style={{ animationDelay: "0.15s" }}
        >
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder={hero.askPlaceholder}
            aria-label={hero.askPlaceholder}
            className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-bacchi-ink/40 sm:text-lg"
          />
          <button
            type="submit"
            disabled={!question.trim()}
            className="shrink-0 rounded-full bg-bacchi-red px-6 py-3 font-display text-lg tracking-wide text-bacchi-cream transition-transform hover:scale-105 disabled:opacity-60 disabled:hover:scale-100"
          >
            {hero.askButton}
          </button>
        </form>

        <div
          className="bacchi-rise mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-2"
          style={{ animationDelay: "0.3s" }}
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-bacchi-ink/50">
            {hero.examplesLabel}
          </span>
          {hero.examples.map((example) => (
            <button
              key={example}
              onClick={() => ask(example)}
              className="rounded-full border-2 border-bacchi-ink px-4 py-1.5 text-sm transition-colors hover:bg-bacchi-ink hover:text-bacchi-cream"
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
