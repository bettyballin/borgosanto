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

## Finish round 3: last repairs

Working on (in this order), the checkers' blocker and majors:
1. Blocker: a print for every house name. The storage path and object-position from tools/house-prints/prints.json go on each `<li>` of `.names` (EN and IT, `data-print`, `data-print-at`); the houses part 4 reads them instead of the `.plate` map. Isabella: see below.
2. Prints while the list scrolls under a resting pointer (the `inside` guard).
3. The print shows only once its picture has decoded; on an error, nothing.
4. The print never over the header, and 5. never over the list's label.
6. The abbey card's words never on the bare photograph (pan-item delays, `.pan.is-panel`).
7. Getting here, N1 composition (large screens).

Done:
- Items 1 to 5 (index.html and it.html `.names li`; js/film.js 'Scene: The houses' part 4; the comment of css/film.css `.motion .houses-print`). Each row carries `data-print` (the storage path) and `data-print-at` (object-position) from prints.json, the same in both languages. Part 4 builds the CDN address itself: /top/ files w=640, /gallery/ files w=480, and 960 and 800 above a pixel ratio of 1.4, as the director's note in prints.json sets. The photographs are asked for once the list is within half a screen (`near`), so none is awaited under the pointer. `show()` turns the print on only after `im.decode()` resolves; a failed picture leaves the print off. The pointer is tracked page-wide (`known`), so the scroll handler always picks the row under a resting pointer; the `inside` guard is gone. `target()` keeps the print's top under the label's bottom plus 24 px and under the header's bottom plus 16 px (the header's drawn box, so a header that has gone away does not count). Measured (out/houses-*.json in my folder): every row with data shows its own file with its own object-position, EN and IT at 1440, 1280, 1024 and 800; no print over the label at any of them; scrolling the list under a resting pointer, down and up, 20 of 22 hovered steps show a print (the two without are Isabella); header shown at 1440 with the pointer on Caterina at y 246: header 0 to 80, label bottom 125, print top 149 (screenshot checked: wordmark, nav and label clear); CDN blocked: print off, opacity 0, on Caterina and Isabella's neighbour alike.

Open:
- Isabella has no `data-print`, so resting on her shows nothing. prints.json names /storage/1447/top/1920-Ortensia_1.jpg at 55% 50% for her and says the applicant decided so; this step's task said that choice waits for her confirmation, so it is not built. If she confirms, it is one attribute on the Isabella row in each language: `data-print="/storage/1447/top/1920-Ortensia_1.jpg" data-print-at="55% 50%"`.

- Item 6 (css/film.css, F8 Chiusure): `.motion .chiusure.is-set .pan-card` waits 0.3 s before it leaves; `.pan-item` leaves with no delay, fading in 0.6 s where it stands, and goes back down only after (transform delay 0.6 s). The stagger moved to the arriving state (new rule `.pan.is-card .pan-item`; `.pan.is-card .pan-card` has no delay). In `.pan.is-panel` the card waits 0.3 s on leaving, and the words arrive from 0.9 s after it (`.pan.is-panel.is-card .pan-item`, `calc(var(--i, 0) * 120ms + 0.9s)`). Measured with the checkers' pan.mjs (calm wheel, a sample every 130 ms, words measured inside their padding): 0 frames with a word on the bare photograph, forward and back, EN and IT, at 1280, 1440, 1920, 768 and 390 (before: 3 back at 1440 and 1920, 6 forward at 768 and 390). The photograph still covers the screen's width at every pinned frame, sideways overflow 0.

- Item 7, N1 (css/film.css F10, the 64em block and the print's settle; js/film.js 'Scene: Getting here'). From 64em the section is a 12-column grid and `.head` and `.getting-body` give their pieces to it (`display: contents`): the statement in columns 1 to 5, the hamlet from above beside it in columns 6 to 12, its top level with the statement's, in a square frame as tall as the screen allows (`max-height: calc(100svh - var(--cap) - 4rem)`), its right edge one tap short of Pause; the address card flush with the picture's left edge, 32 px above its bottom (`--cap`, the caption's height, written by a ResizeObserver in the getting part); the distances below over the full measure. A sticky heading was tried and dropped: a sticky grid item is held by the whole section, not its row, so it would have run over the card and the distances (measured in a test page); side by side, the statement is on screen whenever the picture is whole. The print's settle is now `transform` (was `scale`), so the `drift` keyframes add to it; it drifts while the scene is near (`Film.scene(section)` gives `.is-near`). The script asks a file a third wider than the frame (sizes `76rem` from 105em, `(100vw - 5rem) * 0.74` from 64em): 1024 w from 1280 up, enlargement at most 1.14 at 1920. Phones and 48 to 64em are unchanged, the still page too. Measured with the picture whole on screen (frame top at 60): it covers 40 % at 1280 (was at most 39 %), 41 % at 1366 and 1440 (was 36 %), 37 % at 1920 (was 31 %); the statement on screen at every stop where the picture shows more than 30 %; card docked at 32 px above the picture's bottom at 1024, 1280, 1366, 1440, 1920 and 2560, EN and IT; no line of the statement over the card, the card never over the caption, Pause never over the picture, sideways overflow 0.

Final checks (after the last edit):
- `node --check` js/film.js: pass. `HOME_DIR=site/home-film node --test tests/`: 93 of 93 pass; tests/home.test.mjs unchanged.
- Motion on, EN and IT at 1440x900, 1280x720, 768x1024, 390x844 and 320x640, scrolled down and back up: 0 console errors, 0 failed requests, sideways overflow 0, is-open reached; the hotel's film playing at 1440 (EN readyState 4, 1.5 s in 1.5 s; IT readyState 2, 0.76 s in 1.5 s, still buffering). Page heights: 23280 / 23436 at 1440 (the getting spread is shorter), 19613 / 19653 at 390 (unchanged).
- Still page against site/home at 1440x900 and 390x844, EN and IT, with reduced motion, with JavaScript off and with js/film.js blocked (CDN pictures blocked): no class on html, the same heights, screen by screen the same pixels except one stop with 6 to 26 scattered pixels, which site/home shows against itself in the same place (antialiasing noise of the reference).

Status: done. Open: Isabella (see above).

## Finish round 4: sharpness, Pause, print

Working on (in this order):
1. Soft photographs: no photograph drawn more than 1.25x its file at 1440x900, 1280x720, 1920x1080 and 390x844@2 (the houses' Caterina 2.11x, the table's bar 1.81x, the land 1.47x and 1.44x, the reserve 1.27x). Larger candidates from `data-panel-srcset` and `img.sizes` written by the scene at set-up or first measure, before load; Save-Data honoured; no path fetched at two widths; first load within +15 KB (435 KB desktop, 316 KB mobile).
2. Pause control over text and the wordmark: measure every scroll stop at 1440x900, 1280x720, 844x390, 390x844 and 320x640, then let it step aside or fade where it would cover something; keyboard, name and 44 px touch area kept.
3. The houses print: hide and fit again after a resize; keep it inside the 40 px margin at 1280 and below, or not shown where there is no room.

Done:
- Item 1, soft photographs (js/film.js core: new `Film.sharp(img, scale)`; called in 'Scene: The houses' (Caterina, scale 1.12), 'Scene: The table' (the bar, 1.1), 'Scene: The land' (all three prints, 1.1), 'Scene: The finale' (the last shot, 1.04); index.html and it.html: `data-panel-srcset` with 1120w, 1280w, 1600w and 1920w on Caterina, the bar, the artichokes and the cyclists, after `sizes`, the same in both languages). `Film.sharp` reads the img's layout box (no transforms), takes the cover width from its width and height attributes, multiplies by the picture's largest lasting scale (the drift) and writes that as `sizes` in px; it adds the panel candidates first. It runs at each scene's set-up, so before the idle warm-up; with Save-Data it does nothing (the still page's sizes and srcset stay). The HTML sizes are unchanged.
  Measured with tools/look/sharpness.mjs, worst factor (before / after): 1440x900 2.11 / 1.24 (the Chiusure leaf, unchanged), 1280x720 2.11 / 1.24, 1920x1080 2.12 / 1.24. Caterina 2.11 / 1.13, the bar 1.81 / 1.09, artichokes 1.44 / 1.09, cyclists 1.47 / 1.09, the last shot 1.27 / 1.22 at 1440.
  Note on the tool: it divides by `naturalWidth`, which for a srcset picture is the sizes width in CSS px, not the file. At a pixel ratio of 2 every factor is therefore doubled (the hero's 1.0 reads 2.0), so 390x844@2 cannot be judged with it. A copy that divides by the file actually asked (w=, capped by the original's width from its name) gives at 390x844@2: the bar, artichokes and cyclists 1.65 / 1.03, Caterina 0.93; still above 1.25 only where the original is the limit: the pool 1.84 and the abbey pan 1.66 (1920 px originals), and the film's photographs in the phone's tall hero 3.05 (1120 px asked; even the 1920 original would give 1.78, and the first shot is part of the first load). At 1920x1080 the same honest count shows three files at their original's limit: the hamlet from above 1.36 (a 1024 px original), the abbey pan 1.32 and the last shot 1.27 (1920 px originals).
  The houses' prints (part 4, `srcOf`) now take a photograph the page already holds at least as wide (Patrizia, Caterina) instead of asking a second width: before this round Patrizia was fetched at 1120 and 640 at 1440.
  Double fetch, fresh load, cache off, 1440x900, full scroll and 20 s of idle warm-up: 22 paths, each fetched once (cuts/2: Patrizia twice). First load: desktop 438 KB (was 435), mobile 319 KB (was 316).
- Item 2, Pause over text (js/film.js, 'Scene: The finale' part 5; css/film.css new rule `.motion .film-pause.is-shown.is-ducked:not(:focus-visible)` after `.film-pause.is-shown`). The lift over the rows, the accessibility lines and the credits stays. New: after each scroll and every 0.25 s, the button's box (where it will stand after the lift and where it is on its way, 6 px round it) is tested against every line of text on the page (text nodes' client rects, read once after the scenes are set up), every link, button, summary and field, and the credits' wordmark; a line counts only when it is shown (opacity of its ancestors at least 0.02, not hidden) and on top at that point (elementsFromPoint, so text under a pinned stage or a word still in its mask does not count). Over anything it ducks: opacity 0 in 0.35 s and no pointer events, so a tap goes through to the link under it; it returns once its place has been free for 0.6 s. It stays in the tab order with its name, shows while it has the keyboard focus (`:focus-visible`), and keeps its 44 px size. The scan costs about 3 ms on a phone with the CPU slowed four times.
  Measured with my own probe (scratchpad finish4/bin/pause-overlap.mjs: stops every half screen, each measured 2.5 s after scrolling down and again after a small scroll back up, the button counted when its opacity is at least 0.3 and its box meets a shown, uncovered line of text, link, control or the wordmark). Stops with an overlap, cuts/2 / now: 1440x900 3 / 0 (the odometer's 2 and 3, the cyclists' caption), 1280x720 4 / 0 (the same, and the wordmark's O), 844x390 9 / 0, 390x844@2 5 / 0, 320x640 15 / 0.
- Item 3, the houses print (js/film.js 'Scene: The houses' part 4: `fit()`, the resize listener, `under()`). `fit()` keeps the print's left edge at the label's left edge, the page's side margin (the width is min(272, names' left - 40 - margin)); under 160 px there is no print, as before. On resize the print hides at once (`current` cleared, `show(null)`), is fitted again, and 250 ms after the last resize the row under a resting pointer shows it again, placed afresh. Measured (print-resize.mjs): resting on Caterina at 1440, then resized to 1280: off at once, refitted (265 x 328 at x 40); to 1024: shown again at x 40, 200 x 247; back to 1440: 272 x 336 at x 74; to 800: no print (no room). houses-hover.mjs, EN at 1440, 1280 and 1024 and IT at 1440: all twelve rows show their own photograph (Isabella shows 1920-Ortensia_1.jpg, her data-print), ringOff 0 or 1, overLabel and overHeader false everywhere, print left edge 74 at 1440, 40 at 1280 and 1024 (before, by the old formula: 33 at 1280 and 16 at 1024, past the 40 px margin), sideways overflow 0. The one failed request in each is the hero film's range request being aborted.
- Also: a test in tests/home.test.mjs ("the larger sources of the film layer continue the picture's own srcset and never ask past the original"). js/film.js is 107,942 bytes, 58 under the test's cap of 108,000: comments were shortened to stay under it.

Final checks (after the last edit):
- tools/look/sharpness.mjs, worst factor: 1440x900 1.24, 1280x720 1.24, 1920x1080 1.24 (the Chiusure leaf in each; nothing above 1.25). 390x844@2: every factor reads twice its value (the tool's naturalWidth is in CSS px; the logo reads 2.00), see item 1 for the honest numbers.
- Double fetch: 1440x900, none. Left: at 1280x720 the last shot asks 1600 while the hero's first shot, the same photograph, was 1280 in the first load (1.26 during the band's settle otherwise); on a phone the same photograph is asked at 1120 (the hero's photographs) and 1600 (the last shot), where cuts/2 asked 1120 and 800.
- Still page against cuts/2, 1440x900 and 390x844@2, EN and IT, reduced motion and JavaScript off, CDN pictures blocked: the same heights, no class or style on html, 0 differing pixels in full-page screenshots (two cases showed 19 and 5 pixels when eight pages were taken one after another in one browser; each taken in a fresh browser: 0).
- `npm test`: 96 of 96 (95 and the new one).
- quick.mjs, desktop, laptop, tablet, mobile and small, EN and IT: all 10 with sw 0, is-open, errors [], bad []. Heights 23280 / 23436 at 1440, 19613 / 19653 at 390 (unchanged).

Open:
- Phone hero (the film's photographs in the tall stage at 390x844@2): 3.05 against the 1120 px file asked; even the 1920 px original would give 1.78, and the first shot belongs to the first load (316 KB budget). Not changed.
- The 1280 and phone second width of 1920-_1177122-Alessandro-Coyle.jpg (see the double-fetch line above).
- js/film.js is 58 bytes under the test's 108,000 cap: the next addition needs room made first.

Status: done.
