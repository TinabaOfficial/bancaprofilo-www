const page = document.querySelector<HTMLElement>('.faq-page')!;

if (page) {
  const root = page.querySelector<HTMLElement>('[data-faq-root]')!;
  const browser = page.querySelector<HTMLElement>('[data-faq-browser]')!;
  const categories = [...page.querySelectorAll<HTMLElement>('[data-category]')];
  const results = page.querySelector<HTMLElement>('[data-faq-results]')!;
  const form = page.querySelector<HTMLFormElement>('[data-faq-search]')!;
  const searchBand = page.querySelector<HTMLElement>('[data-faq-search-band]')!;
  const input = page.querySelector<HTMLInputElement>('#faq-search-input')!;
  const searchItems = [...page.querySelectorAll<HTMLElement>('[data-search-item]')];
  const status = page.querySelector<HTMLElement>('[data-result-status]')!;
  const audienceLinks = [...page.querySelectorAll<HTMLAnchorElement>('[data-audience-switch]')];
  const audienceIndexes = [...page.querySelectorAll<HTMLElement>('[data-audience-index]')];
  let audience = 'privati';
  const normalize = (text: string) => text.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('it');

  form.hidden = false;
  searchBand.hidden = false;
  page.querySelectorAll<HTMLButtonElement>('[data-expand]').forEach(button => {
    button.hidden = false;
    const details = [...button.closest('[data-group]')!.querySelectorAll<HTMLDetailsElement>('details')];
    const update = () => {
      const allOpen = details.every(detail => detail.open);
      button.textContent = allOpen ? 'Chiudi tutte' : 'Espandi tutte';
      button.setAttribute('aria-expanded', String(allOpen));
    };
    button.addEventListener('click', () => {
      const next = !details.every(detail => detail.open);
      details.forEach(detail => { detail.open = next; });
      update();
    });
    details.forEach(detail => detail.addEventListener('toggle', update));
    update();
  });

  function renderRoute(focus = false, scroll = true) {
    let id = '';
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { /* malformed hash: show index */ }
    const questionTarget = id
      ? page.querySelector<HTMLDetailsElement>(`[data-faq-question][id="${CSS.escape(id)}"]`)
      : null;
    const selectedCategory = categories.find(category => category.id === id
      || category.querySelector<HTMLElement>(`[data-group][id="${CSS.escape(id)}"]`)
      || (questionTarget && category.contains(questionTarget)));
    audience = selectedCategory?.dataset.audience
      ?? (audienceIndexes.some(index => index.id === id) ? id : audience);
    audienceIndexes.forEach(index => { index.hidden = index.dataset.audienceIndex !== audience; });
    audienceLinks.forEach(link => {
      if (link.dataset.audienceSwitch === audience) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    input.placeholder = audience === 'business'
      ? 'Es. incassi, registrazione, sicurezza' : 'Es. bonifico, carta, Conto Deposito';
    const selectedGroup = selectedCategory
      ? [...selectedCategory.querySelectorAll<HTMLElement>('[data-group]')]
        .find(group => group.id === id || (questionTarget && group.contains(questionTarget)))
      : null;
    if (questionTarget) questionTarget.open = true;
    root.hidden = Boolean(selectedCategory);
    browser.hidden = !selectedCategory;
    categories.forEach(category => {
      category.hidden = category !== selectedCategory;
      category.querySelector<HTMLElement>('[data-group-overview]')!.hidden = Boolean(selectedGroup);
      category.querySelector<HTMLElement>('[data-detail-layout]')!.hidden = !selectedGroup;
      category.querySelector<HTMLElement>('[data-group-overview-back]')!.hidden = Boolean(selectedGroup);
      category.querySelector<HTMLElement>('[data-detail-parent]')!.hidden = !selectedGroup;
      category.querySelectorAll<HTMLElement>('[data-group]').forEach(group => {
        group.hidden = group !== selectedGroup;
      });
    });
    page.querySelectorAll<HTMLAnchorElement>('[data-group-nav]').forEach(link => {
      if (link.dataset.groupNav === selectedGroup?.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const target = questionTarget ?? selectedGroup ?? selectedCategory
      ?? (id ? document.getElementById(id) : null);
    if (target) {
      if (focus) (questionTarget?.querySelector<HTMLElement>('summary') ?? target.querySelector<HTMLElement>('h2, h3'))?.focus({ preventScroll: true });
      if (scroll) target.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }

  function search() {
    const terms = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    results.hidden = terms.length === 0;
    if (!terms.length) { renderRoute(); return; }
    root.hidden = true;
    browser.hidden = true;
    let count = 0;
    searchItems.forEach(item => {
      item.hidden = item.dataset.audience !== audience
        || !terms.every(term => normalize(item.dataset.searchText ?? '').includes(term));
      if (!item.hidden) count += 1;
    });
    status.textContent = count
      ? `${count} ${count === 1 ? 'risposta trovata' : 'risposte trovate'}.`
      : 'Nessun argomento trovato. Prova un altro termine oppure contatta l’assistenza.';
  }

  input.addEventListener('input', search);
  form.addEventListener('submit', event => {
    event.preventDefault();
    search();
    if (!results.hidden) page.querySelector<HTMLElement>('#faq-results-title')!.focus();
  });
  page.querySelector('[data-clear-search]')!.addEventListener('click', () => {
    input.value = '';
    results.hidden = true;
    renderRoute();
    input.focus();
  });
  window.addEventListener('hashchange', () => {
    input.value = '';
    results.hidden = true;
    renderRoute(true);
  });
  page.addEventListener('click', event => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (link?.matches('[data-audience-switch]')) {
      const click = event as MouseEvent;
      if (click.metaKey || click.ctrlKey || click.shiftKey || click.altKey || click.button !== 0) return;
      event.preventDefault();
      if (link.hash !== window.location.hash) window.history.pushState(null, '', link.hash);
      input.value = '';
      results.hidden = true;
      renderRoute(false, false);
      return;
    }
    if (link && link.hash === window.location.hash && !results.hidden) {
      input.value = '';
      results.hidden = true;
      renderRoute(true);
    }
  });
  // Without JavaScript, the static sections and native details remain readable.
  renderRoute();
}
