import type { Wine } from "@/lib/wines/types";

export function WineList({ wines, buyLabel }: { wines: Wine[]; buyLabel: string }) {
  return (
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {wines.map((wine) => (
        <div key={wine.id} className="border-2 border-bacchi-ink p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-bacchi-red">
            {wine.region}, {wine.country}
          </p>
          <h3 className="font-display text-xl tracking-wide">{wine.name.toUpperCase()}</h3>
          <p className="mt-1 text-sm text-bacchi-ink/70">
            {wine.producer} · {wine.grape}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm font-semibold">{wine.priceIndication}</span>
            <a
              href={wine.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-bacchi-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors hover:bg-bacchi-ink hover:text-bacchi-cream"
            >
              {buyLabel} {wine.retailer}
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
