# Notes · dusk (scene 5.5, Chiusure at dusk and the abbey)

Files: `site/home-film/_scenes/chiusure.en.html`, `chiusure.it.html`, `css/scenes/chiusure.css`, `js/scenes/chiusure.js`.
Frames: `/private/tmp/claude-501/s/517817672198/scratchpad/film/dusk/` (desktop.jpg, mobile.jpg, still.jpg, still-phone.jpg, and per size: laptop-en, tablet-en, big-en, desktop-it, mobile-it).

## What was chosen

- **The turn to ink.** `Film.theme(section, 'dusk')`. The parts of the section that set their own colour (label, captions, mats, the card) fade with the body over 1.4 s, so nothing snaps. The statement waits for the light: when the section's top passes the middle of the screen the section gets `.is-dusk`, the label rises (1.6 s, from 0.15 s) and the heading's words rise line by line (2 s each, expo, 380 ms after the light turns, 110 ms a line).
- **The statement.** The `h2` at `--fs-statement`, max 11.5em, line-height 1.02, in word masks. A title card: the label's hairline, then the statement alone on the ink (block at least 58svh, its top 14svh below the label).
- **The village.** A tall print, 4:5, columns 7 to 11 on desktop (at most 80svh high), the text in columns 1 to 5 at its foot; tablet: print columns 4 to 12, text below; phone: print full width, text below. The frame opens with `wipe` (1.5 s), the photograph drifts (24 s, scale 1.015 to 1.075, own keyframes `dusk-drift` on a wrapper with `.drift`). Title at `--fs-big`, title and text rise (`--i` 2 and 3), caption fades.
- **The abbey as a pan.** Track 250svh (100svh + 150svh), sticky stage 100svh, edge to edge. The photograph is drawn at 160 % of the stage's width on wide screens (never less than the full height; on a 390 x 844 phone that is about 385 %). It travels from its left edge to the abbey over p 0.05 to 0.75 (smoothstep), and settles from scale 1.06 to 1 over p 0 to 0.75 (ease-out), scaled about the middle of the screen and clamped so it always covers. At rest the transform is a whole-pixel translate at scale 1 (sharp). Vertically it keeps the roadside poles under the lower edge where the picture allows.
- **Where the abbey comes to rest.** Measured, not guessed: the abbey in the photograph runs from 0.52 to 0.815 of its width (centre 0.675), 0.54 to 0.80 of its height. Wide screens: its centre at least 60 % across and clear of the card by 4 % of the width, but never closer than 3 % to the right edge. Narrow screens: centred on 0.69 (church and tower).
- **The card.** At p 0.6 (down again below 0.5) a card in the page colours rises bottom left, at most 30em: "The abbey", its paragraph, a hairline, the caption and the credit (card 1.6 s expo, items 120 ms apart). On screens narrower than 1024px or squarer than 1.25:1 the card is the lower part of the stage, edge to edge, rising from below (1.8 s, camera ease) while the photograph lifts by exactly as much as keeps the abbey above it.
- Still page: `.pan` and `.pan-stage` are `display: contents`, the card backing is hidden, so the figure, title and paragraph remain the three rows of the diptych's subgrid. Pixel comparison with `site/home/` (reduced motion) matches except for a sub-pixel offset and the harness's own bottom padding.

## Left out, and why

- No extra copy, no route sketch, no water or film: none asked for here.
- The abbey's start frame does not hide the abbey completely on 1440: that would need the photograph at about 190 % of the width, a 1.4x upscale of a 1920px source. 160 % lets its first buildings wait at the right edge and the tower arrive.

## New strings

None. Every visible word is the section's existing copy.

## For the assembler

- Replace the `<section id="chiusure">` in `index.html` / `it.html` with the fragments; link `css/scenes/chiusure.css` and `js/scenes/chiusure.js` (after `film-core.js`).
- **Bug in the shared wipe (css/film.css + film-core.js):** an element with `data-reveal="wipe"` starts at `clip-path: inset(100% 0 0 0)`, and Chrome's IntersectionObserver applies the target's own clip-path, so the frame never intersects and never opens. My script works around it by watching the figure and adding `.is-in` to the frame itself. Other scenes using `wipe` will be affected; the fix belongs in film-core (observe the parent for `wipe`) or film.css.
- The theme fade covers only body and my section's own elements; elements of neighbouring sections that set `var(--ink-quiet)` and the like switch at once.
- Kept in my files: the colour transitions, the `dusk-drift` keyframes, a print rule that clears the script's inline transform.

## Polish round

- **Dusk holds until the section has gone.** `Film.theme(section, 'dusk', { trail: 0.5 })`: the abbey's card leaves the screen on ink instead of turning light on the way out. The section's own colour transitions are gone; the colour tokens now fade page-wide (css/film.css).
- **The abbey is never soft.** The photograph is drawn at 160 % of the width but never more than 1.25 times its 1920 px source (2400 px): on 1920 x 1080 the pan travels less (480 px) instead of showing an enlarged picture. The CDN is never asked for more than w=1920.
- **No empty stage.** Both photographs (village and abbey) drop `loading="lazy"` once the section is two screens away; the abbey fades in over 1.6 s once it is decoded, so it never appears half drawn. A visitor who jumps straight to the pan on a slow line still sees the ink stage until the picture arrives.
- **The header on the picture.** While the pinned stage stands behind the header, `Film.onPicture('abbey', true)`, so the header is set as on the film.
- **Phones.** The statement's title-card height is dropped below 44em and the village print follows the heading closely (56 px gap at 390 instead of about 500 px of empty ink). The abbey's card is tighter (paragraph 0.9375rem, smaller paddings): it now covers about 41 % of the screen at 390 x 844, with the whole abbey above it.
- **Without the script.** All starting states (the label, the pan, its card and items) wait for `#chiusure.is-set`, which the script adds when it runs; the village wipe stands open without it. The script does nothing if `window.Film` is missing.
