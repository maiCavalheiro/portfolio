// Portfólio Maira Cavalheiro: interações

// ---------- Tema claro/escuro (lembra a escolha) ----------
const root = document.documentElement;
const themeBtn = document.querySelector(".theme-toggle, .dock .theme");
const themeLabel = document.querySelector(".theme-toggle .txt");
const syncThemeLabel = () => {
  if (themeLabel) themeLabel.textContent = root.dataset.theme === "dark" ? "Tema claro" : "Tema escuro";
};
syncThemeLabel();
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    syncThemeLabel();
  });
}

// ---------- Atalhos de teclado 1 a 5 ----------
const navLinks = [...document.querySelectorAll(".side-nav a, .dock nav a")];
document.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const t = e.target;
  if (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return;
  const n = Number(e.key);
  if (n >= 1 && n <= navLinks.length) navLinks[n - 1].click();
});

// ---------- Item ativo na barra lateral (home) ----------
const homeSections = navLinks
  .map((a) => {
    const id = a.getAttribute("href");
    return id.startsWith("#") ? [document.querySelector(id), a] : null;
  })
  .filter((p) => p && p[0]);
if (homeSections.length && "IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((l) => l.classList.remove("is-active"));
        homeSections.find(([s]) => s === en.target)[1].classList.add("is-active");
      }),
    { rootMargin: "-30% 0px -60% 0px" }
  );
  homeSections.forEach(([s]) => spy.observe(s));
}

// ---------- Data de hoje ----------
const today = document.getElementById("today");
if (today) {
  today.textContent = new Date()
    .toLocaleDateString(({ pt: "pt-BR", en: "en-US", es: "es-ES" })[(document.documentElement.lang || "pt").slice(0, 2)] || "pt-BR", { weekday: "long", day: "2-digit", month: "long" });
}

// ---------- Links importantes: marca como visto ----------
document.querySelectorAll(".check a").forEach((a) =>
  a.addEventListener("click", () => a.classList.add("is-done"))
);

// ---------- Revelar ao entrar na tela ----------
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      }),
    { threshold: 0.1 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

// ---------- Índice do case: seção ativa ----------
const indexLinks = document.querySelectorAll(".case-index a");
if (indexLinks.length && "IntersectionObserver" in window) {
  const map = new Map();
  indexLinks.forEach((a) => {
    const sec = document.querySelector(a.getAttribute("href"));
    if (sec) map.set(sec, a);
  });
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        indexLinks.forEach((l) => l.classList.remove("is-active"));
        map.get(en.target).classList.add("is-active");
      }),
    { rootMargin: "-40% 0px -55% 0px" }
  );
  map.forEach((_, sec) => spy.observe(sec));
}

// ---------- Abas acessíveis (personas) ----------
document.querySelectorAll(".tabs").forEach((tabs) => {
  const buttons = [...tabs.querySelectorAll('[role="tab"]')];
  const select = (btn) =>
    buttons.forEach((b) => {
      const on = b === btn;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
    });
  buttons.forEach((btn, i) => {
    btn.addEventListener("click", () => select(btn));
    btn.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.stopPropagation();
      const next = buttons[(i + (e.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length];
      select(next);
      next.focus();
    });
  });
});

// ---------- Ano no rodapé ----------
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Fecha o seletor de idioma ao clicar fora ou apertar Esc
(() => {
  const d = document.querySelector(".dock .lang");
  if (!d) return;
  document.addEventListener("click", (e) => { if (d.open && !d.contains(e.target)) d.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && d.open) { d.open = false; d.querySelector("summary").focus(); } });
})();
