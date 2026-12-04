import type { Dictionary } from "./types";

export const fr: Dictionary = {
  nav: {
    askBacchi: "Demande à Bacchi !",
    wineWorld: "Le Monde du Vin",
    restaurants: "Restaurants",
    caves: "Caves",
    wines: "Vins",
  },
  hero: {
    titleLine1: "TOUJOURS LE",
    titleLine2Pre: "BON ",
    titleLine2Red: "CHOIX DE VIN",
    titleLine2Post: ".",
    subtitle:
      "Bacchi est ton sommelier personnel. Dis-nous ce que tu cherches, envoie une photo d'une bouteille ou d'une carte des vins, et reçois un conseil vraiment utile.",
    tagline: "Tout ce qu'il faut pour choisir le bon vin.",
    cta: "COMMENCE LA CONVERSATION",
    askPlaceholder: "Qu'est-ce qui te ferait plaisir ? Ex. un rouge pour un bœuf mijoté",
    askButton: "DEMANDER",
    examplesLabel: "Ou essaie :",
    examples: ["Un rouge pour un bœuf mijoté, moins de 15 €", "Où bien boire du vin ce soir à Amsterdam ?", "J'adore le Chardonnay, que goûter ensuite ?", "Des bulles festives pour un anniversaire"],
  },
  features: [
    {
      title: "Dis-nous tes goûts",
      description:
        "Sec ou sucré, léger ou charpenté, pour un barbecue ou sur le canapé. Bacchi pose les bonnes questions et te conseille.",
    },
    {
      title: "Scanne une bouteille",
      description:
        "Une étiquette qui t'intrigue en magasin ? Envoie une photo et sache immédiatement à quoi t'attendre.",
    },
    {
      title: "Photographie la carte",
      description:
        "Face à une carte des vins interminable au restaurant ? Bacchi choisit le meilleur accord pour toi.",
    },
  ],
  chat: {
    titlePre: "DEMANDE À",
    titleRed: "BACCHI!",
    placeholder: "Dis-nous ce que tu cherches dans un vin...",
    send: "Envoyer",
    thinking: "Bacchi réfléchit...",
    greeting: "Salut, je suis Bacchi, ton sommelier. De quoi as-tu envie aujourd'hui ?",
    picks: {
      heading: "BACCHI RECOMMANDE",
      inSelection: "Dans la sélection Bacchi",
      view: "Voir",
      buy: "Acheter",
      kinds: { wine: "Vin", restaurant: "Restaurant", cave: "Cave" },
    },
  },
  about: {
    heading: "LE MONDE DU VIN",
    intro:
      "Le vin est peut-être le produit le plus fascinant, mais aussi le plus déroutant qui soit. Des milliers de cépages, des centaines de régions, et tout autant d'avis. Bacchi pense qu'il n'est pas nécessaire d'être expert pour apprécier le vin, mais un peu de contexte aide toujours. Voici une courte introduction aux grandes régions viticoles du monde.",
    regions: [
      {
        name: "France",
        description:
          "Le berceau des cépages classiques et de la notion de « terroir ». De l'élégance de la Bourgogne à la puissance des assemblages bordelais, la France reste la référence à laquelle le reste du monde se compare.",
      },
      {
        name: "Italie",
        description:
          "Avec vingt régions et des milliers de cépages autochtones, l'Italie est un monde à elle seule. Pense aux Barolo puissants du Piémont, aux Pinot Grigio frais du nord, et à tout ce qu'il y a entre les deux.",
      },
      {
        name: "Espagne",
        description:
          "L'Espagne combine des traditions séculaires avec une culture du vin étonnamment moderne. La Rioja et la Ribera del Duero sont connues pour leurs rouges mûrs élevés en fût, tandis que la côte offre des blancs frais.",
      },
      {
        name: "Portugal",
        description:
          "Bien plus que le porto : le Portugal possède des cépages autochtones uniques et l'un des meilleurs rapports qualité-prix d'Europe. La vallée du Douro et la région du Vinho Verde valent le détour.",
      },
      {
        name: "Allemagne",
        description:
          "L'Allemagne est le berceau du meilleur Riesling au monde. De sec et tendu à subtilement doux, avec une acidité qu'on ne trouve nulle part ailleurs.",
      },
      {
        name: "Le Nouveau Monde",
        description:
          "Du Malbec argentin et du Cabernet chilien au Chenin Blanc sud-africain et à la Syrah australienne : le Nouveau Monde, c'est le fruit mûr, les styles ensoleillés et l'innovation.",
      },
    ],
  },
  restaurantsPage: {
    heading: "RESTAURANTS",
    intro:
      "Une première sélection d'adresses à Amsterdam où la carte des vins est prise aussi au sérieux que l'assiette. Pour le public hipster/chic : on mange bien, mais le vin est la vedette.",
    listings: [
      {
        name: "Café Parlotte",
        slug: "cafe-parlotte",
        category: "Bistrot & vin nature",
        tagline: "Petit, chaleureux, avec une carte des vins aussi intéressante que le menu.",
        photoUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8817584, 52.3782562],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Vita e Lente",
        category: "Vin nature",
        tagline: "Un des endroits d'Amsterdam où le vin nature n'est pas une tendance, mais un mode de vie.",
        photoUrl: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8926, 52.3547],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Alba",
        category: "Italien, Piémont",
        tagline: "Nommé d'après la ville de la truffe et du Barolo, et ça se sent dans la carte.",
        photoUrl: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.9119049, 52.3560516],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Rijsel",
        category: "Bistrot français",
        tagline: "Une cuisine de bistrot français généreuse, avec une carte des vins à la hauteur.",
        photoUrl: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.9128486, 52.3515956],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Wilde Zwijnen",
        category: "Gibier & vin",
        tagline: "Des plats de saison généreux, avec des conseils d'accords vraiment utiles.",
        photoUrl: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.9403914, 52.3635789],
      
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Bar Fisk",
        category: "Poisson & vin nature",
        tagline: "Poisson frais, une carte courte, et exactement la bonne bouteille à côté.",
        photoUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8781, 52.3745],
        country: "Netherlands",
        city: "Amsterdam",
      },
    ],
    europeLabel: "Europe",
    backLabel: "Retour",
  },
  cavesPage: {
    heading: "CAVES",
    intro:
      "Des caves et cavistes indépendants à Amsterdam où la qualité et l'histoire comptent plus que le volume. Bacchi t'aidera bientôt aussi à choisir la bonne bouteille ici.",
    listings: [
      {
        name: "Chabrol Wines",
        slug: "chabrol-wines",
        websiteUrl: "https://chabrolwines.com/",
        category: "Caviste indépendant",
        tagline: "L'une des caves les plus complètes d'Amsterdam, avec de nombreux petits producteurs originaux.",
        photoUrl: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8737, 52.3639],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "The Wine Spot",
        websiteUrl: "https://thewinespot.nl/",
        slug: "the-wine-spot",
        category: "Cave à vin",
        tagline: "Des conseils personnalisés et une carte qui va au-delà des cépages habituels.",
        photoUrl: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8852, 52.368],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Wijnkoperij De Gouden Ton",
        slug: "de-gouden-ton",
        category: "Caviste traditionnel",
        tagline: "Une maison établie avec une sélection solide et classique.",
        photoUrl: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.891, 52.373],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "La Cave",
        slug: "la-cave",
        category: "Cave à vin",
        tagline: "Un large choix et un endroit agréable pour simplement flâner.",
        photoUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.8783, 52.36],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Henri Bloem",
        slug: "henri-bloem",
        websiteUrl: "https://henribloem.nl/amsterdam/",
        category: "Caviste indépendant",
        tagline: "Un caviste néerlandais réputé, connu pour sa sélection pointue et singulière.",
        photoUrl: "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.883, 52.355],
        country: "Netherlands",
        city: "Amsterdam",
      },
      {
        name: "Wijnhuis",
        slug: "wijnhuis",
        websiteUrl: "https://www.wijnhuis.amsterdam/",
        category: "Cave à vin",
        tagline: "Petit et personnel, avec une carte qui donne envie de déguster.",
        photoUrl: "https://images.unsplash.com/photo-1470158499416-75be9aa0c4db?auto=format&fit=crop&w=800&q=80",
        coordinates: [4.895, 52.365],
        country: "Netherlands",
        city: "Amsterdam",
      },
    ],
    listViewLabel: "Liste",
    mapViewLabel: "Carte",
    detailLabel: "Voir la sélection",
  },
  winesPage: {
    heading: "VINS",
    intro:
      "Parcours toi-même une sélection de vins français, par carte ou par couleur, et achète directement chez un caviste de confiance. On commence par la France, d'autres pays suivront.",
    listViewLabel: "Liste",
    mapViewLabel: "Carte",
    buyLabel: "Voir chez",
    allLabel: "Tout",
    colorLabels: { red: "Rouge", white: "Blanc", rose: "Rosé", sparkling: "Effervescent" },
    verificationNote:
      "Cette sélection est basée sur la connaissance de vins français populaires et n'a pas encore été vérifiée en direct auprès du caviste. Vérifie les prix et la disponibilité avant d'acheter.",
    filterChat: {
      heading: "Demander à Bacchi : quel vin cherches-tu ?",
      placeholder: "Ex. un blanc frais pour accompagner du poisson...",
      send: "Envoyer",
      resetLabel: "Recommencer",
      noMatchesNote: "Bacchi n'a trouvé aucun vin correspondant exactement. Essaie de décrire un peu différemment.",
    },
  },
  caveDetailPage: {
    backLabel: "Retour aux Caves",
    assortmentLabel: "Voir leur sélection",
    mapsLabel: "Voir sur Google Maps",
    locationLabel: "Où les trouver",
    websiteLabel: "Visiter le site",
    priceLabel: "Prix",
    buyLabel: "Voir chez The Wine Spot",
    ratingLabels: {
      valueForMoney: "Rapport qualité/prix",
      typicity: "Typicité",
      bacchiScore: "Score Bacchi",
    },
    comingSoonNote: "La sélection de vins de ce caviste arrive bientôt.",
    verificationNote:
      "Cette sélection et ses scores sont basés sur une connaissance générale de ces bouteilles, non vérifiés en direct chez le caviste. Vérifie le prix et le stock avant d'acheter.",
    showMapLabel: "Voir sur la carte",
    hideMapLabel: "Masquer la carte",
    askBacchiLabel: "Demander à Bacchi",
    continueInChatLabel: "Continuer avec Bacchi",
  },
  restaurantDetailPage: {
    backLabel: "Retour aux Restaurants",
    websiteLabel: "Visiter le site",
    priceLabel: "Prix",
    comingSoonNote: "La carte des vins de ce restaurant arrive bientôt.",
    verificationNote:
      "Cette sélection est un extrait de la carte des vins telle que publiée par le restaurant. Les cartes changent régulièrement, vérifie la disponibilité et le prix sur place.",
    showMapLabel: "Voir sur la carte",
    hideMapLabel: "Masquer la carte",
    askBacchiLabel: "Demander à Bacchi",
    continueInChatLabel: "Continuer avec Bacchi",
  },
};
