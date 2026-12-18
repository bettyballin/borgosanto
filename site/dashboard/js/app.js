// Loads the made-up records, builds the view, draws the screen and wires the info buttons and the house details.
// All markup comes from render.js and every figure from model.js; this file prints none.
// The language is the page's: <html lang="it"> draws the Italian view (it.html), any other the English one.
// ?open=house opens the house of the most urgent decision, ?open=info the info text of the book (for captures).
import { buildView } from "./model.js";
import { renderMasthead, renderMain, failed, WORDS } from "./render.js";

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const lang = /^it\b/.test((document.documentElement && document.documentElement.lang) || "") ? "it" : "en";

function fail() {
  $("#main").innerHTML = failed(WORDS[lang].failed, WORDS[lang].ways);
}

function setOpen(button, open) {
  const target = document.getElementById(button.getAttribute("aria-controls"));
  if (!target) return;
  target.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
}
/** One info text and one house open at a time. */
function toggle(button) {
  const open = button.getAttribute("aria-expanded") !== "true";
  const kind = button.classList.contains("hn") ? ".hn" : ".info";
  if (open) $$(`${kind}[aria-expanded="true"]`).forEach((b) => b !== button && setOpen(b, false));
  setOpen(button, open);
}
/** Esc closes whatever is open; focus goes back to the button whose text or detail held it. */
function closeAll() {
  const active = document.activeElement;
  const open = $$('[aria-expanded="true"]');
  const back = open.find((b) => active && document.getElementById(b.getAttribute("aria-controls"))?.contains(active));
  open.forEach((b) => setOpen(b, false));
  if (back) back.focus();
}

/** The plan keeps its words readable at any width: --k is how much the drawing is scaled on screen. */
function fitPlans() {
  for (const svg of $$("svg.plan")) {
    const w = svg.getBoundingClientRect().width;
    if (w) svg.style.setProperty("--k", (w / svg.viewBox.baseVal.width).toFixed(3));
  }
}

function wire() {
  if (globalThis.ResizeObserver) new ResizeObserver(fitPlans).observe($("#main"));
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".info, .hn");
    if (b) { toggle(b); return; }
    const c = e.target.closest(".close");
    if (c) {
      const owner = $(`[aria-controls="${c.closest(".detail").id}"]`);
      setOpen(owner, false);
      owner.focus();
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
}

async function start() {
  let view;
  try {
    const res = await fetch("data/portfolio.json");
    if (!res.ok) throw new Error(`data/portfolio.json: ${res.status}`);
    view = buildView(await res.json(), lang);
    $("#mast").innerHTML = renderMasthead(view);
    $("#main").innerHTML = renderMain(view);
    $("#asof").textContent = view.meta.asOfText;
  } catch {
    // the reason stays out of the console: the page says in words that the figures did not load
    fail();
    return;
  }
  wire();
  const open = new URLSearchParams(location.search).get("open");
  if (open === "house") {
    const id = view.decisions[0]?.pin[0]?.houseId || view.twoWeeks.order[0];
    const b = $(`.hn[aria-controls="d-${id}"]`);
    if (b) setOpen(b, true);
  }
  if (open === "info") setOpen($('.info[aria-controls="i-b"]'), true);
}

start();
