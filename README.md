# A Little Dream in Japan

An immersive nine-chapter React + Vite travel-film experience, built from the supplied master brief.

## Run locally

Requires Node.js 20+ and an internet connection for the first dependency install.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production bundle:

```bash
npm run build
npm run preview
```

## Experience controls

- Use **CHAPTERS** to jump between all nine scenes.
- Use the left-side chapter markers or the previous/continue controls to move through the story.
- Use the airport interaction to reveal the personalized boarding pass.
- Explore Tokyo's four scene variations and nine interactive discoveries in Little Magic: the vending machine, hidden letter, sakura tree, fortune, changing memory wall, Kyoto dream, Japan keepsake corner, matcha tea moment, and summer festival.
- Use the sound control to enable/disable a subtle generated ambient tone and adjust its level. Audio begins only after a click.
- Left/right arrow keys navigate chapters when no modal or chapter menu is open; Escape closes overlays.

## Implementation notes

- The project uses React, Vite, Lucide icons, custom CSS animation, and locally bundled original generated landscape images.
- There are no maps, map SDKs, map API keys, paid APIs, or external audio assets.
- The sound control uses a soft Web Audio ambient drone, not a licensed music recording or a claim of professional soundtrack production.
- Google Fonts are loaded remotely as a progressive enhancement; system serif/sans fallbacks remain available offline.
- The visual environments are layered CSS scenes using original local landscape artwork; the aircraft, airport, Tokyo variations, and some environment details are stylized compositions rather than fully modeled 3D environments.
- Accessibility includes keyboard navigation, visible focus styles, responsive layouts, and reduced-motion handling.

