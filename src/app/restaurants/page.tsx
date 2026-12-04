"use client";

import dynamic from "next/dynamic";
import { VenueGrid } from "@/components/venue-grid";
import { useLanguage } from "@/lib/i18n/language-context";

const EuropeDrilldownMap = dynamic(
  () => import("@/components/europe-drilldown-map").then((mod) => mod.EuropeDrilldownMap),
  { ssr: false },
);

export default function RestaurantsPage() {
  const { dictionary } = useLanguage();
  const { restaurantsPage, cavesPage } = dictionary;

  return (
    <VenueGrid
      page={restaurantsPage}
      linkBase="/restaurants"
      mapSlot={
        <EuropeDrilldownMap
          listings={restaurantsPage.listings}
          linkBase="/restaurants"
          detailLabel={cavesPage.detailLabel}
          labels={{ europeLabel: restaurantsPage.europeLabel, backLabel: restaurantsPage.backLabel }}
        />
      }
      showGridBelowMap
    />
  );
}
