import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Navbar } from "@/components/navbar";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type VenuePage = Dictionary["restaurantsPage"] | Dictionary["cavesPage"];

export function VenueGrid({
  page,
  linkBase,
  toolbar,
  mapSlot,
  showGridBelowMap,
}: {
  page: VenuePage;
  linkBase?: string;
  toolbar?: ReactNode;
  mapSlot?: ReactNode;
  showGridBelowMap?: boolean;
}) {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-14">
        <h1 className="font-display text-5xl tracking-wide">{page.heading}</h1>
        <p className="mt-6 max-w-2xl text-lg text-bacchi-ink/80">{page.intro}</p>
        {toolbar && <div className="mt-8">{toolbar}</div>}
        {mapSlot && <div className="mt-8">{mapSlot}</div>}
        {(!mapSlot || showGridBelowMap) && (
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-3">
            {page.listings.map((listing) => {
              const card = (
                <>
                  <div className="relative aspect-[4/3] overflow-hidden border-2 border-bacchi-ink">
                    <Image
                      src={listing.photoUrl}
                      alt={listing.name}
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-bacchi-red">
                    {listing.category}
                  </p>
                  <h3 className="font-display text-2xl tracking-wide">
                    {listing.name.toUpperCase()}
                  </h3>
                  <p className="mt-1 text-sm text-bacchi-ink/70">{listing.tagline}</p>
                </>
              );

              if (linkBase && listing.slug) {
                return (
                  <Link key={listing.name} href={`${linkBase}/${listing.slug}`} className="block">
                    {card}
                  </Link>
                );
              }

              return <div key={listing.name}>{card}</div>;
            })}
          </div>
        )}
      </main>
    </>
  );
}
