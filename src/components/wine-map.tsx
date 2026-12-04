"use client";

import { useMemo, useState } from "react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import type { Wine, WineColor } from "@/lib/wines/types";
import { AskBacchiWidget } from "@/components/ask-bacchi-widget";

const WORLD_TOPOJSON = "/data/world-110m.json";
// Centered and zoomed on France for the PoC.
const FRANCE_CENTER: [number, number] = [2.5, 46.5];
const FRANCE_ZOOM = 5.5;

function colorForWine(color: WineColor): string {
  switch (color) {
    case "red":
      return "#8c1c2e";
    case "white":
      return "#c9a227";
    case "rose":
      return "#e0a3a8";
    case "sparkling":
      return "#5b7d6b";
  }
}

export function WineMap({
  wines,
  buyLabel,
  labels,
}: {
  wines: Wine[];
  buyLabel: string;
  labels: { askBacchiLabel: string; thinking: string; continueInChatLabel: string };
}) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeWine = useMemo(
    () => wines.find((wine) => wine.id === activeId) ?? null,
    [wines, activeId],
  );

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-sm border-2 border-bacchi-ink bg-bacchi-cream">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ center: FRANCE_CENTER, scale: 120 * FRANCE_ZOOM }}
          width={800}
          height={560}
          style={{ width: "100%", height: "auto" }}
        >
          <Geographies geography={WORLD_TOPOJSON}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#f1e9d8"
                  stroke="#1a1310"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { outline: "none", fill: "#e7dcc4" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>
          {wines.map((wine) => (
            <Marker
              key={wine.id}
              coordinates={wine.coordinates}
              onClick={() => setActiveId(wine.id === activeId ? null : wine.id)}
            >
              <circle
                r={7}
                fill={colorForWine(wine.color)}
                stroke="#f6efe1"
                strokeWidth={1.5}
                className="cursor-pointer"
              />
            </Marker>
          ))}
        </ComposableMap>
      </div>

      {activeWine && (
        <div className="mt-4 border-2 border-bacchi-ink bg-bacchi-cream p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-bacchi-red">
            {activeWine.region}, {activeWine.country}
          </p>
          <h3 className="font-display text-2xl tracking-wide">
            {activeWine.name.toUpperCase()}
          </h3>
          <p className="mt-1 text-sm text-bacchi-ink/70">
            {activeWine.producer} · {activeWine.grape}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold">{activeWine.priceIndication}</span>
            <a
              href={activeWine.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-bacchi-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors hover:bg-bacchi-ink hover:text-bacchi-cream"
            >
              {buyLabel} {activeWine.retailer}
            </a>
          </div>
          <div className="mt-3">
            <AskBacchiWidget
              wine={{ name: activeWine.name, producer: activeWine.producer, grape: activeWine.grape }}
              labels={labels}
            />
          </div>
        </div>
      )}
    </div>
  );
}
