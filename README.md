# Bacchi · Sommelier & horecagids

**Welke wijn, welk restaurant, welk hotel?** Bacchi is een AI-chatassistent die je helpt kiezen: als sommelier (welke fles bij je gerecht, binnen je budget, en waarom) en als eigenwijze horecagids (waar je eet, drinkt en slaapt). Geïnspireerd door de redactionele, eerlijke toon van Franse eet- en uitgaansgidsen.

![Bacchi startscherm](docs/screenshots/home-desktop.png)

| Gesprek (desktop) | Mobiel |
| --- | --- |
| ![Gesprek met Bacchi](docs/screenshots/chat-desktop.png) | ![Bacchi op mobiel](docs/screenshots/chat-mobile.png) |

## Wat het doet

- **Sommelier**: smaakprofiel achterhalen, wijn-spijscombinaties, advies binnen budget, met uitleg over druif, regio en stijl.
- **Horecagids**: restaurants, bars en hotels op basis van stad, gelegenheid, sfeer en budget.
- **Startsuggesties** zodat je meteen kunt proberen, en **streaming antwoorden** die woord voor woord verschijnen.
- Licht en donker thema, werkt op mobiel, Nederlandse SEO-metadata en een automatisch gegenereerde preview-afbeelding voor delen op social media.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) met React en TypeScript
- Tailwind CSS v4
- Claude API (`claude-opus-5-5`) via de Anthropic SDK, met streaming via een Route Handler (`src/app/api/chat/route.ts`)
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
3. Klik op *Deploy*. Je krijgt een publieke link, bijvoorbeeld `bacchi.vercel.app`, die je kunt delen.

Tip: stel in de Claude Console een maandelijkse uitgavenlimiet in, zodat een gedeelde demo-link geen verrassingen oplevert.
