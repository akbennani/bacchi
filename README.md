# Bacchi · je persoonlijke sommelier

**Altijd de juiste wijnkeuze.** Bacchi is een AI-sommelier en wijngids: vertel wat je zoekt en krijg advies waar je echt iets aan hebt. Daarnaast een redactionele selectie van wijnen, restaurants en caves (wijnbars/-winkels) met kaarten, in het Nederlands, Engels en Frans.

![Bacchi homepage](docs/screenshots/home-desktop.png)

![Bacchi-advies als aanbevelingskaarten](docs/screenshots/chat-desktop.png)

## Wat het doet

- **Vraagbalk op de homepage**: stel direct je vraag of klik een voorbeeldvraag aan, en de chat start meteen.
- **Vraag het Bacchi** (`/chat`): een sommelier die hooguit twee vragen stelt en dan concreet adviseert.
- **Aanbevelingskaarten**: het advies verschijnt als wijn-, restaurant- en cavekaarten, gekoppeld aan de Bacchi-selectie (met prijs, "Bekijk" en "Koop").
- **Wijnen** (`/wines`): catalogus met een chat-filter die de lijst live versmalt op basis van wat je vertelt, plus een korte introductie per fles.
- **Restaurants** en **Caves**: plekken waar de wijnkaart serieus wordt genomen, op een kaart van Europa met inzoomen tot op straatniveau.
- Meertalig (NL/EN/FR) en responsive.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) met React en TypeScript
- Tailwind CSS v4, Leaflet en react-simple-maps voor de kaarten
- Claude API (`claude-opus-5-5`) via de Anthropic SDK, via een Route Handler (`src/app/api/chat/route.ts`), met structured output voor het wijnfilter
- De persoonlijkheid van Bacchi staat in `src/lib/bacchi-persona.ts`

## Lokaal draaien

```bash
npm install
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Live zetten op Vercel

1. Ga naar [vercel.com/new](https://vercel.com/new) en importeer deze repository.
2. Voeg onder *Environment Variables* `ANTHROPIC_API_KEY` toe (maak een key aan op [platform.claude.com](https://platform.claude.com)).
3. Optioneel, voor de kaartstijl (CARTO Voyager): vraag gratis een key aan op [carto.com/basemaps/apikey](https://www.carto.com/basemaps/apikey/) en voeg die toe als `NEXT_PUBLIC_CARTO_KEY` (type *Config*, want Vercel staat `NEXT_PUBLIC_`-waarden niet toe als *Secret*; beperk de key in het CARTO-dashboard tot je eigen domein). Daarna opnieuw deployen, want de waarde wordt tijdens de build in de site gezet. Zonder key toont de straatkaart OpenStreetMap.
4. Klik op *Deploy*. Je krijgt een publieke link, bijvoorbeeld `bacchi.vercel.app`, die je kunt delen.

Tip: stel in de Claude Console een maandelijkse uitgavenlimiet in, zodat een gedeelde demo-link geen verrassingen oplevert.
