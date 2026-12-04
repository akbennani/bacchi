import { wines } from "@/lib/wines/data";
import { dictionaries, type Language } from "@/lib/i18n/dictionaries";

/** A recommendation card shown under a Bacchi reply. */
export type Pick = {
  kind: "wine" | "restaurant" | "cave";
  name: string;
  /** Short line under the name: producer, grape, region or venue type. */
  detail: string;
  /** One sentence on why this fits what the user asked. */
  why: string;
  /** Set when the pick is something from Bacchi's own selection. */
  href?: string;
  buyUrl?: string;
  price?: string;
  color?: "red" | "white" | "rose" | "sparkling";
  inSelection: boolean;
};

/** What the model returns per pick (before we enrich it with our own data). */
export type RawPick = {
  kind: "wine" | "restaurant" | "cave";
  name: string;
  detail: string;
  why: string;
  catalogId: string;
};

export const PICKS_SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string" },
    picks: {
      type: "array",
      items: {
        type: "object",
        properties: {
          kind: { type: "string", enum: ["wine", "restaurant", "cave"] },
          name: { type: "string" },
          detail: { type: "string" },
          why: { type: "string" },
          catalogId: { type: "string" },
        },
        required: ["kind", "name", "detail", "why", "catalogId"],
        additionalProperties: false,
      },
    },
  },
  required: ["reply", "picks"],
  additionalProperties: false,
} as const;

function venues(language: Language) {
  const dictionary = dictionaries[language] ?? dictionaries.nl;
  return {
    restaurants: dictionary.restaurantsPage.listings,
    caves: dictionary.cavesPage.listings,
  };
}

const venueId = (kind: "restaurant" | "cave", name: string) =>
  `${kind}:${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

/** Bacchi's own selection, appended to the system prompt so picks can link to it. */
export function selectionPrompt(language: Language): string {
  const { restaurants, caves } = venues(language);
  const wineLines = wines
    .map(
      (w) =>
        `- id "${w.id}": ${w.producer} ${w.name} (${w.color}, ${w.grape}, ${w.region}, ${w.country}, ${w.priceIndication})`
    )
    .join("\n");
  const restaurantLines = restaurants
    .map((r) => `- id "${venueId("restaurant", r.name)}": ${r.name}, ${r.category}, ${r.city ?? ""}. ${r.tagline}`)
    .join("\n");
  const caveLines = caves
    .map((c) => `- id "${venueId("cave", c.name)}": ${c.name}, ${c.category}, ${c.city ?? ""}. ${c.tagline}`)
    .join("\n");

  return `

Output format: answer as JSON with "reply" (your normal chat message, written as before) and "picks".
- While you are still asking questions, "picks" is an empty list.
- As soon as you give concrete advice, put each recommended wine, restaurant or cave (wine bar or wine shop) in "picks" as well, max 3. "name" is the wine or place name, "detail" a short line (producer · grape · region, or type of place · city), "why" one short sentence on why it fits this user.
- Prefer items from Bacchi's own selection below when they genuinely fit, and set "catalogId" to their id. For anything else set "catalogId" to "". Never invent ids.
- In "reply", don't repeat every detail of the picks; the user sees them as cards right under your message.

Bacchi's own wine selection:
${wineLines}

Bacchi's restaurants:
${restaurantLines}

Bacchi's caves (wine bars and shops):
${caveLines}`;
}

/** Turn the model's picks into cards, linking only ids that really exist. */
export function enrichPicks(raw: RawPick[], language: Language): Pick[] {
  const { restaurants, caves } = venues(language);
  return raw.slice(0, 3).map((pick) => {
    const base: Pick = {
      kind: pick.kind,
      name: pick.name,
      detail: pick.detail,
      why: pick.why,
      inSelection: false,
    };
    if (!pick.catalogId) return base;

    if (pick.kind === "wine") {
      const wine = wines.find((w) => w.id === pick.catalogId);
      if (!wine) return base;
      return {
        ...base,
        name: `${wine.producer} ${wine.name}`,
        detail: `${wine.grape} · ${wine.region}`,
        price: wine.priceIndication,
        buyUrl: wine.buyUrl,
        color: wine.color,
        href: "/wines",
        inSelection: true,
      };
    }

    const list = pick.kind === "restaurant" ? restaurants : caves;
    const venue = list.find((v) => venueId(pick.kind as "restaurant" | "cave", v.name) === pick.catalogId);
    if (!venue) return base;
    const section = pick.kind === "restaurant" ? "/restaurants" : "/caves";
    return {
      ...base,
      name: venue.name,
      detail: [venue.category, venue.city].filter(Boolean).join(" · "),
      href: venue.slug ? `${section}/${venue.slug}` : section,
      inSelection: true,
    };
  });
}
