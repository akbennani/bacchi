import type { Dictionary } from "./types";

export const en: Dictionary = {
  nav: {
    askBacchi: "Ask Bacchi!",
    wineWorld: "Wine World",
    restaurants: "Restaurants",
    caves: "Caves",
    wines: "Wines",
  },
  hero: {
    titleLine1: "ALWAYS THE",
    titleLine2Pre: "RIGHT ",
    titleLine2Red: "WINE CHOICE",
    titleLine2Post: ".",
    subtitle:
      "Bacchi is your personal sommelier. Tell us what you're after, send a photo of a bottle or wine list, and get advice you can actually use.",
    tagline: "Everything you need to choose the right wine.",
    cta: "START THE CONVERSATION",
    askPlaceholder: "What are you in the mood for? E.g. a red wine with a beef stew",
    askButton: "ASK",
    examplesLabel: "Or try:",
    examples: ["A red wine with beef stew, under €15", "Where can I drink great wine in Amsterdam tonight?", "I love Chardonnay, what should I try next?", "A festive sparkling wine for a birthday"],
  },
  features: [
    {
      title: "Tell us your taste",
      description:
        "Dry or sweet, light or full-bodied, at a barbecue or on the couch. Bacchi asks the right questions and advises.",
    },
    {
      title: "Scan a bottle",
      description:
        "Not sure about a label in the shop? Send a photo and know instantly what to expect.",
    },
    {
      title: "Photograph the list",
      description:
        "Facing an endless wine list at a restaurant? Bacchi picks the best match for you.",
    },
  ],
  chat: {
    titlePre: "ASK",
    titleRed: "BACCHI!",
    placeholder: "Tell us what you're looking for in a wine...",
    send: "Send",
    thinking: "Bacchi is thinking...",
    greeting: "Hi, I'm Bacchi, your sommelier. What are you in the mood for today?",
    picks: {
      heading: "BACCHI RECOMMENDS",
      inSelection: "From Bacchi's selection",
      view: "View",
      buy: "Buy",
      kinds: { wine: "Wine", restaurant: "Restaurant", cave: "Cave" },
    },
  },
  about: {
    heading: "THE WORLD OF WINE",
    intro:
      "Wine might be the most fascinating, but also the most confusing product out there. Thousands of grape varieties, hundreds of regions, and just as many opinions. Bacchi believes you don't need to be a wine expert to enjoy it, but a bit of background always helps. Below, a short introduction to the world's major wine regions.",
    regions: [
      {
        name: "France",
        description:
          "The birthplace of the classic grape varieties and the concept of 'terroir'. From elegant Burgundy to powerful Bordeaux blends, France is the reference point the rest of the world measures itself against.",
      },
      {
        name: "Italy",
        description:
          "With twenty regions and thousands of native grapes, Italy is a world of its own. Think of the bold Barolos from Piedmont, the crisp Pinot Grigios from the north, and everything in between.",
      },
      {
        name: "Spain",
        description:
          "Spain combines centuries-old traditions with a surprisingly modern wine culture. Rioja and Ribera del Duero are known for their ripe, oak-aged reds, while the coast delivers crisp whites.",
      },
      {
        name: "Portugal",
        description:
          "More than just port: Portugal has unique native grapes and some of the best value for money in Europe. The Douro Valley and the Vinho Verde region are well worth discovering.",
      },
      {
        name: "Germany",
        description:
          "Germany is home to the world's best Riesling. From bone-dry and taut to subtly sweet, with an acidity you won't find anywhere else.",
      },
      {
        name: "The New World",
        description:
          "From Argentinian Malbec and Chilean Cabernet to South African Chenin Blanc and Australian Shiraz: the New World stands for ripe fruit, sun-soaked styles, and innovation.",
      },
    ],
  },
  restaurantsPage: {
    heading: "RESTAURANTS",
    intro:
      "A first selection of places in Amsterdam where the wine list is taken just as seriously as the plate. For the hipster/chic crowd: great food, but the wine takes centre stage.",
    listings: [
      {
        name: "Café Parlotte",
        slug: "cafe-parlotte",
        category: "Bistro & natural wine",
        tagline: "Small, cosy, and a wine list every bit as interesting as the menu.",
        photoUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8817584, 52.3782562],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Vita e Lente",
        category: "Natural wine",
        tagline: "One of the places in Amsterdam where natural wine isn't a trend, it's a way of life.",
        photoUrl: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8926, 52.3547],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Alba",
        category: "Italian, Piedmont",
        tagline: "Named after the truffle and Barolo town, and you can taste it in the list.",
        photoUrl: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.9119049, 52.3560516],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Rijsel",
        category: "French bistro",
        tagline: "Hearty French bistro cooking with a wine list that more than keeps up.",
        photoUrl: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.9128486, 52.3515956],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Wilde Zwijnen",
        category: "Game & wine",
        tagline: "Hearty, seasonal dishes with wine pairing advice you can actually use.",
        photoUrl: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.9403914, 52.3635789],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Bar Fisk",
        category: "Fish & natural wine",
        tagline: "Fresh fish, a short menu, and exactly the right bottle alongside it.",
        photoUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8781, 52.3745],
        country: "Netherlands",
        city: "Amsterdam",
      },
    ],
    europeLabel: "Europe",
    backLabel: "Back",
  },
  cavesPage: {
    heading: "CAVES",
    intro:
      "Independent wine shops and merchants in Amsterdam where quality and story matter more than volume. Bacchi will soon help you pick the right bottle here too.",
    listings: [
      {
        name: "Chabrol Wines",
        slug: "chabrol-wines",
        websiteUrl: "https://chabrolwines.com/",
        category: "Independent wine merchant",
        tagline: "One of Amsterdam's most complete wine shops, with many small, original producers.",
        photoUrl: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8737, 52.3639],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "The Wine Spot",
        websiteUrl: "https://thewinespot.nl/",
        slug: "the-wine-spot",
        category: "Wine shop",
        tagline: "Personal advice and a list that looks beyond the usual grapes.",
        photoUrl: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8852, 52.368],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Wijnkoperij De Gouden Ton",
        slug: "de-gouden-ton",
        category: "Traditional wine merchant",
        tagline: "An established name with a solid, classic selection.",
        photoUrl: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.891, 52.373],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "La Cave",
        slug: "la-cave",
        category: "Wine shop",
        tagline: "A wide selection and a pleasant place to just browse.",
        photoUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8783, 52.36],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Henri Bloem",
        slug: "henri-bloem",
        websiteUrl: "https://henribloem.nl/amsterdam/",
        category: "Independent wine merchant",
        tagline: "A renowned Dutch wine merchant, known for its sharp, distinctive selection.",
        photoUrl: "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.883, 52.355],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Wijnhuis",
        slug: "wijnhuis",
        websiteUrl: "https://www.wijnhuis.amsterdam/",
        category: "Wine shop",
        tagline: "Small and personal, with a list that gets you tasting.",
        photoUrl: "https://images.unsplash.com/photo-1470158499416-75be9aa0c4db?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.895, 52.365],
        country: "Netherlands",
        city: "Amsterdam",
      },
    ],
    listViewLabel: "List",
    mapViewLabel: "Map",
    detailLabel: "View selection",
  },
  winesPage: {
    heading: "WINES",
    intro:
      "Browse a selection of French wines yourself, by map or by colour, and buy directly from a trusted retailer. We start with France, more countries will follow.",
    listViewLabel: "List",
    mapViewLabel: "Map",
    buyLabel: "View at",
    allLabel: "All",
    colorLabels: { red: "Red", white: "White", rose: "Rosé", sparkling: "Sparkling" },
    verificationNote:
      "This selection is based on knowledge of popular French wines and hasn't been verified live against the retailer yet. Check prices and availability before buying.",
    filterChat: {
      heading: "Ask Bacchi: what wine are you after?",
      placeholder: "E.g. a crisp white to go with fish...",
      send: "Send",
      resetLabel: "Start over",
      noMatchesNote: "Bacchi couldn't find a wine that fits exactly. Try describing it a little differently.",
    },
  },
  caveDetailPage: {
    backLabel: "Back to Caves",
    assortmentLabel: "See their range",
    mapsLabel: "View on Google Maps",
    locationLabel: "Find them here",
    websiteLabel: "Visit website",
    priceLabel: "Price",
    buyLabel: "View at The Wine Spot",
    ratingLabels: {
      valueForMoney: "Value for money",
      typicity: "Typicity",
      bacchiScore: "Bacchi score",
    },
    comingSoonNote: "This merchant's wine selection is coming soon.",
    verificationNote:
      "This selection and its scores are based on general knowledge of these bottlings, not fetched live from the shop. Check price and stock before buying.",
    showMapLabel: "View on map",
    hideMapLabel: "Hide map",
    askBacchiLabel: "Ask Bacchi",
    continueInChatLabel: "Continue chatting with Bacchi",
  },
  restaurantDetailPage: {
    backLabel: "Back to Restaurants",
    websiteLabel: "Visit website",
    priceLabel: "Price",
    comingSoonNote: "This restaurant's wine list is coming soon.",
    verificationNote:
      "This selection is an excerpt from the wine list as published by the restaurant itself. Wine lists change regularly, so check availability and price on site.",
    showMapLabel: "View on map",
    hideMapLabel: "Hide map",
    askBacchiLabel: "Ask Bacchi",
    continueInChatLabel: "Continue chatting with Bacchi",
  },
};
