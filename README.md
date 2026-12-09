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

- Warm parchment, espresso, and copper visual identity with supplied process photography and original line illustrations.
- Three proposed experience formats with learning outcomes and email enquiries. No bookings, payments, or fabricated availability.
- Interactive filter-brew ratio study, three sensory observation prompts, and a downloadable plain-text notebook. Notes stay in component memory until reload or navigation; no database or analytics collection.
- A prominent coffee collection offers three photographic spotlights, six starting points, and all sixteen preparations with temperature, method, and equipment search. Native brewing dialogs retain step tracking and pauseable timers.
- Three home tasting studies connect pairs of recipes to observation prompts and the sensory notebook.
- The coffee finder and independent bean library offer further starting points.
- Independent bean and roaster library with search and filters. Reference prices retain their explicit review date; purchases happen with the roaster.
- Lenis wheel and anchor scrolling, a sticky section-aware header, staggered reveals, gentle desktop image parallax, and animated experience controls. Native touch scrolling and reduced-motion preferences are respected; deep links open collapsed reference drawers.

## Source

- `src/components/StudyHome.tsx`: philosophy, experiences, space, reference drawers, and contact.
- `src/components/BrewLab.tsx`: ratio calculation, sensory prompts, and note export.
- `src/study.css`, `src/study-motion.css`: warm identity, responsive layouts, and motion details.
- `src/components/StudyDiagram.tsx`: original provenance, brewing, and sensory line illustrations.
- `src/useScrollExperience.ts`: scroll lifecycle, anchor navigation, and dialog scroll locking.
- `src/components/MenuSection.tsx`, `TastingStudies.tsx`, `coffee-discovery.css`: coffee discovery and paired tasting studies.
- `src/components/BrewGuide.tsx`, `BrewTimer.tsx`, `CoffeeFinder.tsx`: preparation tools.
- `src/components/CoffeeShelf.tsx`, `src/data/shelf.ts`: independent roaster reference.
- `src/data/content.ts`, `src/data/finder.ts`: recipes, source links, and curated suggestions.
- `src/styles.css`, `discovery.css`, `shelf.css`: reference-library and guide styles.
- `public/study/`: compressed user-supplied references plus a labelled AI-created brewing-bench hero in two responsive sizes; none depict an operating CoffeeMasiha venue.
- `public/coffee/`: AI-generated recipe illustrations, labelled in the library.
- `docs/vision-and-experience.md`: research, audience, proposed formats, pricing method, and pilot plan.

The inline JSON-LD hash in the Content-Security-Policy must be regenerated when its content changes. Old visual directions remain available in Git history.
