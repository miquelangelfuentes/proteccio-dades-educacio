"use strict";

const pdf = "assets/guia-proteccion-datos-ambito-educativo.pdf";
const choose = id => document.getElementById(id);
const query = choose("guia-query");
const results = choose("guia-results");
const status = choose("guia-status");
const chapterLinks = [...document.querySelectorAll(".guide-index a[data-page]")];
const extras = {
  base: "Responsable i registre del tractament",
  recollida: "Recollida de dades al centre",
  seguretat: "Gestió de bretxes",
  imatge: "Imatges i gravacions",
  acces: "Publicació i accés",
  plataformes: "Plataformes educatives",
  aidf: "AIPD i AIDF",
  comunitat: "AFA i personal",
  drets: "Exercici de drets",
  "fonts-apdcat": "Documents de l’APDCAT",
  normes: "Marc normatiu de consulta",
};

function normalize(text) {
  return text.replace(/-\s*\n\s*(?=\p{L})/gu, "")
    .normalize("NFD").replace(/\p{Diacritic}/gu, "")
    .toLowerCase().replace(/\s+/gu, " ").trim();
}

const indexed = paginesAepd.map(normalize);
const chapterFor = page => chapterLinks.findLast(anchor => Number(anchor.dataset.page) <= page);
const pageLabel = page => page === 0 ? "Portada" : `Pàgina ${page}`;
const locationFor = page => `#pagina-${page}`;

function makeLink(label, href) {
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.textContent = label;
  return anchor;
}

function renderPage(focus) {
  const match = /^#pagina-(\d{1,3})$/.exec(location.hash);
  if (!match && location.hash) return;
  const page = match ? Math.min(Number(match[1]), paginesAepd.length - 1) : 0;
  const chapter = chapterFor(page);
  const title = choose("pagina-titol");
  title.textContent = `${pageLabel(page)} - ${chapter.textContent}`;
  choose("guia-text").textContent = paginesAepd[page];
  choose("guia-pdf").href = `${pdf}#page=${page + 1}`;
  const prev = choose("guia-anterior");
  const next = choose("guia-seguent");
  prev.hidden = page === 0;
  next.hidden = page === paginesAepd.length - 1;
  prev.href = locationFor(Math.max(page - 1, 0));
  next.href = locationFor(Math.min(page + 1, paginesAepd.length - 1));
  for (const anchor of chapterLinks) {
    if (anchor === chapter) anchor.setAttribute("aria-current", "location");
    else anchor.removeAttribute("aria-current");
  }
  const context = choose("guia-cat");
  context.replaceChildren();
  const topics = chapter.dataset.context.split(",").filter(Boolean);
  if (topics.length) {
    context.append("Context català: ");
    for (const [index, topic] of topics.entries()) {
      if (index) context.append(" - ");
      context.append(makeLink(extras[topic], `correspondencies.html#${topic}`));
    }
  }
  if (focus) title.focus();
}

function findPages() {
  results.replaceChildren();
  const text = normalize(query.value);
  results.hidden = !text;
  if (!text) {
    status.textContent = "";
    return;
  }
  const exact = query.value.trim().startsWith('"') && query.value.trim().endsWith('"');
  const words = exact ? [normalize(query.value.trim().slice(1, -1))].filter(Boolean) : text.split(" ");
  const pages = words.length ? indexed.flatMap((page, index) => words.every(word => page.includes(word)) ? [index] : []) : [];
  status.textContent = pages.length === 0 ? "Cap pàgina coincideix amb la cerca." :
    `${pages.length} ${pages.length === 1 ? "pàgina trobada" : "pàgines trobades"}`;
  for (const page of pages) {
    const item = document.createElement("li");
    item.append(makeLink(`${pageLabel(page)} - ${chapterFor(page).textContent}`, locationFor(page)));
    results.append(item);
  }
  results.hidden = pages.length === 0;
}

for (const anchor of chapterLinks) anchor.href = locationFor(anchor.dataset.page);
choose("guia-cerca").addEventListener("submit", event => event.preventDefault());
choose("guia-cerca").addEventListener("reset", event => {
  event.preventDefault();
  query.value = "";
  findPages();
  query.focus();
});
query.addEventListener("input", findPages);
window.addEventListener("hashchange", () => renderPage(true));
renderPage(false);
