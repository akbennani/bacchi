"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/language-context";

export function Hero() {
  const { dictionary } = useLanguage();
  const { hero } = dictionary;

  return (
    <section className="border-b-2 border-bacchi-ink px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-display text-5xl leading-[1.05] tracking-wide sm:text-7xl">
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
        <Link
          href="/chat"
          className="mt-10 inline-block rounded-full bg-bacchi-red px-8 py-3 font-display text-xl tracking-wide text-bacchi-cream transition-transform hover:scale-105"
        >
          {hero.cta}
        </Link>
      </div>
    </section>
  );
}
