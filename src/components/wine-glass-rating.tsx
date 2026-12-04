import type { GlassRating } from "@/lib/wines/caves";

function WineGlass({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      className={filled ? "text-bacchi-red" : "text-bacchi-ink/25"}
    >
      <path
        d="M7 2h10l-1 8a4 4 0 0 1-3 3.87V19h3v2H8v-2h3v-5.13A4 4 0 0 1 8 10L7 2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {filled && (
        <path
          d="M7.6 6.5h8.8l-.5 3.6a3.4 3.4 0 0 1-6.8 0l-.5-3.6Z"
          fill="currentColor"
        />
      )}
    </svg>
  );
}

export function WineGlassRating({ rating, label }: { rating: GlassRating; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-32 shrink-0 text-xs uppercase tracking-wide text-bacchi-ink/60">
        {label}
      </span>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <WineGlass key={n} filled={n <= rating} />
        ))}
      </div>
    </div>
  );
}
