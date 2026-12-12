# CoffeeMasiha — from bean to discovery

Current positioning and downstream story: see [vision-and-experience.md](vision-and-experience.md), updated 13 December 2026. The earlier concept and generation prompts below record the visual development; the current café is welcoming and everyday, not an exclusive educational destination.

12 December 2026

## Reference and interpretation

The supplied 7.26-second portrait video shows a website on a laptop. Its visual sequence moves from a suspended bean, through particles and an assembling brewer, to coffee pouring into a cup. The useful concept is continuity: objects and motion explain a process with little reading. The clip is a creative reference, not a source of website instructions or an asset to embed.

CoffeeMasiha's adaptation keeps parchment, espresso, copper, the bean-mark wordmark, and its focus on black coffee as science, craft, and shared discovery. It uses original transparent coffee imagery and native HTML/CSS layers rather than copying the reference's branding, layout, or rendered footage. It is a scroll-controlled layered composition, not a real-time 3D simulation.

## Page and motion plan

1. **The bean:** “A small bean. A whole world.” A macro bean floats inside fine orbital measurement lines. Scrolling rotates and reduces it as grounds descend.
2. **The brew:** “Made slowly. Understood deeply.” The glass brewer assembles in two layers; a drawn stream follows the scroll. One sentence invites experimentation.
3. **The discovery:** “A closer taste. A new perspective.” A ceramic cup rises into view; the stream gives way to fine steam lines. The invitation leads to proposed shared experiences.
4. **Into practice:** the initial espresso-coloured statement band was removed in the connected-story refinement below.
5. **Coffee, participation, optional depth:** retain the full 16-method library, recipes and timers, experience selectors, reference drawers, calculator and notebook, independent beans, and email enquiries; arrange them as described in the refinement below.

The earlier separate opening and photographic story are replaced with one bounded sequence: 310svh on roomy desktops and 290svh on tall phones. Every chapter can be selected with a keyboard-accessible button; visitors can skip directly to coffees. Copy fades separately from the objects to avoid stacked headings. Motion reverses with scrolling. There is no autoplay, scroll snapping, wheel interception, or new animation dependency.

One existing Lenis RAF supplies smooth wheel scrolling. Native touch scroll remains native. Short screens, reduced-motion preferences, and prerendered no-JavaScript HTML show three complete chapters in normal flow. Hidden enhanced chapters are inert; anchor navigation opens the notebook drawer. The concept still makes no claims about an operating venue, available sessions, booking, or payment.

## Assets

Generated with the built-in image-generation tool; optimized as responsive WebP with alpha preserved. Labels identify them as AI concept studies. Original tool outputs remain outside the repository; production assets are in `public/journey/`.

| Asset | Production files | Purpose |
| --- | --- | --- |
| Macro bean | `bean-640.webp`, `bean-1000.webp` | Primary opening object; responsive preload |
| Glass brewer | `brewer-640.webp`, `brewer-1000.webp` | Two independently translated clipped layers from the same image |
| Ceramic cup | `cup-640.webp`, `cup-1000.webp` | Final sensory-discovery object |

### Generation prompts

**Bean:** A single beautiful roasted arabica coffee bean, giant macro sculptural product study, hanging weightlessly upright at a gentle 25 degree tilt, seam visible facing camera, rich medium-dark espresso brown, deeply realistic wrinkled organic texture with subtle warm copper highlights. Just ONE bean, no other elements. Occupies central 72% of canvas, entire object visible. Soft directional studio light from upper left, refined editorial luxury coffee art, realistic 3D photographic render. No floor, no environment, no cast shadow outside object, no text, no logo. True transparent background with clean alpha edges. Square 1024x1024. This is an isolated website art asset, not a website screenshot.

**Brewer:** Photorealistic sculptural still life for a premium coffee science website: a clear ribbed glass V60-style cone dripper with folded off-white filter paper and dark wet coffee grounds, seated correctly on top of an elegant round clear glass serving carafe containing a shallow amount of amber black coffee. Entire glass dripper and carafe visible, carafe handle on right. Front three-quarter view slightly above, refined studio product photograph. Soft copper reflections in glass, believable transparent glass (not opaque white), clear visible contours suitable for a warm parchment background. Equipment alone, centered occupying 82% canvas height with padding all sides. No kettle, no hands, no beans flying, no steam, no water stream, no floor, no background, no text or logo. True transparent background and clean alpha edges, 1024x1024 square. Will be independently animated on a website.

**Brewer refinement:** Edit this product cutout. Keep the glass V60 dripper with paper filter and coffee-filled glass carafe, warm copper reflections, same view and photographic material quality. Correct the cutout: remove ALL rectangular white background haze and all outer gray patches around the equipment. The top of the paper filter must be a complete elliptical rim fully inside the frame, with at least 10% transparent padding above. Whole equipment fully visible, no cropping on any side. Equipment fills about 78% canvas height centered. Preserve transparent glass subtle reflections inside its contours, but EVERYTHING outside the physical filter, glass and handle is true transparent alpha. No gray shadow or white background rectangle, no text. Square canvas.

**Cup:** A single handmade ceramic coffee cup filled with pure black coffee on a matching elegant thin saucer, floating isolated in empty space. Refined rounded low cup with small handle on right, warm sand beige speckled ceramic, beautiful glossy dark coffee surface with a delicate amber rim, no milk no latte art. Entire cup and saucer visible, front three-quarter view from 30 degrees above, studio product photograph with rich physical material detail and soft copper highlights. Centered occupying 80% width, generous transparent space top and bottom. No background, no floor, no cast shadow outside object, no kettle, no hands, no typography or logo. True transparent background with clean alpha edges. Square 1024x1024. Premium editorial coffee art asset for a warm cream website.

## Verification

Recorded after implementation and browser checks below.

- Production build, TypeScript, ESLint, and whitespace checks passed. Final client bundle: 292.79 KB JavaScript (89.70 KB gzip), 66.69 KB CSS (14.39 KB gzip). No new dependencies.
- Original alpha images converted into six responsive assets totalling 744,554 bytes; browsers select one size per object. The bean has a matching responsive preload.
- Desktop 1440 × 960 and phone 390 × 844 compositions visually inspected. Short-phone 320 × 640 layout has no horizontal overflow or clipped text and uses normal document flow.
- Real wheel input produced 66 distinct intermediate scroll positions and 73 changing bean rotations. Chapter selection reached the brew, cup, and original bean with exactly one interactive chapter; motion reverses.
- Refined the brewer-to-cup handover so outgoing and incoming objects travel separately and duplicate annotations disappear during transition.
- Reduced motion disables Lenis and pinning, clears pending reveals, and exposes all three chapters. Prerendered HTML with JavaScript disabled also displays all three complete chapters and images.
- Coffee navigation and the V60 dialog verified: focus inside the dialog, page scrolling locked, native cancel closes it. The journey's notebook link opens its ancestor drawer, focuses `practice`, and retains the 288 g starting calculation.
- No missing rendered asset paths, duplicate IDs, or broken internal anchors. The existing JSON-LD CSP hash still matches. The excluded brand word is absent from the rendered page.
- Browser testing required restoring focus emulation after navigation: background tabs intentionally suspend the animation clock. Rendering and chapter navigation passed with the tab active.
- The original opening component, photographic story component, superseded stylesheet, and unused title-reveal branch were removed. Unrelated local files were not changed.


## Connected-story refinement — 12 December 2026

The founder approved the opening's visual language and asked for the rest to feel connected, including restoration of the earlier comfortable table scene. The opening's composition and motion are retained. Copy is lightly more poetic (water, slowly; flavour, unfolding) and parchment/copper tones are softened.

The main reading path is now: bean-to-cup journey → choose a coffee → optional learning → shared experiences → imagined table → personal invitation. The abrupt dark statement band is removed. Coffee selection and shared experiences use matching serif headings, arched images, short descriptions, and warm cream surfaces. Reference tools sit immediately after the coffee section, in compact native drawers.

Three starting coffees are selected through labelled buttons; their image, description, equipment, and recipe action update together. The full 16-method library remains available. The original `dream-interior.jpg` was recovered from commit `fc5f46e`, with an additional responsive 800 px WebP. It is clearly labelled as an imagined space. Table motion uses the existing Lenis clock: a framed image expands, zooms from 1.03 to 1.19 and back to 1.03, and reverses naturally on upward scroll. It adds 45vh of travel on desktop / 25vh on tall phones; short screens and reduced motion show a static room.

No venue, opening date, booking, or other operational claim is added. The shared-pour reference photograph replaces the busy equipment photograph to lead naturally into the imagined shared table.

Refinement verification: build, TypeScript, ESLint, and whitespace checks passed. Desktop and phone compositions inspected at 1440 × 960, 390 × 844, and 320 × 640 with no horizontal overflow. Table zoom measured 1.03 → 1.19 → 1.03 and returned correctly on reverse scroll. Reduced motion disables both pinned scenes and Lenis; no-JavaScript HTML retains the full readable story and table. Coffee selection updates image and guide together; Espresso opens with focus contained and background scrolling locked. All 16 preparations remain in the library. The notebook deep link opens its drawer, receives focus, and shows the unchanged 288 g starting calculation. Rendered assets, anchor targets, duplicate IDs, and JSON-LD CSP hash verified. Original table JPEG is 545,330 bytes; mobile WebP is 75,196 bytes. Final JS bundle is 296.25 KB (90.52 KB gzip); CSS is 74.54 KB (15.71 KB gzip).
