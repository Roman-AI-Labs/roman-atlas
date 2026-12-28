/* Roman Atlas — minimal progressive enhancement.
   The site is fully readable without JavaScript; <details> does the disclosure. */
(() => {
  'use strict';

  const cards = Array.from(document.querySelectorAll('details.atlas-card'));
  const toggle = document.querySelector('[data-toggle-sections]');

  const syncToggle = () => {
    if (!toggle || cards.length === 0) return;
    const anyClosed = cards.some((card) => !card.open);
    toggle.textContent = anyClosed ? 'Expand all sections' : 'Collapse all sections';
  };

  if (toggle && cards.length > 0) {
    toggle.addEventListener('click', () => {
      const shouldOpen = cards.some((card) => !card.open);
      cards.forEach((card) => {
        card.open = shouldOpen;
      });
      syncToggle();
    });

    cards.forEach((card) => card.addEventListener('toggle', syncToggle));
    syncToggle();
  }

  const openFromHash = () => {
    const raw = window.location.hash.slice(1);
    if (!raw) return;

    let id = raw;
    try {
      id = decodeURIComponent(raw);
    } catch {
      /* keep raw hash if it is not valid URI encoding */
    }

    const target = document.getElementById(id);
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      target.scrollIntoView({ block: 'start' });
    }
  };

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      const raw = (link.getAttribute('href') || '').slice(1);
      if (!raw) return;

      let id = raw;
      try {
        id = decodeURIComponent(raw);
      } catch {
        /* keep raw hash */
      }

      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) target.open = true;
    });
  });

  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
