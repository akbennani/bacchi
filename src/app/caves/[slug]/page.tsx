"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { WineGlassRating } from "@/components/wine-glass-rating";
import { AskBacchiWidget } from "@/components/ask-bacchi-widget";
import { useLanguage } from "@/lib/i18n/language-context";
import { caveDetails } from "@/lib/wines/caves";

const VenueMap = dynamic(
  () => import("@/components/venue-map").then((mod) => mod.VenueMap),
  { ssr: false },
);

const WineOriginMap = dynamic(
  () => import("@/components/wine-origin-map").then((mod) => mod.WineOriginMap),
  { ssr: false },
);

export default function CaveDetailPage() {
  const params = useParams<{ slug: string }>();
  const { dictionary } = useLanguage();
  const { caveDetailPage } = dictionary;
  const [showMap, setShowMap] = useState(false);

  const cave = caveDetails[params.slug];
  const listing = dictionary.cavesPage.listings.find((item) => item.slug === params.slug);
  const displayName = cave?.name ?? listing?.name ?? params.slug;

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-14">
        <Link
          href="/caves"
          className="text-xs font-semibold uppercase tracking-wide text-bacchi-red hover:underline"
        >
          &larr; {caveDetailPage.backLabel}
        </Link>
        <h1 className="mt-3 font-display text-5xl tracking-wide">{displayName.toUpperCase()}</h1>

        <div className="mt-3 flex flex-wrap items-center gap-4">
          {cave && (
            <a
              href={cave.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold uppercase tracking-wide text-bacchi-red hover:underline"
            >
              {caveDetailPage.websiteLabel} &rarr;
            </a>
          )}
          {cave && cave.wines.length > 0 && (
            <button
              onClick={() => setShowMap((prev) => !prev)}
              className="rounded-full border-2 border-bacchi-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors hover:bg-bacchi-ink hover:text-bacchi-cream"
            >
              {showMap ? caveDetailPage.hideMapLabel : caveDetailPage.showMapLabel}
            </button>
          )}
        </div>

        {showMap && cave && (
          <div className="mt-6">
            <WineOriginMap
              wines={cave.wines}
              labels={{ ...caveDetailPage, thinking: dictionary.chat.thinking }}
            />
          </div>
        )}

        {cave ? (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {cave.wines.map((wine) => (
                <div key={wine.id} className="border-2 border-bacchi-ink p-4">
                  <div className="mb-3 flex justify-center bg-bacchi-cream/60 py-3">
                    <Image
                      src={wine.photoUrl}
                      alt={wine.name}
                      width={100}
                      height={280}
                      className="h-40 w-auto object-contain"
                    />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-bacchi-red">
                    {wine.grape}
                  </p>
                  <h3 className="font-display text-xl tracking-wide">
                    {wine.name.toUpperCase()}
                  </h3>
                  <p className="mt-1 text-sm text-bacchi-ink/70">{wine.producer}</p>
                  <p className="mt-2 text-sm font-semibold">
                    {caveDetailPage.priceLabel}: {wine.price}
                  </p>
                  <div className="mt-4 space-y-2">
                    <WineGlassRating
                      rating={wine.ratings.valueForMoney}
                      label={caveDetailPage.ratingLabels.valueForMoney}
                    />
                    <WineGlassRating
                      rating={wine.ratings.typicity}
                      label={caveDetailPage.ratingLabels.typicity}
                    />
                    <WineGlassRating
                      rating={wine.ratings.bacchiScore}
                      label={caveDetailPage.ratingLabels.bacchiScore}
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-start gap-2">
                    <a
                      href={wine.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-full border-2 border-bacchi-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors hover:bg-bacchi-ink hover:text-bacchi-cream"
                    >
                      {caveDetailPage.buyLabel}
                    </a>
                    <AskBacchiWidget
                      wine={{ name: wine.name, producer: wine.producer, grape: wine.grape }}
                      labels={{ ...caveDetailPage, thinking: dictionary.chat.thinking }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-10 text-xs italic text-bacchi-ink/60">
              {caveDetailPage.verificationNote}
            </p>
          </>
        ) : (
          <p className="mt-8 text-lg text-bacchi-ink/70">{caveDetailPage.comingSoonNote}</p>
        )}
      </main>
    </>
  );
}
