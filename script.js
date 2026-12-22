// Site bilíngue (PT / EN). Conteúdo de exemplo: troque pelos seus trabalhos.
const $ = (s, el = document) => el.querySelector(s);
const BLUE = "#cfe8fb";
const S = 'stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"';

// Textos fixos da página, por idioma
const I18N = {
  pt: {
    "nav.home": "Início", "nav.about": "Sobre", "nav.work": "Trabalho", "nav.contact": "Contato",
    "nav.homeAria": "Adriano JS Felix, início", "nav.open": "Abrir menu",
    "hero.title": "Desenho pessoas, ideias e o que mora entre elas.",
    "hero.quote": "“Espaço para um depoimento real de cliente.”", "hero.quoteBy": "Nome, cargo, empresa",
    "bio.photo": "sua foto ou autorretrato", "bio.caption": "Ilustrador & designer",
    "bio.lead": "Sou [seu nome], de [cidade]. Trabalho com ilustração, identidade visual e conteúdo. Começo tudo no papel, com linha preta, e só depois decido o resto.",
    "bio.quote": "“Uma frase que te representa, de um livro, filme ou de você mesmo.”",
    "work.title": "Meu trabalho", "work.top": "Voltar ao topo",
    "work.note": "Trabalhos de exemplo. Substitua pelas suas ilustrações e vídeos.",
    "foot.title": "Mande uma carta",
    "foot.text": "Gostou do que viu e quer conversar sobre um projeto? Escreva aqui e vamos ver onde essa história vai dar.",
    "foot.small": "Site desenhado por Adriano JS Felix.",
    "form.name": "nome", "form.email": "e-mail", "form.msg": "escreva sua carta", "form.send": "Enviar",
    "form.ok": "Protótipo: a carta ainda não é enviada de verdade.",
    "dock.label": "Acesso rápido", "lb.close": "Fechar", "play": "Reproduzir",
    "art.one": "arte", "art.many": "artes", "preview": "ver",
  },
  en: {
    "nav.home": "Home", "nav.about": "About", "nav.work": "Work", "nav.contact": "Contact",
    "nav.homeAria": "Adriano JS Felix, home", "nav.open": "Open menu",
    "hero.title": "I draw people, ideas and what lives between them.",
    "hero.quote": "“Space for a real client testimonial.”", "hero.quoteBy": "Name, role, company",
    "bio.photo": "your photo or self-portrait", "bio.caption": "Illustrator & designer",
    "bio.lead": "I'm [your name], from [city]. I work with illustration, visual identity and content. Everything starts on paper, in black line, and only then I decide the rest.",
    "bio.quote": "“A line that represents you, from a book, a film or yourself.”",
    "work.title": "My work", "work.top": "Back to top",
    "work.note": "Sample work. Replace it with your illustrations and videos.",
    "foot.title": "Send a letter",
    "foot.text": "Liked what you saw and want to talk about a project? Write here and let's see where this story goes.",
    "foot.small": "Website designed by Adriano JS Felix.",
    "form.name": "name", "form.email": "email", "form.msg": "write your letter", "form.send": "Send",
    "form.ok": "Prototype: the letter is not actually sent yet.",
    "dock.label": "Quick access", "lb.close": "Close", "play": "Play",
    "art.one": "artwork", "art.many": "artworks", "preview": "peek",
  },
};

let lang = "pt";
try { const saved = localStorage.getItem("ajsf-lang"); if (saved === "en" || saved === "pt") lang = saved; } catch {}
const t = (k) => I18N[lang][k] ?? I18N.pt[k] ?? k;
const L = (v) => (typeof v === "string" ? v : v[lang] ?? v.pt); // texto que pode ter versão PT/EN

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
  { id: "game", name: "Game Design", color: "#eef7fe" },
  { id: "arte", name: { pt: "Arte", en: "Art" }, color: "#d8ecfb" },
  { id: "conteudo", name: { pt: "Conteúdo", en: "Content" }, color: "#bfe0f7" },
];

// Projetos de Game Design. Cada projeto abre suas próprias artes.
const H = "assets/work/hivverse/";
const PROJECTS = {
  hivverse: {
    title: "HIVVerse",
    sub: "Sua Jornada de Proteção",
    cover: H + "logo.webp",
    arts: [
      { title: { pt: "Personagem Ísis", en: "Ísis character" }, sub: "Character design", img: H + "isis-sheet.webp" },
    ],
  },
};
const DESIGN = [
  ["project:hivverse"],
  [{ pt: "Capa de livro", en: "Book cover" }, { pt: "Editora independente", en: "Independent publisher" }, "lua"],
  [{ pt: "Embalagem", en: "Packaging" }, { pt: "Floricultura", en: "Flower shop" }, "flor"],
  [{ pt: "Mascote", en: "Mascot" }, "Pet shop", "gato"],
];
const ART = [
  [{ pt: "Gato de janela", en: "Window cat" }, "gato"], [{ pt: "Noite", en: "Night" }, "lua"],
  [{ pt: "Vaso", en: "Pot plant" }, "planta"], [{ pt: "Café da manhã", en: "Breakfast" }, "caneca"],
  [{ pt: "Estudo de flor", en: "Flower study" }, "flor"], [{ pt: "Ferramentas", en: "Tools" }, "lapis"],
  [{ pt: "Jardim", en: "Garden" }, "planta"], [{ pt: "Gato dormindo", en: "Sleeping cat" }, "gato"],
];
const CONTENT = [
  "Timelapse", { pt: "Processo", en: "Process" }, { pt: "Do rascunho à arte", en: "From sketch to art" },
  { pt: "Rotina de estúdio", en: "Studio routine" }, { pt: "Pincéis favoritos", en: "Favourite brushes" },
  { pt: "Desenhe comigo", en: "Draw with me" }, { pt: "Tour do sketchbook", en: "Sketchbook tour" },
  { pt: "Antes e depois", en: "Before and after" },
];

const folderSVG = (c) => `<svg viewBox="0 0 120 92" aria-hidden="true">
  <path d="M6 18q0-8 8-8h30l10 10h52q8 0 8 8v52q0 8-8 8H14q-8 0-8-8z" fill="${c}" stroke="#14202c" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="20" y="20" width="78" height="44" rx="3" fill="#fff" stroke="#14202c" stroke-width="2" transform="rotate(-4 60 42)"/>
  <path d="M6 36h108v44q0 8-8 8H14q-8 0-8-8z" fill="${c}" stroke="#14202c" stroke-width="2.5" stroke-linejoin="round"/>
</svg>`;

let current = "arte";
let project = null;

function renderFolders() {
  $("#folders").innerHTML = FOLDERS.map((f) =>
    `<button class="folder" role="tab" aria-selected="${f.id === current}" data-folder="${f.id}">${folderSVG(f.color)}<span>${L(f.name)}</span></button>`
  ).join("");
}

function artHTML() {
  const cols = [[], [], [], []];
  const heights = [118, 100, 140, 125, 100, 150, 112, 132];
  ART.forEach(([title, k], i) => {
    cols[i % 4].push(`<figure class="paper art">${doodleSVG(k, heights[i])}<figcaption>${L(title)}</figcaption></figure>`);
  });
  return `<div class="cols">${cols.map((c) => `<div>${c.join("")}</div>`).join("")}</div>`;
}

function designHTML() {
  return `<div class="covers">${DESIGN.map(([title, client, k]) => {
    if (typeof title === "string" && title.startsWith("project:")) {
      const id = title.slice(8), p = PROJECTS[id], n = p.arts.length;
      return `<article class="cover"><button class="cover__btn" data-project="${id}">
        <div class="paper cover__logo" data-preview="${id}"><img src="${p.cover}" alt="${p.title}">${p.arts.map((a) => `<img class="cover__slide" src="${a.img}" alt="" loading="lazy">`).join("")}<span class="cover__hint">${t("preview")}</span></div><h4>${p.title}</h4><p>${p.sub} · ${n} ${n === 1 ? t("art.one") : t("art.many")}</p></button></article>`;
    }
    return `<article class="cover"><a href="#trabalho">
    <div class="paper">${doodleSVG(k, 133, "#f4faff")}</div><h4>${L(title)}</h4><p>${L(client)}</p></a></article>`;
  }).join("")}</div>`;
}

function projectHTML(id) {
  const p = PROJECTS[id];
  return `<div class="project-head">
      <button class="btn" data-back><svg class="i-star"><use href="#star"/></svg>Game Design</button>
      <img class="project-head__logo" src="${p.cover}" alt="${p.title}">
    </div>
    <div class="covers">${p.arts.map((a, i) => `<article class="cover"><button class="cover__btn" data-art="${i}">
      <div class="paper cover__art"><img src="${a.img}" alt="${L(a.title)}" loading="lazy"></div><h4>${L(a.title)}</h4><p>${L(a.sub)}</p></button></article>`).join("")}</div>`;
}

function openArt(i) {
  const a = PROJECTS[project].arts[i];
  $("#lb-img").src = a.img;
  $("#lb-img").alt = L(a.title);
  $("#lb-title").textContent = `${L(a.title)} · ${PROJECTS[project].title}`;
  $("#lightbox").showModal();
}

function contentHTML() {
  const cols = [[], [], [], []];
  CONTENT.forEach((item, i) => cols[i % 4].push(`<div class="video">
    <svg class="bg" viewBox="0 0 100 178" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(0 30)">${DOODLES[KEYS[i % KEYS.length]]}</g></svg>
    <button aria-label="${t("play")}: ${L(item)}" data-play><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></button><p>${L(item)}</p></div>`));
  return `<div class="cols">${cols.map((c) => `<div>${c.join("")}</div>`).join("")}</div>`;
}

function renderPanel() {
  const html = current === "game" && project ? projectHTML(project) : { game: designHTML, arte: artHTML, conteudo: contentHTML }[current]();
  const panel = $("#panel");
  panel.style.animation = "none"; void panel.offsetWidth; panel.style.animation = "";
  panel.innerHTML = html + (project ? "" : `<p class="note">${t("work.note")}</p>`);
}

// Capa com transição: passa pelas artes do projeto ao passar o mouse ou segurar o dedo
let previewTimer = null, previewBox = null, heldPreview = false;
function startPreview(box) {
  if (previewBox === box) return;
  stopPreview();
  const slides = [...box.querySelectorAll(".cover__slide")];
  if (!slides.length) return;
  previewBox = box;
  box.classList.add("is-previewing");
  let i = 0;
  slides[0].classList.add("is-on");
  if (slides.length > 1) previewTimer = setInterval(() => {
    slides[i].classList.remove("is-on");
    i = (i + 1) % slides.length;
    slides[i].classList.add("is-on");
  }, 1400);
}
function stopPreview() {
  clearInterval(previewTimer);
  if (previewBox) {
    previewBox.classList.remove("is-previewing");
    previewBox.querySelectorAll(".cover__slide").forEach((s) => s.classList.remove("is-on"));
  }
  previewBox = null;
}
let holdTimer = null;
document.addEventListener("pointerover", (e) => {
  if (e.pointerType !== "mouse") return;
  const box = e.target.closest("[data-preview]");
  if (box) startPreview(box);
});
document.addEventListener("pointerout", (e) => {
  if (e.pointerType !== "mouse") return;
  const box = e.target.closest("[data-preview]");
  if (box && !box.contains(e.relatedTarget)) stopPreview();
});
document.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse") return;
  const box = e.target.closest("[data-preview]");
  if (!box) return;
  heldPreview = false;
  holdTimer = setTimeout(() => { heldPreview = true; startPreview(box); }, 350);
});
["pointerup", "pointercancel"].forEach((ev) => document.addEventListener(ev, (e) => {
  if (e.pointerType === "mouse") return;
  clearTimeout(holdTimer);
  if (previewBox) stopPreview();
}));
document.addEventListener("contextmenu", (e) => { if (e.target.closest("[data-preview]")) e.preventDefault(); });

// Troca de idioma: textos fixos (data-i18n), placeholders e rótulos acessíveis
function applyLang(next) {
  lang = next;
  try { localStorage.setItem("ajsf-lang", lang); } catch {}
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  renderFolders();
  renderPanel();
}

document.addEventListener("click", (e) => {
  const lg = e.target.closest("[data-lang]");
  if (lg) { applyLang(lg.dataset.lang); return; }
  const f = e.target.closest("[data-folder]");
  if (f) { current = f.dataset.folder; project = null; renderFolders(); renderPanel(); return; }
  const pr = e.target.closest("[data-project]");
  if (pr && heldPreview) { heldPreview = false; return; }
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

applyLang(lang);
