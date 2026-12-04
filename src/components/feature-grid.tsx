"use client";

import { useLanguage } from "@/lib/i18n/language-context";

export function FeatureGrid() {
  const { dictionary } = useLanguage();

  return (
    <section className="px-6 py-16">
      <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
        {dictionary.features.map((feature) => (
          <div key={feature.title} className="border-t-4 border-bacchi-red pt-4">
            <h3 className="font-display text-2xl tracking-wide">
              {feature.title.toUpperCase()}
            </h3>
            <p className="mt-2 text-bacchi-ink/80">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
