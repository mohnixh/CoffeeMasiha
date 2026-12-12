# CoffeeMasiha — layout and motion report

9 December 2026 · historical layout report

The opening and photographic story were superseded on 12 December by the continuous bean-to-cup sequence. See [the current design report](bean-to-cup-design.md). The simplification principles and measurements below describe the earlier delivery.

## Diagnosis

The new concept is right; its presentation asks too much of a first-time visitor. Philosophy, coffee spotlights, the full collection, tasting comparisons, the brew notebook, experiences, spatial philosophy, and references all compete for attention. Repeated explanations make a concept website feel like a manual. Earlier versions had a stronger visual rhythm, but spectacle sometimes made images too large and scrolling feel laborious.

## Core idea to keep

A conceptual coffee brewery devoted to black coffee, its origins, the craft and science of preparation, and shared sensory discovery. Coffee is the material; understanding and participation are the experience. Show expertise through equipment, measurements, and thoughtful choices. Invite curiosity without requiring expertise or implying exclusivity by class. Retain the warm parchment, espresso, and copper identity. Do not use the rejected word in public copy.

## Page layout

| Order | Visitor question | Visible content | Action / deeper layer |
| --- | --- | --- | --- |
| 1. Opening | What is CoffeeMasiha? | One headline, one short introduction, brewing photograph | Discover the idea |
| 2. Origin → Brew → Taste | What makes it different? | Three photographic chapters, one sentence each; scientific annotations | Scroll through the process or skip to the coffees |
| 3. Choose a cup | What can I make? | Pour-over, espresso, cold brew; short descriptions | Open a recipe, or expand the searchable 16-method library |
| 4. At the table | How can I take part? | Three proposed experience selectors; one concise description at a time | Enquire by email; clearly marked in development |
| 5. Continue exploring + invitation | What next? | Three closed reference drawers and a short contact invitation | Tasting comparisons, notebook/calculator, independent bean library |

Navigation: Idea, Coffees, Experiences. Target around 400–550 visible words on desktop, including navigation and captions. No long manifesto, duplicate coffee spotlight, or separate spatial essay on the main reading path. Retain the rich tools behind explicit choices. Native disclosure controls keep the library accessible without JavaScript. Recipe dialogs retain steps, timers, keyboard focus, and roaster links.

## Motion direction

Use the existing pinned Lenis version and its single manual animation clock. Lenis supplies smooth scrolling; scroll-position calculations drive the visible scene. Do not add a second scroll engine or arbitrary automatic slideshow.

- Hero: restored bean-mark identity and a dark, full-screen coffee photograph. Masked serif headline entrance; a short scroll sequence recedes and gently rotates the photograph to reveal moving copper lettering. The new concept remains in concise supporting copy.
- Main story: one bounded sticky scene on roomy desktops. As visitors scroll, three photographs crossfade and move, their short captions advance, and a progress rule fills. Movement reverses naturally when scrolling back. No forced snapping or blocked wheel events. A skip link bypasses the scene.
- Small/short screens and reduced motion: three readable chapters in normal document flow. Mobile retains short entrance reveals when motion is permitted.
- Coffee cards: staggered entrance only when they reach the viewport; opening the full library registers the newly visible content.
- Other sections: quiet reveal transitions. Avoid simultaneous animation on a parent and its interactive dialog.
- Keyboard, anchors, closed disclosures, and dialog opening must work independently of the story state. Reduced motion exposes complete content immediately; no-JavaScript rendering preserves the entire story.

Implementation reference: [Lenis documentation](https://github.com/darkroomengineering/lenis#setup), checked 9 December 2026. Its custom RAF setup is used; no dependency upgrade is required for this work.

## Image and copy rules

Reuse the earlier dark coffee concept image and supplied process photographs. The images already express tools, participation, and craft; more generated assets would add weight rather than clarity. Keep compact provenance/illustration captions. Avoid fabricated venue, dates, prices, or booking claims. Enquiries remain email conversations. Brand and operational research stays in the internal vision document.

## Execution and acceptance

1. Replace the long reading path with the five-part layout.
2. Build the scroll-linked three-chapter story and responsive fallback.
3. Place existing detailed learning tools behind disclosures; retain recipe and bean navigation.
4. Remove superseded spotlight/pillar markup and styles where replaced.
5. Build and lint; verify rendered links and copy. Inspect desktop, mobile, reduced-motion, and no-JavaScript layouts. Test story progression/reversal, coffee filtering, recipe dialogs, notebook access, and bean links.
6. Publish to main, verify production, and record measured outcomes below.

## Delivery evidence — initial simplification

- Default rendered reading path at 1440 × 1000: **1,430 → 406 words**, approximately **72% less reading**. Count uses the page root’s rendered inner text with drawers closed; it includes all three story captions, navigation, and labels.
- Desktop document height: **11,233 → 6,364 pixels**, approximately **43% shorter**, including the new scroll scene.
- Default collection: six detailed cards plus a duplicate spotlight replaced with three concise coffee cards. All sixteen methods remain in the optional library.
- Removed the separate philosophy pillars, duplicate coffee spotlight, and spatial essay. Removed the superseded diagram component and replaced the old layout/motion stylesheet sections.
- Client build: approximately 291 KB JavaScript / 89 KB gzip and 62.5 KB CSS / 13.5 KB gzip; below the preceding version’s 299 KB JS and 75 KB CSS. No new animation dependencies or image downloads.
- Build, TypeScript, lint, and whitespace checks passed. Rendered anchors and IDs checked; no missing section targets or duplicate IDs.
- Desktop scene checked at beginning, both transitions, middle, and end, then reversed. The stage stays beneath the sticky header; photographs crossfade while captions fade separately to prevent overlapping headings.
- Recipe opens with focus inside its native dialog and page scroll locked. The bean-library handoff closes the dialog, opens its drawer, and focuses the destination.
- Full-library filtering verified: six iced preparations. Tasting → notebook opens the correct drawer and focuses the notebook; the starting water calculation remains 288 g.
- Mobile layouts checked at 390 px and 320 px with no horizontal overflow. Small screens show the complete chapters in ordinary flow, with entrance motion when permitted.
- Reduced motion disables Lenis and the sticky sequence, reveals all pending content, and restores all chapter text. With JavaScript disabled, the prerendered three-chapter story remains visible.
- Real wheel input verified Lenis interpolation across 75 scroll samples and advanced the visible story, with no captured runtime errors.
- Release gate: verify the deployed asset hash, story activation, closed library, and runtime/CSP health on production. The delivery message records that final result.
- No venue, price, availability, or purchasing capability has been invented.

## Opening refinement

The founder preferred the earlier navbar, palette, and opening movement. Restored the original coffee-bean mark with an inline byline, the espresso-and-copper first screen, and the original coffee photograph. The headline is now “A slower cup. A closer look.” The supporting sentence retains science, craft, and sensory exploration.

The photo recedes and rotates as copper lettering moves behind it, driven by the same Lenis clock as the following story. The opening adds only a short 55vh scroll interval on sufficiently tall screens. Short screens and reduced motion use a readable static photograph. Hidden introductory controls are removed from keyboard navigation during the receding phase and restored on reverse scroll. The fixed navbar changes to parchment after the opening so the rest of the page remains readable.

The five-part page, optional detailed tools, and Origin → Brew → Taste story remain. The previous split-hero component styles and its unused image exports were removed. The measurements above document the initial simplification, before this visual refinement.
