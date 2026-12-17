# Notes: houses (scenes 5.1 three figures, 5.2 the houses)

## Files
- `site/home-film/_scenes/figures.en.html`, `figures.it.html`, `houses.en.html`, `houses.it.html`
- `site/home-film/css/scenes/figures.css`, `houses.css`
- `site/home-film/js/scenes/figures.js`, `houses.js`

## 5.1 Three figures
- Markup: one new wrapper, `<div class="figures-stage">` around the heading and the list. `data-scene="figures"` on the section. Nothing else changed.
- From 48em: the section is the track (300svh), the stage is sticky (100svh, `overflow: clip`), and the list is the rail (3 x screen width; the width comes from JS as `--fw` in px, so a classic scrollbar does not shift it).
- Rail: it holds panel 1, moves over p 0.06 to 0.40 (smoothstep), holds panel 2 from 0.40 to 0.60, and moves over 0.60 to 0.94. I chose this over one smoothstep across 0.06 to 0.94, because with that the middle panel never rests.
- Panel: the ground line (a hairline) at 65 % of the stage height (57 % on portrait screens). The numeral stands on it: Hanken 200, `--figure`, `min(clamp(12rem, 34vw, 34rem), 50svh)`, line-height 0.8. The unit is at its baseline in `--fs-big`, Hanken 300, ink, and wraps after 7.5em. The place label in small caps sits above the numeral's left edge. The sentence is under the ground line on the right, `min(26em, 40%)` wide. The numeral moves 8 % slower than its panel, and the sentence 6 % faster. The label and the sentence fade as their panel leaves the centre.
- Hairline: it draws from the left over 2 s (`--ease-camera`) when the panel comes near the centre. When the panel leaves, it withdraws to the right over 1.5 s.
- Odometer: each digit is a column as wide as its final digit. Its strip starts blank, the ones turn twice and the tens once, and then each runs to its digit. 1.6 s, `--ease-expo`, 150 ms a digit from the left. Numbers come up from below. The real number stays in the text, in `.odo-real`, visually hidden. The columns are aria-hidden. Panels 2 and 3 start rolling when they are within half a panel of the centre, so that each settles as its panel does. Panel 1 rolls when the stage top is within 30 % of the screen top. It rolls once.
- Slate, bottom left: the heading (the section label, now ink), then "1 / 3" with three ticks that fill with each panel's nearness. The number changes with a 0.9 s rise. It fades in once the stage nears the top.
- Below 48em: no pin. The panels stack: the label, the numeral at 44vw, the unit under it, the hairline and the sentence. Each panel rolls, draws its line and raises its words as it enters (the bottom 22 % of the screen is excluded).

## 5.2 The houses
- Markup: `data-scene="houses"`. `data-reveal` on the label (fade), title (`words`, which only takes `.is-in`), intro (rise, `--i: 3`), both plate frames (wipe), both captions (rise, `--i: 2`), the names label (fade) and the "more" link (rise).
- The statement is set at `--fs-scene`, weight 300, line-height 1.02, in word masks.
- "le case" is created by JS (`div.houses-word`, `lang="it"`, aria-hidden) inside `.pair`. It is in Instrument Serif Italic, 16vw (24vw below 48em), `--creta`, behind the prints, and it travels 32vw sideways while the pair crosses the screen.
- The pair from 48em: Patrizia in columns 1 to 7 (3:2), Caterina in columns 9 to 12 (4:5), a third of Patrizia's height lower. Total travel is 8 % and 20 % of their own height (±4 % and ±10 %) with `--p` of the pair. The wipe is the shared one (1.5 s), and it settles the picture from 1.22 to 1 over 2.2 s. The drift is my own (`houses-drift`, 26 s and 31 s, on `scale` and `translate` so that it adds to the wipe's `transform`). It runs only while the pair is near and stops under `html.is-paused`.
- Cast list: one row a house. The name is in Instrument Serif Italic at `clamp(2rem, 1.2rem + 3.4vw, 4.75rem)`, ink, in a word mask. "sleeps 2" is in small caps on the right. A drawn arrow (a data-URI SVG mask, not a new host) slides in at the end of the row on hover or focus (0.9 s). Hairlines draw (1.5 s) and names rise (1.6 s expo). Rows that enter together are 60 ms apart. From 48em the label is in columns 1 to 3 and the list in 4 to 12. The whole row is the link's hit area.
- Fine pointers: the hovered name moves 0.75rem (0.9 s expo) and the other names fade to 55 %, not 35 % (see below). For Patrizia and Caterina a print 17rem x 21rem on a `--mat` mat follows the pointer with a glide (11 % of the way a frame) and tilts with its speed, at most 4 degrees. It sits 40px right of the pointer (left if there is no room), clamped to the screen. It opens with an upward clip (0.9 s). Its image is the `currentSrc` of the print above, so no new file is fetched. The other ten rows show no print.

## Left out, and why
- The faded rows are at 55 %, not 35 %. At 35 % the names have 2.07:1 on paper. At 55 % they have 3.47:1, which is AA for large text. The small "sleeps" labels do not fade, so they keep 4.77:1.
- The cast list is not pinned and has no sticky label. It reads as credits by rhythm and size.

## New visible strings
- "le case" (both pages, Italian, aria-hidden), named in the brief.
- "1 / 3", "2 / 3", "3 / 3" (both pages, aria-hidden), named in the brief.

## For the assembler
- Replace the figures section and the houses section in `index.html` and `it.html` with the fragments. Link `css/scenes/figures.css` and `houses.css`, and `js/scenes/figures.js` and `houses.js` (defer, after `film-core.js`).
- `.houses-print` is appended to `body` (`position: fixed`, `z-index: 30`): keep it below the header if the header's z-index is lower.
- The houses section has `overflow-x: clip` (for "le case"). The figures stage has `overflow: clip`. Neither is an ancestor of a sticky element.
- Shared pieces kept in my own files:
  1. The shared wipe (`[data-reveal="wipe"]` on a frame that is `overflow: hidden` and clipped to `inset(100% 0 0 0)`) never counts as intersecting in Chrome, so the core never adds `.is-in`. `houses.js` watches the plates instead. Other scenes that use the wipe on `.plate-frame` will meet the same problem. Fix it in `film-core.js` by observing the parent, or by starting from `inset(99.9% 0 0 0)`.
  2. Word masks: the shared mask leaves 0.16em open below each word, and a word waiting at `translateY(118%)` shows the tops of its capitals and the i dots there (seen on a phone). `houses.css` holds waiting words at 150 %. Consider making 150 % the default in `film.css`.

## Polish round

Figures
- The numerals never show blank or half turned while their panel travels. Each odometer column now starts on its own digit and turns once (the ones twice) back to it, so a panel is finished from the moment it enters. The roll plays once, when the panel arrives at the centre (the first panel once the stage is pinned), and it never plays again.
- The slate and the heading come in as the stage rises into view, not when it pins, so the seam from the opening to the figures is already a composed frame.
- The slate is clearer: 0.875rem, the current figure in 600 weight and ink, ticks of 2.5rem by 2px in the quiet ink at a third, filled with ink for the panel at the centre.
- Each odometer column is clipped to the numeral's own line box, so no neighbouring digit shows above or below it while it turns.
- `figures.js` sets `.is-film` on the section; the heading and slate wait hidden only under it, so a missing script never hides the heading.

Houses
- The statement rises as soon as it enters, and each print wipes in as soon as its plate enters (no longer 12 % in). Both pictures are fetched and decoded while the figures are still on screen, and a print wipes in only once its picture is decoded, so nothing is decoded in the middle of the cut.
- The print that follows the pointer now stands in the label's column, its right edge 40px short of the names, and only follows the pointer up and down. It never covers a name, and it shrinks to fit narrower windows (no print below 160px).
- The rows that fall back on hover stay at 0.68, which keeps the ink at 4.5:1 on the paper.
- Each name link is at least 44px high. On touch screens the arrow stands at the end of every row. A focused name shows a 2px outline in its own colour, 3px out.
- The scripts start only if `window.Film` exists.
