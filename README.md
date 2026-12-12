# CoffeeMasiha

A future neighbourhood café by Mohnish: water-based coffee, an open brewing counter, and a homely place to work, meet, or simply spend time. No venue or opening date has been announced.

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

- Warm parchment, espresso, and copper visual identity with original sculptural coffee studies and supplied process photography.
- A welcoming café story: watch the making, spend time with your people, or find a corner of your own. Email enquiries only; no bookings, payments, or fabricated availability.
- Interactive filter-brew ratio study, three sensory observation prompts, and a downloadable plain-text notebook. Notes stay in component memory until reload or navigation; no database or analytics collection.
- Warm, iced, and fruit-and-fizz selections lead to existing brewing guides or clearly labelled future flavour concepts. A closed, searchable library retains all sixteen preparations. Native brewing dialogs retain step tracking and pauseable timers.
- Optional reference drawers hold three home tasting studies, the brew notebook, and independent bean recommendations.
- The coffee finder and independent bean library offer further starting points.
- Independent bean and roaster library with search and filters. The review date is shown; purchases happen with the roaster. No prices are displayed.
- Lenis wheel and anchor scrolling, a continuous bean → brew → discovery sequence, a traveling copper thread, a gentle table pull-back, a sticky section-aware header, and staggered card reveals. Native touch scrolling and reduced-motion preferences are respected; deep links open collapsed reference drawers.

## Source

- `src/components/CoffeeJourney.tsx`, `src/journey.css`: bean-mark identity and three layered coffee studies, controlled by scroll or chapter buttons.
- `src/components/StudyHome.tsx`: connected coffee → open counter and everyday company → optional learning → imagined table → contact flow.
- `src/components/StoryThread.tsx`: decorative copper path and travelling bean, measured and driven by the shared scroll hook.
- `src/components/TableDream.tsx`, `src/connected-story.css`: restored sunlit table, bounded scroll zoom, and matching editorial layouts.
- `src/components/BrewLab.tsx`: ratio calculation, sensory prompts, and note export.
- `src/study.css`, `src/study-motion.css`: warm identity, responsive layouts, and motion details.
- `src/useScrollExperience.ts`: scroll lifecycle, anchor navigation, and dialog scroll locking.
- `src/components/MenuSection.tsx`, `TastingStudies.tsx`, `coffee-discovery.css`: coffee discovery and paired tasting studies.
- `src/components/BrewGuide.tsx`, `BrewTimer.tsx`, `CoffeeFinder.tsx`: preparation tools.
- `src/components/CoffeeShelf.tsx`, `src/data/shelf.ts`: independent roaster reference.
- `src/data/content.ts`, `src/data/finder.ts`: recipes, source links, and curated suggestions.
- `src/styles.css`, `discovery.css`, `shelf.css`: reference-library and guide styles.
- `public/dream-interior.jpg`, `dream-interior-small.webp`: restored original AI-imagined room and responsive mobile version.
- `public/study/`: compressed user-supplied process references; none depict an operating CoffeeMasiha venue.
- `public/journey/`: original AI concept studies in two optimized WebP sizes.
- `public/hero-coffee-v2.jpg`: the existing social preview image.
- `public/coffee/`: AI-generated recipe illustrations, labelled in the library.
- `docs/bean-to-cup-design.md`: current video interpretation, implementation, asset prompts, and checks.
- `docs/site-layout-and-motion.md`: earlier simplification report and measurements.
- `docs/vision-and-experience.md`: current welcoming café vision, menu direction, visitor story, and honest concept boundaries.

The inline JSON-LD hash in the Content-Security-Policy must be regenerated when its content changes. Old visual directions remain available in Git history.
