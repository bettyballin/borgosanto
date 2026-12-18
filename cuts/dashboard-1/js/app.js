/**
 * @file Browser glue: loads the data, calls buildView, renders, and wires the building detail,
 * the evidence, the chart tooltips, and (through disclose.js) the info boxes, the key to the symbols
 * and the dropdowns. All markup comes from render.js; this file prints no figure.
 */
import { buildView } from "./model.js";
import { createScreen } from "./render.js";
import { glyph } from "./icons.js";
import { initDisclosure } from "./disclose.js";

const $ = (sel, root = document) => root.querySelector(sel);
const main = $("#main");
const foot = $("#foot");
const detail = $("#detail");
const evidence = $("#evidence");
const tip = $("#tip");
let screen = null;

// ---------------------------------------------------------------------------------------------
// Charts are drawn at the width their slot has on screen, and again when that width changes.
// ---------------------------------------------------------------------------------------------

function drawCharts(root) {
  if (!screen) return;
  for (const el of root.querySelectorAll("[data-chart]")) {
    const w = Math.floor(el.clientWidth);
    // Room to the left of the slot, up to the edge of the window: a label may run into it.
    const room = Math.max(0, Math.floor(el.getBoundingClientRect().left));
    const key = `${w}:${room}`;
    if (!w || el.dataset.drawnAt === key) continue;
    el.dataset.drawnAt = key;
    el.innerHTML = screen.chart(Number(el.dataset.chart), w, room);
  }
}

let pending = false;
const redraw = () => {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    drawCharts(document);
  });
};

// ---------------------------------------------------------------------------------------------
// Dialogs: the building detail and the evidence. Both are modal <dialog>s: Escape closes the
// top one, focus moves in and goes back to the control that opened it.
// ---------------------------------------------------------------------------------------------

const openers = new Map();

/** Whether a popover is showing (with or without native popover support). */
const boxShown = (box) => {
  if (box.hidden) return false;
  try {
    return box.matches(":popover-open");
  } catch {
    return true;
  }
};

function open(dialog, html, opener) {
  hideTip();
  const body = $(".dlg__body", dialog);
  body.innerHTML = html;
  if (!dialog.open) {
    openers.set(dialog, opener || document.activeElement);
    dialog.showModal();
  }
  body.scrollTop = 0;
  drawCharts(dialog);
  const close = $("[data-close]", dialog);
  if (close) close.focus();
}

for (const dialog of [detail, evidence]) {
  dialog.addEventListener("close", () => {
    hideTip();
    let back = openers.get(dialog);
    openers.delete(dialog);
    // Opened from a figure inside an info box: the box closed when the dialog opened, so the
    // focus goes back to the button of that box.
    const box = back && back.closest && back.closest("[popover]");
    if (box && !boxShown(box)) back = document.querySelector(`[popovertarget="${box.id}"]`) || back;
    if (back && back.isConnected) back.focus();
  });
  // A press on the backdrop (outside the body) closes the dialog.
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}

function openBuilding(id, opener) {
  if (evidence.open) evidence.close();
  open(detail, screen.building(id), opener);
}

function openEvidence(button) {
  open(evidence, screen.evidence(Number(button.dataset.evidence)), button);
}

document.addEventListener("click", (e) => {
  if (!screen) return;
  const ev = e.target.closest("[data-evidence]");
  if (ev) {
    openEvidence(ev);
    return;
  }
  const b = e.target.closest("[data-building]");
  if (b) {
    openBuilding(b.dataset.building, b);
    return;
  }
  // A link to a dropdown on the page opens it (the header's alerts line).
  const jump = e.target.closest('a[href^="#"]');
  if (jump) {
    const target = document.getElementById(jump.getAttribute("href").slice(1));
    if (target && target.tagName === "DETAILS") target.open = true;
  }
  const close = e.target.closest("[data-close]");
  if (close) {
    close.closest("dialog").close();
    return;
  }
  // A press anywhere else on a row that stands for a building opens it too (mouse convenience;
  // the keyboard uses the name button of the row).
  const row = e.target.closest("[data-row-building]");
  if (row && !e.target.closest("button, a, summary, details, .ib, [popover]")) openBuilding(row.dataset.rowBuilding, $("[data-building]", row));
});

// ---------------------------------------------------------------------------------------------
// Tooltips: a readout for chart marks. They add detail; every value is also in a table view.
// ---------------------------------------------------------------------------------------------

function showTip(el, x, y) {
  const text = el.getAttribute("data-tip");
  if (!text) return;
  const host = el.closest("dialog") || document.body;
  if (tip.parentNode !== host) host.append(tip);
  tip.textContent = text;
  tip.hidden = false;
  const r = tip.getBoundingClientRect();
  const left = Math.min(window.innerWidth - r.width - 8, Math.max(8, x + 14));
  const top = y + 18 + r.height > window.innerHeight ? y - r.height - 12 : y + 18;
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}

function hideTip() {
  tip.hidden = true;
}

document.addEventListener("pointermove", (e) => {
  const el = e.target.closest && e.target.closest("[data-tip]");
  if (el) showTip(el, e.clientX, e.clientY);
  else if (!tip.hidden) hideTip();
});
document.addEventListener("pointerleave", hideTip);
document.addEventListener("scroll", hideTip, { passive: true, capture: true });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideTip();
});

// ---------------------------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------------------------

/** One plain sentence in place of the dashboard. */
function fail(sentence) {
  screen = null;
  main.innerHTML = `<p class="failed" role="alert">${sentence}</p>`;
  foot.innerHTML = "";
  main.removeAttribute("aria-busy");
}

async function start() {
  let data;
  try {
    const res = await fetch("data/portfolio.json");
    if (!res.ok) throw new Error(res.statusText);
    data = await res.json();
  } catch (err) {
    fail("The portfolio data could not be loaded: open this page through a web server, not as a file.");
    return;
  }
  try {
    const view = buildView(data);
    screen = createScreen(view, data);
    const top = screen.top();
    $("[data-slot=title]").textContent = top.title;
    $("[data-slot=place]").textContent = top.place;
    $("[data-slot=asof]").textContent = top.asof;
    main.innerHTML = screen.page();
    foot.innerHTML = screen.footer();
    document.body.insertAdjacentHTML("beforeend", screen.key());
    const keyOpen = $("[data-slot=key]");
    if (keyOpen) {
      keyOpen.insertAdjacentHTML("afterbegin", glyph("key"));
      keyOpen.hidden = false;
    }
  } catch (err) {
    fail("The portfolio data was loaded but could not be read, so the dashboard cannot be drawn.");
    return;
  }
  main.removeAttribute("aria-busy");
  drawCharts(document);
  new ResizeObserver(redraw).observe(document.documentElement);
}

initDisclosure();
start();
