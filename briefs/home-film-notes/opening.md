# Opening: notes

Owner: opening. Files: `site/home-film/index.html` and `it.html` (head script, hero section, two elements at the end of body), `css/film.css` from F3 on, `js/film.js`. No change to `js/film-core.js`.

## What was chosen

- **Title card** (`html.overture`, set by the head script once a visit via sessionStorage `borgo-santo-overture`, only on a plain navigation at the top with no hash). Wordmark about 38vw wide (16 to 36rem) rises 1.0 s; the hairline draws from 0.3 s over 1.1 s; the place line fades in from 0.5 s. The clock starts when the wordmark image has loaded (at the latest 1.5 s in). The card lifts 1.7 s after that once the first photograph is decoded, and never later than 3.2 s after it. It lifts as a curtain (clip-path, 1.5 s, `--ease-camera`), its contents rising 14vh, while the picture settles from 1.14 to 1 over 2.6 s. Wheel, touch, key or click lift it in 0.6 s. CSS alone hides it after 4.5 s.
- **Film**: inserted after `load` and 1.4 s after the lift, 48em and wider, no Save-Data, effectiveType not 2g (changed at assembly: Chrome reported "3g" on a line that buffered 24 s of film in 9 s, so the film never showed), H.264 supported. Starts at **1.2 s** (the fade from black has ended by 0.8 s), dissolves in over 1.6 s, and **1.6 s before 56.8 s** it dissolves to the photograph and back to 1.2 s, so it never dips to black. If it does not play within 6 s, or stalls for 6 s, or errors, the five photographs take over. Until it plays, the first photograph pushes slowly (1 to 1.09 over 26 s).
- **Photographs as a film** (phones, Save-Data, slow connections, fallback): hold 4.8 s, dissolve 2.2 s, each moves for its whole 9.2 s life from scale 1.04 to 1.16 with a drift of up to 2.5 % that alternates direction. Driven by a film clock in `Film.frame`, so Pause, a hidden tab and the stage leaving the view stop it exactly. Later photographs come after `load`, one at a time, decoded first.
- **Track**: `100svh + 130svh` (phones `+ 110svh`), sticky stage of `100svh`. The concept bar is laid over the top of the film so the film really fills the screen.
- **Recede**: the picture scales and travels uniformly into the slot (p 0.08 to 0.78, in-out). Its frame closes edge by edge; the edge with the longest way to go (left on desktop, bottom on phones) closes on p 0.08 to 0.60, so the film clears the title as it goes and never covers it at rest. The slot is measured; everything is computed in px on resize. The mat (`--mat`, 0.625 to 1.125rem) fades in from p 0.56.
- **Arrivals** (once each): h1 in word masks at p 0.36 (1.9 s), lede at 0.5, reserve line at 0.58 (its rule draws), caption at 0.7. A reload in mid-page shows them at once.
- **At rest, 64em and up**: h1 at `--fs-statement` in columns 1 to 7, the lede at `--fs-lead` (light) and the reserve line under it, the print in columns 8 to 12 at 4:5, at most 72svh, right-aligned, vertically centred, with its caption. Phones: print full width at 5:4, title under it; lede and reserve line follow under the stage (`--tail`).
- **Header**: fixed. White over the film while p < 0.14. On paper with a hairline while the receding film still lies under it, then ink on the paper; solid paper after the opening. It leaves after 24px of scrolling down past the opening and returns after 24px up (0.6 s). This departs from the brief's "ink at p 0.42" because the left edge leads: from p 0.3 on, white words would have stood on paper.
- **Subtitle** fades in 1.2 s after the lift. Contrast measured over 23 frames of the film at 1440x900: worst 6.99:1 (95th percentile), 6.1:1 against the single brightest pixel.
- **Page-wide Pause**: the film's own Pause (white, bottom right, with the film's time on an 8rem hairline; in photograph mode also the place) and a small round paper button fixed bottom right once p > 0.7. Both set `html.is-paused` (pauses every CSS animation) and stop the film; the choice lasts for the visit (`borgo-santo-film-paused`).
- **Cursor ring**: 2.5rem, difference blend, glides (0.2 a frame), 1.8 over links, hidden until the mouse moves. **Reserve** is magnetic within 5rem, at most 0.5rem. **Progress** from 80em: 30vh hairline at the right and the chapter set vertically. **Links**: header nav, reserve line and `.more a` draw an underline from the left and let it leave to the right (standing underlines leave and draw again).
- Keyboard: the film controls come first in the stage. Focus on the title, lede or reserve links brings the print to rest at once, so focus never lands under the film.

## Left out

- The subtitle is `aria-hidden` (the lede says the same).
- In Italian "albergo diffuso" in the subtitle is not set in the serif: it is not a foreign word there.
- The wordmark on the card uses the w=800 logo, a second small request also on the still page (the img is in the markup, hidden).

## New strings

| English | Italian |
| --- | --- |
| An *albergo diffuso*: twelve houses in the lanes of Chiusure. | Un albergo diffuso: dodici case nei vicoli di Chiusure. |
| Scroll | Scorri |
| Pause / Play (visible) | Pausa / Riproduci |
| Pause the film / Play the film | Metti in pausa il film / Riproduci il film |
| (photographs) Pause the photographs / Play the photographs | Metti in pausa la sequenza di fotografie / Riproduci la sequenza di fotografie |
| Chiusure. One minute of film: the village from the air, its lanes, the pool and the hills at dusk. | Chiusure. Un minuto di film: il paese dall’alto, i vicoli, la piscina e le colline al crepuscolo. |
| Film: Borgo Santo | Film: Borgo Santo |
| 01 · The hamlet … 08 · Reserve | 01 · Il borgo … 08 · Prenotare |

## Additions to the core

None. The opening shares its state with the header inside `js/film.js` only.

## For the scene builders

- `.motion .more a` gets the drawn underline from film.css; override in your scene file if a row needs something else.
- `html.is-paused` pauses every CSS animation on the page.
- `scroll-padding-top` under motion is the header height plus 1.5rem.

## Polish round

- **Header through the recede**: it no longer turns into a paper band over the moving film. It stays white on the film until p 0.1, then fades up and out (1.2 s) while the film recedes, and comes back in ink on the paper once the print is at rest (p 0.8). Its words change colour only while it is away. Focus inside it brings it back at once. It turns solid only after the opening, so it no longer flickers between plain and solid on the resting hero. After a jump by an in-page link it stays for a second instead of leaving.
- **Phones at rest**: print, caption, title, sentence and reserve line now stand in one column on the stage, so at 390x844 the rest frame is one composed screen. Where a screen is too short to hold them, they start at the top and the part that runs past the foot follows under the stage (`--tail`, measured). Phones on their side set the title beside the print. Keyboard focus on a hero link brings the print to rest and scrolls the link into view at every width.
- **Caption 48em to 64em**: one column again (it had fallen into a 12-column caption grid).
- **Concept bar**: tighter on phones (two lines at 390, one from 768). Over the film the phone header shows wordmark, language and Reserve; the five chapters return on the paper.
- **Page-wide Pause**: on phones it comes and goes with the header, so it never sits on a line being read; while paused it stays. It rises by `--pause-lift` (set by scenes) with a 1.2 s move.
- **Cursor ring**: leaves with the pointer (window left or blurred) and gives way over the film's controls and Pause.
- **Contracts**: `Film.theme(el, name, { lead, trail })`; `Film.onPicture(key, on)` sets `html[data-header="on-picture"]`, where the header stands as on the film (white, no band, a soft top scrim that fades in over 1.4 s); the dusk tokens are registered with `@property` and fade on `html` over 1.4 s, so the body's own colour transition is gone.
- **Failsafe**: film.js sets `Film.opened` when it has run; the head drops `motion` after 3 s without it, so a failed film.js no longer leaves the hero hidden.
- **Pictures ahead**: each section's lazy pictures turn eager a screen and a half before it arrives.
- Choice links in the Reserve chooser are at least 44 px high; the place name on the film's controls is dropped below 22em.
