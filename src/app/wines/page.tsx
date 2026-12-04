"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { Navbar } from "@/components/navbar";
import { WineList } from "@/components/wine-list";
import { WineFilterChat } from "@/components/wine-filter-chat";
import { useLanguage } from "@/lib/i18n/language-context";
import { wines } from "@/lib/wines/data";
import type { WineColor } from "@/lib/wines/types";

const WineMap = dynamic(
  () => import("@/components/wine-map").then((mod) => mod.WineMap),
  { ssr: false },
);

type View = "list" | "map";
type ColorFilter = "all" | WineColor;

export default function WinesPage() {
  const { dictionary } = useLanguage();
  const { winesPage } = dictionary;
  const [view, setView] = useState<View>("list");
  const [colorFilter, setColorFilter] = useState<ColorFilter>("all");
  const [chatMatchingIds, setChatMatchingIds] = useState<string[] | null>(null);

  const catalog = useMemo(
    () =>
      wines.map((wine) => ({
        id: wine.id,
        name: wine.name,
        producer: wine.producer,
        color: wine.color,
        grape: wine.grape,
        region: wine.region,
        country: wine.country,
        priceIndication: wine.priceIndication,
      })),
    [],
  );

  const filteredWines = useMemo(() => {
    let result = colorFilter === "all" ? wines : wines.filter((wine) => wine.color === colorFilter);
    if (chatMatchingIds) {
      const matchingSet = new Set(chatMatchingIds);
      result = result.filter((wine) => matchingSet.has(wine.id));
    }
    return result;
  }, [colorFilter, chatMatchingIds]);

  const colorOptions: { key: ColorFilter; label: string }[] = [
    { key: "all", label: winesPage.allLabel },
    { key: "red", label: winesPage.colorLabels.red },
    { key: "white", label: winesPage.colorLabels.white },
    { key: "rose", label: winesPage.colorLabels.rose },
    { key: "sparkling", label: winesPage.colorLabels.sparkling },
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-14">
        <h1 className="font-display text-5xl tracking-wide">{winesPage.heading}</h1>
        <p className="mt-6 max-w-2xl text-lg text-bacchi-ink/80">{winesPage.intro}</p>

        <div className="mt-8">
          <WineFilterChat
            catalog={catalog}
            labels={{
              heading: winesPage.filterChat.heading,
              placeholder: winesPage.filterChat.placeholder,
              send: winesPage.filterChat.send,
              thinking: dictionary.chat.thinking,
              resetLabel: winesPage.filterChat.resetLabel,
            }}
            onFilterChange={setChatMatchingIds}
          />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            {colorOptions.map((option) => (
              <button
                key={option.key}
                onClick={() => setColorFilter(option.key)}
                className={`rounded-full border-2 border-bacchi-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors ${
                  colorFilter === option.key
                    ? "bg-bacchi-ink text-bacchi-cream"
                    : "hover:bg-bacchi-ink hover:text-bacchi-cream"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setView("list")}
              className={`rounded-full border-2 border-bacchi-ink px-4 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors ${
                view === "list"
                  ? "bg-bacchi-ink text-bacchi-cream"
                  : "hover:bg-bacchi-ink hover:text-bacchi-cream"
              }`}
            >
              {winesPage.listViewLabel}
            </button>
            <button
              onClick={() => setView("map")}
              className={`rounded-full border-2 border-bacchi-ink px-4 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors ${
                view === "map"
                  ? "bg-bacchi-ink text-bacchi-cream"
                  : "hover:bg-bacchi-ink hover:text-bacchi-cream"
              }`}
            >
              {winesPage.mapViewLabel}
            </button>
          </div>
        </div>

        <div className="mt-8">
          {filteredWines.length === 0 ? (
            <p className="text-sm italic text-bacchi-ink/60">{winesPage.filterChat.noMatchesNote}</p>
          ) : view === "list" ? (
            <WineList wines={filteredWines} buyLabel={winesPage.buyLabel} />
          ) : (
            <WineMap
              wines={filteredWines}
              buyLabel={winesPage.buyLabel}
              labels={{
                askBacchiLabel: dictionary.caveDetailPage.askBacchiLabel,
                continueInChatLabel: dictionary.caveDetailPage.continueInChatLabel,
                thinking: dictionary.chat.thinking,
              }}
            />
          )}
        </div>

        <p className="mt-10 text-xs italic text-bacchi-ink/60">{winesPage.verificationNote}</p>
      </main>
    </>
  );
}
