import type { Dictionary } from "./types";

export const nl: Dictionary = {
  nav: {
    askBacchi: "Vraag het Bacchi!",
    wineWorld: "Wijnwereld",
    restaurants: "Restaurants",
    caves: "Caves",
    wines: "Wijnen",
  },
  hero: {
    titleLine1: "ALTIJD DE",
    titleLine2Pre: "JUISTE ",
    titleLine2Red: "WIJNKEUZE",
    titleLine2Post: ".",
    subtitle:
      "Bacchi is je persoonlijke sommelier. Vertel wat je zoekt, stuur een foto van een fles of wijnkaart, en krijg advies waar je echt iets aan hebt.",
    tagline: "Alles wat je nodig hebt om de juiste wijn te kiezen.",
    cta: "BEGIN HET GESPREK",
    askPlaceholder: "Waar heb je zin in? Bijv. een rode wijn bij stoofvlees",
    askButton: "VRAAG",
    examplesLabel: "Of probeer:",
    examples: ["Een rode wijn bij stoofvlees, onder de €15", "Waar drink ik vanavond goed wijn in Amsterdam?", "Ik hou van Chardonnay, wat moet ik nog proberen?", "Een feestelijke bubbel voor een verjaardag"],
  },
  features: [
    {
      title: "Vertel je smaak",
      description:
        "Droog of zoet, licht of vol, bij de barbecue of bij de bank. Bacchi vraagt door en adviseert.",
    },
    {
      title: "Scan een fles",
      description:
        "Twijfel bij een etiket in de winkel? Stuur een foto en weet direct wat je kan verwachten.",
    },
    {
      title: "Fotografeer de kaart",
      description:
        "In een restaurant met een eindeloze wijnkaart? Bacchi kiest de beste match uit de lijst.",
    },
  ],
  chat: {
    titlePre: "VRAAG HET",
    titleRed: "BACCHI!",
    placeholder: "Vertel wat je zoekt in een wijn...",
    send: "Verstuur",
    thinking: "Bacchi denkt na...",
    greeting: "Hoi, ik ben Bacchi, je sommelier. Waar heb je vandaag zin in?",
    picks: {
      heading: "BACCHI RAADT AAN",
      inSelection: "Uit de Bacchi-selectie",
      view: "Bekijk",
      buy: "Koop",
      kinds: { wine: "Wijn", restaurant: "Restaurant", cave: "Cave" },
    },
  },
  about: {
    heading: "DE WERELD VAN WIJN",
    intro:
      "Wijn is misschien wel het meest fascinerende, maar ook het meest verwarrende product dat er is. Duizenden druivensoorten, honderden regio's, en evenveel meningen. Bacchi gelooft dat je geen wijnexpert hoeft te zijn om ervan te genieten, maar een beetje achtergrond helpt altijd. Hieronder een korte introductie in de belangrijkste wijnregio's van de wereld.",
    regions: [
      {
        name: "Frankrijk",
        description:
          "De bakermat van de klassieke druivensoorten en het begrip 'terroir'. Van de elegante Bourgogne tot de krachtige Bordeaux-blends, Frankrijk is de referentie waar de rest van de wereld zich aan spiegelt.",
      },
      {
        name: "Italië",
        description:
          "Met twintig regio's en duizenden inheemse druiven is Italië een wereld op zich. Denk aan de stevige Barolo's uit Piemonte, de frisse Pinot Grigio's uit het noorden, en alles daartussenin.",
      },
      {
        name: "Spanje",
        description:
          "Spanje combineert eeuwenoude tradities met een verrassend moderne wijncultuur. Rioja en Ribera del Duero staan bekend om hun rijpe, houtgerijpte rode wijnen, terwijl de kust frisse witte wijnen levert.",
      },
      {
        name: "Portugal",
        description:
          "Meer dan alleen port: Portugal heeft unieke inheemse druiven en een van de beste prijs-kwaliteitverhoudingen van Europa. De Douro-vallei en de Vinho Verde-regio zijn een ontdekking waard.",
      },
      {
        name: "Duitsland",
        description:
          "Duitsland is de thuisbasis van 's werelds beste Riesling. Van bloedstrak en droog tot subtiel zoet, met een zuurgraad die je nergens anders vindt.",
      },
      {
        name: "De Nieuwe Wereld",
        description:
          "Van Argentijnse Malbec en Chileense Cabernet tot Zuid-Afrikaanse Chenin Blanc en Australische Shiraz: de Nieuwe Wereld staat voor rijp fruit, zonnige stijlen en innovatie.",
      },
    ],
  },
  restaurantsPage: {
    heading: "RESTAURANTS",
    intro:
      "Een eerste selectie van plekken in Amsterdam waar de wijnkaart net zo serieus wordt genomen als het bord. Voor het hipster/chique segment: goed eten, maar de wijn is de hoofdrol.",
    listings: [
      {
        name: "Café Parlotte",
        slug: "cafe-parlotte",
        category: "Bistro & natuurwijn",
        tagline: "Klein, knus en met een wijnkaart die net zo interessant is als het menu.",
        photoUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8817584, 52.3782562],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Vita e Lente",
        category: "Natuurwijn",
        tagline: "Een van de plekken in Amsterdam waar natuurwijn geen trend is, maar een levensstijl.",
        photoUrl: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8926, 52.3547],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Alba",
        category: "Italiaans, Piemonte",
        tagline: "Vernoemd naar de truffel- en Barolo-stad, en dat proef je terug in de kaart.",
        photoUrl: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.9119049, 52.3560516],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Rijsel",
        category: "Frans bistro",
        tagline: "Stevige Franse bistrokeuken met een wijnkaart die er niet voor onderdoet.",
        photoUrl: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.9128486, 52.3515956],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Wilde Zwijnen",
        category: "Wild & wijn",
        tagline: "Stevige, seizoensgebonden gerechten met wijnadvies waar je echt iets aan hebt.",
        photoUrl: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.9403914, 52.3635789],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Bar Fisk",
        category: "Vis & natuurwijn",
        tagline: "Verse vis, een korte kaart, en precies de juiste fles erbij.",
        photoUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8781, 52.3745],
        country: "Netherlands",
        city: "Amsterdam",
      },
    ],
    europeLabel: "Europa",
    backLabel: "Terug",
  },
  cavesPage: {
    heading: "CAVES",
    intro:
      "Onafhankelijke wijnwinkels en -kopers in Amsterdam waar kwaliteit en verhaal boven volume gaan. Bacchi helpt je binnenkort ook hier de juiste fles kiezen.",
    listings: [
      {
        name: "Chabrol Wines",
        slug: "chabrol-wines",
        websiteUrl: "https://chabrolwines.com/",
        category: "Onafhankelijke wijnhandel",
        tagline: "Een van de meest complete wijnwinkels van Amsterdam, met veel kleine, originele producenten.",
        photoUrl: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8737, 52.3639],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "The Wine Spot",
        websiteUrl: "https://thewinespot.nl/",
        slug: "the-wine-spot",
        category: "Wijnwinkel",
        tagline: "Persoonlijk advies en een kaart die verder kijkt dan de bekende druiven.",
        photoUrl: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8852, 52.368],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Wijnkoperij De Gouden Ton",
        slug: "de-gouden-ton",
        category: "Traditionele wijnkoperij",
        tagline: "Een gevestigde naam met een degelijke, klassieke selectie.",
        photoUrl: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.891, 52.373],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "La Cave",
        slug: "la-cave",
        category: "Wijnwinkel",
        tagline: "Ruime keuze en een prettige plek om gewoon even rond te snuffelen.",
        photoUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8783, 52.36],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Henri Bloem",
        slug: "henri-bloem",
        websiteUrl: "https://henribloem.nl/amsterdam/",
        category: "Onafhankelijke wijnhandel",
        tagline: "Een gerenommeerde Nederlandse wijnhandel, bekend om zijn scherpe, eigenzinnige selectie.",
        photoUrl: "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.883, 52.355],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Wijnhuis",
        slug: "wijnhuis",
        websiteUrl: "https://www.wijnhuis.amsterdam/",
        category: "Wijnwinkel",
        tagline: "Klein en persoonlijk, met een kaart die je aan het proeven zet.",
        photoUrl: "https://images.unsplash.com/photo-1470158499416-75be9aa0c4db?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.895, 52.365],
        country: "Netherlands",
        city: "Amsterdam",
      },
    ],
    listViewLabel: "Lijst",
    mapViewLabel: "Kaart",
    detailLabel: "Bekijk selectie",
  },
  winesPage: {
    heading: "WIJNEN",
    intro:
      "Blader zelf door een selectie Franse wijnen, op kaart of op kleur, en koop direct bij een vertrouwde winkel. We beginnen met Frankrijk, later volgen meer landen.",
    listViewLabel: "Lijst",
    mapViewLabel: "Kaart",
    buyLabel: "Bekijk bij",
    allLabel: "Alles",
    colorLabels: { red: "Rood", white: "Wit", rose: "Rosé", sparkling: "Mousserend" },
    verificationNote:
      "Deze selectie is samengesteld op basis van kennis over veelgevraagde Franse wijnen en nog niet live geverifieerd bij de winkel. Controleer prijzen en beschikbaarheid voordat je koopt.",
    filterChat: {
      heading: "Vraag Bacchi: welke wijn zoek je?",
      placeholder: "Bijv. een frisse witte wijn bij vis...",
      send: "Verstuur",
      resetLabel: "Opnieuw beginnen",
      noMatchesNote: "Bacchi kon geen wijn vinden die precies past. Probeer het iets anders te omschrijven.",
    },
  },
  caveDetailPage: {
    backLabel: "Terug naar Caves",
    assortmentLabel: "Bekijk het assortiment",
    mapsLabel: "Bekijk op Google Maps",
    locationLabel: "Hier vind je ze",
    websiteLabel: "Bezoek website",
    priceLabel: "Prijs",
    buyLabel: "Bekijk bij The Wine Spot",
    ratingLabels: {
      valueForMoney: "Prijs/kwaliteit",
      typicity: "Typiciteit",
      bacchiScore: "Bacchi score",
    },
    comingSoonNote: "De wijnselectie van deze wijnhandel volgt binnenkort.",
    verificationNote:
      "Deze selectie en scores zijn samengesteld op basis van algemene kennis over deze flessen, niet live opgehaald bij de winkel. Controleer prijs en voorraad voordat je koopt.",
    showMapLabel: "Bekijk op kaart",
    hideMapLabel: "Verberg kaart",
    askBacchiLabel: "Vraag Bacchi",
    continueInChatLabel: "Verder praten met Bacchi",
  },
  restaurantDetailPage: {
    backLabel: "Terug naar Restaurants",
    websiteLabel: "Bezoek website",
    priceLabel: "Prijs",
    comingSoonNote: "De wijnkaart van dit restaurant volgt binnenkort.",
    verificationNote:
      "Deze selectie is een uitsnede van de wijnkaart zoals gepubliceerd door het restaurant zelf. Wijnkaarten wisselen regelmatig, dus controleer beschikbaarheid en prijs ter plekke.",
    showMapLabel: "Bekijk op kaart",
    hideMapLabel: "Verberg kaart",
    askBacchiLabel: "Vraag Bacchi",
    continueInChatLabel: "Verder praten met Bacchi",
  },
};
