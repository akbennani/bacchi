export type Language = "nl" | "en" | "fr";

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: "nl", label: "NL" },
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
];

type Feature = { title: string; description: string };
type Region = { name: string; description: string };
type VenueListing = {
  name: string;
  category: string;
  tagline: string;
  photoUrl: string;
  slug?: string;
  websiteUrl?: string;
  coordinates?: [number, number];
  country?: string;
  city?: string;
};

export type Dictionary = {
  nav: { askBacchi: string; wineWorld: string; restaurants: string; caves: string; wines: string };
  hero: {
    titleLine1: string;
    titleLine2Pre: string;
    titleLine2Red: string;
    titleLine2Post: string;
    subtitle: string;
    tagline: string;
    cta: string;
    askPlaceholder: string;
    askButton: string;
    examplesLabel: string;
    examples: string[];
  };
  features: Feature[];
  chat: {
    titlePre: string;
    titleRed: string;
    placeholder: string;
    send: string;
    thinking: string;
    greeting: string;
    picks: {
      heading: string;
      inSelection: string;
      view: string;
      buy: string;
      kinds: { wine: string; restaurant: string; cave: string };
    };
  };
  about: { heading: string; intro: string; regions: Region[] };
  restaurantsPage: {
    heading: string;
    intro: string;
    listings: VenueListing[];
    europeLabel: string;
    backLabel: string;
  };
  cavesPage: { heading: string; intro: string; listings: VenueListing[]; listViewLabel: string; mapViewLabel: string; detailLabel: string };
  caveDetailPage: {
    backLabel: string;
    assortmentLabel: string;
    mapsLabel: string;
    locationLabel: string;
    websiteLabel: string;
    priceLabel: string;
    buyLabel: string;
    ratingLabels: { valueForMoney: string; typicity: string; bacchiScore: string };
    comingSoonNote: string;
    verificationNote: string;
    showMapLabel: string;
    hideMapLabel: string;
    askBacchiLabel: string;
    continueInChatLabel: string;
  };
  restaurantDetailPage: {
    backLabel: string;
    websiteLabel: string;
    priceLabel: string;
    comingSoonNote: string;
    verificationNote: string;
    showMapLabel: string;
    hideMapLabel: string;
    askBacchiLabel: string;
    continueInChatLabel: string;
  };
  winesPage: {
    heading: string;
    intro: string;
    listViewLabel: string;
    mapViewLabel: string;
    buyLabel: string;
    allLabel: string;
    colorLabels: { red: string; white: string; rose: string; sparkling: string };
    verificationNote: string;
    filterChat: {
      heading: string;
      placeholder: string;
      send: string;
      resetLabel: string;
      noMatchesNote: string;
    };
  };
};
