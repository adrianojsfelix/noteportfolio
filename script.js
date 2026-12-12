// Conteúdo do portfólio: artes do Google Drive (HIVVERSE) e projetos do Notion.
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
  { id: "ilustracao", name: "Ilustração", color: "#cfe5f6" },
  { id: "game", name: "Game Design", color: "#a9d0ee" },
  { id: "design", name: "Design", color: "#8cc0ea" },
  { id: "motion", name: "Motion", color: "#6aa6d8" },
];

const H = "assets/work/hivverse/";

// Ilustrações (HIVVERSE — Google Drive, pasta I L U S T R A T I O N S)
const ART = [
  ["Autorretrato", "self"],
  ["Guilherme comemorando · HIVVERSE", H + "guilherme-comemorando.webp"],
  ["Ísis comemorando · HIVVERSE", H + "isis-comemorando.webp"],
  ["Aline comemorando · HIVVERSE", H + "aline-comemorando.webp"],
  ["Troféu · HIVVERSE", H + "trofeu.webp"],
  ["Ísis reflexiva · HIVVERSE", H + "isis-reflexiva.webp"],
  ["Guilherme no celular · HIVVERSE", H + "guilherme-celular.webp"],
  ["Selo Escudo Completo · HIVVERSE", H + "selo-escudo.webp"],
];

// Projetos (Notion → Portfolio → Meus Trabalhos)
const GAMES = [
  ["SIM HIV", "Ilustração, UI/UX e identidade visual para um jogo aplicativo de saúde: concept art, cenários e itens gráficos."],
  ["Hansen Academy", "Ilustração, design gráfico e UI do jogo educativo acadêmico, com personagens e cenários."],
];
const DESIGN = [
  ["Cyntia Monteiro", "Identidade visual · Fisioterapia estética", "flor"],
  ["Cartilha ilustrada", "Ilustração e diagramação · Mestrado", "lapis"],
  ["DOXA", "Identidade visual · Psicologia & Nutrição", "lua"],
  ["Mascote Elisa", "Ilustração · Mascote", "gato"],
  ["Mascote Eduardo Girão", "Ilustração · Mascote", "gato"],
  ["Ítalo Campos", "Logomarca · Psicologia", "caneca"],
  ["Nicolle Fisioterapia", "Logomarca · Saúde", "planta"],
  ["Linda Kersey", "Mídia kit · Estética e beleza", "flor"],
];
const MOTION = [
  ["Vinheta de cerimônias", "UNINTA · Colação de grau e YouTube"],
  ["Vinheta Compartilhando Saberes", "UNINTA · Revista científica anual"],
  ["Cartão Sou Mais", "Identidade, campanha e vídeos de anúncio"],
  ["Home Arquitetura", "Logomarca em movimento"],
];

const folderSVG = (c) => `<svg viewBox="0 0 120 92" aria-hidden="true">
  <path d="M6 18q0-8 8-8h30l10 10h52q8 0 8 8v52q0 8-8 8H14q-8 0-8-8z" fill="${c}" stroke="#14202c" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="20" y="20" width="78" height="44" rx="3" fill="#fff" stroke="#14202c" stroke-width="2" transform="rotate(-4 60 42)"/>
  <path d="M6 36h108v44q0 8-8 8H14q-8 0-8-8z" fill="${c}" stroke="#14202c" stroke-width="2.5" stroke-linejoin="round"/>
</svg>`;

let current = "ilustracao";

function renderFolders() {
  $("#folders").innerHTML = FOLDERS.map((f) =>
    `<button class="folder" role="tab" aria-selected="${f.id === current}" data-folder="${f.id}">${folderSVG(f.color)}<span>${f.name}</span></button>`
  ).join("");
}

function artHTML() {
  const cols = [[], [], [], []];
  ART.forEach(([title, src], i) => {
    const media = src === "self" ? '<div class="slot-self"></div>' : `<img src="${src}" alt="${title}" loading="lazy">`;
    cols[i % 4].push(`<figure class="paper art">${media}<figcaption>${title}</figcaption></figure>`);
  });
  return `<div class="cols">${cols.map((c) => `<div>${c.join("")}</div>`).join("")}</div>
    <p class="note">Ilustrações do HIVVERSE: Sua Jornada de Proteção (em produção).</p>`;
}

function gameHTML() {
  return `<article class="case">
      <figure class="paper case__main"><img src="${H}mapa-fases.webp" alt="Mapa das fases do HIVVERSE" loading="lazy"></figure>
      <div class="case__text">
        <p class="caption"><svg class="i-star"><use href="#star"/></svg>Em produção · 2026</p>
        <h3>HIVVERSE: Sua Jornada de Proteção</h3>
        <p>Jogo educativo sobre prevenção ao HIV. Personagens, cenários, telas de história, itens e selos de conquista, todos ilustrados à mão.</p>
        <div class="case__thumbs">
          <img src="${H}cenario-ubs.webp" alt="Cenário: frente da UBS" loading="lazy">
          <img src="${H}tela-historia.webp" alt="Tela de história com escolha" loading="lazy">
        </div>
      </div>
    </article>
    <div class="cards">${GAMES.map(([t, d]) => `<article class="paper card"><h4>${t}</h4><p>${d}</p></article>`).join("")}</div>`;
}

function designHTML() {
  return `<div class="covers">${DESIGN.map(([t, c, k]) => `<article class="cover">
    <div class="paper">${doodleSVG(k, 133, "#eef6fc")}</div><h4>${t}</h4><p>${c}</p></article>`).join("")}</div>
    <p class="note">Projetos reais do seu Notion. As imagens deles entram na próxima etapa.</p>`;
}

function motionHTML() {
  return `<div class="cards cards--video">${MOTION.map(([t, d], i) => `<article class="video">
    <svg class="bg" viewBox="0 0 178 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(40 0)">${DOODLES[KEYS[(i + 2) % KEYS.length]]}</g></svg>
    <button aria-label="Reproduzir ${t}" data-play><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></button>
    <div class="video__label"><strong>${t}</strong><span>${d}</span></div></article>`).join("")}</div>
    <p class="note">Os vídeos entram quando você me passar os arquivos ou links.</p>`;
}

function renderPanel() {
  const html = { ilustracao: artHTML, game: gameHTML, design: designHTML, motion: motionHTML }[current]();
  const panel = $("#panel");
  panel.style.animation = "none"; void panel.offsetWidth; panel.style.animation = "";
  panel.innerHTML = html;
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
  if (f) { current = f.dataset.folder; renderFolders(); renderPanel(); return; }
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
