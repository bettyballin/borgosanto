/**
 * @file Info boxes, the key to the symbols and the dropdowns: the behaviour behind a tap.
 *
 * Native first. An info box is a popover (popover="auto") opened by its button (popovertarget):
 * the browser gives one box open at a time, a press outside and Escape to close, and Enter and
 * Space on the button. This file only places a box beside its button, inside the viewport, keeps
 * aria-expanded in step, returns the focus to the button when a box closes around it, moves the
 * key into an open dialog (content outside a modal dialog is inert), and opens every dropdown for
 * printing. Where a browser has no popover, the same markup works as a plain disclosure.
 * Nothing here depends on hover. This file prints no text and no figure.
 */

const MARGIN = 8; // space kept to the edge of the viewport
const GAP = 6; // space between a button and its box

const px = (n) => `${Math.round(n)}px`;

const hasPopover = typeof HTMLElement !== "undefined" && Object.prototype.hasOwnProperty.call(HTMLElement.prototype, "popover");

/** The control that opened a popover last, by the id of the popover. */
const invokers = new Map();
let openBox = null;

const invokerOf = (box) => invokers.get(box.id) || document.querySelector(`[popovertarget="${box.id}"]`);
const isOpen = (box) => (hasPopover ? box.matches(":popover-open") : !box.hidden);

/** Puts an info box below its button (above it when there is no room), inside the viewport. */
function place(box, button) {
  if (!box || !button || !box.classList.contains("ib__box")) return;
  const r = button.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  // A box whose button has left the screen (scrolled away, or the window resized) closes, so it
  // never covers a block it does not belong to.
  if (r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw || (r.width === 0 && r.height === 0)) {
    dismiss(box);
    return;
  }
  box.style.left = px(0);
  box.style.top = px(0);
  const b = box.getBoundingClientRect();
  const left = Math.max(MARGIN, Math.min(r.left - MARGIN, vw - b.width - MARGIN));
  let top = r.bottom + GAP;
  if (top + b.height > vh - MARGIN && r.top - GAP - b.height >= MARGIN) top = r.top - GAP - b.height;
  // The box moves with its button; it is not pinned to the edge of the viewport.
  top = Math.max(MARGIN, top);
  box.style.left = px(left);
  box.style.top = px(top);
}

/** Boxes closed by the page (scrolled away, focus moved on): the focus is not pulled back to them. */
const quiet = new WeakSet();

/** Closes an info box without moving the focus. */
function dismiss(box) {
  if (!isOpen(box)) return;
  if (!hasPopover) return hide(box, false);
  quiet.add(box);
  box.hidePopover();
}

function setExpanded(box, open) {
  for (const b of document.querySelectorAll(`[popovertarget="${box.id}"]`)) b.setAttribute("aria-expanded", open ? "true" : "false");
}

/** Boxes that held the focus when they began to close (the browser may move it before "toggle"). */
const heldFocus = new WeakSet();

/** After a box closes: the focus goes back to the control that opened it, if it was inside the box or lost. */
function returnFocus(box) {
  const back = invokerOf(box);
  const a = document.activeElement;
  const had = heldFocus.has(box);
  heldFocus.delete(box);
  if (back && back.isConnected && (had || !a || a === document.body || box.contains(a))) back.focus();
}

/** The key lives where it can be used: inside the open dialog it was called from, else in the body. */
function home(box, invoker) {
  if (box.id !== "key") return;
  const host = (invoker && invoker.closest("dialog")) || document.body;
  if (box.parentNode !== host) host.append(box);
}

function opened(box) {
  setExpanded(box, true);
  if (box.classList.contains("ib__box")) {
    openBox = box;
    place(box, invokerOf(box));
  }
  if (box.id === "key") {
    const close = box.querySelector(".keypanel__close");
    if (close) close.focus();
  }
}

function closed(box) {
  setExpanded(box, false);
  if (openBox === box) openBox = null;
  if (quiet.has(box)) {
    quiet.delete(box);
    heldFocus.delete(box);
  } else returnFocus(box);
}

// ---------------------------------------------------------------------------------------------
// With popover: the browser opens and closes; this follows its toggle events.
// ---------------------------------------------------------------------------------------------

function nativeMode() {
  document.addEventListener(
    "click",
    (e) => {
      const inv = e.target.closest && e.target.closest("[popovertarget]");
      if (!inv) return;
      const id = inv.getAttribute("popovertarget");
      if (inv.getAttribute("popovertargetaction") !== "hide") invokers.set(id, inv);
      const box = document.getElementById(id);
      if (box) home(box, inv);
    },
    true,
  );
  document.addEventListener(
    "beforetoggle",
    (e) => {
      const box = e.target;
      if (e.newState === "closed" && box instanceof HTMLElement && box.hasAttribute("popover") && box.contains(document.activeElement)) heldFocus.add(box);
    },
    true,
  );
  document.addEventListener(
    "toggle",
    (e) => {
      const box = e.target;
      if (!(box instanceof HTMLElement) || !box.hasAttribute("popover")) return;
      if (e.newState === "open") opened(box);
      else closed(box);
    },
    true,
  );
}

// ---------------------------------------------------------------------------------------------
// Without popover: a plain disclosure on the same markup.
// ---------------------------------------------------------------------------------------------

function show(box, inv) {
  for (const other of document.querySelectorAll("[popover]")) if (other !== box && !other.hidden && !other.contains(box)) hide(other, false);
  invokers.set(box.id, inv);
  home(box, inv);
  box.hidden = false;
  opened(box);
}

function hide(box, focus = true) {
  if (box.hidden) return;
  box.hidden = true;
  setExpanded(box, false);
  if (openBox === box) openBox = null;
  if (focus) returnFocus(box);
}

function fallbackMode() {
  document.documentElement.classList.add("no-popover");
  const prepare = (root) => {
    for (const box of root.querySelectorAll("[popover]")) if (!box.dataset.prepared) {
      box.dataset.prepared = "yes";
      box.hidden = true;
    }
  };
  prepare(document);
  new MutationObserver(() => prepare(document)).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("click", (e) => {
    const inv = e.target.closest && e.target.closest("[popovertarget]");
    if (!inv) return;
    const box = document.getElementById(inv.getAttribute("popovertarget"));
    if (!box) return;
    const action = inv.getAttribute("popovertargetaction");
    if (action === "hide" || (action !== "show" && !box.hidden)) hide(box);
    else show(box, inv);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const box = [...document.querySelectorAll("[popover]")].find((b) => !b.hidden);
    if (!box) return;
    e.preventDefault(); // the box closes, not the dialog behind it
    hide(box);
  });
  document.addEventListener("pointerdown", (e) => {
    for (const box of document.querySelectorAll("[popover]")) {
      if (box.hidden || box.contains(e.target)) continue;
      const inv = invokerOf(box);
      if (inv && inv.contains(e.target)) continue;
      hide(box, false);
    }
  });
}

// ---------------------------------------------------------------------------------------------
// Both modes
// ---------------------------------------------------------------------------------------------

let pending = false;
function follow() {
  if (!openBox || pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    if (openBox && isOpen(openBox)) place(openBox, invokerOf(openBox));
  });
}

/** Opens every dropdown for printing and closes again the ones that were closed. */
function printing() {
  let wasClosed = [];
  window.addEventListener("beforeprint", () => {
    wasClosed = [...document.querySelectorAll("details:not([open])")];
    for (const d of wasClosed) d.open = true;
  });
  window.addEventListener("afterprint", () => {
    for (const d of wasClosed) d.open = false;
    wasClosed = [];
  });
}

/** Wires info boxes, the key and the dropdowns for the whole document, including content drawn later. */
export function initDisclosure() {
  if (hasPopover) nativeMode();
  else fallbackMode();
  document.addEventListener("scroll", follow, { passive: true, capture: true });
  // Tabbing on past a box closes it: the focus left both the box and its button.
  document.addEventListener("focusin", (e) => {
    if (!openBox || !isOpen(openBox)) return;
    const inv = invokerOf(openBox);
    const t = e.target;
    if (openBox.contains(t) || (inv && inv.contains(t)) || (t instanceof Element && t.closest("dialog") && !openBox.closest("dialog"))) return;
    dismiss(openBox);
  });
  window.addEventListener("resize", follow);
  printing();
}

export const popoverSupported = hasPopover;
