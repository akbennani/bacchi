"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { CityStreetMap } from "@/components/city-street-map";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type VenueListing = Dictionary["restaurantsPage"]["listings"][number];

const WORLD_TOPOJSON = "/data/world-110m.json";

// Level 1: Europe overview.
const EUROPE_CENTER: [number, number] = [15, 52];
const EUROPE_SCALE = 500;

// Level 2/3 per-country zoom settings. Only the Netherlands is populated for
// now (all current venues are in Amsterdam); add an entry here whenever a
// venue in a new country is introduced.
const COUNTRY_VIEW: Record<string, { center: [number, number]; scale: number }> = {
  Netherlands: { center: [5.3, 52.2], scale: 6000 },
};

// A "city" zoom is just a tighter version of the country view, centered on
// that city's own venues rather than the whole country.
const CITY_SCALE_MULTIPLIER = 3;

type Level = "europe" | "country" | "city";

export function EuropeDrilldownMap({
  listings,
  linkBase,
  detailLabel,
  labels,
}: {
  listings: VenueListing[];
  linkBase?: string;
  detailLabel: string;
  labels: { europeLabel: string; backLabel: string };
}) {
  const [level, setLevel] = useState<Level>("europe");
  const [country, setCountry] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);
  const [activeName, setActiveName] = useState<string | null>(null);

  const plottable = useMemo(
    () => listings.filter((listing) => listing.coordinates),
    [listings],
  );

  const countries = useMemo(() => {
    const set = new Set<string>();
    plottable.forEach((listing) => listing.country && set.add(listing.country));
    return Array.from(set);
  }, [plottable]);

  const visibleListings = useMemo(() => {
    if (level === "europe") return plottable;
    if (level === "country") return plottable.filter((listing) => listing.country === country);
    return plottable.filter((listing) => listing.country === country && listing.city === city);
  }, [plottable, level, country, city]);

  const activeListing = useMemo(
    () => visibleListings.find((listing) => listing.name === activeName) ?? null,
    [visibleListings, activeName],
  );

  const countryCentroid = useMemo(() => {
    const withCountry = country ? plottable.filter((l) => l.country === country) : [];
    if (withCountry.length === 0) return null;
    const lon = withCountry.reduce((sum, l) => sum + l.coordinates![0], 0) / withCountry.length;
    const lat = withCountry.reduce((sum, l) => sum + l.coordinates![1], 0) / withCountry.length;
    return [lon, lat] as [number, number];
  }, [plottable, country]);

  const cityCentroid = useMemo(() => {
    const withCity = country && city
      ? plottable.filter((l) => l.country === country && l.city === city)
      : [];
    if (withCity.length === 0) return null;
    const lon = withCity.reduce((sum, l) => sum + l.coordinates![0], 0) / withCity.length;
    const lat = withCity.reduce((sum, l) => sum + l.coordinates![1], 0) / withCity.length;
    return [lon, lat] as [number, number];
  }, [plottable, country, city]);

  const projectionConfig = useMemo(() => {
    if (level === "europe") return { center: EUROPE_CENTER, scale: EUROPE_SCALE };
    if (level === "country" && country) {
      const base = COUNTRY_VIEW[country];
      if (base) return base;
      return countryCentroid
        ? { center: countryCentroid, scale: 3000 }
        : { center: EUROPE_CENTER, scale: EUROPE_SCALE };
    }
    if (level === "city" && country) {
      const base = COUNTRY_VIEW[country];
      const center = cityCentroid ?? base?.center ?? EUROPE_CENTER;
      const scale = (base?.scale ?? 3000) * CITY_SCALE_MULTIPLIER;
      return { center, scale };
    }
    return { center: EUROPE_CENTER, scale: EUROPE_SCALE };
  }, [level, country, countryCentroid, cityCentroid]);

  // Countries with venues in a single city skip the coarse country view (the
  // 110m world data only shows a rough outline) and go straight to streets.
  function citiesIn(target: string) {
    return Array.from(
      new Set(plottable.filter((l) => l.country === target && l.city).map((l) => l.city!)),
    );
  }

  function openCountry(target: string) {
    const cities = citiesIn(target);
    setCountry(target);
    setActiveName(null);
    if (cities.length === 1) {
      setCity(cities[0]);
      setLevel("city");
    } else {
      setCity(null);
      setLevel("country");
    }
  }

  function handleMarkerClick(listing: VenueListing) {
    if (level === "europe" && listing.country) {
      openCountry(listing.country);
      return;
    }
    if (level === "country" && listing.city) {
      setCity(listing.city);
      setLevel("city");
      setActiveName(null);
      return;
    }
    setActiveName(listing.name === activeName ? null : listing.name);
  }

  function goBack() {
    if (level === "city") {
      if (country && citiesIn(country).length === 1) {
        goToLevel("europe");
        return;
      }
      setLevel("country");
      setCity(null);
      setActiveName(null);
      return;
    }
    if (level === "country") {
      setLevel("europe");
      setCountry(null);
      setActiveName(null);
    }
  }

  function goToLevel(target: Level) {
    if (target === "europe") {
      setLevel("europe");
      setCountry(null);
      setCity(null);
      setActiveName(null);
    } else if (target === "country") {
      setLevel("country");
      setCity(null);
      setActiveName(null);
    }
  }

  const locationTag = level === "city" ? city : level === "country" ? country : null;

  return (
    <div className="relative">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-bacchi-ink/60">
          <button
            onClick={() => goToLevel("europe")}
            className={level === "europe" ? "text-bacchi-red" : "hover:underline"}
          >
            {labels.europeLabel}
          </button>
          {country && (
            <>
              {" / "}
              <button
                onClick={() => (citiesIn(country).length === 1 ? undefined : goToLevel("country"))}
                className={level === "country" ? "text-bacchi-red" : "hover:underline"}
              >
                {country}
              </button>
            </>
          )}
          {city && (
            <>
              {" / "}
              <span className="text-bacchi-red">{city}</span>
            </>
          )}
        </p>
        {level !== "europe" && (
          <button
            onClick={goBack}
            className="rounded-full border-2 border-bacchi-ink bg-bacchi-cream px-4 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors hover:bg-bacchi-ink hover:text-bacchi-cream"
          >
            ← {labels.backLabel}
          </button>
        )}
      </div>

      <div className="relative overflow-hidden rounded-sm border-2 border-bacchi-ink bg-bacchi-cream">
        {locationTag && (
          <div className="pointer-events-none absolute left-3 top-3 z-[1000] rounded-full border-2 border-bacchi-ink bg-bacchi-cream px-4 py-1.5">
            <p className="font-display text-sm tracking-wide text-bacchi-ink">
              {locationTag.toUpperCase()}
            </p>
          </div>
        )}
        {level === "city" ? (
          <CityStreetMap listings={visibleListings} linkBase={linkBase} detailLabel={detailLabel} />
        ) : (
          <ComposableMap
            projection="geoMercator"
            projectionConfig={projectionConfig}
            width={800}
            height={480}
            style={{ width: "100%", height: "auto" }}
          >
            <Geographies geography={WORLD_TOPOJSON}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const isActiveCountry = level !== "europe" && geo.properties.name === country;
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onClick={() => {
                        if (level === "europe" && countries.includes(geo.properties.name)) {
                          openCountry(geo.properties.name);
                        }
                      }}
                      fill={isActiveCountry ? "#e7dcc4" : "#f1e9d8"}
                      stroke="#1a1310"
                      strokeWidth={0.5}
                      style={{
                        default: { outline: "none" },
                        hover: {
                          outline: "none",
                          fill: level === "europe" && countries.includes(geo.properties.name) ? "#e7dcc4" : "#f1e9d8",
                          cursor:
                            level === "europe" && countries.includes(geo.properties.name)
                              ? "pointer"
                              : "default",
                        },
                        pressed: { outline: "none" },
                      }}
                    />
                  );
                })
              }
            </Geographies>
            {level === "country" && cityCentroid === null && countryCentroid && (
              <Marker coordinates={countryCentroid}>
                <circle r={70} fill="#8c1c2e" fillOpacity={0.08} stroke="#8c1c2e" strokeOpacity={0.3} strokeWidth={1} />
              </Marker>
            )}
            {visibleListings.map((listing) => (
              <Marker
                key={listing.name}
                coordinates={listing.coordinates!}
                onClick={() => handleMarkerClick(listing)}
              >
                <circle
                  r={level === "europe" ? 6 : 8}
                  fill="#8c1c2e"
                  stroke="#f6efe1"
                  strokeWidth={1.5}
                  className="cursor-pointer"
                />
              </Marker>
            ))}
          </ComposableMap>
        )}
      </div>

      {level !== "city" && activeListing && (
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
