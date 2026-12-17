# The pool (brief 5.3) · notes of the pool builder

Files: `site/home-film/_scenes/pool.en.html`, `pool.it.html`, `css/scenes/pool.css`, `js/scenes/pool.js`.

## What was chosen

- **Pin.** The section keeps its id and classes. Three wrappers are added: `.pool-track` (100svh + 170svh), `.pool-stage` (sticky, 100svh, `overflow: clip`) and `.pool-words` (the paper). There is also an empty `.pool-window` that only marks where the window stands. When the page stands still, all three wrappers are `display: contents` and the window is `display: none`, so the section's boxes match `site/home/` to the pixel at 1440 and 390.
- **Gate.** The film layout needs `.is-film` on the section, which `pool.js` sets. It also needs `html.motion` and `prefers-reduced-motion: no-preference`. If the scene script fails, the section stays still.
- **Paper (p 0).**
  - On landscape screens from 48em: the label and its rule stand on the window's top edge. The statement's last baseline sits on the window's foot. Words are in columns 1 to 7, the window (3:4) in columns 8 to 11, at most `100svh - 4.5rem - 6rem` high.
  - Statement size: `min(--fs-scene, 9.6svh)` on landscape screens, `min(--fs-scene, 5.4svh)` with a measure of 10.5em on phones and portrait tablets.
  - Phones and portrait tablets: the window stands under the words, right-aligned, `min(56vw, 38svh)` wide.
- **Entrance.** The statement rises in word masks (`Film.split`), and the label rises. The window wipes open upwards from its foot over 1.8 s (ease in-out) as the stage enters, while the picture settles from 1.07× extra.
- **The move.** p 0.10 to 0.62 (ease in-out): the clip-path inset goes from the window's rectangle to 0. The picture settles from 1.18 to 1. It also pans: in the closed window it is centred on the cypress (photo point 0.578, 0.69); at rest it centres on photo point 0.56, 0.6, so on a portrait screen the cypress and the water are in view. Each frame the translation is clamped so the picture always covers the open part of the window, so no edge ever shows. The words drift up 2.5vh as they are covered.
- **Hold.** p 0.62 to 1: the picture pushes in to 1.06 (smooth).
- **The card.**
  - It rises at p 0.68: paper, bottom left, at most 24rem wide, on the page frame's left edge. Rise: opacity 1.2 s `--ease-out`, translate 2.5rem over 1.6 s `--ease-expo`. It leaves below p 0.64 over 0.9 s.
  - It holds the caption, the credit and the link "Read about the pool", which the script moves from `.head` into the figcaption.
- **Never dead.** While the scene is near and not paused (`html.is-paused`, hidden tab), the picture breathes: +1.4 % scale over 22 s, ±0.4 % sideways over 31 s.
- **Sharpness.** The photograph is laid out at its largest size (cover × 1.18) and is only ever scaled down by transform (`will-change: transform`), so it never rasterises soft. `sizes` is set in px to that box, so 1440 loads the 1920w file and 390@2x also gets 1920w.
- **Per frame.** The script writes one clip-path (only when it changes), one transform and `--pool-t`. It measures only on resize, through `Film.scene({ measure })`.
- **Keyboard.** Focusing the card's link anywhere in the scene shows the card at once and moves the scroll to p 0.8, so focus never lands on something hidden.

## Left out, and why

- **Moving water.** I tried it: a 2D canvas of 2px row slices over the water band, shifted by a swell that grows towards the viewer, in the same box and under the same transform as the photograph. In frames it showed a seam at the band's top and a sideways offset against the photograph, and the cypress reflection broke into combed steps. It read as an effect, not as water, so I removed it (brief: "If in doubt, leave it out").
- **The old `data-panel-sizes` attribute.** It was left over from the old motion layer, which `home-film` no longer has. The scene sets `sizes` itself.

## New strings

None. Every visible string is the section's existing copy.

## For the assembler

- Replace the pool section in `index.html` and `it.html` with the fragments (the indentation already matches `main`). Link `css/scenes/pool.css` after `film.css` and `js/scenes/pool.js` (defer) after `film-core.js`.
- The pinned stage leaves 4.5rem at the top for the fixed header. At p ≥ 0.62 the header sits over the photograph, so the opening's header logic decides its colour there (white on picture would suit).
- No shared piece was added to the core or to `film.css`.

## Polish round

- The statement is set at most 8.4svh on landscape screens, so the label, the statement and the 3:4 window stand as one frame inside the stage at 1280x720 and 1440x900 in both languages. The section has no top padding in the film and a link to #the-pool lands on the pinned stage itself.
- The picture is fetched and decoded while the houses are on screen (it drops `loading=lazy` once the pool is within two and a half screens). The window opens only once the picture is decoded, so it never opens on a grey frame.
- The push is capped so the 1920px photograph is never shown wider than 2400px (1.25 times); from 2400px wide there is no push.
- From 64em the card is about a third of the screen (up to 34rem) with its first line at the lead size, and it stands under the header on the trees and the sky, clear of the horizon and the still edge. It waits for the picture.
- While the open picture lies behind the header, the scene calls `Film.onPicture('pool', true)`, and false otherwise.
- The hand-over to the table: once the picture holds the screen the words under it step out. When the stage lets go, the card steps back and the picture closes from its foot half again as fast as the page rises, like a shutter going up, so the table follows on clean paper with no strip of picture left behind and no more than half a screen of bare paper.
- The script starts only if `window.Film` exists.
