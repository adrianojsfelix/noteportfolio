// Conteúdo de exemplo: troque pelos seus trabalhos (imagens em preto e branco, traço preto sobre papel branco).
const $ = (s, el = document) => el.querySelector(s);
const BLUE = "#a9d0ee";
const S = 'stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"';

// Rabiscos-placeholder em linha preta, no mesmo espírito das suas ilustrações.
const DOODLES = {
  flor: `<g ${S}><path d="M50 92C50 74 48 60 50 46"/><path d="M50 72C40 63 31 65 27 71c8 5 17 5 23 1z"/>${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(50 + 13 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" cy="${(34 + 13 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" r="9"/>`).join("")}<circle cx="50" cy="34" r="6" fill="${BLUE}"/></g>`,
  caneca: `<g ${S}><rect x="28" y="42" width="38" height="42" rx="6" fill="${BLUE}"/><path d="M66 52c14 0 14 22 0 22"/><path d="M38 34c-4-6 4-10 0-18M50 34c-4-6 4-10 0-18"/></g>`,
  lua: `<g ${S}><path d="M58 18a32 32 0 1 0 26 52A26 26 0 1 1 58 18z" fill="${BLUE}"/><path d="M24 22l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><circle cx="80" cy="24" r="2"/></g>`,
  planta: `<g ${S}><path d="M34 62h32l-4 26H38z" fill="${BLUE}"/><path d="M50 62V24"/><path d="M50 46c-12-5-20-15-18-23 10 2 16 12 18 23zM50 40c12-6 20-14 18-22-10 2-16 12-18 22z"/></g>`,
  gato: `<g ${S}><path d="M28 48l3-22 13 12M72 48l-3-22-13 12"/><circle cx="50" cy="60" r="25"/><path d="M39 57q4-4 8 0M53 57q4-4 8 0M47 67q3 3 6 0"/><path d="M22 62h12M22 68l12-2M66 62h12M66 66l12 2"/><circle cx="36" cy="66" r="3" fill="${BLUE}" stroke="none"/><circle cx="64" cy="66" r="3" fill="${BLUE}" stroke="none"/></g>`,
  lapis: `<g ${S}><path d="M22 78l48-48 10 10-48 48z" fill="${BLUE}"/><path d="M22 78l-6 16 16-6M64 36l10 10"/></g>`,
};
const KEYS = Object.keys(DOODLES);
const doodleSVG = (k, h = 100, bg = "#fff") =>
  `<svg viewBox="0 0 100 ${h}" aria-hidden="true"><rect width="100" height="${h}" fill="${bg}"/><g transform="translate(0 ${(h - 100) / 2})">${DOODLES[k]}</g></svg>`;

const FOLDERS = [
  { id: "game", name: "Game Design", color: "#cfe5f6" },
  { id: "arte", name: "Arte", color: "#a9d0ee" },
  { id: "conteudo", name: "Conteúdo", color: "#7fb4df" },
];

// Projetos de Game Design. Cada projeto abre suas próprias artes.
const H = "assets/work/hivverse/";
const PROJECTS = {
  hivverse: {
    title: "HIVVerse",
    sub: "Sua Jornada de Proteção",
    cover: H + "logo.webp",
    arts: [
      { title: "Personagem Ísis", sub: "Character design", img: H + "isis-sheet.webp" },
    ],
  },
};
const DESIGN = [
  ["project:hivverse"],
  ["Capa de livro", "Editora independente", "lua"],
  ["Embalagem", "Floricultura", "flor"],
  ["Mascote", "Pet shop", "gato"],
];
const ART = [
  ["Autorretrato", "self"], ["Gato de janela", "gato"], ["Noite", "lua"], ["Vaso", "planta"],
  ["Café da manhã", "caneca"], ["Estudo de flor", "flor"], ["Ferramentas", "lapis"], ["Jardim", "planta"],
];
const CONTENT = ["Timelapse", "Processo", "Do rascunho à arte", "Rotina de estúdio", "Pincéis favoritos", "Desenhe comigo", "Tour do sketchbook", "Antes e depois"];

const folderSVG = (c) => `<svg viewBox="0 0 120 92" aria-hidden="true">
  <path d="M6 18q0-8 8-8h30l10 10h52q8 0 8 8v52q0 8-8 8H14q-8 0-8-8z" fill="${c}" stroke="#14202c" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="20" y="20" width="78" height="44" rx="3" fill="#fff" stroke="#14202c" stroke-width="2" transform="rotate(-4 60 42)"/>
  <path d="M6 36h108v44q0 8-8 8H14q-8 0-8-8z" fill="${c}" stroke="#14202c" stroke-width="2.5" stroke-linejoin="round"/>
</svg>`;

let current = "arte";
let project = null;

function renderFolders() {
  $("#folders").innerHTML = FOLDERS.map((f) =>
    `<button class="folder" role="tab" aria-selected="${f.id === current}" data-folder="${f.id}">${folderSVG(f.color)}<span>${f.name}</span></button>`
  ).join("");
}

function artHTML() {
  const cols = [[], [], [], []];
  const heights = [118, 100, 140, 125, 100, 150, 112, 132];
  ART.forEach(([title, k], i) => {
    const media = k === "self" ? '<div class="slot-self"></div>' : doodleSVG(k, heights[i]);
    cols[i % 4].push(`<figure class="paper art">${media}<figcaption>${title}</figcaption></figure>`);
  });
  return `<div class="cols">${cols.map((c) => `<div>${c.join("")}</div>`).join("")}</div>`;
}

function designHTML() {
  return `<div class="covers">${DESIGN.map(([t, c, k]) => {
    if (t.startsWith("project:")) {
      const id = t.slice(8), p = PROJECTS[id];
      return `<article class="cover"><button class="cover__btn" data-project="${id}">
        <div class="paper cover__logo"><img src="${p.cover}" alt="${p.title}"></div><h4>${p.title}</h4><p>${p.sub} · ${p.arts.length} ${p.arts.length === 1 ? "arte" : "artes"}</p></button></article>`;
    }
    return `<article class="cover"><a href="#trabalho">
    <div class="paper">${doodleSVG(k, 133, "#eef6fc")}</div><h4>${t}</h4><p>${c}</p></a></article>`;
  }).join("")}</div>`;
}

function projectHTML(id) {
  const p = PROJECTS[id];
  return `<div class="project-head">
      <button class="btn" data-back><svg class="i-star"><use href="#star"/></svg>Game Design</button>
      <img class="project-head__logo" src="${p.cover}" alt="${p.title}">
    </div>
    <div class="covers">${p.arts.map((a, i) => `<article class="cover"><button class="cover__btn" data-art="${i}">
      <div class="paper cover__art"><img src="${a.img}" alt="${a.title}" loading="lazy"></div><h4>${a.title}</h4><p>${a.sub}</p></button></article>`).join("")}</div>`;
}

function openArt(i) {
  const a = PROJECTS[project].arts[i];
  $("#lb-img").src = a.img;
  $("#lb-img").alt = a.title;
  $("#lb-title").textContent = `${a.title} · ${PROJECTS[project].title}`;
  $("#lightbox").showModal();
}

function contentHTML() {
  const cols = [[], [], [], []];
  CONTENT.forEach((t, i) => cols[i % 4].push(`<div class="video">
    <svg class="bg" viewBox="0 0 100 178" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(0 30)">${DOODLES[KEYS[i % KEYS.length]]}</g></svg>
    <button aria-label="Reproduzir ${t}" data-play><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></button><p>${t}</p></div>`));
  return `<div class="cols">${cols.map((c) => `<div>${c.join("")}</div>`).join("")}</div>`;
}

function renderPanel() {
  const html = current === "game" && project ? projectHTML(project) : { game: designHTML, arte: artHTML, conteudo: contentHTML }[current]();
  const panel = $("#panel");
  panel.style.animation = "none"; void panel.offsetWidth; panel.style.animation = "";
  panel.innerHTML = html + (project ? "" : '<p class="note">Trabalhos de exemplo. Substitua pelas suas ilustrações e vídeos.</p>');
  const slot = $(".slot-self", panel);
  const sketch = $(".sketch");
  if (slot && sketch) {
    const copy = sketch.cloneNode(true);
    copy.removeAttribute("aria-label");
    const wrap = document.createElement("div");
    wrap.className = "is-done";
    wrap.appendChild(copy);
    slot.replaceWith(wrap);
  }
}

document.addEventListener("click", (e) => {
  const f = e.target.closest("[data-folder]");
  if (f) { current = f.dataset.folder; project = null; renderFolders(); renderPanel(); return; }
  const pr = e.target.closest("[data-project]");
  if (pr) { project = pr.dataset.project; renderPanel(); $("#trabalho").scrollIntoView({ block: "start" }); return; }
  if (e.target.closest("[data-back]")) { project = null; renderPanel(); return; }
  const art = e.target.closest("[data-art]");
  if (art) { openArt(+art.dataset.art); return; }
  if (e.target.closest("#lb-close") || e.target.id === "lightbox") { $("#lightbox").close(); return; }
  const play = e.target.closest("[data-play]");
  if (play) play.innerHTML = play.innerHTML.includes("M7 4")
    ? '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>'
    : '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>';
});

// Menu no celular
$("#menu-btn").addEventListener("click", () => {
  const open = $("#nav").classList.toggle("is-open");
  $("#menu-btn").setAttribute("aria-expanded", open);
});
$("#nav").addEventListener("click", (e) => { if (e.target.closest("a")) $("#nav").classList.remove("is-open"); });

// Formulário (protótipo)
$("#form").addEventListener("submit", (e) => { e.preventDefault(); $("#form-ok").hidden = false; e.target.reset(); });

// Autorretrato sendo desenhado, traço a traço, em loop
(function sketchLoop() {
  const box = $("#sketch-box");
  const lines = box ? [...box.querySelectorAll(".sketch__lines path")] : [];
  if (!lines.length) return;
  const step = Math.min(0.09, 5.5 / lines.length);
  lines.forEach((p, i) => p.style.setProperty("--d", `${(i * step).toFixed(2)}s`));
  const total = lines.length * step + 0.9;
  box.style.setProperty("--ink", `${(total - 1.2).toFixed(2)}s`);
  box.style.setProperty("--shade", `${(total + 0.2).toFixed(2)}s`);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { box.classList.add("is-done"); return; }
  const cycle = () => {
    box.classList.remove("is-drawing", "is-done");
    void box.offsetWidth;
    box.classList.add("is-drawing");
    setTimeout(() => { box.classList.replace("is-drawing", "is-done"); }, (total + 1) * 1000);
    setTimeout(cycle, (total + 5) * 1000);
  };
  cycle();
})();

renderFolders();
renderPanel();
