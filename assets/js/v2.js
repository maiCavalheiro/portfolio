// Idioma da página (pt, en, es)
const LANG = (document.documentElement.lang || "pt").slice(0, 2);
const LOCALE = { pt: "pt-BR", en: "en-US", es: "es-ES" }[LANG] || "pt-BR";
const I18N = {
  pt: { select: "Arraste os post-its e a foto.", sticky: "Clique no quadro pra colar um post-it.", pen: "Clique e arraste pra desenhar.", shape: "Clique e arraste pra desenhar uma forma.", clear: "Quadro limpo.", note: "Texto do post-it", week: ["D", "S", "T", "Q", "Q", "S", "S"] },
  en: { select: "Drag the sticky notes and the photo.", sticky: "Click the board to add a sticky note.", pen: "Click and drag to draw.", shape: "Click and drag to draw a shape.", clear: "Board cleared.", note: "Sticky note text", week: ["S", "M", "T", "W", "T", "F", "S"] },
  es: { select: "Arrastra las notas y la foto.", sticky: "Haz clic en el tablero para pegar una nota.", pen: "Haz clic y arrastra para dibujar.", shape: "Haz clic y arrastra para dibujar una forma.", clear: "Tablero limpio.", note: "Texto de la nota", week: ["D", "L", "M", "X", "J", "V", "S"] },
}[LANG] || {};
// Portfólio Maira Cavalheiro · v2

const root = document.documentElement;

// Tema claro/escuro (lembra a escolha)
document.querySelector(".theme")?.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

// Atalhos 1 a 5
const navLinks = [...document.querySelectorAll(".dock nav a")];
document.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const t = e.target;
  if (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return;
  const n = Number(e.key);
  if (n >= 1 && n <= navLinks.length) navLinks[n - 1].click();
});

// Item ativo na barra conforme a rolagem
const sections = navLinks
  .map((a) => [document.querySelector(a.getAttribute("href")), a])
  .filter(([s]) => s && s.id !== "links");
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((l) => l.classList.remove("is-active"));
      sections.find(([s]) => s === en.target)?.[1].classList.add("is-active");
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach(([s]) => spy.observe(s));
}

// Widget de data
const d = new Date();
const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
set("w-week", d.toLocaleDateString(LOCALE, { weekday: "long" }));
set("w-day", d.getDate());
set("w-month", d.toLocaleDateString(LOCALE, { month: "long" }));
set("year", d.getFullYear());

// Links: marca como visto
document.querySelectorAll(".check a").forEach((a) =>
  a.addEventListener("click", () => a.classList.add("is-done"))
);

// Entrada suave
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    }),
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

// Cor do projeto em foco tinge o fundo da página
const projects = [...document.querySelectorAll(".project[data-tint]")];
const setTint = (p) => {
  projects.forEach((x) => x.classList.toggle("is-active", x === p));
  if (p) document.body.dataset.tint = p.dataset.tint; else delete document.body.dataset.tint;
};
if ("IntersectionObserver" in window && projects.length) {
  const inView = new Set();
  const tio = new IntersectionObserver((entries) => {
    entries.forEach((en) => en.isIntersecting ? inView.add(en.target) : inView.delete(en.target));
    setTint(projects.find((p) => inView.has(p)) || null);
  }, { rootMargin: "-42% 0px -42% 0px" });
  projects.forEach((p) => tio.observe(p));
}
projects.forEach((p) => p.addEventListener("pointerenter", () => setTint(p)));

// =========================================================
// Quadro do topo: ferramentas, arrastar e cursor "você"
// (só telas grandes com mouse; no toque o quadro vira pilha)
// =========================================================
(() => {
  const board = document.querySelector(".board");
  if (!board || !matchMedia("(min-width: 1101px)").matches) return;
  const tools = board.querySelector(".bd-tools");
  const hint = board.querySelector(".bd-hint");
  const you = board.querySelector(".cursor--you");
  const SVGNS = "http://www.w3.org/2000/svg";
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const UI = "a, button, [data-drag], [contenteditable], .bd-tools";

  // camada de desenho
  const ink = document.createElementNS(SVGNS, "svg");
  ink.classList.add("bd-ink"); ink.setAttribute("aria-hidden", "true");
  board.appendChild(ink);

  const HINTS = { select: I18N.select, sticky: I18N.sticky, pen: I18N.pen, shape: I18N.shape };
  let tool = "select";
  const setTool = (t) => {
    tool = t; board.dataset.tool = t;
    tools.querySelectorAll("[data-tool]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tool === t)));
    if (hint) hint.textContent = HINTS[t];
  };
  setTool("select");

  tools.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.tool) setTool(b.dataset.tool);
    if (b.dataset.action === "clear") {
      board.querySelectorAll(".bd-user").forEach((n) => n.remove());
      ink.replaceChildren();
      setTool("select");
      if (hint) hint.textContent = I18N.clear;
    }
  });
  addEventListener("keydown", (e) => {
    if (e.target.closest?.("input, textarea, [contenteditable]") || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = { v: "select", n: "sticky", p: "pen", r: "shape" }[e.key.toLowerCase()];
    if (k && board.getBoundingClientRect().bottom > 0) setTool(k);
    if (e.key === "Escape") setTool("select");
  });

  const pos = (e) => { const r = board.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const COLORS = ["sand", "sage", "salmon"];
  let n = 0;

  // ----- criar post-it -----
  function addSticky(x, y) {
    const s = document.createElement("div");
    const c = COLORS[n++ % COLORS.length];
    s.className = `bd-item sticky sticky--${c} bd-user bd-new`;
    s.setAttribute("data-drag", "");
    s.style.cssText = `left:${x - 100}px;top:${y - 40}px;right:auto;--r:${(Math.random() * 8 - 4).toFixed(1)}deg`;
    s.innerHTML = '<span class="eyebrow"><span class="ms" aria-hidden="true">sticky_note_2</span> Post-it</span><p contenteditable="true" spellcheck="false" aria-label="' + I18N.note + '"></p>';
    board.appendChild(s);
    const p = s.querySelector("p"); p.focus();
    setTool("select");
  }

  // ----- arrastar, desenhar, formas -----
  let drag = null, stroke = null, shape = null;
  board.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest(".bd-tools, .bd-zoom")) return;
    const [x, y] = pos(e);

    if (tool === "select") {
      const el = e.target.closest("[data-drag]");
      if (!el || e.target.closest("[contenteditable]") || e.target.closest("a")) return;
      const t = (el.style.translate || "0px 0px").split(" ").map(parseFloat);
      drag = { el, sx: e.clientX - (t[0] || 0), sy: e.clientY - (t[1] || 0) };
      el.style.animation = "none"; el.classList.add("is-dragging");
      board.setPointerCapture(e.pointerId); e.preventDefault();
      return;
    }
    if (e.target.closest("a, button, [contenteditable]")) return;
    e.preventDefault();
    if (tool === "sticky") { addSticky(x, y); return; }
    if (tool === "pen") {
      const path = document.createElementNS(SVGNS, "path");
      path.classList.add("bd-user"); path.dataset.d = `M${x} ${y}`; path.setAttribute("d", path.dataset.d);
      ink.appendChild(path); stroke = path;
      board.setPointerCapture(e.pointerId); return;
    }
    if (tool === "shape") {
      const r = document.createElement("div");
      r.className = "bd-shape bd-user"; r.setAttribute("data-drag", "");
      r.style.cssText = `left:${x}px;top:${y}px;width:0;height:0`;
      board.appendChild(r); shape = { el: r, x, y };
      board.setPointerCapture(e.pointerId);
    }
  });
  board.addEventListener("pointermove", (e) => {
    const [x, y] = pos(e);
    if (drag) { drag.el.style.translate = `${e.clientX - drag.sx}px ${e.clientY - drag.sy}px`; window.__bdArrow?.(); }
    else if (stroke) { stroke.dataset.d += ` L${x.toFixed(1)} ${y.toFixed(1)}`; stroke.setAttribute("d", stroke.dataset.d); }
    else if (shape) {
      const { el, x: x0, y: y0 } = shape;
      el.style.left = Math.min(x, x0) + "px"; el.style.top = Math.min(y, y0) + "px";
      el.style.width = Math.abs(x - x0) + "px"; el.style.height = Math.abs(y - y0) + "px";
    }
    // cursor "você"
    if (you && fine && e.pointerType === "mouse") {
      const tracking = tool === "select" && !drag;
      board.classList.toggle("is-tracking", tracking);
      board.classList.toggle("is-over-ui", !!e.target.closest(UI));
      if (tracking) you.style.transform = `translate(${x - 4}px, ${y - 3}px)`;
    }
  });
  const end = () => {
    if (drag) drag.el.classList.remove("is-dragging");
    if (shape && (shape.el.offsetWidth < 12 || shape.el.offsetHeight < 12)) shape.el.remove();
    else if (shape) setTool("select");
    drag = stroke = shape = null;
  };
  board.addEventListener("pointerup", end);
  board.addEventListener("pointercancel", end);
  board.addEventListener("pointerleave", () => {
    board.classList.remove("is-tracking", "is-over-ui");
    if (you) you.style.transform = "";
  });
})();

// Widget de calendário: faixa da semana com hoje marcado
(() => {
  const strip = document.getElementById("w-strip");
  if (!strip) return;
  const today = new Date();
  const start = new Date(today); start.setDate(today.getDate() - today.getDay());
  const L = I18N.week;
  strip.innerHTML = L.map((l, i) => {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const on = d.toDateString() === today.toDateString();
    return `<li${on ? ' class="is-today"' : ""}><span>${l}</span><b>${d.getDate()}</b></li>`;
  }).join("");
})();

// =========================================================
// Quadro: nada cobre informação + seta que liga o lembrete ao botão
// =========================================================
(() => {
  const board = document.querySelector(".board");
  if (!board) return;
  const desk = matchMedia("(min-width: 1101px)");
  const GAP = 10;          // folga mínima entre peças
  const cols = [
    [".bd-polaroid", ".sticky--salmon"],
    [".bd-cal", ".sticky--sage", ".bd-links"],
  ];

  function unstack() {
    board.style.minHeight = "";
    board.querySelectorAll(".bd-polaroid, .sticky--salmon, .bd-cal, .sticky--sage, .bd-links").forEach((el) => (el.style.marginTop = ""));
    if (!desk.matches) return;
    let need = 0;
    const b = board.getBoundingClientRect();
    for (const col of cols) {
      let prevBottom = -Infinity;
      for (const sel of col) {
        const el = board.querySelector(sel); if (!el) continue;
        const r = el.getBoundingClientRect();
        const push = prevBottom + GAP - r.top;
        if (push > 0) el.style.marginTop = push + "px";
        prevBottom = r.bottom + Math.max(push, 0);
      }
      need = Math.max(need, prevBottom - b.top + 28);
    }
    if (need > b.height) board.style.minHeight = Math.ceil(need) + "px";
  }

  const svg = board.querySelector(".bd-arrow");
  const ln = svg?.querySelector(".ln"), hd = svg?.querySelector(".hd");
  function arrow() {
    if (!svg) return;
    const from = board.querySelector(".sticky--salmon");
    const to = board.querySelector(".bd-title .cta .btn-primary");
    if (!desk.matches || !from || !to) { svg.style.display = "none"; return; }
    const b = board.getBoundingClientRect(), f = from.getBoundingClientRect(), t = to.getBoundingClientRect();
    const sx = f.right - b.left + 10, sy = f.top + f.height * .55 - b.top;
    const ex = t.left - b.left - 14, ey = t.top + t.height * .6 - b.top;
    if (ex - sx < 60) { svg.style.display = "none"; return; }
    svg.style.display = "";
    svg.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
    const dx = ex - sx;
    const c1x = sx + dx * .35, c1y = sy + 70, c2x = ex - dx * .35, c2y = ey + 60;
    ln.setAttribute("d", `M${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`);
    const a = Math.atan2(ey - c2y, ex - c2x), L = 14, s = .5;
    const p1 = [ex - L * Math.cos(a - s), ey - L * Math.sin(a - s)], p2 = [ex - L * Math.cos(a + s), ey - L * Math.sin(a + s)];
    hd.setAttribute("d", `M${p1[0]} ${p1[1]} L${ex} ${ey} L${p2[0]} ${p2[1]}`);
  }
  window.__bdArrow = arrow;

  // cursores decorativos nunca cobrem texto
  function guardCursors() {
    const txt = [".bd-title h1", ".bd-title .hand", ".bd-title .lead", ".bd-title .cta", ".bd-title .eyebrow", ".bd-polaroid figcaption", ".sticky", ".bd-cal", ".bd-links"]
      .flatMap((s) => [...board.querySelectorAll(s)]).map((e) => e.getBoundingClientRect());
    board.querySelectorAll(".cursor").forEach((c) => {
      if (board.classList.contains("is-tracking") && c.classList.contains("cursor--you")) return;
      c.style.visibility = "";
      const r = c.getBoundingClientRect();
      const hit = txt.some((t) => Math.min(r.right, t.right) - Math.max(r.left, t.left) > 0 && Math.min(r.bottom, t.bottom) - Math.max(r.top, t.top) > 0);
      if (hit) c.style.visibility = "hidden";
    });
  }
  const run = () => { unstack(); arrow(); guardCursors(); };
  (document.fonts?.ready || Promise.resolve()).then(() => setTimeout(run, 60));
  addEventListener("load", run);
  let tm; addEventListener("resize", () => { clearTimeout(tm); tm = setTimeout(run, 120); });
  // as peças entram com animação; mede de novo quando terminam
  setTimeout(run, 1400);
})();

// Fecha o seletor de idioma ao clicar fora ou apertar Esc
(() => {
  const d = document.querySelector(".dock .lang");
  if (!d) return;
  document.addEventListener("click", (e) => { if (d.open && !d.contains(e.target)) d.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && d.open) { d.open = false; d.querySelector("summary").focus(); } });
})();
