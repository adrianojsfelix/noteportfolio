// Dados de exemplo — trocar pelos seus projetos (depois virão de um CMS/banco).
const BOARDS = [
  { id: "all", name: "Tudo" },
  { id: "design", name: "Design" },
  { id: "arte", name: "Arte" },
  { id: "conteudo", name: "Conteúdo" },
];

const TAGS = ["branding", "ilustração", "editorial", "motion", "tipografia", "embalagem", "social"];

const PINS = Array.from({ length: 24 }, (_, i) => {
  const board = BOARDS[1 + (i % 3)].id;
  const h = [300, 380, 460, 520, 340, 600][i % 6];
  return {
    id: i + 1,
    board,
    title: `Projeto ${String(i + 1).padStart(2, "0")}`,
    desc: "Descrição curta do projeto: desafio, solução e resultado. Substitua pelo texto real.",
    tags: [TAGS[i % TAGS.length], TAGS[(i + 3) % TAGS.length]],
    year: 2023 + (i % 4),
    img: `https://picsum.photos/seed/note${i + 1}/400/${h}`,
    w: 400,
    h,
  };
});

const state = { board: "all", tag: null, q: "" };
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem("np-saved") || "[]")); } catch {}

const $ = (s) => document.querySelector(s);
const boardName = (id) => BOARDS.find((b) => b.id === id)?.name ?? id;

function persist() {
  try { localStorage.setItem("np-saved", JSON.stringify([...saved])); } catch {}
  $("#saved-count").textContent = saved.size;
}

function filtered() {
  const q = state.q.toLowerCase();
  return PINS.filter((p) =>
    (state.board === "all" || (state.board === "salvos" ? saved.has(p.id) : p.board === state.board)) &&
    (!state.tag || p.tags.includes(state.tag)) &&
    (!q || [p.title, p.desc, ...p.tags, boardName(p.board)].join(" ").toLowerCase().includes(q))
  );
}

function renderBoards() {
  const list = [...BOARDS, { id: "salvos", name: "Salvos" }];
  $("#boards").innerHTML = list.map((b) => {
    const pins = b.id === "all" ? PINS : b.id === "salvos" ? PINS.filter((p) => saved.has(p.id)) : PINS.filter((p) => p.board === b.id);
    const covers = pins.slice(0, 3).map((p) => `<div style="background-image:url(${p.img})"></div>`).join("");
    return `<button class="board ${state.board === b.id ? "is-active" : ""}" data-board="${b.id}">
      <div class="board__cover">${covers || "<div></div>"}</div>
      <strong>${b.name}</strong><small>${pins.length} pins</small></button>`;
  }).join("");
}

function renderChips() {
  $("#chips").innerHTML = [null, ...TAGS].map((t) =>
    `<button class="chip ${state.tag === t ? "is-active" : ""}" data-tag="${t ?? ""}">${t ?? "todas"}</button>`
  ).join("");
}

function pinHTML(p) {
  const isSaved = saved.has(p.id);
  return `<article class="pin" data-id="${p.id}" tabindex="0">
    <div class="pin__media">
      <img src="${p.img}" width="${p.w}" height="${p.h}" alt="${p.title}" loading="lazy">
      <div class="pin__overlay">
        <button class="btn ${isSaved ? "btn--saved" : "btn--red"}" data-save="${p.id}">${isSaved ? "Salvo" : "Salvar"}</button>
        <span class="pin__board">${boardName(p.board)}</span>
      </div>
    </div>
    <p class="pin__title">${p.title}</p>
    <p class="pin__meta">${p.tags.join(" · ")} — ${p.year}</p>
  </article>`;
}

function renderPins() {
  const list = filtered();
  $("#masonry").innerHTML = list.map(pinHTML).join("");
  $("#empty").hidden = list.length > 0;
}

function render() { renderBoards(); renderChips(); renderPins(); persist(); }

function toggleSave(id) {
  saved.has(id) ? saved.delete(id) : saved.add(id);
  render();
  if ($("#closeup").open) openPin(id);
}

function openPin(id) {
  const p = PINS.find((x) => x.id === id);
  $("#cu-img").style.backgroundImage = `url(${p.img})`;
  $("#cu-board").textContent = boardName(p.board);
  $("#cu-title").textContent = p.title;
  $("#cu-desc").textContent = p.desc;
  $("#cu-tags").innerHTML = p.tags.map((t) => `<span class="chip">${t}</span>`).join("");
  const s = $("#cu-save");
  s.textContent = saved.has(id) ? "Salvo" : "Salvar";
  s.className = `btn ${saved.has(id) ? "btn--saved" : "btn--red"}`;
  s.onclick = () => toggleSave(id);
  $("#cu-related").innerHTML = PINS.filter((x) => x.id !== id && x.tags.some((t) => p.tags.includes(t)))
    .slice(0, 6).map((x) => `<img src="${x.img}" alt="${x.title}" data-rel="${x.id}">`).join("");
  if (!$("#closeup").open) $("#closeup").showModal();
}

document.addEventListener("click", (e) => {
  const save = e.target.closest("[data-save]");
  if (save) { e.stopPropagation(); return toggleSave(+save.dataset.save); }
  const board = e.target.closest("[data-board]");
  if (board) { state.board = board.dataset.board; return render(); }
  const chip = e.target.closest("[data-tag]");
  if (chip) { state.tag = chip.dataset.tag || null; return render(); }
  const rel = e.target.closest("[data-rel]");
  if (rel) return openPin(+rel.dataset.rel);
  const pin = e.target.closest(".pin");
  if (pin) return openPin(+pin.dataset.id);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.classList?.contains("pin")) openPin(+e.target.dataset.id);
});
$("#closeup-x").onclick = () => $("#closeup").close();
$("#closeup").addEventListener("click", (e) => { if (e.target.id === "closeup") e.target.close(); });
$("#search").addEventListener("input", (e) => { state.q = e.target.value; renderPins(); });
$("#menu-btn").onclick = () => $("#nav").classList.toggle("is-open");
document.querySelector('a[href="#salvos"]').onclick = (e) => {
  e.preventDefault(); state.board = "salvos"; render();
  $("#trabalho").scrollIntoView();
};
$("#form").addEventListener("submit", (e) => { e.preventDefault(); $("#form-ok").hidden = false; e.target.reset(); });

render();
