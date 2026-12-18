// "How this was made": adds the model's own example sentence and its list of plain words and trade terms.
// Without JavaScript or data the page reads whole without them.
import { buildView } from "./model.js";
import { esc } from "./render.js";

async function start() {
  try {
    const res = await fetch("data/portfolio.json");
    if (!res.ok) return;
    const v = buildView(await res.json());
    const ex = document.getElementById("ab-example");
    ex.textContent = `For example, this morning: ${v.month.sentence}`;
    ex.hidden = false;
    document.getElementById("ab-words-list").innerHTML = v.glossary
      .map((g) => `<div><dt>${esc(g.plain)}</dt><dd><span class="term">${esc(g.term)}.</span> <span class="def">${esc(g.definition)}</span></dd></div>`).join("");
    document.getElementById("ab-words-s").hidden = false;
  } catch {
    // without the model the page reads whole without the example and the words
  }
}
start();
