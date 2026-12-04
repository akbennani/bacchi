"use client";

import dynamic from "next/dynamic";
import { VenueGrid } from "@/components/venue-grid";
import { useLanguage } from "@/lib/i18n/language-context";

const EuropeDrilldownMap = dynamic(
  () => import("@/components/europe-drilldown-map").then((mod) => mod.EuropeDrilldownMap),
  { ssr: false },
);

export default function CavesPage() {
  const { dictionary } = useLanguage();
  const { cavesPage, restaurantsPage } = dictionary;

  return (
    <VenueGrid
      page={cavesPage}
      linkBase="/caves"
      mapSlot={
        <EuropeDrilldownMap
          listings={cavesPage.listings}
          linkBase="/caves"
          detailLabel={cavesPage.detailLabel}
          labels={{ europeLabel: restaurantsPage.europeLabel, backLabel: restaurantsPage.backLabel }}
        />
      }
      showGridBelowMap
    />
  );
}
