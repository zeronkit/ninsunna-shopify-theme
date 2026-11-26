/* Ninsunna theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit. */
/*
  The navigator, "the roll unrolls": one tab at a time unrolls its strip of impressions.
  Tabs are disclosure buttons (aria-expanded); Left and Right (mirrored in Arabic), Home and End move between them.
  Imported on first interaction with a menu trigger.
*/

class CmNavigator extends HTMLElement {
  connectedCallback() {
    this.dialog = this.closest('dialog');
    this.tabs = [...this.querySelectorAll('.nn-menu__tab[aria-controls]')];
    this.addEventListener('click', (event) => {
      const tab = event.target.closest('.nn-menu__tab[aria-controls]');
      if (tab) this.show(tab.getAttribute('aria-controls'));
    });
    this.addEventListener('keydown', (event) => this.onKey(event));
    this.dialog?.addEventListener('cm:open', (event) => {
      const wanted = event.detail?.opener?.dataset.cmPanel;
      const tab = this.tabs.find((item) => item.getAttribute('aria-controls') === wanted) || this.tabs[0];
      if (tab) this.show(tab.getAttribute('aria-controls'));
      // Start each roll at its beginning (the reading start in both directions).
      this.querySelectorAll('[data-cm-slider-track]').forEach((track) => { track.scrollLeft = 0; });
      (wanted && tab ? tab : this.querySelector('.nn-menu__tab, .nn-menu__page'))?.focus({ preventScroll: true });
    });
  }

  show(id) {
    this.tabs.forEach((tab) => {
      const active = tab.getAttribute('aria-controls') === id;
      tab.setAttribute('aria-expanded', String(active));
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) panel.hidden = !active;
    });
  }

  onKey(event) {
    const index = this.tabs.indexOf(event.target);
    if (index < 0) return;
    const rtl = getComputedStyle(this).direction === 'rtl';
    const keys = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 };
    let next = null;
    if (event.key in keys) next = (index + keys[event.key] + this.tabs.length) % this.tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = this.tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    this.tabs[next].focus();
    this.show(this.tabs[next].getAttribute('aria-controls'));
  }
}
if (!customElements.get('cm-navigator')) customElements.define('cm-navigator', CmNavigator);
