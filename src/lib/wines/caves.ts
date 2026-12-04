export type WineColor = "red" | "white" | "rose" | "sparkling";

/** 1-5 scale, rendered as wine glasses (empty to full) instead of stars. */
export type GlassRating = 1 | 2 | 3 | 4 | 5;

export type CaveWine = {
  id: string;
  name: string;
  producer: string;
  color: WineColor;
  grape: string;
  price: string;
  photoUrl: string;
  buyUrl: string;
  /** Wine's region and country of origin, used on the origin map. */
  region: string;
  country: string;
  /** [longitude, latitude] of the region of origin, not the shop's address. */
  coordinates: [number, number];
  ratings: {
    valueForMoney: GlassRating;
    typicity: GlassRating;
    bacchiScore: GlassRating;
  };
};

export type CaveDetail = {
  slug: string;
  name: string;
  websiteUrl: string;
  wines: CaveWine[];
};

/**
 * Per-cave wine selections. Only "the-wine-spot" is populated for the PoC;
 * other caves get a detail page once their selections are curated.
 * The Wine Spot's wines below are real products verified live against
 * thewinespot.nl's own product sitemap: name, producer, price and photo
 * are taken from that page's og:image/meta tags, and buyUrl links directly
 * to the real product page. Ratings (value for money / typicity / Bacchi
 * score) are Bacchi's own editorial judgement, not sourced from the shop.
 */
export const caveDetails: Record<string, CaveDetail> = {
  "the-wine-spot": {
    slug: "the-wine-spot",
    name: "The Wine Spot",
    websiteUrl: "https://www.thewinespot.nl",
    wines: [
      {
        id: "cote-du-py-morgon-2021",
        name: "Côte du Py - Morgon 2021",
        producer: "Château Grange Cochard",
        color: "red",
        grape: "Gamay",
        price: "€ 22,50",
        photoUrl:
          "https://thewinespot.nl/wp-content/uploads/2022/11/Chateau-Grange-Cochard-Morgon-Cote-du-Py-magnum.png",
        buyUrl: "https://thewinespot.nl/shop/cote-du-py-morgon-2021/",
        region: "Morgon, Beaujolais",
        country: "Frankrijk",
        coordinates: [4.702, 46.153],
        ratings: { valueForMoney: 4, typicity: 5, bacchiScore: 5 },
      },
      {
        id: "tarani-reserve-cahors-malbec",
        name: "Tarani Réserve Cahors Malbec 2020",
        producer: "Tarani",
        color: "red",
        grape: "Malbec",
        price: "€ 7,95",
        photoUrl:
          "https://thewinespot.nl/wp-content/uploads/2021/09/0029160_tarani-la-reserve-e1630946447494.png",
        buyUrl: "https://thewinespot.nl/shop/tarani-reserve-cahors-malbec/",
        region: "Cahors, Sud-Ouest",
        country: "Frankrijk",
        coordinates: [1.44, 44.45],
        ratings: { valueForMoney: 5, typicity: 4, bacchiScore: 4 },
      },
      {
        id: "sancerre-blanc-calcaire-2023",
        name: "Sancerre Blanc - Calcaire 2023",
        producer: "Domaine André Neveu",
        color: "white",
        grape: "Sauvignon Blanc",
        price: "€ 24,60",
        photoUrl: "https://thewinespot.nl/wp-content/uploads/2023/01/Neveu_les-longes-fins.jpg",
        buyUrl: "https://thewinespot.nl/shop/sancerre-blanc-2021/",
        region: "Sancerre, Loire",
        country: "Frankrijk",
        coordinates: [2.836, 47.331],
        ratings: { valueForMoney: 4, typicity: 5, bacchiScore: 4 },
      },
      {
        id: "cote-mer-rose-provence-2024",
        name: "Côte & Mer Rosé 2024 - Côtes de Provence",
        producer: "Château de Bormettes",
        color: "rose",
        grape: "Grenache, Cinsault",
        price: "€ 16,50",
        photoUrl:
          "https://thewinespot.nl/wp-content/uploads/2023/06/bormettes-cote-mer-rose-provence-aop.png",
        buyUrl: "https://thewinespot.nl/shop/cote-mer-rose-cotes-de-provence/",
        region: "Côtes de Provence",
        country: "Frankrijk",
        coordinates: [6.235, 43.35],
        ratings: { valueForMoney: 4, typicity: 4, bacchiScore: 4 },
      },
      {
        id: "champagne-veuve-clicquot-brut",
        name: "Champagne Veuve Clicquot Brut",
        producer: "Veuve Clicquot",
        color: "sparkling",
        grape: "Pinot Noir, Chardonnay, Meunier",
        price: "€ 68,00",
        photoUrl:
          "https://thewinespot.nl/wp-content/uploads/2024/02/VeuveChicquot-brut-YellowLabel.png",
        buyUrl: "https://thewinespot.nl/shop/champagne-veuve-clicquot-brut/",
        region: "Reims, Champagne",
        country: "Frankrijk",
        coordinates: [4.031, 49.258],
        ratings: { valueForMoney: 3, typicity: 5, bacchiScore: 5 },
      },
      {
        id: "zephyr-muscadet-sur-lie-2020",
        name: "Zéphyr 2020 Muscadet sur lie - Côtes de Grandlieu",
        producer: "Les Hautes Noëlles",
        color: "white",
        grape: "Melon de Bourgogne",
        price: "€ 19,40",
        photoUrl:
          "https://thewinespot.nl/wp-content/uploads/2023/05/Domaine-des-Hautes-Noelles-zephyr-muscadet-e1685555254885.png",
        buyUrl: "https://thewinespot.nl/shop/zephyr-2020-muscadet-sur-lie-cotes-de-grandlieu/",
        region: "Muscadet Côtes de Grandlieu, Nantes",
        country: "Frankrijk",
        coordinates: [-1.594, 47.09],
        ratings: { valueForMoney: 4, typicity: 5, bacchiScore: 4 },
      },
    ],
  },
};
