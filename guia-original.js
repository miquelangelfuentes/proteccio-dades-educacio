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
// Notes extretes del PDF: no s'han de barrejar amb el text de lectura.
const noteBlocks = {
  "seguretat-7": {1: 2, 2: 2, 3: 2, 4: 2},
  "seguretat-9": {3: 3},
  "seguretat-10": {1: 5},
  "recollida-13": {9: 6}
};
const notesFor = {
  "conceptes-20": [1], "seguretat-7": [2,3], "seguretat-9": [4],
  "seguretat-10": [5], "recollida-13": [6]
};
const noteRefs = {
  "conceptes-20": {1: [/datos1\b/u, "datos[1]"]},
  "seguretat-7": {0: [/datos2\b/u, "datos[2]"], 21: [/personas físicas 3\./u, "personas físicas[3]."]},
  "seguretat-9": {0: [/personales4\b/u, "personales[4]"]},
  "recollida-13": {1: [/voluntad6\b/u, "voluntad[6]"]}
};
function footnoteText(item, i, value) {
  const fix = noteRefs[item.id]?.[i];
  return item.lang === "es" && fix ? value.replace(fix[0], fix[1]) : value;
}
function appendWithNotes(node, value) {
  for (const part of value.split(/(\[[1-6]\])/u)) {
    if (/^\[[1-6]\]$/u.test(part)) {
      const sup = element("sup", part.slice(1,-1), "guide-note-ref");
      sup.setAttribute("aria-label", "Nota " + part.slice(1,-1));
      node.append(sup);
    } else if (part) node.append(part);
  }
}
const caById = new Map(typeof apartatsGuiaCa !== "undefined" ? apartatsGuiaCa.map(item => [item.id, item]) : []);
const reviewedTitles = typeof titolsGuiaCa === "object" ? titolsGuiaCa : {};
const hasCatalan = typeof guiaCatalanaRevisio !== "undefined" && guiaCatalanaRevisio === "2026-12-09-r7" &&
  caById.size === originalById.size && apartatsGuia.every(item => {
  const ca = caById.get(item.id);
  return ca && typeof reviewedTitles[item.id] === "string" && reviewedTitles[item.id].trim() && ca.tema === item.tema && ca.pagina === item.pagina && ca.blocs.length === item.blocs.length &&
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
      : useCa ? reviewedTitles[item.id] : item.id === "seguretat-10" ? item.titol.replace(/personas5\?/u, "personas?") : item.titol;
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
  if (item.id === "seguretat-10") { const sup = element("sup", "5", "guide-note-ref"); sup.setAttribute("aria-label", "Nota 5"); title.append(sup); }
  const tag = element("span", topics.get(item.tema).tag, "guide-tag");
  const range = item.end === item.pagina ? `p. ${item.pagina}` : `p. ${item.pagina}–${item.end}`;
  summary.append(title, tag, element("span", range, "guide-range"));
  if (terms.length) {
    const found = item.blocs.find(([, , text], i) => terms.some(choices => choices.some(word => normalize(text + " " + item.original.blocs[i][2]).includes(word))));
    if (found) {
      const excerpt = element("span", "", "guide-excerpt");
      const excerptText = footnoteText(item, item.blocs.indexOf(found), found[2]);
      appendWithNotes(excerpt, excerptText.length > 165 ? excerptText.slice(0, 165).replace(/\s+\S*$/, "") + "…" : excerptText);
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
  const precisions = {"conceptes-7":"responsable","conceptes-8":"responsable","principis-2":"base","principis-7":"base","recollida-5":"salut","recollida-7":"salut","seguretat-11":"bretxes","digital-19":"encarrec","ia-4":"decisions","ia-5":"decisions","drets-17":"decisions","imatge-2":"enregistraments"};
  if (precisions[item.id]) {
    const note = element("p", "", "guide-source");
    note.append(link("Precisió jurídica de l’adaptació catalana (fora del text original)", `correspondencies.html#precisio-${precisions[item.id]}`));
    body.append(note);
  }
  if (item.id === "digital-22") {
    const warning = element("p", "", "guide-source");
    warning.append(item.lang === "ca"
      ? "Nota editorial: una frase sobre les dades identificatives del personal queda interrompuda en el text extret. "
      : "Nota editorial: una frase sobre los datos identificativos del personal queda interrumpida en el texto extraído. ");
    warning.append(link(item.lang === "ca" ? "Consulteu la pàgina 79 del PDF original." : "Consulte la página 79 del PDF original.", pdf + "#page=80"));
    body.append(warning);
  }
  const original = element("div");
  original.lang = item.lang;
  let list, previous, previousSource;
  const bullets = /^[◥▪•●□►]\s*/u;
  const numbered = /^(\d+)\.\s+/u;
  for (const [i, [page, kind, text]] of item.blocs.entries()) {
    if (noteBlocks[item.id]?.[i]) continue;
    const source = item.original.blocs[i][2];
    const display = footnoteText(item, i, text);
    const bullet = kind === "li" && bullets.test(source);
    const number = kind === "li" && numbered.exec(source);
    // Reconstrueix els fragments que l'extracció del PDF havia separat.
    const splitArticle = /\bart\.$/iu.test(previousSource?.trim() || "") && /^\d+\.\d/u.test(source);
    const splitClause = item.id === "digital-12" && i === 1;
    const continuation = previous && !bullet && !number &&
      (splitArticle || splitClause || (!/[.!?:…]$/.test(previousSource.trim()) &&
      (/^\p{Ll}/u.test(source) || /^\d+\.\d/u.test(source))));
    if (continuation) {
      appendWithNotes(previous, " " + display);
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
      const li = element("li");
      appendWithNotes(li, display.replace(number ? numbered : bullets, ""));
      if (number) li.value = Number(number[1]);
      li.dataset.pdfPage = page;
      list.append(li);
      previous = li;
    } else {
      list = null;
      const paragraph = element("p");
      appendWithNotes(paragraph, display);
      paragraph.dataset.pdfPage = page;
      original.append(paragraph);
      previous = paragraph;
    }
    previousSource = source;
  }
  body.append(original);
  if (notesFor[item.id]) {
    const notes = element("section", "", "guide-notes");
    const heading = element("h3", item.lang === "ca" ? "Notes del document original" : "Notas del documento original");
    notes.append(heading);
    const list = element("ol");
    for (const n of notesFor[item.id]) {
      const li = element("li");
      li.value = n;
      const noteSources = item.lang === "ca" ? caById : originalById;
      const fragments = [];
      for (const [id, blocks] of Object.entries(noteBlocks)) {
        const noteItem = noteSources.get(id);
        if (!noteItem) continue;
        for (const [i, number] of Object.entries(blocks)) {
          if (number === n) fragments.push(noteItem.blocs[Number(i)]);
        }
      }
      if (fragments.length) {
        for (const [i, fragment] of fragments.entries()) {
          const value = i === 0 ? fragment[2].replace(/^\d+\s+/u, "") : fragment[2];
          li.append(element("p", value));
        }
      } else {
        const notePage = n === 1 ? 19 : 32;
        li.append(link(item.lang === "ca" ? "Consulteu la nota al PDF original" : "Consulte la nota en el PDF original", pdf + "#page=" + (notePage+1)));
      }
      list.append(li);
    }
    notes.append(list);
    body.append(notes);
  }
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
