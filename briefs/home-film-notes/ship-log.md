# Ship log: second cut (17 December 2026)

What was done to make the film page the home page.

- Isabella's row carries the stand-in photograph the applicant chose (`/storage/1447/top/1920-Ortensia_1.jpg`, 55% 50%), in English and Italian. All twelve house names now show a print. A test in `tests/home.test.mjs` checks twelve rows, twelve different photographs.
- Moved: `site/home` (the page before the film) to `cuts/0-still`; `site/home-film` to `site/home`; a copy of that to `cuts/2` (the second cut, frozen).
- `tools/publish/build.sh` and the helpers in `tools/look/` now point at `site/home`. README updated.
- First load, measured with `tools/look/first-load.mjs` (up to the load event, without the film, local text gzipped): 435 KB at 1440 px, 316 KB on a phone. The brand notes say "about 440 KB at 1440 px, 320 KB on a phone". After load the page fetches the scene photographs one by one while idle (about 2.2 MB at 1440, 1.5 MB on a phone within 20 s; not with Save-Data or on 2g).

Checked before the move (from `site/home-film`) and after it (from `site/home`):

- `npm test`: 95 of 95 pass.
- `tools/look/quick.mjs` at 1440x900, 1280x720, 768x1024, 390x844 and 320x640, English and Italian: no console error, no failed request, no sideways overflow, the opening reaches `is-open`.
- `tools/look/houses-hover.mjs` at 1440x900 with a moving mouse: twelve of twelve prints, each its own file, none over the label or the header; the ring stands 0 to 1 px from the pointer.
- The abbey scene at 1440x900: the photograph spans the full width at every stop, the card stands whole at 40 px from the left edge, no sideways overflow.
- Sheets looked at: `shots/cut-2/` (desktop-en, mobile-en, the-opening, house-names, the-abbey, getting-here).

Open after this cut (in work as "Finish round 4", see polish.md):

- Four photographs are enlarged beyond their file in the film layout (Caterina 2.1x, the bar 1.8x, two in the land 1.45x) and look soft; the closing photograph 1.27x.
- The Pause control covers the footer wordmark at 1280 px and text on phones held sideways.
- After a resize the old print can stay; at 1280 px and below it stands past the page margin.

Not tested: Safari and Firefox (read only, see safari-hand-test.md). Pointer effects were driven with synthetic mouse events in headless Chrome.
