# Notes: finale (brief 5.7)

Owner: finale. Scenes: `finale` (sections `#reserve` and `#accessibility`) and `credits` (the footer).

## Files
- `site/home-film/_scenes/finale.en.html`, `finale.it.html`, `css/scenes/finale.css`, `js/scenes/finale.js`
- `site/home-film/_scenes/credits.en.html`, `credits.it.html`, `css/scenes/credits.css`, `js/scenes/credits.js`

## What was chosen
- **Ink from Reserve to the end.** `Film.theme` gets a stand-in object whose `getBoundingClientRect()` starts at the top of `#reserve` and runs 1e7 px down, so the dusk theme also covers the footer. The core is unchanged; it only calls that method.
- **The last shot.** This is a band across the full width: 38svh high, at least 14rem, with width `--fvw` (the root's clientWidth, set by the script, so no sideways scrollbar). It opens from its centre line like a letterbox, `clip-path` from `inset(50% 0)` to `inset(0)` over 2.2 s with `--ease-camera`. This is a deliberate variant of `wipe`. While it opens the picture settles from scale 1.24 over 2.8 s. It opens once, when it is 22 % inside the screen. The picture moves against the page by ±9 % of its frame (parallax from `--p`) and pushes in from scale 1.02 to 1.14 over 28 s, alternating. The push runs only while the band is near and stops with `html.is-paused`. The picture is the first photograph (`1920-_1177122-Alessandro-Coyle.jpg`), same CDN, srcset, `sizes="100vw"`, `loading="lazy"`, `alt=""`, all under `aria-hidden`. It is hidden on the still page, so it never loads there.
- **The second film.** It is used from 48em up, without Save-Data, and on 4g or an unknown connection. It is created when the band comes near and plays only while the band is in view, the tab is visible and the film is not paused. It plays the hills at dusk from 49.8 s to 56.2 s: it dissolves in over 1.6 s, dissolves out at 56.2 s, returns to 49.8 s after 1.7 s and dissolves in again. If a seek is lost it tries again as data arrives, at most 12 times. If the film errors, or stalls for 6 s while in view, it is removed and the photograph stays.
- **Reserve.** The three rows use `--fs-statement` (111 px at 1440; on phones `max(--fs-statement, min(12vw, 3.25rem))`, about 47 px at 390) in Hanken 300, line-height 1, tracking -0.035em, in word masks (`Film.split`).
  - Layout from 64em: the label "Reserve" sits in columns 1 to 2. The rows run from column 3: the word, then the line of text (13 to 17rem, 1rem), then a ring of 3.5rem. From 44em to 64em the label sits above. Under 44em: the word and the ring, with the line beneath.
  - The whole row is the link (a stretched `::after`). In the third row the address and number stay their own links above it.
  - The rows rise 160 ms apart; the words take 1.8 s. Hairlines draw over 1.6 s (`--ease-camera`), with one over the first row. Each line fades in from +450 ms. The ring's circle draws over 1.8 s from +300 ms, and the arrow slides in over 1.4 s from +900 ms.
  - Hover or keyboard focus: the word and its line move 0.75rem (1.1 s, expo), the ring fills (0.9 s) and the arrow turns to the page colour. On fine pointers the other words step back to 50 % (4.6:1 on ink).
  - Magnetic rings on fine pointers: within 7rem a ring leans towards the pointer, at most 0.75rem, with a glide of 0.12 per frame.
- **Accessibility.** The label, the sentence and the links rise (film.css `rise`, `--i` 0, 1, 3). The padding above is larger in the film.
- **Credits.** End credits: the role in small caps ends on the centre line and the names start beside it, at `--fs-lead`, Hanken 300. From 64em the names stand side by side; from 44em to 64em they stand one under the other; on phones everything is stacked and centred. Each row rises (1.3 s fade, 1.7 s expo, 120 ms apart) as it is uncovered. Then come the address, contact and company lines and the colophon, all unchanged. Then comes the wordmark (the header's logo, same CDN path, srcset 800/1600/2400) across the full width of `.wrap`, in ink on the dusk page.
- **"Waits beneath the page."** This is not `position: sticky`. A sticky footer under `main` would need `main` to get a z-index and a background, which would compete with the fixed header and the opening's overlays. Instead the footer's content is held still on the screen with a scroll-driven animation (`view-timeline: --credits`, `view-timeline-inset: 0px`, `entry 0%` to `entry 100%`, `translateY(-100%)` to 0) while the footer's box rises. The page seems to lift off it, and a shade lifts with it (black, opacity 0.7 to 0). Under the page the wordmark rises with the scroll (`entry 0%` to `70%`). The inset must be 0: film.css sets `scroll-padding-top`, which the default `auto` inset would use, and then the content no longer stands still.
  - This is only on when the footer is no taller than the screen and the browser has `animation-timeline: view()` (`.is-under`, set by the script on each measure). It is on at 1440x900 (footer 874 px), 1920x1080 and 768x1024. It is off at 1280x720 (829 px), on phones and in Firefox, where the footer stays in the flow and its rows rise as they enter.
  - Focus moving into the footer shows every row at once and, under the page, scrolls to the end, so focus never lands on a covered link.

## Left out
- Sticky footer with a z-index on `main` (see above).
- A pale word behind Reserve (as in the houses and the table): it would need new copy.
- Any words on the last shot (principle 4).

## New strings
| | English | Italian |
| --- | --- | --- |
| Credits list (aria-label) | Credits | Titoli di coda |
| Role | Photographs | Fotografie |
| Role | Film | Film |
| Role | Typefaces | Caratteri |
| Role | Concept | Concept (`lang="en"`, as in the concept bar) |
| Names | Borgo Santo; Alessandro Coyle; Hanken Grotesk; Instrument Serif; Bettina Ballin | the same |

## For the assembler
- `finale.<lang>.html` replaces sections 9 and 10 (`#reserve`, `#accessibility`), comments included. `credits.<lang>.html` replaces the footer and its comment.
- Link `css/scenes/finale.css` and `credits.css` after film.css. Add `js/scenes/finale.js` and `credits.js` with `defer` after film-core.js.
- The fragments assume the footer is the last element in the flow of `body`. Fixed elements after it do no harm.
- The opening's Pause button (fixed, bottom right) sits over the last letters of the wordmark and over the third ring when the page ends on a phone. Hiding the button at the very end, or moving it, is for the opening to decide.

## Polish round

- **Ink before the band.** The theme starts half a screen early (`Film.theme(..., 'dusk', { lead: 0.5 })`), and the band opens only after the page has been ink for 1.2 s (or after 2.5 s in view, should the theme never turn). Its visibility is measured each frame: a band clipped to its centre line never intersects for an IntersectionObserver.
- **The second film is dependable or absent.** It plays only once one buffered range holds the whole shot (49.8 s to 56.2 s), and it becomes visible only when a frame of that shot has really been drawn (`requestVideoFrameCallback`), then dissolves in over 2.6 s. Until then, and if it fails or stalls, the photograph with its slow push stays. Measured at 1440: with the opening's film loading the same file, the shot was complete after about 16 s; before this change it showed, froze at 50.4 s and 51.6 s and was removed.
- **Reserve on phones.** The contact line with the address and number stands above the row's link (`z-index`), and it is fully shown while it holds the focus: both links are now hit and opaque at 390.
- **Pause clear of the end.** While Reserve, Accessibility or the credits are on screen, `finale.js` measures the lines of text, the rings and the wordmark under the round Pause button and sets `--pause-lift` on `<html>` so the button rests just above whatever it would cover (at most 45 % of the screen; 0px otherwise).
- **Credits.** On phones the credits follow the accessibility lines closely (a smaller top padding). The rows and the wordmark wait for `footer.is-set` (set by the script), so a missing script leaves them in place; without `animation-timeline` the footer stays in the flow and every row and the wordmark rise and end fully shown (checked by turning the feature off).
- Colour transitions that imitated the page-wide fade are gone (band, hairlines, ring disc, facts rule, wordmark filter). All three scripts do nothing if `window.Film` is missing.
