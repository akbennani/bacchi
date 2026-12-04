"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { AskBacchiWidget } from "@/components/ask-bacchi-widget";
import { useLanguage } from "@/lib/i18n/language-context";
import { restaurantDetails } from "@/lib/wines/restaurants";

const WineOriginMap = dynamic(
  () => import("@/components/wine-origin-map").then((mod) => mod.WineOriginMap),
  { ssr: false },
);

export default function RestaurantDetailPage() {
  const params = useParams<{ slug: string }>();
  const { dictionary } = useLanguage();
  const { restaurantDetailPage } = dictionary;
  const [showMap, setShowMap] = useState(false);

  const restaurant = restaurantDetails[params.slug];
  const listing = dictionary.restaurantsPage.listings.find((item) => item.slug === params.slug);
  const displayName = restaurant?.name ?? listing?.name ?? params.slug;

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-14">
        <Link
          href="/restaurants"
          className="text-xs font-semibold uppercase tracking-wide text-bacchi-red hover:underline"
        >
          &larr; {restaurantDetailPage.backLabel}
        </Link>
        <h1 className="mt-3 font-display text-5xl tracking-wide">{displayName.toUpperCase()}</h1>

        <div className="mt-3 flex flex-wrap items-center gap-4">
          {restaurant && (
            <a
              href={restaurant.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold uppercase tracking-wide text-bacchi-red hover:underline"
            >
              {restaurantDetailPage.websiteLabel} &rarr;
            </a>
          )}
          {restaurant && restaurant.wines.length > 0 && (
            <button
              onClick={() => setShowMap((prev) => !prev)}
              className="rounded-full border-2 border-bacchi-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors hover:bg-bacchi-ink hover:text-bacchi-cream"
            >
              {showMap ? restaurantDetailPage.hideMapLabel : restaurantDetailPage.showMapLabel}
            </button>
          )}
        </div>

        {showMap && restaurant && (
          <div className="mt-6">
            <WineOriginMap
              wines={restaurant.wines}
              labels={{ ...restaurantDetailPage, thinking: dictionary.chat.thinking }}
            />
          </div>
        )}

        {restaurant ? (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {restaurant.wines.map((wine) => (
                <div key={wine.id} className="border-2 border-bacchi-ink p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-bacchi-red">
                    {wine.grape}
                  </p>
                  <h3 className="font-display text-xl tracking-wide">
                    {wine.name.toUpperCase()}
                  </h3>
                  <p className="mt-1 text-sm text-bacchi-ink/70">{wine.producer}</p>
                  <p className="mt-2 text-sm font-semibold">
                    {restaurantDetailPage.priceLabel}: {wine.price}
                  </p>
                  <div className="mt-4">
                    <AskBacchiWidget
                      wine={{ name: wine.name, producer: wine.producer, grape: wine.grape }}
                      labels={{ ...restaurantDetailPage, thinking: dictionary.chat.thinking }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-10 text-xs italic text-bacchi-ink/60">
              {restaurantDetailPage.verificationNote}
            </p>
          </>
        ) : (
          <p className="mt-8 text-lg text-bacchi-ink/70">{restaurantDetailPage.comingSoonNote}</p>
        )}
      </main>
    </>
  );
}
