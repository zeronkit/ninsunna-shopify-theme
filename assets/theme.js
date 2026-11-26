/* Ninsunna theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit. */
/* Signature: ZK-NINSUNNA-3223FEB0834A */
/*
  Small core of web components. No dependencies, no build step.
  Header, product, search, navigator, facets and slider modules load only when needed.
*/

const config = JSON.parse(document.getElementById('cm-config')?.textContent || '{}');
const strings = config.strings || {};
const routes = config.routes || {};
const modules = config.modules || {};

const announce = (message) => {
  const live = document.getElementById('cm-live');
  if (!live || !message) return;
  live.textContent = '';
  window.setTimeout(() => { live.textContent = message; }, 50);
};

const parseHTML = (html) => new DOMParser().parseFromString(html, 'text/html');

const defineOnce = (name, constructor) => {
  if (!customElements.get(name)) customElements.define(name, constructor);
};

/* ---------- Dialogs: navigator, search, drawers, size guide ---------- */
let lastOpener = null;

// The bag card opens level with the Bag button of the rail (desktop): its foot lines up with the button.
const anchorBag = (dialog) => {
  if (!dialog?.classList.contains('nn-bagcard')) return;
  const bag = [...document.querySelectorAll('[data-nn-bag]')].find((el) => el.offsetParent);
  const wide = window.matchMedia('(min-width: 990px)').matches;
  if (!bag || !wide) {
    dialog.style.removeProperty('--nn-bag-bottom');
    return;
  }
  const rect = bag.getBoundingClientRect();
  dialog.style.setProperty('--nn-bag-bottom', `${Math.max(12, Math.round(window.innerHeight - rect.bottom))}px`);
};
window.addEventListener('resize', () => anchorBag(document.querySelector('dialog.nn-bagcard[open]')));

const openDialog = (dialog, opener) => {
  if (!dialog || dialog.open) return;
  lastOpener = opener || document.activeElement;
  anchorBag(dialog);
  dialog.showModal();
  dialog.dispatchEvent(new CustomEvent('cm:open', { detail: { opener } }));
};

const reducedMotion = () => document.documentElement.dataset.motion === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Plays the closing animation (unless reduced motion is on), then closes the dialog.
const closeDialog = (dialog) => {
  if (!dialog?.open || dialog.classList.contains('is-closing')) return;
  if (reducedMotion()) {
    dialog.close();
    return;
  }
  dialog.classList.add('is-closing');
  const done = () => {
    dialog.classList.remove('is-closing');
    if (dialog.open) dialog.close();
  };
  dialog.addEventListener('animationend', done, { once: true });
  window.setTimeout(done, 450);
};

// Esc fires "cancel": run the same animated close.
document.addEventListener('cancel', (event) => {
  if (event.target instanceof HTMLDialogElement) {
    event.preventDefault();
    closeDialog(event.target);
  }
}, true);

document.addEventListener('click', (event) => {
  const opener = event.target.closest('[data-cm-open]');
  if (opener) {
    const dialog = document.getElementById(opener.dataset.cmOpen);
    if (dialog) {
      event.preventDefault();
      // The navigator script is imported on first use, then the dialog opens.
      const ready = dialog.querySelector('cm-navigator') && modules.navigator ? import(modules.navigator).catch(() => {}) : Promise.resolve();
      ready.then(() => openDialog(dialog, opener));
    }
    return;
  }
  const closer = event.target.closest('[data-cm-close]');
  if (closer) {
    closeDialog(closer.closest('dialog'));
    return;
  }
  // A click on the backdrop lands on the dialog element itself, outside its box.
  if (event.target instanceof HTMLDialogElement && event.target.open) {
    const rect = event.target.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeDialog(event.target);
  }
});

document.addEventListener('close', (event) => {
  if (event.target instanceof HTMLDialogElement && lastOpener && document.contains(lastOpener)) {
    lastOpener.focus({ preventScroll: true });
  }
}, true);

/* ---------- Quantity stepper ---------- */
class CmQuantity extends HTMLElement {
  connectedCallback() {
    this.input = this.querySelector('input');
    this.addEventListener('click', (event) => {
      const button = event.target.closest('[data-step]');
      if (!button) return;
      const min = Number(this.input.min || 0);
      const next = Math.max(min, Number(this.input.value || 0) + Number(button.dataset.step));
      if (next === Number(this.input.value)) return;
      this.input.value = next;
      this.input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }
}
defineOnce('cm-quantity', CmQuantity);

/* ---------- Cart ---------- */
const cartSectionIds = () => {
  const ids = new Set();
  document.querySelectorAll('cm-cart[data-section-id]').forEach((el) => ids.add(el.dataset.sectionId));
  if (config.cartType === 'drawer' && document.getElementById('CartDrawer')) ids.add('cart-drawer');
  return [...ids];
};

const renderCartSections = (sections) => {
  if (!sections) return;
  let count = null;
  let label = null;
  document.querySelectorAll('cm-cart[data-section-id]').forEach((cart) => {
    const html = sections[cart.dataset.sectionId];
    if (!html) return;
    const fresh = parseHTML(html).querySelector('[data-cm-cart-content]');
    const current = cart.querySelector('[data-cm-cart-content]');
    if (fresh && current) {
      current.replaceWith(fresh);
      count = fresh.dataset.count;
      label = fresh.dataset.countLabel;
    }
  });
  if (count !== null) {
    document.querySelectorAll('[data-cm-cart-count]').forEach((el) => {
      el.textContent = count;
      el.hidden = Number(count) === 0;
    });
    document.querySelectorAll('[data-cm-cart-label]').forEach((el) => { el.textContent = label; });
  }
};

const readJSON = async (response) => {
  const data = await response.json();
  if (!response.ok || data.status) throw new Error(data.description || data.message || strings.error);
  return data;
};

const postJSON = async (url, body) => readJSON(await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify(body)
}));

const afterAdd = (data) => {
  const drawer = document.getElementById('CartDrawer');
  if (config.cartType !== 'drawer' || !drawer) {
    window.location.href = routes.cart;
    return;
  }
  renderCartSections(data.sections);
  openDialog(drawer);
  announce(strings.added);
};

/* Adds several items in one request (public helper on window.Ninsunna). */
const addItems = async (items) => {
  const data = await postJSON(`${routes.cartAdd}.js`, { items, sections: cartSectionIds().join(',') });
  afterAdd(data);
  return data;
};

class CmCart extends HTMLElement {
  connectedCallback() {
    this.addEventListener('change', (event) => {
      const input = event.target.closest('input[data-line]');
      if (input) {
        window.clearTimeout(this.timer);
        this.timer = window.setTimeout(() => this.update(input.dataset.line, Number(input.value)), 300);
      }
      if (event.target.matches('[data-cm-note]')) {
        postJSON(`${routes.cart}/update.js`, { note: event.target.value }).catch(() => {});
      }
    });
    this.addEventListener('click', (event) => {
      const remove = event.target.closest('[data-cm-remove]');
      if (remove) this.update(remove.dataset.cmRemove, 0);
    });
  }

  async update(line, quantity) {
    const row = this.querySelector(`.cm-line[data-line="${line}"]`);
    row?.setAttribute('aria-busy', 'true');
    try {
      const data = await postJSON(`${routes.cartChange}.js`, { line: Number(line), quantity, sections: cartSectionIds().join(',') });
      renderCartSections(data.sections);
      const target = this.querySelector(`input[data-line="${line}"]`) || this.querySelector('input[data-line]') || this.querySelector('[data-cm-cart-content] a');
      target?.focus({ preventScroll: true });
    } catch (error) {
      row?.removeAttribute('aria-busy');
      const message = row?.querySelector('[data-cm-line-error]');
      if (message) {
        message.textContent = error.message;
        message.hidden = false;
      }
    }
  }
}
defineOnce('cm-cart', CmCart);

document.addEventListener('click', (event) => {
  const toggle = event.target.closest('[data-cm-cart-toggle]');
  const drawer = document.getElementById('CartDrawer');
  if (toggle && drawer && config.cartType === 'drawer') {
    event.preventDefault();
    openDialog(drawer, toggle);
  }
});



/* ---------- Search dialog ---------- */
document.getElementById('SearchDialog')?.addEventListener('cm:open', (event) => {
  if (modules.search) import(modules.search);
  event.currentTarget.querySelector('input[type="search"]')?.focus();
});

/* ---------- Lazy modules (import on need) ---------- */
window.Ninsunna = { addItems, announce, parseHTML, strings, routes, afterAdd, readJSON, cartSectionIds, closeDialog };

const loadModules = () => {
  if (modules.product && document.querySelector('cm-product, cm-product-form, cm-recommendations, cm-pickup, cm-deferred-media, cm-model, cm-ambient-video')) import(modules.product);
  if (modules.header && document.querySelector('cm-header, cm-announce')) import(modules.header);
  if (modules.motion && !reducedMotion()) import(modules.motion);
  if (modules.cards && document.querySelector('[data-cm-card-swatch]')) import(modules.cards);
  if (modules.slider && document.querySelector('cm-slider')) import(modules.slider);
  if (modules.search && document.querySelector('main [data-cm-recent], [data-cm-search-collections]')) import(modules.search);
  if (modules.facets && document.querySelector('cm-facets')) import(modules.facets);
  if (modules.search && document.activeElement?.closest?.('cm-predictive-search')) import(modules.search);
};
loadModules();
document.addEventListener('shopify:section:load', loadModules);
document.addEventListener('pointerover', (event) => {
  if (modules.navigator && event.target.closest?.('[data-cm-open="Navigator"]')) import(modules.navigator);
}, { passive: true });
document.addEventListener('focusin', (event) => {
  if (modules.navigator && event.target.closest?.('[data-cm-open="Navigator"]')) import(modules.navigator);
  if (modules.search && event.target.closest?.('cm-predictive-search')) import(modules.search);
});
