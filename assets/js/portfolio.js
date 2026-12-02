/* Small hash router: works directly from disk and on GitHub Pages. */
(() => {
  'use strict';
  const pages = Array.from(document.querySelectorAll('.page'));
  const known = new Set(pages.map(page => page.id));
  const main = document.getElementById('main');
  const contact = document.getElementById('contact');
  let active = 'about';

  function render(initial = false) {
    let route;
    try { route = decodeURIComponent(location.hash.slice(1)); } catch { route = 'about'; }
    const toContact = route === 'contact';
    const toMain = route === 'main';
    if (!toContact && !toMain) active = known.has(route) ? route : 'about';
    for (const page of pages) page.hidden = page.id !== active;
    const nav = active.startsWith('project/') ? 'projects' : active;
    document.querySelectorAll('[data-nav]').forEach(link => {
      const current = link.dataset.nav === nav && !toContact;
      link.classList.toggle('active', current);
      if (current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.querySelector('[data-contact]').classList.toggle('active', toContact);
    const page = document.getElementById(active);
    document.title = `${page.dataset.title} | Pratik Neupane`;
    if (toContact) {
      requestAnimationFrame(() => { contact.scrollIntoView(); contact.focus({ preventScroll: true }); });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (!initial) main.focus({ preventScroll: true });
    }
  }
  window.addEventListener('hashchange', () => render());
  render(true);
})();
