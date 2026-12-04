"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap, Marker as LeafletMarker } from "leaflet";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type VenueListing = Dictionary["restaurantsPage"]["listings"][number];

/**
 * Street-level Amsterdam map for the "city" drilldown level. Uses Leaflet +
 * OpenStreetMap tiles directly (no react-leaflet, which doesn't yet support
 * React 19) so we can show real streets/canals, unlike the react-simple-maps
 * country-level view which only has 110km-resolution borders.
 */
export function CityStreetMap({
  listings,
  linkBase,
  detailLabel,
}: {
  listings: VenueListing[];
  linkBase?: string;
  detailLabel: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<LeafletMarker[]>([]);
  const [activeName, setActiveName] = useState<string | null>(null);

  const plottable = listings.filter((listing) => listing.coordinates);
  const activeListing = plottable.find((listing) => listing.name === activeName) ?? null;

  useEffect(() => {
    let cancelled = false;

    async function initMap() {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        zoomControl: false,
        attributionControl: true,
      });
      mapRef.current = map;
      L.control.zoom({ position: "topright" }).addTo(map);

      // CARTO Positron (light_all), tinted cream to match Bacchi's outline maps. Since
      // September 2026 CARTO only serves its raster tiles with a (free) key,
      // so it is read from NEXT_PUBLIC_CARTO_KEY. Without a key, fall back to
      // OpenStreetMap tiles, toned down to fit the cream/ink palette.
      const cartoKey = process.env.NEXT_PUBLIC_CARTO_KEY;
      if (cartoKey) {
        L.tileLayer(
          `https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key=${encodeURIComponent(cartoKey)}`,
          {
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            maxZoom: 19,
            className: "bacchi-tiles",
          },
        ).addTo(map);
      } else {
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
          className: "bacchi-tiles",
        }).addTo(map);
      }

      const bacchiIcon = L.divIcon({
        className: "",
        html: `<div style="width:26px;height:26px;border-radius:9999px;background:#8c1c2e;border:2px solid #f6efe1;box-shadow:0 1px 4px rgba(0,0,0,0.35);"></div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13],
      });

      const bounds: [number, number][] = [];
      plottable.forEach((listing) => {
        const [lon, lat] = listing.coordinates!;
        bounds.push([lat, lon]);
        const marker = L.marker([lat, lon], { icon: bacchiIcon }).addTo(map);
        marker.on("click", () => setActiveName(listing.name));
        markersRef.current.push(marker);
      });

      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 15 });
      } else {
        map.setView([52.3676, 4.9041], 13);
      }
    }

    initMap();

    return () => {
      cancelled = true;
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="h-[480px] w-full overflow-hidden rounded-sm border-2 border-bacchi-ink"
      />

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
