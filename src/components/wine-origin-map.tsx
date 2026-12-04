"use client";

import { useMemo, useState } from "react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { AskBacchiWidget } from "@/components/ask-bacchi-widget";

const WORLD_TOPOJSON = "/data/world-110m.json";
// Centered and zoomed on (western) Europe by default, wide enough to cover
// France, Italy and Germany where most of our curated wines originate.
const EUROPE_CENTER: [number, number] = [5, 47];
const EUROPE_SCALE = 700;

export type OriginWine = {
  id: string;
  name: string;
  producer: string;
  grape: string;
  region: string;
  country: string;
  /** [longitude, latitude] of the wine's region of origin. */
  coordinates: [number, number];
};

type Labels = {
  askBacchiLabel: string;
  thinking: string;
  continueInChatLabel: string;
};

/**
 * Shows where each wine on a venue's list actually comes from: one pin per
 * wine, placed on its region of origin (not the cave/restaurant's address).
 * Clicking a pin reveals the wine's key details plus an "Ask Bacchi" entry
 * point.
 */
export function WineOriginMap({ wines, labels }: { wines: OriginWine[]; labels: Labels }) {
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
          projectionConfig={{ center: EUROPE_CENTER, scale: EUROPE_SCALE }}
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
                fill="#8c1c2e"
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
          <h3 className="font-display text-2xl tracking-wide">{activeWine.name.toUpperCase()}</h3>
          <p className="mt-1 text-sm text-bacchi-ink/70">
            {activeWine.producer} · {activeWine.grape}
          </p>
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
