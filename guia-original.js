"use strict";

const pdf = "assets/guia-proteccion-datos-ambito-educativo.pdf";
const get = id => document.getElementById(id);
const query = get("guia-query");
const theme = get("guia-tema");
const results = get("guia-results");
document.querySelector(".guide-chapters").open = matchMedia("(min-width: 721px)").matches;
const chapters = [...document.querySelectorAll(".guide-index a[data-page]")];
const keys = ["introduccio", "conceptes", "principis", "seguretat", "recollida", "imatge", "acces", "digital", "ia", "comunitat", "drets", "personal", "jurisprudencia", "recursos", "normativa"];
const tags = ["Abast", "Conceptes", "Legitimació", "Seguretat", "Recollida", "Imatges", "Accés i publicació", "Entorns digitals", "Intel·ligència artificial", "AFA", "Drets", "Personal", "Jurisprudència", "Recursos", "Normativa"];
const topics = new Map(keys.map((key, index) => [key, {tag: tags[index], anchor: chapters[index]}]));
const extras = {
  base: "Responsable i registre del tractament", recollida: "Recollida de dades al centre",
  seguretat: "Gestió de bretxes", imatge: "Imatges i gravacions", acces: "Publicació i accés",
  plataformes: "Plataformes educatives", aidf: "AIPD i AIDF", comunitat: "AFA i personal",
  drets: "Exercici de drets", "fonts-apdcat": "Documents de l’APDCAT", normes: "Marc normatiu de consulta",
};
const synonyms = {
  bretxa: ["brecha"], bretxes: ["brechas"], gravacio: ["grabacion"], gravacions: ["grabaciones"],
  imatges: ["imagenes"], fotografia: ["fotografia"], qualificacions: ["calificaciones"], notes: ["calificaciones"],
  drets: ["derecho"], supressio: ["supresion"], encarregat: ["encargado"], alumnat: ["alumnado"],
  recollida: ["recogida"], menjador: ["comedor"], "preinscripcio": ["preinscripcion"],
  consentiment: ["consentimiento"], empremta: ["huella"], "aplicacio": ["aplicacion", "app"],
  "correccio": ["correccion"], "buidatge": ["extraccion"], nota: ["calificacion"], escola: ["centro educativo"],
  aipd: ["eipd", "evaluacion de impacto"], aidf: ["derechos fundamentales"],
};

function normalize(text) {
  return text.replace(/-\s*\n\s*(?=\p{L})/gu, "")
    .normalize("NFD").replace(/\p{Diacritic}/gu, "")
    .toLowerCase().replace(/[’‘]/gu, "\'").replace(/\s+/gu, " ").trim();
}

function element(tag, value = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function link(label, href) {
  const anchor = element("a", label);
  anchor.href = href;
  return anchor;
}

const originalById = new Map(apartatsGuia.map(item => [item.id, item]));
const caById = new Map(typeof apartatsGuiaCa !== "undefined" ? apartatsGuiaCa.map(item => [item.id, item]) : []);
const hasCatalan = caById.size === originalById.size && apartatsGuia.every(item => {
  const ca = caById.get(item.id);
  return ca && ca.tema === item.tema && ca.pagina === item.pagina && ca.blocs.length === item.blocs.length &&
    ca.blocs.every((block, i) => block[0] === item.blocs[i][0] && block[1] === item.blocs[i][1] && block[2].trim());
});
const language = get("guia-llengua");
language.value = hasCatalan ? "ca" : "es";
language.querySelector('option[value="ca"]').disabled = !hasCatalan;
get("guia-nota-traduccio").hidden = !hasCatalan;
get("guia-nota-original").hidden = hasCatalan;

function makeEntries() {
  const useCa = language.value === "ca" && hasCatalan;
  const source = useCa ? apartatsGuiaCa : apartatsGuia;
  return source.filter(item => item.id !== "seguretat-6").map(item => {
    const original = originalById.get(item.id);
    const titol = item.id === "seguretat-7"
      ? (useCa ? "Compliment de l’Esquema Nacional de Seguretat (ENS) per part de les administracions i els centres educatius" :
        "Cumplimiento por las Administraciones y los centros educativos del Esquema Nacional de Seguridad (ENS).")
      : item.titol;
    return {
      ...item, titol, lang: useCa ? "ca" : "es", original,
      end: Math.max(item.pagina, ...item.blocs.map(([page]) => page)),
      title: normalize(titol + " " + original.titol),
      text: normalize(item.blocs.map(([, , text]) => text).join(" ") + " " +
        original.blocs.map(([, , text]) => text).join(" ")),
    };
  });
}
let entries = makeEntries();

function queryTerms() {
  const input = query.value.trim();
  if (input.startsWith('"') && input.endsWith('"')) {
    const phrase = normalize(input.slice(1, -1));
    return phrase ? [[phrase]] : [];
  }
  return (normalize(input).match(/[\p{L}\p{N}]+/gu) || []).map(word => [word, ...(Object.hasOwn(synonyms, word) ? synonyms[word] : [])]);
}

function score(item, terms) {
  let total = 0;
  for (const choices of terms) {
    if (choices.some(word => item.title.includes(word))) total += 4;
    else if (choices.some(word => item.text.includes(word))) total++;
    else return -1;
  }
  return total;
}

function details(item, terms) {
  if (!item.blocs.length) {
    const heading = element("h3", item.titol, "guide-section-heading");
    heading.id = item.id;
    heading.lang = item.lang;
    heading.tabIndex = -1;
    return heading;
  }
  const row = element("details", "", "entry guide-entry");
  row.id = item.id;
  row.dataset.topic = item.tema;
  const summary = element("summary");
  const title = element("span", item.titol, "entry-title");
  title.lang = item.lang;
  const tag = element("span", topics.get(item.tema).tag, "guide-tag");
  const range = item.end === item.pagina ? `p. ${item.pagina}` : `p. ${item.pagina}–${item.end}`;
  summary.append(title, tag, element("span", range, "guide-range"));
  if (terms.length) {
    const found = item.blocs.find(([, , text], i) => terms.some(choices => choices.some(word => normalize(text + " " + item.original.blocs[i][2]).includes(word))));
    if (found) {
      const excerpt = element("span", found[2].length > 165 ? found[2].slice(0, 165).replace(/\s+\S*$/, "") + "…" : found[2], "guide-excerpt");
      excerpt.lang = item.lang;
      summary.append(excerpt);
    }
  }
  row.append(summary);
  row.addEventListener("toggle", () => buildAnswer(row, item));
  return row;
}

function buildAnswer(row, item) {
  if (!row.open || row.querySelector(".entry-body")) return;
  const body = element("div", "", "entry-body guide-answer");
  const documentLink = link("Obriu aquest apartat al PDF original", `${pdf}#page=${item.pagina + 1}`);
  documentLink.hreflang = "es";
  const references = element("p", "", "guide-source");
  references.append(documentLink);
  for (const topic of topics.get(item.tema).anchor.dataset.context.split(",").filter(Boolean)) {
    references.append(" - ", link(extras[topic], `correspondencies.html#${topic}`));
  }
  references.append(" - ", link("Enllaç directe", `#apartat=${item.id}`));
  body.append(references);
  const original = element("div");
  original.lang = item.lang;
  let list, previous, previousSource;
  const bullets = /^[◥▪•●□►]\s*/u;
  const numbered = /^(\d+)\.\s+/u;
  for (const [i, [page, kind, text]] of item.blocs.entries()) {
    const source = item.original.blocs[i][2];
    const bullet = kind === "li" && bullets.test(source);
    const number = kind === "li" && numbered.exec(source);
    // Reconstrueix els fragments que l'extracció del PDF havia separat.
    const continuation = previous && !bullet && !number &&
      !/[.!?:…]$/.test(previousSource.trim()) &&
      (/^\p{Ll}/u.test(source) || /^\d+\.\d/u.test(source));
    if (continuation) {
      previous.append(" " + text);
      previous.dataset.pdfPageEnd = page;
      previousSource = source;
      continue;
    }
    if (bullet || number) {
      const type = number ? "ol" : "ul";
      if (!list || list.localName !== type) {
        list = element(type);
        original.append(list);
      }
      const li = element("li", text.replace(number ? numbered : bullets, ""));
      if (number) li.value = Number(number[1]);
      li.dataset.pdfPage = page;
      list.append(li);
      previous = li;
    } else {
      list = null;
      const paragraph = element("p", text);
      paragraph.dataset.pdfPage = page;
      original.append(paragraph);
      previous = paragraph;
    }
    previousSource = source;
  }
  body.append(original);
  row.append(body);
}

function render() {
  const terms = queryTerms();
  const shown = entries.filter(item => (!theme.value || theme.value === item.tema) && score(item, terms) >= 0);
  if (terms.length) shown.sort((a, b) => score(b, terms) - score(a, terms));
  get("guia-status").textContent = shown.length ? `${shown.length} ${shown.length === 1 ? "apartat" : "apartats"}` :
    "Cap resultat. Proveu un altre terme o trieu Tots els temes.";
  results.replaceChildren(...shown.map(item => details(item, terms)));
  for (const [key, {anchor}] of topics) {
    if (key === theme.value) anchor.setAttribute("aria-current", "location");
    else anchor.removeAttribute("aria-current");
  }
}

function navigate() {
  const topic = /^#tema=([a-z]+)$/.exec(location.hash)?.[1];
  const id = /^#apartat=([a-z]+-\d+)$/.exec(location.hash)?.[1];
  const page = Number(/^#pagina-(\d{1,3})$/.exec(location.hash)?.[1]);
  if (topics.has(topic)) {
    query.value = "";
    theme.value = topic;
    render();
    theme.focus();
    return;
  }
  const item = id ? entries.find(row => row.id === (id === "seguretat-6" ? "seguretat-7" : id)) :
    Number.isFinite(page) ? (entries.find(row => row.pagina === page && row.blocs.length) ||
      entries.find(row => row.blocs.some(([number]) => number === page)) ||
      entries.find(row => row.pagina >= Math.max(6, page) && row.blocs.length)) : null;
  if (!item) return;
  query.value = "";
  theme.value = item.tema;
  render();
  const row = get(item.id);
  if (row.localName === "details") {
    row.open = true;
    buildAnswer(row, item);
    row.querySelector("summary").focus();
  } else row.focus();
}

function refresh() {
  if (/^#(?:tema=|apartat=|pagina-)/.test(location.hash)) history.replaceState(null, "", "#guia-lector");
  render();
}

for (const [key, {tag, anchor}] of topics) {
  anchor.href = `#tema=${key}`;
  theme.add(new Option(tag, key));
}

get("guia-cerca").addEventListener("submit", event => event.preventDefault());
get("guia-cerca").addEventListener("reset", event => {
  event.preventDefault();
  query.value = "";
  theme.value = "";
  refresh();
  query.focus();
});
query.addEventListener("input", refresh);
theme.addEventListener("change", refresh);
language.addEventListener("change", () => { entries = makeEntries(); refresh(); });
window.addEventListener("hashchange", navigate);
render();
navigate();
