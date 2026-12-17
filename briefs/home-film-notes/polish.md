# Polish round: the closer

One writer this round, after the four fixers and two verifiers. It finishes what was found and changes no scene's design.

## Changed, by part of the page

### Engine and failsafe (js/film-core.js, js/film.js, head of index.html and it.html)
- The engine starts only once js/film.js has set `Film.opening`. If film.js is missing, the core removes `motion overture` before any scene runs, so no inline style is written. Measured with film.js blocked: still page, 10161 px, no inline transforms or clip-paths, no `.houses-print`.
- The frame loop stops as soon as `html.motion` is withdrawn.
- The engine starts at DOMContentLoaded. Before, it could start between deferred scripts while the document was already "interactive".
- The head failsafe now counts 3 s from DOMContentLoaded rather than from the head. A hard limit of 15 s from the head remains. On a 50 KB/s line with 400 ms latency, DOMContentLoaded comes at about 10.2 s and the film layer now survives: `motion film-ready is-open` at 15 s. Before, the visitor got the still page.
- Shared reveals: `[data-reveal="wipe"]` now fires. The core watches the wipe's parent, because a clipped element never counts as intersecting. A scene that opens a wipe itself, after decoding its picture, marks the frame `data-reveal-by` (houses). Chiusure's own observer for the village wipe is gone. It had the same margins, so the result is identical. Table, land and getting keep their own observers because those wait for `img.decode()`.
- Word masks: a waiting word now stands at `translateY(150%)` (was 118%), so no capital tops show. The houses override that said the same thing is removed.
- `Film.split` keeps an inline element together with the text glued to it, such as `<i>osteria</i>,` or `a&nbsp;<i>bottega</i>`, in a `.nb`. Table.js's own version of this is removed. Line breaks of every split heading are unchanged in EN and IT at 1440, 1280 and 390, compared before and after.
- `.drift` now animates `scale` and `translate`. Table and land settle their prints with `transform` instead of `scale`, so the settle and the drift add up as before. Houses and chiusure keep their own drift keyframes because their amplitudes differ.

### Header and page-wide pieces (css/film.css, js/film.js)
- The header's paper is now a layer of its own (`::after`, `var(--paper)` and a hairline). It has no colour transition, so it follows the registered tokens with the page. Measured coming up from Chiusure into the table: the header background equals the body's at every sample. Nav links lost their own `color 0.4s` transition, so the words follow `--ink` in step.
- On to a picture (`data-header="on-picture"`), the paper fades out and the scrim fades in over 0.6 s, and the words turn white over 0.6 s.
- Progress rail: it was never shown, because `offsetParent` is always null for a fixed element. It now uses a media check (80em). Its colour transitions are removed under contract D.
- The skip link has z-index 50 when focused. The first Tab at 1440 and 390 is now on top.
- Phones: past the hero's rest, the header goes with the scroll direction, so it no longer comes back over the print while the visitor reads down. The page-wide Pause hangs just under the header's right end and comes and goes with the header. The header's rows are full at 320 and 390, so it cannot sit in them. The resting hero stage starts under it (padding: head + tap), so the print at rest is clean.
- The phone nav shows at once when focused over the film.

### Scenes
- Table: on large screens the last ledger row has less space under it, so the handover to Chiusure is shorter.
- Chiusure: the label rises with no delay once the light turns. The abbey stops calling the header on-picture once less of the picture than the header's height is left.
- Land: from 64em, a jump to #the-land lands just past the pan's tail. The scroll margin cancels the scroll padding, and the section's own top padding keeps the label clear of the header. Measured: the pan's bottom is at 0, and the header is no longer on-picture.
- Getting here: the still page's sizes attribute is restored in both languages, and getting.js sets the larger sizes, so the still page matches site/home again. From 48em the distance lines end one tap short of the right edge, clear of Pause (0 overlaps at 1440). On phones the village print opens from a third of its height and follows the card closely. At 320 a long distance wraps instead of running 6 px past the edge.
- Finale: the dusk theme's lead is 0.25 (was 0.5), so the page turns after the last distance. The ring's own colour transition is removed under contract D.

## Still open
- Image sizes: the Caterina plate (about 2x at 1440), the bar print (1.8x), land _DSC0031 and _DSC0476 (about 1.45x), and the village from above at 1920 (its largest file is 1024 wide). Done like getting.js, the scene scripts should set larger sizes, so the still page stays unchanged.
- 844x390: the Pause button still stands on the lower right corner of the resting print.
- At 1440, after the Amant row, there is still more than half a screen of paper while the dusk statement waits for the theme. It is shorter than before but not gone.
- Phones: while the header is shown (on scrolling up), the hanging Pause covers the end of the first line under the header.
- Moving on to or off a picture, the words and the paper still cross for about 0.3 s. A text colour transition on the header itself would chase the page's tokens, so none is used.
- The brand mark's filter still changes with a transition: filter is outside the allowed properties.
- First load: 31 requests on phones against 10 for site/home. The 800w wordmark on the title card is unchanged. Gzip on the real host has not been measured. Sums with locally gzipped text: 531 KB on phones and 811 KB on desktop, against 460 and 885 KB for site/home, with the film blocked.
- On lines slower than about 15 s to DOMContentLoaded, the visitor gets the still page.

## Safari and Firefox
- `@property` (Safari 16.4 and later, Firefox 128 and later): older browsers switch the dusk colours at once instead of fading them. The header's paper layer follows the same switch, so it is never out of step.
- `animation-timeline` (Firefox has it off by default, Safari 26 and later): the credits use their fallback. All rows and the wordmark are shown, and the footer stays in the flow.
- The individual `translate` and `scale` properties are in every current browser. Where they are missing, pictures simply do not drift.
- `requestVideoFrameCallback` (Firefox has it from 132): where it is missing, the finale band dissolves into the second film at once instead of waiting for its first frame.
- On an iPad the finale band probably stays a photograph: iPadOS does not buffer ahead before `play()`, so the second film never holds its last shots in time. The page stays tidy.
- The hotel's film is H.264 MP4 and plays in both. If it stalls, the stall watch falls back to the five photographs.
- Firefox breaks lines between inline blocks the same way, so the `.nb` grouping in `Film.split` holds there too.

## Merged files

The film layer is now one sheet and one script. The page makes 12 requests on a first visit at 1440 (was 31) and 13 at 390 (was 32).

- `css/style.css` and `js/main.js` are unchanged.
- `css/film.css`: F1 to F3 as before (tokens and dusk, shared pieces, the opening and the page-wide pieces), then the scenes in the order of the page: F4 figures, F5 houses, F6 pool, F7 table, F8 Chiusure, F9 land, F10 getting here, F11 finale, F12 credits. Every scene keeps its rules, their text and their order.
- `js/film.js`: the core (window.Film), then the opening and the page-wide pieces, then the nine scenes in the same order, each in `Film.part('<name>', () => { ... })`. Each part keeps its own function scope and its comments. Comments that named the old files now name the merged ones.
- The head snippet is unchanged. The core no longer waits for `Film.opening`: the opening is in the same file, so the flag could never be missing. With `js/film.js` blocked the visitor gets the still page: no classes on `<html>`, 10161 px at 1440 and 11718 px at 390, as site/home with reduced motion, and no inline styles beyond the 17 `--i` in the markup. On 50 KB/s with 400 ms latency the film layer survives (`motion film-ready is-open` at 18 s).
- The replaced files (`css/scenes/`, `js/scenes/`, `js/film-core.js`) were moved out of the site.

How a scene's fault is contained: `Film.part(name, fn)` runs the scene as `Film.ready` would, inside its own try. If it throws, the error is logged with the scene's name and the other scenes run. Everything the scene changed before the throw is put back from a MutationObserver's records (elements, text, classes, inline styles, `data-split`), and the scenes, frames and themes it registered are dropped. Every scene's hidden starting states wait for its own class or its own elements, so a failed scene stands as on the still page. The figures were the exception: their pinned triptych applied with `html.motion` alone, so with figures.js missing, panels 2 and 3 stood off screen in a 2700 px track. Every figures rule now waits for `.is-film`, which the script sets before anything else. Tested with a throw planted at the start and midway in figures, table and Chiusure. Each time the other eight scenes ran, and every heading, paragraph, list item, picture and link of the failed scene was on screen, opaque and not covered. The figures section was 550 px, as on the still page.

Proof of no change, before against after:
- Reduced motion and JavaScript off, full-page screenshots at 1440x900 and 390x844, EN and IT: all 8 identical pixel for pixel.
- Motion on at 1440, 1280, 768, 390 and 320, EN and IT: the same page heights, no console errors, no failed requests, no sideways overflow at any stop.
- Motion on, EN, paused, 44 settled scroll positions: 5783 element states at 1440 and 6086 at 390 (box, opacity, transform, translate, scale, rotate, clip-path, visibility, colour, background). 0 differ.
- Opening at 1440: the same classes in the same order every half second, and the film present and playing. The film starts about 0.5 s sooner because load fires sooner.
- Keyboard at 1440: the same 51 stops in the same order. Jumps to #the-houses, #the-land and #reserve at 1440 and 390 land on the same pixel.

Still open:
- Comments in index.html and it.html (the pool, the last shot, the credits) and in css/style.css (section 25) still name `css/scenes/` and `js/scenes/`. This round could change only the links and scripts in those files, and css/style.css had to stay byte for byte.
- When the table fails, its pale words “a tavola” still stand behind the prints, as they did with table.js missing: they wait for `html.motion` only. They are decoration and hide no text.
- A frame callback (`Film.frame`) that throws once the page is running still stops the frame loop for every scene. `Film.part` contains faults during setup only. (Fixed in finish round 3: see below.)

## Finish round 3: engine

Working on (in this order), from verify-engine.json, three findings of review-film.json, two of pointer-test.json and the merge report's frame-loop concern:
1. Abbey pan boxed by `.motion .chiusure.is-set { overflow-x: clip }`: remove it, keep N3 fixed another way. Then the small verify-engine items (Chiusure measure comment, data-wordmark in brand.html, polish.md line on requestVideoFrameCallback, iPad note). VoiceOver split, will-change layers and the iPad second film: see below.
2. Title card on a slow CDN; scene photographs asked for too late; dvh on the pinned stages.
3. Magnetic Reserve word after the pointer leaves the window; ring edge on mid-grey.
4. A frame, progress, near or measure function that throws later stops the loop: contain it.

Done:
- Item 1, the blocker. css/film.css: the rule `.motion .chiusure.is-set { overflow-x: clip }` is gone; `.motion .chiusure.is-set .pan` now has `width: var(--dusk-vw, 100%)` (was 100vw), so before the first measure the pan keeps to the section and N3 stays fixed. Measured (EN, 1280x720, 1440x900, 1920x1080, 768x1024, 390x844, wheel through the pinned pan forward and back): the photograph's box always covers 0 to the screen's width while the stage is pinned (0 frames short), the abbey card is whole at 1920, sideways overflow 0 at every stop. With requestAnimationFrame held and is-open removed, at 0.3, 1 and 2.5 s, EN and IT, the same five sizes: overflow 0.
- verify-engine small items: the Chiusure measure comment now says the stage is 100dvh (js/film.js, chiusure measure()); `data-wordmark` removed from brand.html; the requestVideoFrameCallback line above corrected and the iPad finale note added.
- verify-engine will-change: the pool print has `will-change: transform` only under `.pool-track.is-near` (new rule after `.motion .pool.is-film .plate-frame img`); `backface-visibility: hidden` dropped from that img and from the abbey pan's img (the pan already had its near rule).
- dvh (review-film major): kept `height: 100dvh` after `100svh` on the four stages. Reason: with svh only, once Safari's bar shrinks each pinned stage is 80 to 110 px shorter than the screen and the next section shows under the full-screen pool and abbey. dvh changes once when the bar settles; the core then measures again, split headings are re-indexed only on a width change and the pool and abbey only ever ask for larger files, so nothing is fetched again. The tracks stay in svh, so the scroll length does not change.

Left, with reason:
- VoiceOver reading split headings word by word (Film.split): depends on a hand test with Safari and VoiceOver, which cannot be run here.
- iPad second film: optional; written down above instead.

- Item 2, title card on a slow CDN (js/film.js, opening(), "1. Title card"; css/film.css F3.5; the wordmark's img in index.html and it.html). The card plays only once its wordmark is there; without it by 1.5 s it stays bare paper (no hairline or place line alone) and lifts as soon as the first photograph is decoded. The lift waits for the photograph up to just before the CSS failsafe (4.4 s on the card's own `overture-gone` clock, read with getAnimations; 3.2 s where that is missing), no longer a fixed 3.2 s. The subtitle, cue and controls wait for `.film-ui.is-lit`, set when the first photograph is decoded or the film plays; `:focus-within` shows them at once. The inline `onerror` that set a half card is gone from the wordmark (EN and IT). Measured with the CDN held back by request interception: wordmark 8 s and photograph 9.6 s: card bare paper, lift at 4.7 s, no subtitle or controls until the photograph at 12.3 s. Wordmark quick, photograph 7 s: card whole, lift at 5.0 s (was about 3.5), words after the photograph. Normal line: lift at 2.1 s, as before.
- Item 2, photographs asked for too late (js/film.js, pagePieces(), after the per-section watch): after load and idle, every `main img[loading="lazy"]` not yet loaded is set eager one at a time in page order (not with Save-Data or on 2g). Measured at 1440 without scrolling: all 12 scene photographs loaded within 20 s, 15 image requests, no file fetched twice. The scenes must have set their sizes before load (setup or first measure), or a file is fetched twice. The slate box under an empty abbey stage is the stage's own `--mat`; not changed.

- Item 3, magnetic Reserve (js/film.js, pagePieces(), gone()): gone() now also clears the word's transform, and its 0.7 s transition carries it back. Measured at 1440 after leaving the window to the right and through the top: inline transform empty, drawn offset 0.00, 0.00 after 1.2 s (was +2.7, 0 and +5, -2.5).
- Item 3, cursor ring (css/film.css, `.motion .film-ring`): the white line with `mix-blend-mode: difference` is replaced by two hairlines, `border: 1px solid rgb(14 17 19 / 0.75)` within and `box-shadow: 0 0 0 1px rgb(255 255 255 / 0.75)` without. Still placed with the translate property and grown with scale. Measured at 1440 (film paused, screenshots with and without the ring, 72 points round the circle, the strongest pixel of the edge against the same pixel without the ring): contrast ratio median, before and after: header over the film 5.5 / 5.1, film middle 1.9 / 3.1, paper 9.8 / 4.8, houses plate 2.0 / 3.2, ink (dusk) 8.3 / 5.5, the dusk village print 3.6 / 3.9, the abbey pan 2.8 / 3.2; the 10th percentile rose from 1.2 to 1.8 on mid-greys. Ring centre equals the pointer over a link (scale 1.8, 72 px) and at 1430, 890.

- Item 4, faults after set-up (js/film.js core: `fault`, `part`, `owner`, measure(), step(), Film.scene, Film.frame, Film.part). A measure, progress or near function handed to Film.scene, or a function handed to Film.frame, that throws is logged once with its scene's name ("Film: a progress function of the pool scene failed and is taken out.") and dropped; the loop goes on. Film.part names the scene being set up, so its scenes and frames carry the name. Proved with throws planted from outside the page (injected before the page's scripts, nothing in the site): a progress and a near function of the pool, a measure of the abbey pan and the houses' frame function. Each was logged once, and scrolling the whole page on, the other scenes' --p, the header, the dusk theme, the credits and the cursor ring all kept moving; the loop was still running at the end.

Final checks (after every edit):
- `node --check` js/film.js and js/main.js: pass. `HOME_DIR=site/home-film node --test tests/`: 88 of 88 pass; tests/home.test.mjs unchanged.
- Motion on, EN and IT at 1440x900, 1280x720, 768x1024, 390x844 and 320x640, scrolled down and back up: 0 console errors, 0 failed requests, sideways overflow 0 at every stop, is-open reached, the hotel's film playing at 1440 (readyState 4, 1.5 s of film in 1.5 s) and at 1280 and 768; phones get the photographs. Page heights: 23693 / 23849 at 1440, 19613 / 19653 at 390 (the noon copy pass changed them since the merge report).
- Still page against site/home, 1440x900 and 390x844, EN and IT, with reduced motion, with JavaScript off and with js/film.js blocked: no class on html, no inline style, the same height, and 0 differing pixels in full-page screenshots with the CDN's pictures blocked (with pictures the reference does not even repeat against itself: image decoding).

Left for the next steps:
- VoiceOver word by word in split headings: needs the hand test in Safari.
- On a slow CDN the card still lifts on to the empty film frame when the first photograph is late, because the CSS failsafe takes the card at 4.5 s; only the words and controls now wait. A wordmark that arrives after 1.5 s still starts the card where it stands (the inline onload).
- The 1280 credits finding (Pause on the O of SANTO) and the rest of review-film belong to the look and composition fixer. The scenes' sizes (N2) must be written at set-up or first measure, before load, or the idle warm-up fetches a file twice.

Status: done.
