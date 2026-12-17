# Edits made by the engine fixer that was interrupted on 17 December (recovered from its log)

It was stopped by a restart of the computer while it ran its closing checks. It wrote no report and no notes.


## 1. 2026-12-17T08:08:09.528Z Edit /Users/bettinaballin/Documents/code/borgo-santo/site/home-film/css/film.css
OLD:
```
      animation-range: entry 0% entry 70%;
    }

    @keyframes credits-under {
```
NEW:
```
      animation-range: entry 0% entry 70%;
    }

    /* these follow the scroll, not the clock: Pause leaves them running, or a paused
       credit roll would keep the time it had before its range began and stay hidden */
    .motion.is-paused .site-footer.is-under > .wrap,
    .motion.is-paused .site-footer.is-under::after,
    .motion.is-paused .site-footer.is-under .credits-mark img {
      animation-play-state: running !important;
    }

    @keyframes credits-under {
```


## 2. 2026-12-17T08:08:21.387Z shell
```
cd /Users/bettinaballin/Documents/code/borgo-santo/site/home-film; python3 - <<'EOF'
p='css/film.css'
s=open(p).read().split('\n')
targets=[396,1301,1978,2646]
for t in sorted(targets, reverse=True):
    line=s[t-1]
    assert line.strip()=='height: 100svh;', (t,line)
    ind=line[:len(line)-len(line.lstrip())]
    s.insert(t, ind+'height: 100dvh;')
open(p,'w').write('\n'.join(s))
EOF
grep -n "100dvh" css/film.css
```


## 3. 2026-12-17T08:08:44.149Z shell
```
cd /Users/bettinaballin/Documents/code/borgo-santo/site/home-film; python3 - <<'EOF'
p='js/film.js'
s=open(p).read()
def rep(a,b):
    global s
    assert s.count(a)==1, a
    s=s.replace(a,b)
rep("""  const measure = (el, st) => {
    const vw = st.vw;
    const vh = st.vh;
""","""  let asked = 0;          // the widest sizes written so far, px
  const measure = (el, st) => {
    const vw = st.vw;
    // the stage's own height: on a phone it stays the small viewport's while the
    // browser's bar comes and goes, and innerHeight does not
    const vh = stage.clientHeight || st.vh;
""")
rep("""    img.sizes = W + 'px';

    // vertically""","""    // only ever larger: a bar that comes and goes must not make the browser fetch again
    if (W > asked) { asked = W; img.sizes = W + 'px'; }

    // vertically""")
rep("""    // ask for the file that fills that box at this screen's density (up to 1920w)
    img.sizes = Math.ceil(iw) + 'px';""","""    // ask for the file that fills that box at this screen's density (up to 1920w); only
    // ever larger, so a phone's bar that comes and goes does not fetch the picture again
    if (Math.ceil(iw) > asked) { asked = Math.ceil(iw); img.sizes = asked + 'px'; }""")
rep("""  let lastY = -1;

  const measure = () => {
    const tr = track.getBoundingClientRect();""","""  let lastY = -1;
  let asked = 0;         // the widest sizes written so far, px

  const measure = () => {
    const tr = track.getBoundingClientRect();""")
rep("""  addEventListener('resize', () => { dirty = true; for (const el of splits) index(el); });""","""  // a phone's browser bar fires resize while scrolling; the split headings' lines
  // depend on the width only, so they are measured again only when it changes
  let lastW = root.clientWidth;
  addEventListener('resize', () => {
    dirty = true;
    if (root.clientWidth !== lastW) { lastW = root.clientWidth; for (const el of splits) index(el); }
  });""")
open(p,'w').write(s)
EOF
grep -n "asked" js/film.js; grep -n "const root\|let root" js/film.js | head
```


## 4. 2026-12-17T08:11:01.276Z Edit /Users/bettinaballin/Documents/code/borgo-santo/site/home-film/css/film.css
OLD:
```
  .motion .chiusure.is-set .pan {
    display: block;
```
NEW:
```
  /* until the first measure has set the bleed, the pan stands one margin to the right:
     the section clips it, so the page never scrolls sideways in any state */
  .motion .chiusure.is-set {
    overflow-x: clip;
  }

  .motion .chiusure.is-set .pan {
    display: block;
```


## 5. 2026-12-17T08:13:11.390Z shell
```
cd /Users/bettinaballin/Documents/code/borgo-santo/site/home-film; python3 - <<'EOF'
p='css/film.css'
s=open(p).read()
def rep(a,b):
    global s
    assert s.count(a)==1, a
    s=s.replace(a,b)
rep("""  .motion .film-pause:hover {
    border-color: var(--ink);
  }
""","""  /* hover only where a pointer hovers: a touch screen keeps :hover after a tap */
  @media (hover: hover) and (pointer: fine) {
    .motion .film-pause:hover {
      border-color: var(--ink);
    }
  }
""")
rep("""  .motion :is(.site-nav a):hover {
    text-decoration: none;
    background-position-x: 0;
    background-size: 100% 1px;
  }
""","""  @media (hover: hover) and (pointer: fine) {
    .motion :is(.site-nav a):hover {
      text-decoration: none;
      background-position-x: 0;
      background-size: 100% 1px;
    }
  }
""")
rep("""  .motion :is(.reserve-line a, .more a):hover {
    animation: link-redraw 1s var(--ease-camera);
  }
""","""  @media (hover: hover) and (pointer: fine) {
    .motion :is(.reserve-line a, .more a):hover {
      animation: link-redraw 1s var(--ease-camera);
    }
  }
""")
rep("""  /* a row in hand: it moves 0.75rem, the ring fills, the arrow turns to the page colour */
  .motion .booking-choice:hover .booking-mark,
  .motion .booking-choice:hover .booking-note,
  .motion .booking-choice:has(.booking-word:focus-visible) .booking-mark,
  .motion .booking-choice:has(.booking-word:focus-visible) .booking-note {
    translate: 0.75rem 0;
  }

  .motion .booking-choice:hover .booking-ring,
  .motion .booking-choice:has(.booking-word:focus-visible) .booking-ring {
    color: var(--paper);
  }

  .motion .booking-choice:hover .booking-ring::before,
  .motion .booking-choice:has(.booking-word:focus-visible) .booking-ring::before {
    transform: scale(1);
  }

  .motion .booking-choice.is-in:hover .booking-ring-arrow,
  .motion .booking-choice.is-in:has(.booking-word:focus-visible) .booking-ring-arrow {
    transform: translateX(0.1875rem);
    transition-delay: 0ms;
  }
""","""  /* a row in hand: it moves 0.75rem, the ring fills, the arrow turns to the page colour.
     Hover only where a pointer hovers (a touch screen keeps :hover after a tap); focus in
     rules of their own, so a browser without :has() still keeps the hover */
  @media (hover: hover) and (pointer: fine) {
    .motion .booking-choice:hover .booking-mark,
    .motion .booking-choice:hover .booking-note {
      translate: 0.75rem 0;
    }

    .motion .booking-choice:hover .booking-ring {
      color: var(--paper);
    }

    .motion .booking-choice:hover .booking-ring::before {
      transform: scale(1);
    }

    .motion .booking-choice.is-in:hover .booking-ring-arrow {
      transform: translateX(0.1875rem);
      transition-delay: 0ms;
    }
  }

  .motion .booking-choice:has(.booking-word:focus-visible) .booking-mark,
  .motion .booking-choice:has(.booking-word:focus-visible) .booking-note {
    translate: 0.75rem 0;
  }

  .motion .booking-choice:has(.booking-word:focus-visible) .booking-ring {
    color: var(--paper);
  }

  .motion .booking-choice:has(.booking-word:focus-visible) .booking-ring::before {
    transform: scale(1);
  }

  .motion .booking-choice.is-in:has(.booking-word:focus-visible) .booking-ring-arrow {
    transform: translateX(0.1875rem);
    transition-delay: 0ms;
  }
""")
open(p,'w').write(s)
EOF
```


## 6. 2026-12-17T08:13:19.170Z shell
```
cd /Users/bettinaballin/Documents/code/borgo-santo/site/home-film; python3 - <<'EOF'
p='js/film.js'
s=open(p).read()
a="""      Film.frame((st) => {
        const y = st.y;
        const p = heroScene"""
b="""      Film.frame((st) => {
        // never past the end: a pull past it springs back, and that is not a scroll up
        const y = Math.min(st.y, docH);
        const p = heroScene"""
assert s.count(a)==1
s=s.replace(a,b)
open(p,'w').write(s)
EOF
grep -n "pointerleave\|mouseleave" js/film.js
```


## 7. 2026-12-17T08:13:34.370Z shell
```
cd /Users/bettinaballin/Documents/code/borgo-santo/site/home-film; python3 - <<'EOF'
p='js/film.js'
s=open(p).read()
a="""        docH = Math.max(1, root.scrollHeight - state.vh);"""
b="""        // innerHeight, not state.vh: on resize this runs before the core has measured again
        docH = Math.max(1, root.scrollHeight - innerHeight);"""
assert s.count(a)==1
s=s.replace(a,b)
open(p,'w').write(s)
EOF
sed -n 2050,2075p js/film.js; sed -n 865,880p js/film.js
```


## 8. 2026-12-17T08:13:36.507Z shell
```
cd /Users/bettinaballin/Documents/code/borgo-santo/site/home-film; sed -i '' "s|    document.addEventListener('pointerleave', () => { px = -1e5; py = -1e5; });|    root.addEventListener('mouseleave', () => { px = -1e5; py = -1e5; });|" js/film.js; grep -n "mouseleave" js/film.js; sed -n 1870,1900p js/film.js | grep -n "root" 
```


## 9. 2026-12-17T08:14:04.511Z shell
```
cd /Users/bettinaballin/Documents/code/borgo-santo/site/home-film; python3 - <<'EOF'
p='css/film.css'
s=open(p).read()
for a in ["  .houses-print {\n","  .houses-print.is-on {\n","  .houses-print img {\n","  .houses-print img.is-on {\n"]:
    assert s.count(a)==1, a
    s=s.replace(a, a.replace('  .houses-print','  .motion .houses-print'))
a="""  /* 5. The print that follows the pointer (Patrizia and Caterina only); houses.js
     sizes it to the label's column */"""
assert s.count(a)==1
s=s.replace(a,"""  /* 5. The print that follows the pointer (Patrizia and Caterina only); the houses
     scene in js/film.js sizes it to the label's column */""")
open(p,'w').write(s)
EOF
cd ..; grep -rn "scenes/\|film-core\|houses\.js\|pool\.js\|table\.js\|chiusure\.js\|land\.js\|getting\.js\|finale\.js\|credits\.js\|figures\.js\|_scenes\|opening\.js\|motion\.js" home-film/ | grep -v "^home-film/fonts" 
```


## 10. 2026-12-17T08:14:14.133Z shell
```
cd /Users/bettinaballin/Documents/code/borgo-santo/site/home-film; python3 - <<'EOF'
import io
def edit(p, pairs):
    s=open(p, encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a)
        s=s.replace(a,b)
    open(p,'w', encoding='utf-8').write(s)
edit('index.html',[
 ("(js/scenes/pool.js, css/scenes/pool.css)","(the pool scene in js/film.js and css/film.css)"),
 ("(css/scenes/finale.css). js/scenes/finale.js plays","(css/film.css). On large screens the finale scene in js/film.js plays"),
 ("in it on large screens. -->","in it. -->"),
 ("(css/scenes/credits.css)","(css/film.css)"),
])
edit('it.html',[
 ("(js/scenes/pool.js, css/scenes/pool.css)","(la scena della piscina in js/film.js e css/film.css)"),
 ("(css/scenes/finale.css). Sugli schermi grandi js/scenes/finale.js vi proietta","(css/film.css). Sugli schermi grandi la scena finale in js/film.js vi proietta"),
 ("(css/scenes/credits.css)","(css/film.css)"),
])
edit('css/style.css',[("   css/film.css and css/scenes/, and needs html.motion","   css/film.css, and needs html.motion")])
edit('css/film.css',[
 ("     pool.js writes --pool-clip","     The pool scene in js/film.js writes --pool-clip"),
 ("   Owner: dusk. Markup: _scenes/chiusure.en.html and .it.html. Script:","   Owner: dusk. Markup: the Chiusure section of index.html and it.html. Script:"),
])
EOF
sed -n 657p index.html; sed -n 657p it.html
```


## 11. 2026-12-17T08:14:44.400Z shell
```
cd /Users/bettinaballin/Documents/code/borgo-santo/site/home-film; for f in index.html it.html; do sed -n 472p $f | cat -A 2>/dev/null | head -1 || true; done; python3 - <<'EOF'
import re
for p in ['index.html','it.html']:
    s=open(p,encoding='utf-8').read()
    n0=len(s)
    s=s.replace('<img class="brand-mark" data-wordmark src=','<img class="brand-mark" src=',1)
    s=re.sub(r'<summary data-reserve>','<summary>',s,count=1)
    s,k=re.subn(r'\n[ ]*data-panel-sizes="[^"]*"','',s)
    print(p,k)
    open(p,'w',encoding='utf-8').write(s)
EOF
grep -n "data-wordmark\|data-reserve\|data-panel-sizes" index.html it.html; sed -n 466,474p index.html
```
