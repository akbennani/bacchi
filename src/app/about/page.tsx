"use client";

import { Navbar } from "@/components/navbar";
import { useLanguage } from "@/lib/i18n/language-context";

export default function AboutPage() {
  const { dictionary } = useLanguage();
  const { about } = dictionary;

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-14">
        <h1 className="font-display text-5xl tracking-wide">{about.heading}</h1>
        <p className="mt-6 max-w-2xl text-lg text-bacchi-ink/80">{about.intro}</p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {about.regions.map((region) => (
            <div key={region.name} className="border-t-4 border-bacchi-red pt-4">
              <h2 className="font-display text-2xl tracking-wide">
                {region.name.toUpperCase()}
              </h2>
              <p className="mt-2 text-bacchi-ink/80">{region.description}</p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
