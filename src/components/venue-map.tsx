"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type VenueListing = Dictionary["cavesPage"]["listings"][number];

const WORLD_TOPOJSON = "/data/world-110m.json";
// Centered on Amsterdam. The world-110m dataset only has country-level (110km)
// resolution, so zooming further than "greater Netherlands" just shows an
// undifferentiated fill with no visible coastline. This scale keeps the
// Netherlands recognisable while still centering the view near Amsterdam.
const AMSTERDAM_CENTER: [number, number] = [5.3, 52.2];
const AMSTERDAM_SCALE = 6000;

export function VenueMap({
  listings,
  linkBase,
  detailLabel,
}: {
  listings: VenueListing[];
  linkBase?: string;
  detailLabel: string;
}) {
  const [activeName, setActiveName] = useState<string | null>(null);

  const plottable = useMemo(
    () => listings.filter((listing) => listing.coordinates),
    [listings],
  );

  const activeListing = useMemo(
    () => plottable.find((listing) => listing.name === activeName) ?? null,
    [plottable, activeName],
  );

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-sm border-2 border-bacchi-ink bg-bacchi-cream">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ center: AMSTERDAM_CENTER, scale: AMSTERDAM_SCALE }}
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
          {plottable.map((listing) => (
            <Marker
              key={listing.name}
              coordinates={listing.coordinates!}
              onClick={() => setActiveName(listing.name === activeName ? null : listing.name)}
            >
              <circle
                r={8}
                fill="#8c1c2e"
                stroke="#f6efe1"
                strokeWidth={1.5}
                className="cursor-pointer"
              />
            </Marker>
          ))}
        </ComposableMap>
      </div>

      {activeListing && (
        <div className="mt-4 border-2 border-bacchi-ink bg-bacchi-cream p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-bacchi-red">
            {activeListing.category}
          </p>
          <h3 className="font-display text-2xl tracking-wide">
            {activeListing.name.toUpperCase()}
          </h3>
          <p className="mt-1 text-sm text-bacchi-ink/70">{activeListing.tagline}</p>
          {linkBase && activeListing.slug && (
            <Link
              href={`${linkBase}/${activeListing.slug}`}
              className="mt-3 inline-block rounded-full border-2 border-bacchi-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors hover:bg-bacchi-ink hover:text-bacchi-cream"
            >
              {detailLabel}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
