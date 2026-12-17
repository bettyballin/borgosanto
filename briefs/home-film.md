# The home page as a slow film

Brief for the second motion build, 16 December 2026. It replaces `briefs/home-motion.md`, whose result Bettina rejected.

## 1. Why

Her words: "they look rather conventional. what i see right now is the same page as before, just a little cheap scrolling animation for images. i dont see the slow film. i want something that says, 5 star website creator."

What went wrong in the first build:
- The film was a wide banner, not a screen. Its zoom was 8 % in 9 s, so nothing seemed to move, and it stopped whenever the pointer rested on it.
- Everything else was fade-in and parallax on an unchanged layout.
- The brief was timid: 12 KB of script, no pinned scenes, no picture larger than a band.

## 2. The idea

**The page is a slow film.** It opens on a title card, the real film fills the screen, and as you scroll the film recedes into a print on paper. After that the page plays as scenes: each one holds the screen, has one large move and ends before the next begins. The page closes on a last shot and credits.

Principles:
1. **Scale.** When a picture is the subject, it fills the screen. Statements are set very large.
2. **Slowness.** No move is shorter than 0.9 s. Signature moves take 1.5 to 2.6 s. Nothing bounces, nothing snaps.
3. **Scroll is the camera.** Scenes follow the scroll with a glide (damped, `Film.scene`). Pins use `position: sticky`. Wheel and touch are never captured.
4. **Pictures stay clean, words sit on paper.** Sentences are set on paper (or on a paper card). The only words on the film are the menu, one subtitle and the film's own controls.
5. **Never dead.** A picture in view always drifts a little (`.drift`).
6. **The still page is sacred.** Without `html.motion` the page is exactly today's still page.

The brand does not change: paper and ink, the six colours, Hanken Grotesk light for titles, Instrument Serif Italic only for Italian words and names. Read `site/home/brand.html`.

## 3. What is already there

- **Working copy:** `site/home-film/` is a copy of `site/home/` with the old motion layer removed. Build there. Never edit `site/home/`: it stays as the comparison. The old layer (`site/home/js/motion.js`, `site/home/css/style.css` section 25) is worth reading for its loading and pause logic.
- **`site/home-film/js/film.js`:** one script for the whole film layer. It opens with the shared engine (the core); read that first. `Film.on`, `Film.fine`, `Film.ready(fn)`, `Film.part(name, fn)` (a scene, run on its own), `Film.scene(el, {pin, progress, near, measure, damp})` (sets `--p` and `.is-near`), `Film.frame(fn)`, `Film.reveal(scope)`, `Film.inView(el, fn)`, `Film.split(el)`, `Film.theme(el, name)`, and `clamp`, `map`, `mix`, `ease`. Then the opening and the page-wide pieces, then the nine scenes in the order of the page. Only the opening may add to the core, never changing what a call does, and it notes the addition in its notes file (section 9).
- **`site/home-film/css/film.css`:** one sheet for the whole film layer. F1 and F2: tokens (`--ease-expo`, `--ease-camera`, `--t-slow`, `--fs-statement`, `--fs-scene`), the dusk theme, reveals (`data-reveal="rise|fade|rule|wipe"` with `--i`), word masks (`.w`, `.w-in`, `--l`) and `.drift`. F3: the opening and the page-wide pieces. F4 to F12: the nine scenes in the order of the page.
- **`site/home-film/_scenes/preview.html`:** the harness for one scene (`?scene=pool`, `&lang=it`, `&still=1`, `&theme=dusk`).
- **Head:** the inline script sets `html.motion` and removes it after 3 s if `Film.started` is not set, so a failed script leaves the still page.
- **The film:** `https://cdn.blastness.biz/video/1447/BorgoSanto_home2.mp4`, 59.7 s, 1920x1080, 43.2 MB, the hotel's own, on the host the photographs come from. It fades in from black and out to black. In order: the village from the air at dusk, a woman at a window above the land, the roofs from straight above, lavender, a lane with stone steps and blue flowers, the pool's edge, the pool and the badlands from the air, people walking in the lanes, the hills at dusk. Link to it; never download or save it.
- **Helpers for frames:** `/private/tmp/claude-501/s/517817672198/scratchpad/motion/review/` holds `cdp.mjs` (headless Chrome over CDP: `launch()`, `page({size})`, `goto`, `ev`, `shot`, `mouse`, `S`), `montage.mjs`, `crop.mjs` and `panels.mjs`. Copy what you need into your own folder; do not edit the originals. `tools/shot.mjs` does strict full-page checks.

## 4. The opening (owner: opening)

### 4.1 Title card
- Once per visit (sessionStorage `borgo-santo-overture`), only when the page loads at the top, never with reduced motion. The head script decides before the first paint (`html.overture`), so nothing flashes.
- Paper fills the screen below the concept bar, which is never covered. On it: the wordmark, a hairline that draws beneath it, and "Chiusure · Crete Senesi".
- Timing: wordmark rises and fades in over 1.0 s; the hairline draws from 0.3 s over 1.1 s; the place line fades in from 0.5 s. The card lifts once 1.7 s have passed and the first photograph is decoded, at the latest after 3.2 s.
- The lift: the paper rises like a curtain (`clip-path: inset(0 0 100% 0)`, 1.5 s, `--ease-camera`) while the picture beneath settles from scale 1.14 to 1 over 2.6 s.
- Any wheel, touch, key or click lifts it at once (0.6 s). A CSS-only rule hides the card after 4.5 s even if no script runs.

### 4.2 The film fills the screen
- The stage is `100svh`, sticky, inside a track of `100svh + 130svh` (phones `+ 110svh`).
- **Large screens** (48em and wider, no Save-Data, connection not on 2g (the browser's connection guess reads "3g" on many good lines, so the film is tried and a stall watch falls back to the photographs)): the film. Insert the `<video muted playsinline loop preload="auto">` only after `load`. Until it can play, the first photograph moves in a slow push. Start the film past its fade from black (look at frames and choose the second) and dissolve from the photograph over 1.6 s. If it errors or stalls for 6 s, stay with the photographs.
- **Phones, Save-Data, slow connections:** the five photographs as a film: each holds 4.8 s, dissolves over 2.2 s and moves the whole time (scale 1.04 to 1.16 and a drift of up to 2.5 % towards its subject, direction alternating). Keep the old loading rules: later photographs arrive after `load`, one at a time, decoded before they show.
- It never stops for hover or focus. It stops for the Pause button, a hidden tab and when the stage is out of view.
- **On the film, in white:**
  - the header (wordmark, menu, languages, Reserve), over a soft top scrim;
  - one subtitle at the bottom centre, as in a cinema: "An *albergo diffuso*: twelve houses in the lanes of Chiusure." / "Un albergo diffuso: dodici case nei vicoli di Chiusure." Hanken 400, about 1.2rem, "albergo diffuso" in Instrument Serif Italic. It fades in 1.2 s after the card lifts. It is hidden on the still page, where the lede says it;
  - bottom left: "Scroll" / "Scorri" in small caps with a hairline along which a short stroke travels (2.4 s loop);
  - bottom right: the Pause button ("Pause the film" / "Metti in pausa il film", "Play the film" / "Riproduci il film"; with photographs keep the old labels) and a hairline 8rem wide that fills with the film's time. With photographs it also names the place of the current one.
- A bottom scrim keeps the subtitle at 4.5:1 on the brightest frame. Check it.

### 4.3 The film recedes into a print
With `p` the stage's progress:
- `p` 0 to 0.18: subtitle, cue and controls fade and rise 2rem.
- `p` 0.08 to 0.78 (ease in-out): the picture recedes. It keeps playing while it scales and moves from the full screen into a slot on the paper beneath (uniform scale, a translate to the slot's centre, and a `clip-path` inset for the slot's proportion). Measure the slot; compute in px on resize.
- The header turns to ink when `p` passes 0.42.
- On the paper, triggered once and each at its own slow pace: the `h1` in word masks at `p` 0.36, the lede at 0.5, the reserve line at 0.58, the caption under the print at 0.7.
- **At rest, 64em and wider:** the `h1` at `--fs-statement` over columns 1 to 7, its top about a fifth of the screen below the header; the print in columns 8 to 12, 4:5, at most 72svh high, on its mat; the lede at `--fs-lead` under the title; the reserve line under the lede; the caption under the print. The film goes on playing in the print.
- Its caption: "Chiusure. One minute of film: the village from the air, its lanes, the pool and the hills at dusk." / "Chiusure. Un minuto di film: il paese dall’alto, i vicoli, la piscina e le colline al crepuscolo." Credit "Film: Borgo Santo".
- **Phones:** the stage holds the title and the print (full width, 5:4). The lede and the reserve line may follow in normal flow.
- When the track ends, the stage scrolls away with the page.

### 4.4 Page-wide pieces
- **Header:** fixed. White on the film, ink on paper, paper on dusk. After the opening it leaves on scrolling down and returns on scrolling up (0.5 s). The reservation chooser must keep working (`js/main.js`). In-page links land clear of it.
- **Cursor ring** (fine pointers only): a 2.5rem ring that follows the pointer with a glide and grows to 1.8 over links and buttons. The native cursor stays. Hidden until the pointer first moves.
- **Progress** (80em and wider, `aria-hidden`): a hairline 30vh high at the right edge that fills with the page, and the current chapter set vertically: "02 · The houses". Chapters: 01 The hamlet, 02 The houses, 03 The pool, 04 The table, 05 Chiusure, 06 The land, 07 Getting here, 08 Reserve (Italian: Il borgo, Le case, La piscina, La tavola, Chiusure, La terra, Come arrivare, Prenotare).
- **Links:** in the film layer an underline draws from the left on hover and leaves to the right (0.5 s).
- **Reserve** in the header is magnetic within 5rem (at most 0.5rem) on fine pointers.
- **Pause:** the Pause button also stops every drifting picture (`html.is-paused`), and the choice lasts for the visit.

## 5. The scenes

Each scene keeps its section's `id`, heading text, copy, links, photographs, captions and credits. Keep the classes the still page needs.

### 5.1 Three figures (owner: houses)
- 48em and wider: a pinned triptych. Track `100svh + 200svh`. Three panels of 100vw move sideways with `p` (0.06 to 0.94, smooth).
- Each panel: its label in small caps top left; the numeral in Hanken 200, colour `--figure`, `clamp(12rem, 34vw, 34rem)`, line-height 0.8; its unit at the baseline in `--fs-big`; the paragraph bottom right, at most 26em; a hairline at the baseline that draws when the panel is centred.
- The numeral rolls like an odometer when its panel reaches the centre (1.6 s, expo, 150 ms a digit) and moves 8 % slower than its panel. The real number stays in the text.
- Bottom left: "1 / 3" and three ticks.
- Phones: no pin. The panels stack, each numeral at 44vw, rolling as it enters.

### 5.2 The houses (owner: houses)
- The heading as a statement at `--fs-scene` in word masks. The intro rises.
- Behind, very pale (`--creta`), the words "le case" in Instrument Serif Italic at about 16vw, drifting sideways with the scroll (`aria-hidden`).
- Patrizia and Caterina as an asymmetric pair: Patrizia 7 columns, 3:2; Caterina 4 columns, 4:5, starting a third lower. Each opens with `wipe`. They move at different speeds (about 4 % and 10 % of their height) and drift.
- "All twelve, by name" as a cast list: one row a house, the name in Instrument Serif Italic at `clamp(2rem, 1.2rem + 3.4vw, 4.75rem)`, "sleeps 2" in small caps at the right, an arrow that slides in on hover. Hairlines draw, names rise in turn (60 ms apart).
- Fine pointers: the hovered name moves 0.75rem to the right and the other rows fade to 35 %. For Patrizia and Caterina a matted print of their photograph (about 17rem by 21rem, the files already loaded) follows the pointer with a glide and tilts up to 4 degrees with its speed. The other ten have no photograph: nothing follows.
- Every row still links to its house.

### 5.3 The pool (owner: pool)
- Pinned. Track `100svh + 170svh`.
- At `p` 0: paper. Left, the label and the heading as a statement at `--fs-scene`, in word masks. Right (columns 8 to 11), a window of 3:4 onto the pool. The picture is laid out to cover the whole stage and clipped to the window.
- `p` 0.10 to 0.62 (ease in-out): the window opens to the whole screen and covers the words, while the picture settles from scale 1.18 to 1.
- `p` 0.62 to 1: the picture holds the screen and goes on pushing in (to 1.06). At 0.68 a paper card rises bottom left (at most 24em) with the caption, the credit and "Read about the pool".
- Optional, only if it looks real at 1440 and 390: the water moves (2D canvas slices over the water only; no WebGL, the CDN sends no CORS headers). If in doubt, leave it out.
- Phones: the window stands under the words (56vw wide, 3:4) and opens the same way.

### 5.4 The table (owner: land)
- The heading as a statement in word masks.
- A collage about 120vh high: the osteria large (7 columns) top left, the bar (4 columns, 4:5) lower right. The osteria moves 6 % of its height, the bar 18 %: the nearer one faster. Between them in depth, pale, "a tavola" in Instrument Serif Italic at about 16vw drifts sideways (`aria-hidden`).
- The four entries as rows: the name at `--fs-big` on the left, text and link on the right. Hairlines draw, rows rise in turn.

### 5.5 Chiusure at dusk, and the abbey (owner: dusk)
- `Film.theme(section, 'dusk')`: while this section covers the middle of the screen the page turns to ink. Use the tokens only. Check AA for every text colour.
- The heading as a statement in word masks. The village print opens with `wipe` beside its text.
- **The abbey as a pan.** A pinned stage (`100svh` in a track of `100svh + 150svh`). The photograph covers the stage at 135 % of its width or more and travels from its left (the hills) to its right (the abbey) over `p` 0.05 to 0.75, smooth, settling from scale 1.06 to 1. On a phone the same picture at full height gives a long pan.
- At `p` 0.6 a card in the page colours rises bottom left (at most 30em) with "The abbey", its paragraph, the caption and the credit.

### 5.6 The land and getting here (owner: land)
- The page returns to paper.
- "The Crete Senesi are the bed of an ancient sea." at `--fs-statement`, read by scrolling: its words go from 22 % to full ink one after another as the statement crosses the middle of the screen.
- Riders, artichokes and cyclists as a staggered collage: `wipe`, different speeds, drift. Behind, pale, "le crete".
- "Out on the land" as seven rows numbered 01 to 07 (small caps, `--figure`), the text at `--fs-lead`. Hairlines draw, rows rise in turn, a hovered row moves 0.5rem.
- Getting here: the heading as a statement; the distances as rows with leaders; the picture from above opens with `wipe` and stays whole.
- Optional: a route sketch whose lines draw. Only with positions computed from coordinates you verified, labelled as a sketch. If in doubt, leave it out.

### 5.7 Reserve, accessibility and the credits (owner: finale)
- `Film.theme` turns the page to ink from Reserve to the end.
- **The last shot:** a band across the full width, about 38svh high, opening with `wipe`. Large screens: the film again from its last shots (the hills at dusk, about 46 s in), a second `<video>` created only when near. Otherwise the first photograph in a slow push. If the second film is not solid, use the photograph everywhere.
- **Reserve:** three rows. "Reserve" in small caps on the left; "A house", "A table", "Write to us" at `--fs-statement`; the line of text small on the right; a ring of 3.5rem with an arrow. Hairlines draw. On hover the row moves 0.75rem and the ring fills; the ring is magnetic on fine pointers.
- **Accessibility:** quiet, two columns, rising.
- **Credits:** the footer waits beneath the page and is uncovered as the page ends (`position: sticky; bottom: 0` under `main`), if it is shorter than the screen. Rows like end credits, rising 120 ms apart: Photographs · Borgo Santo; Alessandro Coyle. Film · Borgo Santo. Typefaces · Hanken Grotesk; Instrument Serif. Concept · Bettina Ballin. Then the address, contact and company lines as they are, the sentence on the photographs' source, and the wordmark across the full width at the bottom.

## 6. Rules

- **Still page:** without `html.motion` (reduced motion, no script, a failed script, print) the page looks like `site/home/` with reduced motion. New elements that only the film needs are hidden there.
- **Scope:** every moving rule sits under `html.motion` and `@media screen and (prefers-reduced-motion: no-preference)`.
- **Properties:** animate transform, opacity and clip-path. No layout work in the frame loop: measure on resize, write CSS variables.
- **Scrolling:** native. No captured wheel, no scroll snapping, no locked body.
- **No libraries, no new fonts, no new hosts.** No media saved to disk.
- **Access:** the Pause control is reachable by keyboard and labelled in each language. Focus never lands on something hidden. Tab order follows the document. Pinned scenes scroll by keyboard. AA contrast in every state.
- **Speed:** the first load (to `load`) may grow by at most 60 KB over `site/home/` at 1440 and 390. The film starts after `load`. No layout shift. 60 frames a second while scrolling at 1440x900.
- **Robust:** resizing, a reload in mid-page, hash links, back and forward, a hidden tab.
- **Languages:** English and Italian in step. Italian is written, not translated.
- **Copy:** no new facts. New strings are only the ones in this brief. Banned: luxury, unique, authentic, breathtaking, unforgettable, exclusive, oasis, nestled, heart of Tuscany, discover, suite, stars as a claim, apartment; no exclamation marks, no clause dashes, no ellipses; British spelling.
- **Privacy and safety:** no Claude browser pane. Nothing committed, pushed or published. No downloads. Nothing personal sent anywhere.

## 7. Who owns which files

| Owner | Writes | Port |
| --- | --- | --- |
| opening | `site/home-film/index.html` and `it.html` (head, concept bar, header, the hero section, elements appended to `body`), F1 to F3 of `css/film.css`, the core and the opening in `js/film.js` | 8141 |
| houses | `_scenes/figures.*`, `_scenes/houses.*`, the figures and houses parts of `css/film.css` and `js/film.js` | 8142 |
| pool | `_scenes/pool.*`, the pool parts of `css/film.css` and `js/film.js` | 8143 |
| land | `_scenes/table.*`, `_scenes/land.*`, `_scenes/getting.*` and their parts of `css/film.css` and `js/film.js` | 8144 |
| dusk | `_scenes/chiusure.*` and its parts of `css/film.css` and `js/film.js` | 8145 |
| finale | `_scenes/finale.*` (Reserve and accessibility), `_scenes/credits.*` (the footer) and their parts of `css/film.css` and `js/film.js` | 8146 |

- A scene fragment is the complete `<section>` (or `<footer>`) as it will stand in the page: `_scenes/<name>.en.html` and `_scenes/<name>.it.html`. Start from the section in `site/home-film/index.html` and `it.html`; do not edit those two files unless you are the opening.
- Scene script: `Film.part('<name>', () => { ... })` in `js/film.js`, and return at once if the section is missing or `!Film.on`. Its hidden starting states wait for something the script does (a class such as `.is-set` or `.is-film`, or an element it adds), so a scene that fails stands as on the still page.
- Nobody but the opening edits the shared parts of `film.css` (F1 to F3). If a scene needs a shared piece, keep it in the scene's own part and report it.
- Serve the project root on your own port (`python3 -m http.server <port> --directory <root>`) and stop it when you finish.

## 8. Frames, and what to hand back

- Build first, then look. Capture your scene as a filmstrip of 8 to 12 labelled frames in order, at 1440x900 and at 390x844, plus one frame of the still page: `/private/tmp/claude-501/s/517817672198/scratchpad/film/<owner>/desktop.jpg`, `mobile.jpg`, `still.jpg`.
- Look at your own frames as an art director would: is it large, slow, composed, free of clipped descenders, overlaps and empty frames? Improve it at least twice.
- Check: no console errors; the still page unchanged; keyboard and focus; both languages; no sideways scrollbar.
- Aim to finish in about 75 minutes. Leave exhaustive checks to the review, and say what you did not check.

## 9. Decisions

Each builder keeps its own notes file, `briefs/home-film-notes/<owner>.md`: what was chosen, what was left out and why, new strings in both languages, and (the opening only) additions to the core. Nobody edits this brief.
