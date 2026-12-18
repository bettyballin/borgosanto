// "How this was made": adds the model's own example sentence and its list of plain words and trade terms.
// Without JavaScript or data the page reads whole without them. <html lang="it"> (about-it.html) takes the Italian view.
import { buildView } from "./model.js";
import { esc } from "./render.js";

const lang = /^it\b/.test((document.documentElement && document.documentElement.lang) || "") ? "it" : "en";
const EXAMPLE = { en: "For example, this morning: ", it: "Per esempio, stamattina: " };

async function start() {
  try {
    const res = await fetch("data/portfolio.json");
    if (!res.ok) return;
    const v = buildView(await res.json(), lang);
    const ex = document.getElementById("ab-example");
    ex.textContent = `${EXAMPLE[lang]}${v.month.sentence}`;
    ex.hidden = false;
    document.getElementById("ab-words-list").innerHTML = v.glossary
      .map((g) => `<div><dt>${esc(g.plain)}</dt><dd><span class="term">${esc(g.term)}.</span> <span class="def">${esc(g.definition)}</span></dd></div>`).join("");
    document.getElementById("ab-words-s").hidden = false;
  } catch {
    // without the model the page reads whole without the example and the words
  }
}
start();
