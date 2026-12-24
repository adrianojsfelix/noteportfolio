// Site bilíngue (PT / EN).
const $ = (s, el = document) => el.querySelector(s);

// Textos fixos da página, por idioma
const I18N = {
  pt: {
    "nav.home": "Início", "nav.about": "Sobre", "nav.work": "Trabalho", "nav.contact": "Contato",
    "nav.homeAria": "Adriano JS Felix, início", "nav.open": "Abrir menu",
    "hero.title": "Ilustro sonhos, ideias que vão além da imaginação.",
    "hero.quote": "“Adriano é um dos melhores que conheço, um dos melhores do Brasil.”", "hero.quoteBy": "Wagner Moura, Editor, Sofisticalê",
    "clients": "Clientes e parceiros", "bio.caption": "Ilustrador, Professor e Quadrinista", "bio.photoAlt": "Autorretrato de Adriano JS Felix",
    "bio.lead": "Sou Adriano JS Felix. Trabalho com ilustração, tutoriais de arte e criação de histórias. Começo tudo no papel, com linha preta, e só depois decido o resto.",
    "bio.quote": "“O homem faz o que pode, até o destino se revelar.” · O Último Samurai, 2003",
    "work.title": "Meu trabalho", "work.top": "Voltar ao topo",
    
    "ebook.tag": "Ebook grátis", "ebook.lead": "Truques, macetes e exercícios para desenhar mãos, pés, cabeça e blusa, do jeito que eu ensino nas aulas.", "ebook.note": "Feito para quem está começando ou quer destravar o traço.", "ebook.cta": "Baixar grátis", "ebook.alt": "Capa do ebook Como se Desenha – Básico I",
    "foot.title": "Mande uma carta",
    "foot.text": "Gostou do que viu e quer conversar sobre um projeto? Escreva aqui e vamos ver onde essa história vai dar.",
    "foot.small": "Site desenhado por Adriano JS Felix.",
    "form.name": "nome", "form.email": "e-mail", "form.msg": "escreva sua carta", "form.send": "Enviar",
    "form.ok": "Carta enviada! Respondo em breve.", "form.sending": "Enviando…", "form.err": "Não foi possível enviar agora. Escreva para contato@adrianojsfelix.com.br.",
    "dock.label": "Acesso rápido", "lb.close": "Fechar", "lb.prev": "Anterior", "lb.next": "Próxima",
    "art.one": "arte", "art.many": "artes", "preview": "ver",
  },
  en: {
    "nav.home": "Home", "nav.about": "About", "nav.work": "Work", "nav.contact": "Contact",
    "nav.homeAria": "Adriano JS Felix, home", "nav.open": "Open menu",
    "hero.title": "I illustrate dreams, ideas that go beyond imagination.",
    "hero.quote": "“Adriano is one of the best I know, one of the best in Brazil.”", "hero.quoteBy": "Wagner Moura, Editor, Sofisticalê",
    "clients": "Clients and partners", "bio.caption": "Illustrator, Teacher and Comic Artist", "bio.photoAlt": "Self-portrait of Adriano JS Felix",
    "bio.lead": "I'm Adriano JS Felix. I work with illustration, art tutorials and storytelling. Everything starts on paper, in black line, and only then I decide the rest.",
    "bio.quote": "“A man does what he can, until his destiny is revealed.” · The Last Samurai, 2003",
    "work.title": "My work", "work.top": "Back to top",
    
    "ebook.tag": "Free ebook · in Portuguese", "ebook.lead": "Tips, tricks and exercises to draw hands, feet, heads and shirts, the way I teach in my classes.", "ebook.note": "Made for beginners and anyone who wants to loosen up their line. The ebook is written in Portuguese.", "ebook.cta": "Download for free", "ebook.alt": "Cover of the ebook Como se Desenha – Básico I (How to Draw – Basics I)",
    "foot.title": "Send a letter",
    "foot.text": "Liked what you saw and want to talk about a project? Write here and let's see where this story goes.",
    "foot.small": "Website designed by Adriano JS Felix.",
    "form.name": "name", "form.email": "email", "form.msg": "write your letter", "form.send": "Send",
    "form.ok": "Letter sent! I'll reply soon.", "form.sending": "Sending…", "form.err": "Couldn't send right now. Write to contato@adrianojsfelix.com.br.",
    "dock.label": "Quick access", "lb.close": "Close", "lb.prev": "Previous", "lb.next": "Next",
    "art.one": "artwork", "art.many": "artworks", "preview": "peek",
  },
};

let lang = "pt";
try { const saved = localStorage.getItem("ajsf-lang"); if (saved === "en" || saved === "pt") lang = saved; } catch {}
const t = (k) => I18N[lang][k] ?? I18N.pt[k] ?? k;
const L = (v) => (typeof v === "string" ? v : v[lang] ?? v.pt); // texto que pode ter versão PT/EN

// Portfólio: categorias e projetos (artes do Google Drive, pasta Portfólio)
const W = "assets/work/";
const P = (dir, files) => files.map((f) => ({ img: `${W}${dir}/${f}.webp`, thumb: `${W}${dir}/${f}-t.webp` }));

const FOLDERS = [
  { id: "game", name: "Game Design", color: "#eef7fe" },
  { id: "editorial", name: "Editorial", color: "#e0f0fc" },
  { id: "novels", name: "Graphic Novels", color: "#cfe8fb" },
  { id: "commissions", name: "Commissions", color: "#bde0f8" },
  { id: "storyboards", name: "Storyboards", color: "#a9d6f5" },
];

const PROJECTS = {
  hivverse: { folder: "game", title: "HIVVerse", sub: { pt: "Jogo · Sua Jornada de Proteção", en: "Game · Your Protection Journey" },
    logo: W + "hivverse/logo.webp",
    arts: P("hivverse", ["tela-inicial", "mapa-do-jogo", "isis-sheet", "tela-guilherme", "perfil-guilherme", "quarto-guilherme", "quarto-isis", "colegio", "cidade", "mapa-isis"]) },
  hansen: { folder: "game", title: "Hansen Academy", sub: { pt: "Jogo educativo · personagens e cenários", en: "Educational game · characters and backgrounds" },
    arts: P("game-design/hansen-academy", ["personagens-academy-hansen-bia", "personagens-academy-hansen-almeida", "personagens-academy-hansen-celos", "personagens-academy-hansen-marly", "tela-de-escolha-de-personagem-escolha", "tela-historia-bia-4", "cenario-quarto-da-bia", "cenario-ubs-entrada-2", "cenario-fase2-consultorio-medico"]) },
  simhiv: { folder: "game", title: "SIM HIV", sub: { pt: "Jogo de saúde · concept art e cenários", en: "Health game · concept art and backgrounds" },
    arts: P("game-design/sim-hiv", ["personagens", "cenario-2-consultorio-medico-personagens", "cenario-1-sala-de-espera-ubs", "consultorio-de-enfermagem", "enfermeira", "acs"]) },

  hanseniase: { folder: "editorial", title: { pt: "Desvendando a hanseníase", en: "Unveiling leprosy" }, sub: { pt: "Cartilha ilustrada", en: "Illustrated booklet" },
    arts: P("books/cartilha-hanseniase", ["cartilha-clarisse-pagina-01", "cartilha-clarisse-pagina-08", "cartilha-clarisse-pagina-05", "cartilha-clarisse-pagina-12"]) },
  pneumonia: { folder: "editorial", title: { pt: "Prevenção de pneumonia", en: "Pneumonia prevention" }, sub: { pt: "Cartilha ilustrada", en: "Illustrated booklet" },
    arts: P("books/cartilha-pneumonia", ["capa", "000-topico-01", "000-topico-05"]) },
  desospitalizacao: { folder: "editorial", title: { pt: "Orientações sociais", en: "Social guidance" }, sub: { pt: "Cartilha · desospitalização", en: "Booklet · hospital discharge" },
    arts: P("books/cartilha-desospitalizacao", ["cartilha-de-orientacoes-sociais2", "0009", "0015"]) },
  parto: { folder: "editorial", title: "#PartiuMaternidade", sub: { pt: "Cards de saúde", en: "Health cards" },
    arts: P("books/cards-de-saude", ["card01-fases-do-trabalho-de-parto", "card2-perda-de-tampao-mucoso", "card11-sera-que-a-bolsa-estourou", "card5-voce-sabia-coloracao-do-tampao"]) },
  medicamentos: { folder: "editorial", title: { pt: "Guia de medicamentos", en: "Medication guide" }, sub: { pt: "Capa ilustrada", en: "Illustrated cover" },
    arts: P("books/guia-medicamentos", ["nova-capa"]) },
  ubs: { folder: "editorial", title: { pt: "Guia de gerenciamento da UBS", en: "Health unit management guide" }, sub: { pt: "Guia ilustrado", en: "Illustrated guide" },
    arts: P("books/guia-ubs", ["guia-de-gerenciamento-para-unidades-pdf-pagina-01", "guia-de-gerenciamento-para-unidades-pdf-pagina-15", "guia-de-gerenciamento-para-unidades-pdf-pagina-42"]) },
  ensino: { folder: "editorial", title: { pt: "Ensino médio integrado", en: "Integrated high school" }, sub: { pt: "Capa de livro", en: "Book cover" },
    arts: P("books/livro-ensino-medio", ["arte-capa-livro-ensino-medio-integrado-e-interdisciplinaridade"]) },
  ocupacional: { folder: "editorial", title: { pt: "Desempenho ocupacional", en: "Occupational performance" }, sub: { pt: "Capa de manual", en: "Manual cover" },
    arts: P("books/manual-ocupacional", ["8598685"]) },
  msp: { folder: "editorial", title: { pt: "Turma da Mônica · MSP 90", en: "Monica's Gang · MSP 90" }, sub: { pt: "Páginas de HQ · cores", en: "Comic pages · colors" },
    arts: P("books/msp-90-anos", ["msp90-hq-turma-da-monica-page1-jl", "msp90-hq-turma-da-monica-page2-jl", "msp90-hq-turma-da-monica-page3-jl"]) },
  aco: { folder: "editorial", title: "Aço Forjado", sub: { pt: "HQ · arte-final e cores", en: "Comic · inks and colors" },
    arts: P("books/aco-forjado", ["cores-01", "inks-01", "cores-04", "cores-10"]) },
  genesis: { folder: "editorial", title: "Protocolo Genesis", sub: { pt: "Capa de HQ · cores", en: "Comic cover · colors" },
    arts: P("books/protocolo-genesis", ["pag0000-r1"]) },

  yanomami: { folder: "novels", title: "Olhos de Yanomami", sub: { pt: "Novela gráfica autoral", en: "Original graphic novel" },
    arts: P("graphic-novels/yanomami", ["ideias-capa-olhos-de-yanomami-part-1", "a-arvore-olhos-de-yanomami", "face-yano", "004-pag-04-olhos-de-yanomami-afjs-2023", "008-pag-08-olhos-de-yanomami-afjs-2023"]) },

  pedrinho: { folder: "novels", title: "Pedrinho Braga", sub: { pt: "HQ autoral · páginas e estudos", en: "Original comic · pages and studies" },
    arts: P("graphic-novels/pedrinho-braga", ["pagina-escola", "pagina-itapipoca", "estudos-personagens"]) },

  kent: { folder: "commissions", title: "Jonathan & Martha Kent", sub: { pt: "Cores · arte de José Luis", en: "Colors · art by José Luis" },
    arts: P("commissions/jhonatan-e-marta-kent", ["jonathan-martha-clark-kent-jl-2025-entardecer2", "jonathan-martha-clark-kent-jl-2025"]) },
  superman: { folder: "commissions", title: "Superman", sub: { pt: "Cores · arte de José Luis", en: "Colors · art by José Luis" },
    arts: P("commissions/superman-de-jose-luis", ["commission-superman-jl-2022-2", "commission-superman-jl-2022-inks"]) },
  caatinga: { folder: "commissions", title: "Caatinga Geek", sub: { pt: "Pôster", en: "Poster" },
    arts: P("commissions/caatinga-geek", ["poster-caatingeek-jl-2024-baixa-resolucao"]) },
  totoro: { folder: "commissions", title: { pt: "Meu Amigo Totoro", en: "My Neighbor Totoro" }, sub: { pt: "Fan art · pôster", en: "Fan art · poster" },
    arts: P("commissions/meu-amigo-totoro", ["meu-amigo-totoro-jl-2024-lq"]) },
  girao: { folder: "commissions", title: { pt: "Mascote Eduardo Girão", en: "Eduardo Girão mascot" }, sub: { pt: "Mascote de campanha", en: "Campaign mascot" },
    arts: P("commissions/eduardo-girao-senador", ["mascotes-eduardo-girao", "adesivo-especial-girao-10x15cm"]) },
  elisa: { folder: "commissions", title: { pt: "Mascote Elisa", en: "Elisa mascot" }, sub: { pt: "Mascote", en: "Mascot" },
    arts: P("commissions/mascote-elisa", ["mascote-elisa-2"]) },

  surdos: { folder: "storyboards", title: { pt: "Prevenção da violência sexual", en: "Sexual violence prevention" }, sub: { pt: "Storyboard · vídeo em Libras", en: "Storyboard · sign language video" },
    arts: P("storyboards/jovens-surdos", ["storyboard-004", "storyboard-007", "storyboard-010", "storyboard-013"]) },
};

// Capas em pé ficam em card vertical; as deitadas, em card horizontal.
const VERTICAL = new Set(["hanseniase", "pneumonia", "desospitalizacao", "parto", "medicamentos", "ubs", "ensino", "ocupacional", "msp", "aco", "genesis", "yanomami", "pedrinho", "kent", "superman", "caatinga", "totoro", "elisa"]);

const folderSVG = (c) => `<svg viewBox="0 0 120 92" aria-hidden="true">
  <path d="M6 18q0-8 8-8h30l10 10h52q8 0 8 8v52q0 8-8 8H14q-8 0-8-8z" fill="${c}" stroke="#14202c" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="20" y="20" width="78" height="44" rx="3" fill="#fff" stroke="#14202c" stroke-width="2" transform="rotate(-4 60 42)"/>
  <path d="M6 36h108v44q0 8-8 8H14q-8 0-8-8z" fill="${c}" stroke="#14202c" stroke-width="2.5" stroke-linejoin="round"/>
</svg>`;

let current = "game";
let project = null;

function renderFolders() {
  $("#folders").innerHTML = FOLDERS.map((f) =>
    `<button class="folder" role="tab" aria-selected="${f.id === current}" data-folder="${f.id}">${folderSVG(f.color)}<span>${L(f.name)}</span></button>`
  ).join("");
}

// Cards dos projetos de uma pasta. A capa mostra as artes ao passar o mouse ou segurar o dedo.
function folderHTML(folder) {
  const ids = Object.keys(PROJECTS).filter((id) => PROJECTS[id].folder === folder);
  const tall = ids.filter((id) => VERTICAL.has(id)).length > ids.length / 2;
  return `<div class="covers${tall ? " covers--tall" : ""}">${ids.map((id) => {
    const p = PROJECTS[id], n = p.arts.length, title = L(p.title);
    const first = p.logo
      ? `<img class="cover__logo-img" src="${p.logo}" alt="${title}">`
      : `<img src="${p.arts[0].thumb}" alt="${title}" loading="lazy">`;
    const slides = (p.logo ? p.arts : p.arts.slice(1)).map((a) => `<img class="cover__slide" src="${a.thumb}" alt="" loading="lazy">`).join("");
    return `<article class="cover${VERTICAL.has(id) ? " cover--v" : ""}"><button class="cover__btn" data-project="${id}">
      <div class="paper cover__media${p.logo ? " cover__media--logo" : ""}" data-preview="${id}">${first}${slides}</div>
      <h4>${title}</h4><p>${L(p.sub)} · ${n} ${n === 1 ? t("art.one") : t("art.many")}</p></button></article>`;
  }).join("")}</div>`;
}

function projectHTML(id) {
  const p = PROJECTS[id], f = FOLDERS.find((x) => x.id === p.folder), title = L(p.title);
  const head = p.logo ? `<img class="project-head__logo" src="${p.logo}" alt="${title}">` : `<h3 class="project-head__title">${title}<small>${L(p.sub)}</small></h3>`;
  return `<div class="project-head">
      <button class="btn" data-back><svg class="i-star"><use href="#star"/></svg>${L(f.name)}</button>${head}
    </div>
    <div class="gallery">${p.arts.map((a, i) => `<button class="paper gallery__item" data-art="${i}" aria-label="${title} ${i + 1}">
      <img src="${a.thumb}" alt="${title} ${i + 1}" loading="lazy"></button>`).join("")}</div>`;
}

function openArt(i) {
  const p = PROJECTS[project], a = p.arts[i];
  $("#lb-img").src = a.img;
  $("#lb-img").alt = `${L(p.title)} ${i + 1}`;
  $("#lb-title").textContent = `${L(p.title)} · ${i + 1}/${p.arts.length}`;
  $("#lightbox").dataset.i = i;
  if (!$("#lightbox").open) $("#lightbox").showModal();
}

function renderPanel() {
  const panel = $("#panel");
  panel.style.animation = "none"; void panel.offsetWidth; panel.style.animation = "";
  panel.innerHTML = project ? projectHTML(project) : folderHTML(current);
  if (typeof watchCovers === "function") watchCovers();
}

// Capas animadas: cada card passa sozinho pelas artes do projeto, um card por vez
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const visibleCovers = new Set();
const coverObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => (e.isIntersecting ? visibleCovers.add(e.target) : visibleCovers.delete(e.target)));
}, { threshold: 0.4 });
function watchCovers() {
  visibleCovers.clear();
  coverObserver.disconnect();
  document.querySelectorAll("[data-preview]").forEach((box) => { if (box.querySelector(".cover__slide")) coverObserver.observe(box); });
}
function advanceCover(box) {
  const slides = [...box.querySelectorAll(".cover__slide")];
  const frame = ((+box.dataset.frame || 0) + 1) % (slides.length + 1);
  box.dataset.frame = frame;
  slides.forEach((sl, i) => sl.classList.toggle("is-on", i === frame - 1));
  box.classList.toggle("is-previewing", frame > 0);
}
let coverTurn = 0;
if (!REDUCED) setInterval(() => {
  const boxes = [...visibleCovers].filter((b) => b.isConnected);
  if (!boxes.length) return;
  advanceCover(boxes[coverTurn++ % boxes.length]);
}, 900);

// Vitrine da abertura: HIVVerse, capas do editorial e Pedrinho Braga
const SHOWCASE = [
  ...PROJECTS.hivverse.arts.map((a) => ({ ...a, id: "hivverse" })),
  { ...PROJECTS.ensino.arts[0], id: "ensino" },
  { ...PROJECTS.pneumonia.arts[0], id: "pneumonia" },
  { ...PROJECTS.msp.arts[0], id: "msp" },
  ...PROJECTS.pedrinho.arts.map((a) => ({ ...a, id: "pedrinho" })),
];
let showIndex = 0;
function renderShowcase() {
  const box = $("#showcase");
  box.innerHTML = SHOWCASE.map((a, i) =>
    `<button class="showcase__slide${i === 0 ? " is-on" : ""}" data-goto="${a.id}" tabindex="${i === 0 ? 0 : -1}">
      <img ${i < 2 ? `src="${a.img}"` : `data-src="${a.img}"`} alt="${L(PROJECTS[a.id].title)}"></button>`).join("") +
    `<p class="showcase__label" id="showcase-label"></p>`;
  setShowcaseLabel();
}
function setShowcaseLabel() {
  const a = SHOWCASE[showIndex];
  $("#showcase-label").textContent = L(PROJECTS[a.id].title);
}
function nextShowcase() {
  const slides = document.querySelectorAll(".showcase__slide");
  slides[showIndex].classList.remove("is-on"); slides[showIndex].tabIndex = -1;
  showIndex = (showIndex + 1) % slides.length;
  slides[showIndex].classList.add("is-on"); slides[showIndex].tabIndex = 0;
  const ahead = slides[(showIndex + 1) % slides.length].querySelector("img[data-src]");
  if (ahead) { ahead.src = ahead.dataset.src; ahead.removeAttribute("data-src"); }
  setShowcaseLabel();
}
if (!REDUCED) setInterval(nextShowcase, 2800);

// Troca de idioma: textos fixos (data-i18n), placeholders e rótulos acessíveis
function applyLang(next) {
  lang = next;
  try { localStorage.setItem("ajsf-lang", lang); } catch {}
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  renderFolders();
  renderPanel();
  if ($("#showcase-label")) setShowcaseLabel();
}

document.addEventListener("click", (e) => {
  const go = e.target.closest("[data-goto]");
  if (go) {
    project = go.dataset.goto; current = PROJECTS[project].folder;
    renderFolders(); renderPanel(); $("#trabalho").scrollIntoView({ block: "start" }); return;
  }
  const lg = e.target.closest("[data-lang]");
  if (lg) { applyLang(lg.dataset.lang); return; }
  const f = e.target.closest("[data-folder]");
  if (f) { current = f.dataset.folder; project = null; renderFolders(); renderPanel(); return; }
  const pr = e.target.closest("[data-project]");
  if (pr) { project = pr.dataset.project; renderPanel(); $("#trabalho").scrollIntoView({ block: "start" }); return; }
  if (e.target.closest("[data-back]")) { project = null; renderPanel(); return; }
  const art = e.target.closest("[data-art]");
  if (art) { openArt(+art.dataset.art); return; }
  if (e.target.closest("#lb-close") || e.target.id === "lightbox") { $("#lightbox").close(); return; }
  const nav = e.target.closest("[data-lb]");
  if (nav) { const n = PROJECTS[project].arts.length; openArt((+$("#lightbox").dataset.i + (+nav.dataset.lb) + n) % n); return; }
});

// Menu no celular
$("#menu-btn").addEventListener("click", () => {
  const open = $("#nav").classList.toggle("is-open");
  $("#menu-btn").setAttribute("aria-expanded", open);
});
$("#nav").addEventListener("click", (e) => { if (e.target.closest("a")) $("#nav").classList.remove("is-open"); });

// Formulário (protótipo)
document.addEventListener("keydown", (e) => {
  if (!$("#lightbox").open || !project) return;
  const n = PROJECTS[project].arts.length, i = +$("#lightbox").dataset.i;
  if (e.key === "ArrowRight") openArt((i + 1) % n);
  if (e.key === "ArrowLeft") openArt((i - 1 + n) % n);
});

$("#form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target, btn = form.querySelector("button[type=submit]"), out = $("#form-ok");
  const label = btn.querySelector("span");
  btn.disabled = true; label.textContent = t("form.sending"); out.hidden = true; out.classList.remove("is-err");
  let ok = false;
  try {
    const r = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    ok = r.ok && (await r.json()).ok;
  } catch {}
  out.textContent = ok ? t("form.ok") : t("form.err");
  out.classList.toggle("is-err", !ok); out.hidden = false;
  if (ok) form.reset();
  btn.disabled = false; label.textContent = t("form.send");
});

renderShowcase();
applyLang(lang);
