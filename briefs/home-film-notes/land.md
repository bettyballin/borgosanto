# Notes · land (the table, the land, getting here)

## Files
- `site/home-film/_scenes/table.en.html`, `table.it.html`, `land.en.html`, `land.it.html`, `getting.en.html`, `getting.it.html`
- `site/home-film/css/scenes/table.css`, `land.css`, `getting.css`
- `site/home-film/js/scenes/table.js`, `land.js`, `getting.js`

Each fragment is the section from `index.html` or `it.html` with attributes and two kinds of new elements added: the pale words (`.tbl-ghost`, `.lnd-ghost`, `aria-hidden`) and the row numbers (`.lnd-num`, `aria-hidden`). The text of each activity row is wrapped in `span.lnd-t`. All are hidden on the still page.

## What was chosen
- **The table.** The heading is set at `--fs-statement` in word masks. The collage: the osteria over 7 columns at 3:2, moving 6 % of its height; the bar over 4 columns at 4:5, starting `clamp(14rem, 42vh, 27rem)` lower and moving 18 %. "a tavola" is in Instrument Serif Italic at 16vw (19vw from 44em, 25vw on phones), coloured `--rule`, behind both prints. It moves sideways by `(p - 0.2) × 22vw`. On phones it sits in the flow and the bar comes up over its lower half. The rows: names at `--fs-big` in word masks. Each hairline draws over 1.6 s (camera easing). The text and link rise over 1.2 to 1.6 s, starting 280 and 420 ms after the row. Rows that enter together are staggered 140 ms apart. On fine pointers, the hovered name moves 0.75rem.
- **The land.** The statement is set at `--fs-statement`. Each word goes from 0.22 to full opacity in turn while the statement's middle crosses from 30 % below the screen's middle to 12 % above it. About 2.2 words are changing at once, and the glide is the damped `--p`. The riders: 7 columns at 1:1, moving 6 %. The artichokes: 4 columns at 4:5, moving 18 %. "le crete" has a grid row of its own under the riders and moves by `(0.9 - p) × 22vw`. The seven rows: "01" to "07" at 1.5rem in `--figure`, text at `--fs-lead`, hairlines that draw, 120 ms apart, and 0.5rem of movement on hover. "Out on the land" is set at `--fs-big` in word masks. From 64em the cyclists stay in view beside the rows (sticky, top 6.5rem, 4:5).
- **Getting here.** The heading is set at `--fs-statement` in word masks. Each distance is a row: the place, a dotted leader that draws over 1.8 s, then the distance, both at `--fs-lead`. On phones the place takes its own line. The picture from above is 5 columns at its own 4:3. It opens upwards and settles from scale 1.14 over 2.6 s, then stays whole: no drift.
- **Prints.** Each print opens upwards over 1.8 s and settles from 1.18 to 1 over 2.6 s, using the `scale` property so that `.drift` keeps `transform`. Its caption fades in after 0.9 s.

## Problems found in shared code
- **`data-reveal="wipe"` never opens.** `film.css` clips the frame to `inset(100% 0 0 0)`. A frame clipped to nothing never counts as intersecting for the IntersectionObserver in `film-core.js` (threshold 0.01). My scenes therefore use `data-wipe` with their own rules, and observe the figure around the frame. Any scene that uses `data-reveal="wipe"` will show empty frames.
- **`Film.split` can break a line between an element and the text next to it.** This happens with "<i>osteria</i>," and "a&nbsp;<i>bottega</i>". `table.js` wraps such pairs in `span.nb` before it splits.
- **Inside `.voce`, `line-height: 0` collapses the masks.** I set `line-height: 0.9` on `.title .voce .w`.

## Left out
- The route sketch. It needs coordinates that I could not verify without new sources.
- Hover on the distances.

## New strings (both languages, `aria-hidden`)
"a tavola", "le crete", "01" to "07".

## For the assembler
- Link `css/scenes/{table,land,getting}.css` and `js/scenes/{table,land,getting}.js`. The scripts need `film-core.js` loaded first.
- In the preview each section is the last child of `main`, so it gets the extra bottom padding (`--section`). In the page it will not.

## Polish round
- **Robustness.** Each scene script adds `.is-set` to its section when it starts, and every hidden starting state (closed frames, faded rows, captions, undrawn hairlines and leaders) now waits for it. If a scene script fails, its scene stands as on the still page and no focusable link is invisible. The scripts already stop at once without `window.Film`.
- **Pictures never open on an empty mat.** The pictures of each scene are fetched (`loading` set to eager) when the scene is three screens away, and each frame opens only after `img.decode()` has resolved.
- **The table.** The two prints now move at clearly different speeds: the osteria 14 % of its height, the bar 56 %. "a tavola" drifts 40vw sideways, so it passes behind the bar, and rises at a speed between the two prints. The four names are set at `--fs-scene` as large lines; their hairlines, text and links arrive as before. On phones the bar covers only the foot of "a tavola".
- **The land.** From 64em the statement stays in view (sticky, over eight columns) while the intro rises beside it, and the reading of its words is stretched over that hold, so the sentence is read at statement size on a held screen. The head is now the scene, because a sticky title cannot be measured in place. "le crete" drifts 50vw and the artichokes stand lower (rows 3 and 4), so the word slides in behind them, clear of both captions. On phones the artichokes cover only the foot of "le crete", so most of the word shows.
- **Getting here.** The address is a paper card (paper, a hairline, a soft shadow). The distances are a table of large lines at `--fs-title`, place on the left and distance on the right, the dotted leader drawing between them. The hamlet from above now comes before the distances (on all widths, while the page is still paper), over seven columns from 64em, and opens slowly: 3 s for the frame, 4.2 s for the picture settling from 1.2. Its `sizes` was raised to match the larger print.
- **Left as it was.** Phones still show both collages as stacked prints rather than one full-width picture with a push.
