"use client";

import Link from "next/link";
import type { Pick } from "@/lib/picks";
import { useLanguage } from "@/lib/i18n/language-context";

const COLOR_DOT: Record<NonNullable<Pick["color"]>, string> = {
  red: "#8c1c2e",
  white: "#e8d9a0",
  rose: "#e9a0a0",
  sparkling: "#f1e7b8",
};

export function PickCards({ picks }: { picks: Pick[] }) {
  const { dictionary } = useLanguage();
  const labels = dictionary.chat.picks;
  if (!picks.length) return null;

  return (
    <div className="mr-auto w-full">
      <p className="bacchi-rise mb-2 font-display text-sm tracking-wide text-bacchi-red">
        {labels.heading}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {picks.map((pick, index) => (
          <article
            key={`${pick.kind}-${pick.name}`}
            className="bacchi-rise flex flex-col rounded-2xl border-2 border-bacchi-ink bg-bacchi-cream p-4 shadow-[4px_4px_0_0_var(--bacchi-ink)]"
            style={{ animationDelay: `${0.1 + index * 0.12}s` }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-bacchi-red">
                {pick.color && (
                  <span
                    aria-hidden
                    className="inline-block size-2.5 rounded-full border border-bacchi-ink/40"
                    style={{ background: COLOR_DOT[pick.color] }}
                  />
                )}
                {labels.kinds[pick.kind]}
              </span>
              {pick.inSelection && (
                <span className="rounded-full bg-bacchi-ink px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-bacchi-cream">
                  {labels.inSelection}
                </span>
              )}
            </div>
            <h3 className="mt-2 font-display text-xl leading-tight tracking-wide">
              {pick.name.toUpperCase()}
            </h3>
            <p className="text-xs text-bacchi-ink/60">{pick.detail}</p>
            <p className="mt-2 flex-1 text-sm text-bacchi-ink/90">{pick.why}</p>
            {(pick.href || pick.buyUrl || pick.price) && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {pick.price && (
                  <span className="text-xs font-semibold text-bacchi-ink/70">{pick.price}</span>
                )}
                {pick.href && (
                  <Link
                    href={pick.href}
                    className="rounded-full border-2 border-bacchi-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors hover:bg-bacchi-ink hover:text-bacchi-cream"
                  >
                    {labels.view}
                  </Link>
                )}
                {pick.buyUrl && (
                  <a
                    href={pick.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-bacchi-red px-3 py-1 text-xs font-semibold uppercase tracking-wide text-bacchi-cream transition-transform hover:scale-105"
                  >
                    {labels.buy}
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
