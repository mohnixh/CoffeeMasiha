# CoffeeMasiha

A conceptual coffee brewery and learning space by Mohnish. The website explores black coffee through provenance, science, craftsmanship, and sensory participation. No venue, sessions, or opening date have been announced.

## Development

Use Node.js 22.13 or newer in the 22.x release line.

```bash
npm install
npm run dev
npm run build
npm run lint
```

`npm run build` type-checks, builds the client, and prerenders the homepage. React hydrates the HTML for interactive tools. Use Vite development or preview rather than opening `index.html` as a local file. Production uses Vercel; settings and security headers are in `vercel.json`.

## Experience

- Warm parchment, espresso, and copper visual identity with supplied process photography and the restored dark coffee opening.
- Three proposed experience formats with learning outcomes and email enquiries. No bookings, payments, or fabricated availability.
- Interactive filter-brew ratio study, three sensory observation prompts, and a downloadable plain-text notebook. Notes stay in component memory until reload or navigation; no database or analytics collection.
- Three starting coffees lead to a closed, searchable library of all sixteen preparations. Native brewing dialogs retain step tracking and pauseable timers.
- Optional reference drawers hold three home tasting studies, the brew notebook, and independent bean recommendations.
- The coffee finder and independent bean library offer further starting points.
- Independent bean and roaster library with search and filters. Reference prices retain their explicit review date; purchases happen with the roaster.
- Lenis wheel and anchor scrolling, a three-chapter scroll-linked story, a sticky section-aware header, and staggered card reveals. Native touch scrolling and reduced-motion preferences are respected; deep links open collapsed reference drawers.

## Source

- `src/components/Opening.tsx`, `src/opening.css`: original bean-mark identity, dark coffee hero, and scroll-linked receding photograph.
- `src/components/StudyHome.tsx`: concise introduction, experiences, optional reference drawers, and contact.
- `src/components/BrewLab.tsx`: ratio calculation, sensory prompts, and note export.
- `src/study.css`, `src/study-motion.css`: warm identity, responsive layouts, and motion details.
- `src/components/CoffeeStory.tsx`: Origin → Brew → Taste photographic chapters, with a readable static fallback.
- `src/useScrollExperience.ts`: scroll lifecycle, anchor navigation, and dialog scroll locking.
- `src/components/MenuSection.tsx`, `TastingStudies.tsx`, `coffee-discovery.css`: coffee discovery and paired tasting studies.
- `src/components/BrewGuide.tsx`, `BrewTimer.tsx`, `CoffeeFinder.tsx`: preparation tools.
- `src/components/CoffeeShelf.tsx`, `src/data/shelf.ts`: independent roaster reference.
- `src/data/content.ts`, `src/data/finder.ts`: recipes, source links, and curated suggestions.
- `src/styles.css`, `discovery.css`, `shelf.css`: reference-library and guide styles.
- `public/study/`: compressed user-supplied process references; none depict an operating CoffeeMasiha venue.
- `public/hero-coffee-v2*.jpg`: restored AI-created coffee hero in two responsive sizes.
- `public/coffee/`: AI-generated recipe illustrations, labelled in the library.
- `docs/site-layout-and-motion.md`: layout report, motion plan, and delivery checks.
- `docs/vision-and-experience.md`: research, audience, proposed formats, pricing method, and pilot plan.

The inline JSON-LD hash in the Content-Security-Policy must be regenerated when its content changes. Old visual directions remain available in Git history.
