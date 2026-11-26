/* Ninsunna theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit. */
/*
  Filtering, sorting and pagination for collection and search pages without full reloads.
  Every control is a normal link or form field, so the page also works without this file.
*/

const { parseHTML, announce, routes = {} } = window.Ninsunna || {};

class CmFacets extends HTMLElement {
  connectedCallback() {
    this.sectionId = this.dataset.sectionId;
    this.addEventListener('change', (event) => {
      if (event.target.matches('[data-cm-per-page]')) {
        this.setPerPage(event.target.value);
        return;
      }
      if (!event.target.matches('[data-cm-facet-input]')) return;
      window.clearTimeout(this.timer);
      const delay = event.target.type === 'number' ? 600 : 150;
      this.timer = window.setTimeout(() => this.load(this.formUrl()), delay);
    });
    this.addEventListener('submit', (event) => {
      if (!event.target.matches('[data-cm-facets-form]')) return;
      event.preventDefault();
      event.target.closest('dialog')?.close();
      this.load(this.formUrl());
    });
    this.addEventListener('click', (event) => {
      const more = event.target.closest('a[data-cm-more]');
      if (more && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        this.loadMore(more.href, true);
        return;
      }
      const link = event.target.closest('a[data-cm-facet-link]');
      if (!link || event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      const fromPagination = Boolean(link.closest('.cm-pagination'));
      this.load(link.href, fromPagination);
    });
    window.addEventListener('popstate', () => this.load(window.location.href, false, false));
    this.watchInfinite();
    this.listView();
  }

  /* "List view" on phones: every band shows its products as a two-column grid, so nothing needs a swipe. */
  listView() {
    const button = this.querySelector('[data-nn-listview]');
    if (!button) return;
    let on = false;
    try { on = window.sessionStorage.getItem('nn-listview') === '1'; } catch (error) { /* storage blocked */ }
    const apply = () => {
      this.classList.toggle('is-list', on);
      button.setAttribute('aria-pressed', String(on));
    };
    apply();
    button.addEventListener('click', () => {
      on = !on;
      apply();
      try { window.sessionStorage.setItem('nn-listview', on ? '1' : '0'); } catch (error) { /* storage blocked */ }
    });
  }

  formUrl() {
    const form = this.querySelector('[data-cm-facets-form]');
    const params = new URLSearchParams();
    if (form) {
      for (const [key, value] of new FormData(form)) {
        if (value !== '') params.append(key, value);
      }
    }
    return `${window.location.pathname}?${params}`;
  }

  async load(href, scrollUp = false, push = true) {
    const url = new URL(href, window.location.origin);
    const fetchUrl = new URL(url);
    fetchUrl.searchParams.set('section_id', this.sectionId);
    this.controller?.abort();
    this.controller = new AbortController();
    this.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch(fetchUrl, { signal: this.controller.signal });
      const doc = parseHTML(await response.text());
      const fresh = doc.querySelector('cm-facets');
      if (!fresh) throw new Error('No facets in response');
      this.swap(fresh);
      if (push) window.history.pushState({}, '', `${url.pathname}${url.search}`);
      announce?.(this.querySelector('.cm-toolbar__count')?.textContent?.trim());
      if (scrollUp) this.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    } catch (error) {
      if (error.name !== 'AbortError') window.location.href = url.href;
    } finally {
      this.removeAttribute('aria-busy');
    }
  }

  /* Appends the next page to the grid. Focus moves to the first new product after a button press. */
  async loadMore(href, moveFocus) {
    if (this.loadingMore) return;
    this.loadingMore = true;
    const block = this.querySelector('[data-cm-load-more]');
    const button = block?.querySelector('[data-cm-more]');
    button?.setAttribute('aria-busy', 'true');
    try {
      const url = new URL(href, window.location.origin);
      const fetchUrl = new URL(url);
      fetchUrl.searchParams.set('section_id', this.sectionId);
      const doc = parseHTML(await (await fetch(fetchUrl)).text());
      // Rolled bands: the next page's bands go under the last band. A plain grid gets its items appended.
      const bands = this.querySelector('[data-cm-results] [data-nn-bands]');
      const grid = this.querySelector('[data-cm-results] .cm-grid');
      const items = bands
        ? [...doc.querySelectorAll('[data-cm-results] [data-nn-bands] > *')]
        : [...doc.querySelectorAll('[data-cm-results] .cm-grid > li')];
      const first = items[0];
      (bands || grid)?.append(...items);
      // Search: the next page's articles and pages join the ruled list.
      const ruled = this.querySelector('[data-cm-results] [data-nn-ruled]');
      const freshRuled = doc.querySelector('[data-cm-results] [data-nn-ruled-block]');
      if (ruled && freshRuled) ruled.append(...freshRuled.querySelectorAll('[data-nn-ruled] > li'));
      else if (freshRuled) this.querySelector('[data-cm-results] [data-cm-load-more]')?.before(freshRuled);
      const nextBlock = doc.querySelector('[data-cm-load-more]');
      if (block && nextBlock) block.replaceWith(nextBlock);
      window.history.replaceState({}, '', `${url.pathname}${url.search}`);
      announce?.(nextBlock?.querySelector('[role="status"]')?.textContent?.trim());
      if (moveFocus) first?.querySelector('a')?.focus({ preventScroll: true });
      this.watchInfinite();
    } catch (error) {
      window.location.href = href;
    } finally {
      this.loadingMore = false;
    }
  }

  watchInfinite() {
    this.infinite?.disconnect();
    const block = this.querySelector('[data-cm-load-more][data-mode="infinite"]');
    const more = block?.querySelector('[data-cm-more]');
    if (!more) return;
    this.infinite = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) this.loadMore(more.href, false);
    }, { rootMargin: '0px 0px 400px 0px' });
    this.infinite.observe(block);
  }

  /* Saves the "Show" choice in a hidden cart attribute, then reloads the first page. */
  async setPerPage(value) {
    try {
      await fetch(`${routes.cart || '/cart'}/update.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ attributes: { _cm_per_page: String(value) } })
      });
    } catch (error) {
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.delete('page');
    this.load(url.href, false);
  }

  swap(fresh) {
    const focusedId = document.activeElement?.id;
    const openFolds = new Set([...this.querySelectorAll('details[open]')].map((el) => el.id).filter(Boolean));
    const head = this.querySelector('[data-cm-facets-head]');
    const results = this.querySelector('[data-cm-results]');
    const form = this.querySelector('[data-cm-facets-form]');
    head?.replaceWith(fresh.querySelector('[data-cm-facets-head]'));
    results?.replaceWith(fresh.querySelector('[data-cm-results]'));
    const freshForm = fresh.querySelector('[data-cm-facets-form]');
    if (form && freshForm) {
      // Keep the dialog element itself so it stays open while the shopper filters.
      form.replaceChildren(...freshForm.childNodes);
      form.querySelectorAll('details[id]').forEach((el) => { el.open = openFolds.has(el.id) || el.open; });
    }
    if (focusedId) document.getElementById(focusedId)?.focus({ preventScroll: true });
    this.watchInfinite();
  }
}

if (!customElements.get('cm-facets')) customElements.define('cm-facets', CmFacets);
