# Brief: big motion for the home page (`site/home/`)

16 December 2026. Bettina's words: "the homepage is nice but it needs big animations like the original page".
For `site/home/` this brief replaces two earlier rules: "Motion is optional and small" and "No video, no carousel"
(`mockups/BRIEF.md`). Everything else in `briefs/home-page.md` still holds.

## 1. What the original page does (seen on 16 December 2026 at borgosanto.com/en/index)

- **A film fills the first screen.** It is a muted autoplay loop: 59.7 s, 1920×1080, 43.2 MB. The poster frame is black and the header sits over the film. There is no sentence on the first screen. Research 01 §4.1 has the details.
- **Eight full-screen panels follow** (fullPage.js v2). Each scroll step snaps to the next photograph.
  - Title, subtitle, blurb and button sit over the photograph.
  - They slide in with class `slide-from-left`: transform transitions of 0.3 s, delayed 0.3, 0.4 and 0.5 s.
- **Inner pages** use Swiper sliders.

## 2. Goal

The same scale of motion: a first screen that moves, and full-screen photographs that arrive as you scroll. It is
built from photographs, and it keeps what the concept fixed:
- a sentence and the reservation entry on the first screen;
- text on paper, never on a photograph;
- a light first load;
- no scroll-jacking;
- a page that stands still for anyone who asks for reduced motion.

Big means large and slow, like a film. It never means bouncy or busy.

## 3. Motion inventory, in priority order

Shared values:
- `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` for entrances;
- `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)` for crossfades.

Each entrance runs once, when about 15 % of the element is visible.

### 3.1 Opening film

The hero print becomes a film of five photographs from Borgo Santo's current site.

**Frames**
- The current hero comes first. It stays the LCP image, with `fetchpriority="high"`.
- Pick the other four from research 01 §4.3. Use 1920×1080 originals only, landscape, varied: the place, the village, people, the pool or the table.
- At most one of them may also appear elsewhere on the page.
- Candidates: `top/1920-PiscinaDJI_0001.jpg`, `top/1920-_DSC4081-Alessandro-Coyle.jpg`, `top/1920-Chiusure_DSC5410.jpg`, `top/1920-Piscina_DSC0380.jpg`, `top/1920-_1177118-Alessandro-Coyle.jpg`.
- Look at each one before you choose it or write its caption.

**Timing**
- Each frame holds 7 s. The crossfade takes 1.8 s with `--ease-in-out`.
- Each frame zooms slowly from scale 1.00 to 1.08 over 9 s. Give each frame its own `transform-origin`, so the drift changes direction.
- The film loops.

**Caption and control**
- The caption row under the film shows the current frame's caption and credit, and fades with it.
- A Pause/Play button sits in the caption row, on paper.
- Rotation also pauses while the pointer is over the film, while focus is inside it, while the film is out of view and while the tab is hidden.
- Once the visitor presses Pause, the film stays paused for the session (`sessionStorage`).

**Loading**
- Frames 2 to 5 live in a `<template>` and are inserted after the `load` event (`requestIdleCallback`, with a timeout fallback).
- They are never inserted with reduced motion or Save-Data.
- They use the hero's `srcset` pattern from the same CDN path, with `decoding="async"`.

**Size**
- The film runs edge to edge (100vw).
- The `h1`, the sentence and the reservation line stay visible without scrolling at 1440×900 and 390×844, as today.

### 3.2 Settling into the print

As the page scrolls from 0 to 60 % of the viewport height:
- the film's frame closes from edge to edge to the mat width of `.wrap` (`clip-path: inset`);
- its image eases from scale 1.06 to 1.00.

It is scroll-linked and reversible. The film becomes a print on paper, which is the concept's image rule.

### 3.3 Opening titles

On first paint:
- the `h1` lines (`.line`) rise from below a mask (translateY 110 % to 0) in 1.1 s, 120 ms apart, starting at 150 ms;
- the sentence fades up 24 px at 450 ms;
- the reservation line follows at 600 ms and the caption at 700 ms.

All of it is done in under 1.8 s. Every link can be used throughout.

### 3.4 Full-screen panels, like the original's panels

**Which photographs**
- The pool photograph and the abbey photograph become panels.
- One more wide photograph already on the page may join them.
- No new photographs here.

**Layout**
- A panel spans the full viewport width.
- At laptop sizes and up, it is as tall as the viewport below the header. On phones it is 70svh.
- The photograph uses `object-fit: cover`. The caption and credit stay on paper below it.

**Entrance**
- The panel opens from a centred inset (`clip-path: inset(10% 8%)` to `inset(0)`) in 1.4 s with `--ease-out`.
- At the same time the image settles from scale 1.18 to 1.00 over 1.8 s.

**While it travels**
- The image drifts against the scroll by ±7 % of its height.

No scroll snapping and no hijacked scrolling.

### 3.5 Entrances

These are the original's `slide-from-left`, slower and larger.
- **Section labels** slide in 40 px from the left, 0.9 s.
- **`h2` titles** rise from a mask, by line or by word. If splitting a title would harm its wrapping or its accessible name, it rises as a block: 48 px, 1.1 s.
- **Paragraphs, lists and link rows** fade up 32 px in 0.9 s, 90 ms apart within a section.
- **Matted prints** open with a wipe from the bottom (`inset(100% 0 0 0)` to `inset(0)`) in 1.3 s. Their image settles from scale 1.20 to 1.00 in 1.8 s.

### 3.6 The three figures roll

When the row enters:
- 12, 2 and 100 roll up digit by digit like an odometer, in 1.4 s, 150 ms apart;
- the real number stays in the text for screen readers, and the rolling digits are `aria-hidden`.

### 3.7 Parallax inside prints

- Images drift inside their mats by ±6 % of the frame height, only while they are visible.
- Give them enough overscan, about scale 1.12, so no edge ever shows.

### 3.8 The twelve house names

They rise in one after another, 50 ms apart.

### 3.9 Header (optional)

- It hides on scrolling down after one viewport and returns on scrolling up.
- It never hides while the reservation chooser is open or focus is in the header.

### 3.10 In-page links

- They scroll smoothly (`scroll-behavior: smooth` under `no-preference`).
- `scroll-padding-top` clears the sticky header.

## 4. Rules

### Brand, unchanged

- Never text on a photograph. Every picture keeps its caption and credit under it, on paper.
- Colours and type stay as they are.
- No AI images and no video.
- Photographs come only from Borgo Santo's current site, hot-linked from the same CDN path as the others.

### Speed

- First load at most 1.1 × today's: about 640 KB at 1440 px and 340 KB on a phone. Today's is about 580 KB and 310 KB.
- No libraries, no new fonts and no new third-party hosts.
- One new file, `js/motion.js`: deferred, plain modern JavaScript, at most 12 KB unminified.

### Technique

- Animate only `transform`, `opacity` and `clip-path`. Layout shift stays at 0.
- Scroll-linked effects use one passive scroll listener and `requestAnimationFrame`.
  - They read the layout of active elements only, once per frame.
  - They write CSS custom properties.
  - An IntersectionObserver decides which elements are active.
- No long task over 50 ms comes from `motion.js` while scrolling.

### Progressive enhancement

- **Before first paint:** a tiny inline script in `<head>` adds the class `motion` to `<html>`, but only under `(prefers-reduced-motion: no-preference)` and when IntersectionObserver exists.
- **Hidden starting states** are scoped to `.motion`.
- **Failsafe:** if `motion.js` has not added `motion-ready` within 2.5 s, CSS reveals everything.
- **Without JavaScript,** the page looks exactly as it does today.

### Reduced motion

- The page stands still: the first photograph only, no zoom, no parallax, no reveals, no rolling figures and no smooth scrolling. The Pause button is hidden.
- A change of the setting while the page is open is honoured.

### Accessibility

- The film meets WCAG 2.2.2 through the Pause button.
- The button has a clear label in each language and a target of at least 24 × 24 px.
- Focus never lands on an invisible element: when focus enters one that has not been revealed yet, reveal it at once.
- Nothing flashes more than three times a second.

### Print

All motion is off and everything is visible.

### Languages

`index.html` (English) and `it.html` (Italian) get the same motion and markup. The Italian labels and captions are written for Italian readers, not translated.

### Copy rules for all new text

- **Banned words:** luxury, unique, authentic, breathtaking, unforgettable, exclusive, oasis, nestled, heart of Tuscany, discover, suite, apartment, and stars as a claim.
- **Banned corporate filler:** leverage, synergy, unlock, elevate, seamless, journey, holistic, empower, robust, world-class, best-in-class, cutting-edge, game-changer.
- **Punctuation:** no dashes between clauses, no exclamation marks and no ellipses.
- **Spelling:** British.
- **Captions:**
  - Say what the photograph shows, and nothing it does not.
  - The credit is "Photograph: Alessandro Coyle" or "Photograph: Borgo Santo", and "Fotografia: …" in Italian.

## 5. Brand notes (`brand.html`, English only)

- **Motion.** Add a paragraph of at most 60 words, in the first person like the rest:
  - the motion is large and slow, kept from the current site's film and panels;
  - the film settles into a print as you scroll;
  - with reduced motion set, the page stands still.
- **What stays.** Add the moving first screen, now made of photographs.
- **What changed, first row.** Use the measured first loads.
- **Imagery.** Say which pictures run edge to edge.
- **Length.** It stays about half a page: today it is 477 words in `<main>`, so at most about 550.

## 6. Files

- `site/home/index.html`, `it.html`, `brand.html`, `css/style.css`, and the new `js/motion.js`. `js/main.js` only if needed.
- `tools/shot.mjs` gets two changes; document them in its header and in the README:
  - a `--reduced-motion` flag (CDP `Emulation.setEmulatedMedia`);
  - after the scroll-through of `--full`, a wait until finite animations and transitions have finished (at most 3 s).
- A new `tests/home.test.mjs`, run by `npm test`. It checks that:
  - every image has `alt`;
  - every film frame has `alt`, a caption and a credit in both languages;
  - the copy rules hold on the three pages;
  - `motion.js` is at most 12 KB;
  - the inline `<head>` snippet is present on both home pages;
  - every hidden starting state is scoped to `.motion`.
- `briefs/home-page-notes.md` gets a short "Motion" section: choices, frames and sources, what was left out and why.
- This brief gets a final "Decisions" section.

## 7. Checks (all must pass)

1. `npm test`: all pass.
2. `tools/shot.mjs --strict --full`: no faults.
   - Sizes: desktop, laptop, tablet, mobile and small.
   - Run once normally and once with `--reduced-motion`.
   - Also `brand.html`.
3. First load within §4. Measure before and after.
4. Layout shift 0 during load and during a scroll to the bottom. No console errors.
5. **Frames.** Capture and look at the following, at 1440×900 and 390×844:
   - the opening at 0, 0.3, 0.6, 1.0 and 1.6 s;
   - the film at 3 and 9 s;
   - scroll positions at 0, 25, 50 and 100 % of the viewport height;
   - each panel entering.
6. JavaScript off, `motion.js` blocked and print preview: everything visible.
7. Reduced motion: still, with no Pause button.
8. Pause works by mouse and by keyboard, and stays paused.
9. Tabbing through the whole page never lands on an invisible element.
10. Both languages behave the same.

## 8. Decisions (after the build, 16 December 2026)

**Frames.** I looked at nine photographs from research 01 §4.3 on a contact sheet before choosing:
- 1 Crete Senesi, the hero (`_1177122`, Alessandro Coyle). It stays the LCP image with `fetchpriority="high"`.
- 2 The pool from the air (`PiscinaDJI_0001`, Borgo Santo): the place in one frame.
- 3 Two people in a lane of Chiusure, the sun behind them (`Chiusure_DSC5410`, Borgo Santo): village and people.
- 4 Two pairs of hands kneading dough (`_DSC4395`, Borgo Santo): the table. Not in the candidate list, but in §4.3.
- 5 Monte Oliveto Maggiore (`_1177118`, Alessandro Coyle). The one frame also shown elsewhere: it is the abbey panel.
- Not taken: the empty brick lane `_DSC4081` (the village print already shows a brick lane, and frame 3 adds
  people), the guests in the pool `Piscina_DSC0380` (the pool is already in the film from the air and has its own
  panel), the lounge, the Bottega and the bar table (the bar already has a print).
- Each frame has its own `object-position` and `transform-origin`, so the zoom drifts towards its subject, and the
  direction changes at every cut: the clay at the lower right, the pool house, the two faces, the hands on the left,
  the abbey on the right. I looked at all five at 320, 390, 768, 1280, 1440 and 1920 px wide, mid-hold.

**Captions** say only what the picture shows, and in the film that means what every crop of it shows: on a laptop
the film is a 4 : 1 strip. So the pool has "the houses of the village above" (its church is cut off at 1440), the dough
frame is "Dough", not "Eggs and flour" (the eggs show only on phones), and the lane has "the sun behind them" rather
than a second "low sun". "Purple flowers", not lavender; no brand name for the bag. The Italian is written, not
translated ("L’impasto. Due paia di mani lo lavorano su un tavolo di marmo."), with typographic apostrophes.

**Timing.** The 7 s hold starts after each 1.8 s dissolve, so a frame is on screen for 8.8 s, close to its 9 s zoom.
The caption fades out over 0.9 s and the next one in over 0.9 s, inside the dissolve.

**Loading.** Frames 2 to 5 enter the page one at a time: frame 2 after `load`, an idle callback (2 s timeout) and
2.5 s more; each later frame 2.5 s into the hold before it. Each is decoded before it is shown, and one that fails is
skipped. With Save-Data or reduced motion none loads. The first load grows only by HTML, CSS and `motion.js`.

**Pause.** A text button at the end of the caption row, 46 × 44 px, its label containing the visible word: "Pause the
photographs", and in Italian "Pausa" / "Riproduci" with "Metti in pausa la sequenza di fotografie". The film also
waits while the pointer is over it (not on touch), while focus is inside it, while it is out of view and while the
tab is hidden. The zoom stops at once, but a dissolve under way finishes (1.8 s at most), so a hold never freezes two
photographs and an empty caption row; and no dissolve starts during a hold. Play clears the focus pause, so a keyboard
user can play while the button has focus. The choice lasts for the visit (`sessionStorage`, key
`borgo-santo-film-paused`).

**Settling.** The film is edge to edge through container units (`100cqw` is the page without its scrollbar, so no
horizontal scroll) and closes with `clip-path` to the `.wrap` edges, `max(margin, (100cqw - page-max) / 2)`, over a
smoothstep of 0 to 60 % of the viewport height, while the photograph scales from 1.06 to 1.00.

**Titles.** The two lines of the `h1` are masked with a negative `clip-path` inset instead of `overflow: hidden`, so
ascenders, descenders and the serif *Crete* are never cut and the line spacing stays as it was.

**Panels.** At 64em and wider a panel is the screen less the header offset (`--top`): 780 px at 1440 × 900, 1180 px
at 2560 × 1300, never taller than three quarters of its width (a portrait screen); 70svh on phones. Their `sizes`
(the width the cover crop really draws: 320vw on phones), and the abbey's 1600w and 1920w sources, come from
`motion.js`, so the still page keeps its lighter images. Under motion the diptych becomes two rows: the village print
with its words beside it (two thirds wide, so it takes its `sizes` and 1600w and 1920w sources from `motion.js` too),
then the abbey panel with its words under it. The scale of an entering picture is a CSS animation that starts with
`.is-in`: a picture that has not entered is not enlarged, since an enlarged box made a lazy image below the fold load
in the first load on phones. A panel is the exception: its inset shows the picture before it opens, so once
`motion.js` runs the picture waits at 1.18 and does not jump when the panel opens (the panels are screens below the
first load, which is unchanged). In a tall, narrow panel the abbey is set at `object-position: 84% 50%`, so its tower
stays in view on phones (it sat at the right edge).

**Entrances.** One shared transition rule in `:where()`, so the per-type durations and delays win; anything shown by
focus, or by a late start, gets `.is-now`: no transition and no animation. A print or a panel waits for its picture to
be decoded, 1.5 s at most, before it opens: after a jump down the page the wipe used to open on an empty mat.

**Figures.** The rolling digits are an `aria-hidden` overlay placed from the digits' own boxes (a `Range` per digit),
each strip anchored at the bottom, so the last digit lands on the real glyph to the pixel (0 differing pixels at 1440,
768 and 390 px). The real number is hidden with `opacity`; `color: transparent` reads as a contrast fault in the tool.

**Parallax.** Prints are scaled 1.125 inside their frames (6 % each way needs 12 %); panels are 118 % tall and drift
7 % each way. The aerial view of Chiusure, which is shown whole, has no overscan and no drift. Only frames within a
quarter of a screen of the view are measured, once per frame.

**Left out.** 3.9, the header that hides on scroll: the header does not stick today, and a sticky header would change
the layout and the chooser and cost bytes for little. 3.10 therefore keeps `scroll-padding-top` at 2rem; smooth
scrolling is on under `no-preference`.

**Safety nets.** Hidden states exist only under `.motion` and inside a `no-preference` block (`tests/home.test.mjs`
checks every rule). If `motion.js` has not run within 2.5 s the style sheet shows everything; if it starts after
2.4 s it shows everything at once. The Pause button is hidden by its `hidden` attribute whenever the film is not
running, also when `motion.js` is blocked. Standing still, only the current photograph shows
(`.film-shot:not(.is-current)` is `display: none` outside motion, tested): switching reduced motion on in the middle of
the film used to leave the last photograph laid in on top, under the first caption. Switching it off again does not
replay what has already shown, the opening titles included (`.is-now`).

**Verified** (16 December 2026, headless Chrome, local server; figures after the review below). First load EN
605.6 KB at 1440 and 342.1 KB at 390 (575.7 and 312.1 before motion; limits 633.3 and 343.3); IT 591.6 and 328.1 KB
(561.7 and 298.0 before; runs differ by up to 0.5 KB). `motion.js` 11,999 bytes. Layout shift 0 during load and
during a scroll to the bottom; no console errors. A scroll through the whole page at 1280 × 720 paints as many frames
as before motion (the headless harness caps both at 30 fps), with no long task and no animation frame over 50 ms;
`motion.js` takes 0.3 to 0.4 ms a frame (sampled, its layout reads included). The dissolves and zooms run on the
compositor (layers with active opacity and transform animations), so the main thread does nothing for them. With
JavaScript off the page has the layout of the page before motion at five sizes and in both languages (same heights
and the same boxes for the first screen, the prints and the panels; the only pixels that differ are pictures still
loading and the fix under "On the way"). The `h1` at rest is pixel for pixel the still one at 1440 and 390 px; at
320 px it sits 19 to 38 px lower, as the caption row keeps the height of the longest caption. A full visit at 1440
with the film once through is about 3.1 MB (2.0 MB before): the four later frames add about 1 MB, after load and one
at a time; on a phone 2.8 MB (1.6 MB).

**Open.** On 2× screens every large photograph is already at its largest source on the CDN (1920 px wide at most)
and is still drawn 1.4 to 2.1 times enlarged, with motion or without: there is nothing larger to fetch. The first load
on a phone is 1.2 KB under its limit, and the Italian page is 10.1 % over its own (the limit is set on the English
page; the review's fixes added 0.8 KB of markup, style and script), so anything added to the first screen has to save
bytes elsewhere, for instance in the comments of `style.css` (11 KB).

**On the way.** At 64em and wider the two short paragraphs beside the prints of The land (the artichoke, the truffle
fair) sat on the same grid row, one over the other; the second now has a row of its own. `tools/shot.mjs` scrolls with
`behavior: 'instant'`, since the page now scrolls smoothly, and opens a blank page between sizes, so that no request of
one size lands in the next size's first load (one reduced-motion run had counted 813 KB at 1280 px instead of 495 KB).

**Review** (16 December 2026, an independent pass with headless Chrome; what it changed):
- Pausing, hovering or tabbing to Pause during a dissolve froze a double exposure over an empty caption row (one pause
  in five lands in a dissolve). Dissolves now run as `cut` animations that a hold does not pause, and the loop waits
  for the hold to end before it starts one: checked with the next photograph held back on the network until after
  Pause, and by pausing 0.8 s into a dissolve by button, pointer and keyboard.
- A panel's picture jumped from 1.00 to 1.18 inside the visible inset as the panel opened (frames 34 and 60 ms after
  `.is-in`): it now waits at 1.18 (`.motion.motion-ready .panel:not(.is-in) .plate-frame img`, tested).
- Panels were 800 px tall on any screen over 920 px: they now fill the screen below the header (`--screen-cap` dropped
  for them, three quarters of the width at most).
- Sources against drawn sizes, at seven screens from 320 to 1920 px, 1× and 2×: the film took 1600w for an
  edge-to-edge film at 1680 px and wider (1.27 × enlarged at 1920 × 1080; `sizes` now 100vw there, 64 KB more on such
  screens, tested); panels on 2× phones took 1280w for a 2480 px crop (now 1920w, about 380 KB more as the visitor
  scrolls; 3× phones already took it); the village print, two thirds wide under motion, took 960w for 1350 px at 1440
  and 480w for 1040 px on a tablet (now its own motion `sizes`, with 1600w and 1920w). No source is now enlarged more
  than 1.3 times where a larger one exists.
- The aerial view, meant to be shown whole, lost 11 % to the parallax overscan: it now keeps its whole frame.
