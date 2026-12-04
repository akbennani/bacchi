import type { WineColor } from "@/lib/wines/caves";

export type RestaurantWine = {
  id: string;
  name: string;
  producer: string;
  color: WineColor;
  grape: string;
  price: string;
  /** Wine's region and country of origin, used on the origin map. */
  region: string;
  country: string;
  /** [longitude, latitude] of the region of origin, not the restaurant's address. */
  coordinates: [number, number];
};

export type RestaurantDetail = {
  slug: string;
  name: string;
  websiteUrl: string;
  wines: RestaurantWine[];
};

/**
 * Per-restaurant wine selections. Only "cafe-parlotte" is populated for the
 * PoC. Wines below are a real excerpt from Café Parlotte's own published
 * wine list (via starwinelist.com, linked from parlotte.nl/wijn), covering
 * sparkling, white, orange, rosé and red. Parlotte's own site carries a
 * disclaimer that the list is subject to change, so treat prices/vintages
 * as indicative rather than live-verified stock.
 */
export const restaurantDetails: Record<string, RestaurantDetail> = {
  "cafe-parlotte": {
    slug: "cafe-parlotte",
    name: "Café Parlotte",
    websiteUrl: "https://www.parlotte.nl/wijn",
    wines: [
      {
        id: "pierre-moncuit-blanc-de-blancs",
        name: "Mesnil sur Oger Grand Cru, Blanc de Blancs, Extra Brut",
        producer: "Pierre Moncuit",
        color: "sparkling",
        grape: "Chardonnay",
        price: "€ 65",
        region: "Le Mesnil-sur-Oger, Champagne",
        country: "Frankrijk",
        coordinates: [4.157, 48.936],
      },
      {
        id: "vincent-grall-sancerre-silex-2025",
        name: "Sancerre, Silex 2025",
        producer: "Vincent Grall",
        color: "white",
        grape: "Sauvignon Blanc",
        price: "€ 45",
        region: "Sancerre, Loire",
        country: "Frankrijk",
        coordinates: [2.836, 47.331],
      },
      {
        id: "guy-robin-chablis-vieilles-vignes-2023",
        name: "Chablis Vieilles Vignes 2023",
        producer: "Guy Robin & Fils",
        color: "white",
        grape: "Chardonnay",
        price: "€ 65",
        region: "Chablis, Bourgogne",
        country: "Frankrijk",
        coordinates: [3.797, 47.812],
      },
      {
        id: "arianna-occhipinti-sp68-bianco-2023",
        name: "Terre Siciliane, SP68 Bianco 2023",
        producer: "Arianna Occhipinti",
        color: "white",
        grape: "Albanello, Zibibbo",
        price: "€ 55",
        region: "Vittoria, Sicilië",
        country: "Italië",
        coordinates: [14.535, 36.955],
      },
      {
        id: "trois-dames-beaujolais-pruzilly-rose-2023",
        name: "Beaujolais, Pruzilly Rosé 2023",
        producer: "Trois Dames",
        color: "rose",
        grape: "Gamay",
        price: "€ 45",
        region: "Pruzilly, Beaujolais",
        country: "Frankrijk",
        coordinates: [4.712, 46.257],
      },
      {
        id: "jean-foillard-morgon-cote-du-py-2023",
        name: "Morgon Côte du Py 2023",
        producer: "Jean Foillard",
        color: "red",
        grape: "Gamay",
        price: "€ 75",
        region: "Morgon, Beaujolais",
        country: "Frankrijk",
        coordinates: [4.702, 46.153],
      },
    ],
  },
};
