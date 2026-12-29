/*
 * RomanAILabs — site behaviour (zero-build ES module).
 * Handles theme, mobile navigation, active-section tracking, project filters,
 * copy buttons, the UTC clock, and footer year.
 */

const THEME_KEY = "romanai-theme";
const root = document.documentElement;

/* --------------------------------------------------------------------------
   Theme
   -------------------------------------------------------------------------- */

function currentTheme() {
  return root.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", next === "light" ? "#f3f1eb" : "#0a0b0d");
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch (err) {
    /* storage can be blocked; the theme still applies for this page view */
  }
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    const label = document.getElementById("theme-toggle-label");
    if (label) label.textContent = next === "dark" ? "LIGHT" : "DARK";
    btn.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
    btn.setAttribute("title", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
}

function initTheme() {
  applyTheme(currentTheme());
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
  });
  window.addEventListener("storage", (event) => {
    if (event.key === THEME_KEY && event.newValue) applyTheme(event.newValue);
  });
}

/* --------------------------------------------------------------------------
   Mobile navigation
   -------------------------------------------------------------------------- */

function initMenu() {
  const header = document.querySelector(".site-header");
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!header || !toggle || !nav) return;

  function setOpen(open) {
    header.setAttribute("data-menu-open", open ? "true" : "false");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", () => {
    setOpen(header.getAttribute("data-menu-open") !== "true");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.getAttribute("data-menu-open") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (header.getAttribute("data-menu-open") !== "true") return;
    if (!header.contains(event.target)) setOpen(false);
  });
}

/* --------------------------------------------------------------------------
   Active section highlight (index page)
   -------------------------------------------------------------------------- */

function initSectionSpy() {
  const links = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
  const sections = Array.from(document.querySelectorAll("main [data-section]"));
  if (!links.length || !sections.length || !("IntersectionObserver" in window)) return;

  const byId = new Map(links.map((link) => [link.getAttribute("href").slice(1), link]));

  function setActive(id) {
    links.forEach((link) => link.removeAttribute("aria-current"));
    const link = byId.get(id);
    if (link) link.setAttribute("aria-current", "true");
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.15, 0.4] }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   Project filters
   -------------------------------------------------------------------------- */

function initFilters() {
  const buttons = Array.from(document.querySelectorAll("[data-filter]"));
  const cards = Array.from(document.querySelectorAll(".project-card[data-category]"));
  const status = document.getElementById("filter-status");
  if (!buttons.length || !cards.length) return;

  function apply(filter) {
    let shown = 0;
    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.filter === filter ? "true" : "false");
    });
    if (status) {
      const label = filter === "all" ? "all domains" : `${filter} projects`;
      status.textContent = `Showing ${shown} of ${cards.length} projects — ${label}`;
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => apply(btn.dataset.filter || "all"));
  });
}

/* --------------------------------------------------------------------------
   Copy buttons
   -------------------------------------------------------------------------- */

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.className = "sr-only";
    document.body.appendChild(ta);
    ta.select();
    try {
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) resolve();
      else reject(new Error("copy command rejected"));
    } catch (err) {
      document.body.removeChild(ta);
      reject(err);
    }
  });
}

function initCopyButtons() {
  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-copy], [data-copy-target]");
    if (!btn) return;
    let text = btn.getAttribute("data-copy");
    if (text === null) {
      const target = document.querySelector(btn.getAttribute("data-copy-target"));
      if (!target) return;
      text = target.textContent || "";
    }
    const original = btn.textContent;
    copyText(text)
      .then(() => {
        btn.setAttribute("data-copied", "true");
        btn.textContent = "Copied";
      })
      .catch(() => {
        btn.setAttribute("data-copied", "false");
        btn.textContent = "Copy failed";
      })
      .finally(() => {
        window.setTimeout(() => {
          btn.removeAttribute("data-copied");
          btn.textContent = original;
        }, 1600);
      });
  });
}

/* --------------------------------------------------------------------------
   Clocks and years
   -------------------------------------------------------------------------- */

function initClock() {
  const clocks = Array.from(document.querySelectorAll("[data-utc-clock]"));
  if (!clocks.length) return;

  function tick() {
    const now = new Date();
    const hh = String(now.getUTCHours()).padStart(2, "0");
    const mm = String(now.getUTCMinutes()).padStart(2, "0");
    const ss = String(now.getUTCSeconds()).padStart(2, "0");
    clocks.forEach((el) => {
      el.textContent = `${hh}:${mm}:${ss} UTC`;
    });
  }
  tick();
  window.setInterval(tick, 1000);
}

function initYears() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = year;
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */

initTheme();
initMenu();
initSectionSpy();
initFilters();
initCopyButtons();
initClock();
initYears();
