"use strict";

const temes = {
  base: ["Conceptes i principis", "#175089"], seguretat: ["Seguretat i bretxes", "#8a4528"],
  recollida: ["Recollida de dades", "#165a43"], imatge: ["Imatges i gravacions", "#703b78"],
  acces: ["Publicació i accés", "#175089"], digital: ["Entorns digitals", "#165a43"],
  ia: ["Intel·ligència artificial", "#703b78"], comunitat: ["AFA i personal", "#65521e"], drets: ["Drets de les persones", "#8e3655"],
};
const get = id => document.getElementById(id);
const query = get("query");
const theme = get("theme");
const views = get("views");
const form = get("filters");
const results = get("entries");
const normalize = text => String(text).normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[’‘]/gu, "\x27").toLowerCase();
const totesLesFitxes = [...fitxes, ...fitxesAmpliades];
const byId = new Map(totesLesFitxes.map(item => [item.id, item]));
const prefixes = {fitxes: ["fitxa", "fitxes"], casos: ["cas pràctic", "casos pràctics"], glossari: ["terme", "termes"]};
const rows = {
  fitxes: totesLesFitxes,
  casos: [...situacions, ...situacionsAmpliades].map(([id, related, nom, resum, pas, criteri]) => ({id, related, nom, resum, pas, criteri, tema: byId.get(related).tema})),
  glossari: [...termes, ...termesAmpliats].map(([nom, resum, related]) => ({nom, resum, related, tema: byId.get(related).tema})),
};
const casPerFitxa = new Map(rows.casos.map(cas => [cas.related, cas]));
let view = "fitxes";

function el(tag, text = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(text, href) {
  const anchor = el("a", text);
  anchor.href = href;
  return anchor;
}

function guidePage(page, title) {
  // La portada no numerada fa que la pàgina del visor sigui una més que la impresa.
  const a = link(title, `https://www.aepd.es/guias/guia-proteccion-datos-ambito-educativo.pdf#page=${page + 1}`);
  a.hreflang = "es";
  return a;
}

function guide(item) {
  const range = item.inici === item.fi ? `p. ${item.inici}` : `p. ${item.inici}–${item.fi}`;
  return guidePage(item.inici, `Guia AEPD - ${item.cap}, ${range} (PDF en castellà)`);
}

function card(item) {
  const entry = el("details", "", "entry");
  entry.id = item.id;
  entry.style.setProperty("--accent", temes[item.tema][1]);
  const summary = el("summary");
  summary.append(el("span", item.nom, "entry-title"));
  const metadata = el("span", "", "entry-meta");
  metadata.append(el("span", temes[item.tema][0]), el("span", item.id));
  summary.append(metadata);
  const body = el("div", "", "entry-body");
  if (item.related) body.append(el("p", "Cas fictici elaborat per al catàleg."));
  if (!item.related) body.append(el("h3", "Resposta breu"));
  body.append(el("p", item.resum));
  if (item.matisos?.length) {
    const points = el("ul", "", "fitxa-matisos");
    item.matisos.forEach(text => points.append(el("li", text)));
    body.append(el("h3", "Què cal tenir en compte"), points);
  }
  if (item.criteri) body.append(el("h3", "Què pot canviar la decisió"), el("p", item.criteri));
  body.append(el("h3", "Com actuar al centre"), el("p", item.pas));
  if (item.exemple) body.append(el("h3", "Exemple fictici"), el("p", item.exemple));
  if (item.related) {
    const source = byId.get(item.related);
    body.append(link(`Consulteu ${source.id} - ${source.nom}`, `#fitxa=${source.id}`));
    const ref = el("p", "", "guide-source");
    ref.append(guidePage(source.paginaDecisio, `Criteri de referència de l’AEPD - p. ${source.paginaDecisio} (PDF en castellà)`));
    for (const id of source.apartats || []) ref.append(document.createElement("br"), link(titolsGuiaCa[id] || id, `guia-original.html#apartat=${id}`));
    ref.append(document.createElement("br"), link("Orientacions i fonts per a Catalunya", `correspondencies.html#${source.tema}`));
    body.append(ref);
  } else {
    const source = el("p", "", "guide-source");
    source.append(guide(item));
    if (item.apartats?.length) {
      source.append(document.createElement("br"), el("strong", "Apartats de la guia íntegra (traducció no oficial):"));
      for (const [i, id] of item.apartats.entries()) {
        source.append(document.createElement("br"), link(typeof titolsGuiaCa !== "undefined" ? (titolsGuiaCa[id] || `Apartat ${i+1}`) : `Apartat ${i+1}`, `guia-original.html#apartat=${id}`));
      }
    } else source.append(document.createElement("br"), link("Llegiu la guia íntegra al web", `guia-original.html#pagina-${item.paginaDecisio}`));
    if (item.paginaDecisio !== item.inici) {
      source.append(document.createElement("br"), guidePage(item.paginaDecisio,
        `Pàgina clau per a la decisió - p. ${item.paginaDecisio}`));
    }
    body.append(source);
    const references = el("ul", "", "references");
    for (const a of [link("Orientacions i fonts per a Catalunya", `correspondencies.html#${item.tema}`),
      link(`Enllaç directe a ${item.id}`, `#fitxa=${item.id}`)]) {
      const row = el("li");
      row.append(a);
      references.append(row);
    }
    const cas = casPerFitxa.get(item.id);
    if (cas) {
      const row = el("li");
      row.append(link(`Cas pràctic - ${cas.nom}`, `#fitxa=${cas.id}`));
      references.prepend(row);
    }
    body.append(references);
  }
  entry.append(summary, body);
  return entry;
}

function render(requested = 1, targetId = '') {
  function pageOf(items) {
    const size = 8;
    const max = Math.max(1, Math.ceil(items.length / size));
    const index = targetId ? items.findIndex(row => row.id === targetId) : -1;
    const current = index < 0 ? Math.max(1, Math.min(requested,max)) : Math.floor(index / size) + 1;
    results.dataset.current = current;
    results.dataset.pages = max;
    results.dispatchEvent(new CustomEvent('catalog-page',{detail:{current,max}}));
    return items.slice((current-1)*size,current*size);
  }
  const words = normalize(query.value).trim().split(/\s+/).filter(Boolean);
  const shown = rows[view].filter(item => {
    const index = normalize([item.nom, item.resum, item.id, item.related, item.pas, item.criteri, item.exemple, ...(item.apartats || []), ...(item.matisos || []), temes[item.tema][0]].join(" "));
    return (!theme.value || theme.value === item.tema) && words.every(word => index.includes(word));
  });
  if (view === "fitxes" && !words.length) shown.sort((a,b) => Object.keys(temes).indexOf(a.tema) - Object.keys(temes).indexOf(b.tema) || a.id.localeCompare(b.id,"ca",{numeric:true}));
  const label = prefixes[view][Number(shown.length !== 1)];
  get("status").textContent = shown.length ? `${shown.length} ${label}` : "Cap resultat. Proveu una altra cerca o esborreu els filtres.";
  if (view === "glossari") {
    const list = el("dl", "", "glossary");
    const sort = new Intl.Collator("ca");
    for (const item of pageOf(shown.sort((a, b) => sort.compare(a.nom, b.nom)))) {
      const description = el("dd", item.resum + " ");
      description.append(link(`Fitxa ${item.related}: ${byId.get(item.related).nom}`, `#fitxa=${item.related}`));
      const pair = document.createElement("div");
      pair.append(el("dt", item.nom), description);
      list.append(pair);
    }
    results.replaceChildren(list);
  } else {
    results.replaceChildren(...pageOf(shown).map(card));
  }
}

function reset() {
  query.value = "";
  theme.value = "";
}

function navigate() {
  const id = /^#fitxa=([A-Z]+-\d{2,3})$/.exec(location.hash)?.[1];
  if (!id) return;
  const targetView = id.startsWith("CAS-") ? "casos" : "fitxes";
  if (!rows[targetView].some(item => item.id === id)) return;
  view = targetView;
  views.querySelector(`[value="${view}"]`).checked = true;
  reset();
  render(1, id);
  const entry = get(id);
  entry.open = true;
  entry.querySelector("summary").focus();
}

function refresh() {
  if (location.hash.startsWith("#fitxa=")) history.replaceState(null, "", "#cataleg");
  render();
}

theme.add(new Option("Tots els temes", ""));
for (const [id, [label]] of Object.entries(temes)) theme.add(new Option(label, id));
form.addEventListener("input", refresh);
form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("reset", event => {
  event.preventDefault();
  reset();
  refresh();
  query.focus();
});
views.addEventListener("change", event => {
  view = event.target.value;
  refresh();
});
window.addEventListener("hashchange", navigate);
render();
navigate();


// Cerca global
;(() => {
  const main = document.querySelector('main');
  if (!main) return;
  const host = document.createElement('div');
  const menu = document.querySelector('header .controls-group, header nav');
  if (!menu) return;
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.className = 'search-toggle';
  // Lucide Search — https://lucide.dev/icons/search
  trigger.innerHTML = '<svg class="lucide lucide-search" aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>Cercar';
  menu.append(trigger);
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `<style>
    @media print { :host {display:none!important} }
    dialog{margin:10vh auto auto;border:0;border-radius:1rem;padding:1rem;width:min(38rem,calc(100vw - 3.5rem));color:CanvasText;background:Canvas;color-scheme:light dark;box-shadow:0 12px 50px #0003}
    dialog::backdrop{background:#10203066}
    form{display:flex;align-items:center;border:1px solid currentColor;border-radius:.75rem;padding:0 .9rem;gap:.7rem}
    input,button{background:transparent;color:inherit;font:inherit;border:none;min-height:46px}
    input{flex:1;min-width:0;width:100%;font-size:1rem}
    input::placeholder{color:inherit;opacity:.8}
    button{cursor:pointer}form:focus-within{outline:2px solid currentColor;outline-offset:2px}
    input:focus{outline:none}
    section{max-height:50vh;overflow:auto}
    a,button.result{display:block;text-align:left;width:100%;box-sizing:border-box;color:inherit;text-decoration:none;padding:.75rem;border-bottom:1px solid #8886}
    :is(a,button):hover strong{text-decoration:underline}
    small{display:block;overflow-wrap:anywhere;line-height:1.5}
    output:not(:empty){display:block;padding:.6rem;font-size:.9rem}
  </style><dialog aria-label="Cercar"><form role="search"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
  <input type="search" aria-label="Cerca a tot el catàleg" placeholder="Cerca a tot el catàleg…" autocomplete="off" autofocus><button type="button" aria-label="Tanca" style="font-size:1.5rem">×</button></form>
  <output aria-live="polite"></output><section aria-label="Resultats"></section></dialog>`;
  document.body.append(host);
  const dialog = root.querySelector('dialog');
  trigger.onclick = () => { dialog.showModal(); input.focus(); input.select(); };
  root.querySelector('button').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  const input = root.querySelector('input'), status = root.querySelector('output'), list = root.querySelector('section');
  const norm = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/’/g,"'");
  const data = [];
  function add(title, body, target) {
    body = body.replace(/\s+/g,' ').trim();
    data.push({title,body,target,key:norm(title+' '+body)});
  }
  let pending = false, failed = false;
  function prepare() {}
  function glossary(term) {
    reset();
    view = 'glossari';
    get('views').querySelector('[value="glossari"]').checked = true;
    get('query').value = term;
    refresh();
    results.tabIndex = -1;
    results.focus();
    results.scrollIntoView({block:'center'});
  }
  for (const [type,items] of Object.entries(rows)) for (const x of items)
    add(prefixes[type][0]+' · '+(x.id || '')+' '+x.nom, [x.resum,x.pas,x.criteri,x.related,temes[x.tema][0],...(x.apartats||[]),...(x.matisos||[])].join(' '),
      type==='glossari' ? () => glossary(x.nom) : '#fitxa='+x.id);
  function search() {
    list.replaceChildren();
    const q = norm(input.value.trim());
    if (!q) { status.textContent = ''; return; }
    prepare();
    const words = q.split(/\s+/);
    const hits = data.filter(x => words.every(w => x.key.includes(w)))
      .sort((a,b) => Number(norm(b.title).includes(q))-Number(norm(a.title).includes(q)));
    status.textContent = pending ? 'Cercant…' : (hits.length === 1 ? '1 resultat' : hits.length ? hits.length+' resultats' : 'Cap resultat. Proveu altres paraules.') + (failed ? ' No s’han pogut consultar totes les pàgines.' : '');
    for (const {title,body,target} of hits) {
      const link = document.createElement(typeof target === 'string' ? 'a' : 'button');
      if (typeof target === 'string') link.href = target;
      link.className = 'result';
      const label = document.createElement('strong'), snippet = document.createElement('small');
      label.textContent = title;
      const start = Math.max(0,norm(body).indexOf(words[0])-45);
      snippet.textContent = (start?'…':'')+body.slice(start,start+155)+(body.length>start+155?'…':'');
      link.append(label,snippet);
      link.onclick = e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        dialog.close();
        input.value = '';
        search();
        if (typeof target === 'function') target();
        else if (target === location.hash) navigate();
      };
      list.append(link);
    }
    list.scrollTop = 0;
  }
  function openFromMenu() {
    if (location.hash !== '#cercar') return;
    history.replaceState(null, '', location.pathname + location.search);
    trigger.click();
  }
  window.addEventListener('hashchange', openFromMenu);
  openFromMenu();
  input.oninput = search;
  root.querySelector('form').onsubmit = e => { e.preventDefault(); list.firstChild?.click(); };

})();
