"use client";

import { VenueGrid } from "@/components/venue-grid";
import { useLanguage } from "@/lib/i18n/language-context";

export default function CavesPage() {
  const { dictionary } = useLanguage();
  const { cavesPage } = dictionary;

  return <VenueGrid page={cavesPage} linkBase="/caves" />;
}
