/* Ninsunna theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit. */
/*
  Product and media behaviour: variant re-render, deferred media, ambient video, recommendations, pickup.
  Loaded on demand by theme.js.
*/

const { announce, parseHTML, strings = {}, routes = {}, afterAdd, readJSON, cartSectionIds } = window.Ninsunna || {};
const defineOnce = (name, constructor) => {
  if (!customElements.get(name)) customElements.define(name, constructor);
};

/* ---------- Product: variant changes re-render from the server ---------- */
class CmProduct extends HTMLElement {
  connectedCallback() {
    this.addEventListener('change', (event) => {
      if (event.target.matches('[data-cm-option]')) this.onOptionChange(event.target);
    });
    this.setupModels();
    this.setupThumbs();
    this.setupStrip();
    this.addEventListener('click', (event) => {
      const thumb = event.target.closest('[data-cm-thumb]');
      if (thumb) this.showMedia(thumb.dataset.cmThumb);
      const zoom = event.target.closest('[data-cm-zoom]');
      if (zoom) {
        this.lightboxOpener = zoom;
        this.openLightbox(zoom.closest('.cm-gallery__frame'));
      }
    });
  }

  selectedValueIds() {
    const ids = [];
    this.querySelectorAll('[data-cm-picker] fieldset, [data-cm-picker] select').forEach((group) => {
      const chosen = group.tagName === 'SELECT' ? group.selectedOptions[0] : group.querySelector('input:checked');
      if (chosen?.dataset.optionValueId) ids.push(chosen.dataset.optionValueId);
    });
    return ids;
  }

  async onOptionChange(target) {
    const chosen = target.tagName === 'SELECT' ? target.selectedOptions[0] : target;
    const productUrl = chosen?.dataset.productUrl;
    const featured = Boolean(this.closest('.cm-featured-product'));
    if (productUrl && productUrl !== this.dataset.url && !featured) {
      // Combined listing: the value belongs to a sibling product, so go there.
      window.location.href = `${productUrl}?option_values=${this.selectedValueIds().join(',')}`;
      return;
    }
    const focusedId = document.activeElement?.id;
    this.controller?.abort();
    this.controller = new AbortController();
    this.setAttribute('aria-busy', 'true');
    try {
      const url = `${productUrl || this.dataset.url}?option_values=${this.selectedValueIds().join(',')}&section_id=${this.dataset.sectionId}`;
      const html = await (await fetch(url, { signal: this.controller.signal })).text();
      const doc = parseHTML(html);
      this.querySelectorAll('[data-cm-swap]').forEach((region) => {
        const fresh = doc.querySelector(`[data-cm-swap="${region.dataset.cmSwap}"]`);
        if (fresh) region.replaceWith(fresh);
      });
      const picker = this.querySelector('[data-variant-id]');
      if (picker) {
        if (!featured && picker.dataset.variantId) {
          const params = new URLSearchParams(window.location.search);
          params.delete('option_values');
          params.set('variant', picker.dataset.variantId);
          window.history.replaceState({}, '', `${window.location.pathname}?${params}`);
        }
        if (this.querySelector('[data-cm-gallery][data-colour-filter="true"]')) this.filterGallery();
        else this.showMedia(picker.dataset.variantMedia);
      }
      if (focusedId) document.getElementById(focusedId)?.focus({ preventScroll: true });
    } catch (error) {
      if (error.name !== 'AbortError') announce(strings.error);
    } finally {
      this.removeAttribute('aria-busy');
    }
  }

  /* Shows only the selected colour's media, using the same rules as snippets/product-gallery.liquid. */
  filterGallery() {
    const checked = this.querySelector('[data-cm-colour-option] input:checked');
    const colour = checked ? checked.value.trim().toLowerCase() : '';
    const frames = [...this.querySelectorAll('.cm-gallery__frame[data-media-id]')];
    if (!frames.length) return;
    const byAlt = frames.filter((frame) => frame.dataset.altColour === colour);
    const byGroup = frames.filter((frame) => frame.dataset.group === colour);
    // Variant image groups first (language independent), alt text second, everything last.
    const visible = colour && byGroup.length ? byGroup : colour && byAlt.length ? byAlt : frames;
    frames.forEach((frame) => { frame.hidden = !visible.includes(frame); });
    visible.forEach((frame, index) => {
      frame.querySelectorAll('img').forEach((img) => { if (index === 0) img.loading = 'eager'; });
    });
    this.querySelectorAll('[data-cm-thumb]').forEach((thumb) => {
      thumb.parentElement.hidden = !visible.some((frame) => frame.dataset.mediaId === thumb.dataset.cmThumb);
    });
    const sheet = frames[0].parentElement;
    if (sheet.scrollWidth > sheet.clientWidth + 1) sheet.scrollTo({ left: 0, behavior: 'auto' });
    this.updateStrip?.();
    this.syncThumbs();
  }

  /* The impression strip: the counter, the caption and the dots follow the image at the reading start. */
  setupStrip() {
    const sheet = this.querySelector('.cm-gallery--strip .cm-gallery__sheet');
    if (!sheet || !this.querySelector('[data-nn-gallery-status]')) return;
    sheet.addEventListener('scroll', () => {
      window.cancelAnimationFrame(this.stripFrame);
      this.stripFrame = window.requestAnimationFrame(() => this.updateStrip());
    }, { passive: true });
    this.updateStrip();
  }

  updateStrip() {
    const sheet = this.querySelector('.cm-gallery--strip .cm-gallery__sheet');
    const status = this.querySelector('[data-nn-gallery-status]');
    if (!sheet || !status) return;
    const frames = [...sheet.querySelectorAll('.cm-gallery__frame[data-media-id]:not([hidden])')];
    if (!frames.length) return;
    const width = Math.max(frames[0].getBoundingClientRect().width, 1);
    const index = Math.min(frames.length - 1, Math.round(Math.abs(sheet.scrollLeft) / width));
    status.hidden = frames.length < 2;
    const count = status.querySelector('[data-nn-gallery-count]');
    if (count) count.textContent = `${index + 1} / ${frames.length}`;
    const caption = status.querySelector('[data-nn-gallery-caption]');
    if (caption) caption.textContent = frames[index].dataset.caption || '';
    const dots = status.querySelector('[data-nn-gallery-dots]');
    if (dots) {
      if (dots.children.length !== frames.length) {
        dots.replaceChildren(...frames.map(() => Object.assign(document.createElement('span'), { className: 'nn-strip-status__dot' })));
      }
      [...dots.children].forEach((dot, i) => dot.classList.toggle('is-on', i === index));
    }
  }

  /* Round thumbnails follow the frame in view. */
  setupThumbs() {
    const sheet = this.querySelector('.cm-gallery__sheet');
    if (!sheet || !this.querySelector('[data-cm-thumb]')) return;
    sheet.addEventListener('scroll', () => {
      window.clearTimeout(this.thumbTimer);
      this.thumbTimer = window.setTimeout(() => this.syncThumbs(), 80);
    }, { passive: true });
  }

  syncThumbs() {
    const sheet = this.querySelector('.cm-gallery__sheet');
    const thumbs = this.querySelectorAll('[data-cm-thumb]');
    if (!sheet || !thumbs.length) return;
    const visible = [...sheet.querySelectorAll('.cm-gallery__frame[data-media-id]:not([hidden])')];
    const current = visible[Math.round(Math.abs(sheet.scrollLeft) / Math.max(sheet.clientWidth, 1))] || visible[0];
    thumbs.forEach((thumb) => {
      if (thumb.dataset.cmThumb === current?.dataset.mediaId) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
  }

  /* Lightbox over the frames that are currently shown, with swipe, arrows and keys. */
  openLightbox(fromFrame) {
    const dialog = this.querySelector('.cm-lightbox') || document.getElementById(`Lightbox-${this.dataset.sectionId}`);
    const track = dialog?.querySelector('[data-cm-lightbox-track]');
    if (!dialog || !track) return;
    const frames = [...this.querySelectorAll('.cm-gallery__frame[data-media-id]:not([hidden])')].filter((frame) => frame.querySelector('[data-cm-zoom] img'));
    track.replaceChildren(...frames.map((frame) => {
      const slide = document.createElement('figure');
      slide.className = 'cm-lightbox__slide';
      const img = frame.querySelector('[data-cm-zoom] img').cloneNode();
      img.sizes = '100vw';
      img.loading = 'eager';
      img.removeAttribute('style');
      slide.append(img);
      return slide;
    }));
    const count = dialog.querySelector('[data-cm-lightbox-count]');
    const current = () => Math.round(Math.abs(track.scrollLeft) / Math.max(track.clientWidth, 1));
    const update = () => { if (count) count.textContent = `${current() + 1} / ${frames.length}`; };
    const go = (index) => {
      const target = track.children[Math.max(0, Math.min(index, frames.length - 1))];
      target?.scrollIntoView({ inline: 'start', block: 'nearest', behavior: 'auto' });
      update();
    };
    if (!dialog.dataset.ready) {
      dialog.dataset.ready = 'true';
      track.addEventListener('scroll', () => { window.clearTimeout(this.lightboxTimer); this.lightboxTimer = window.setTimeout(update, 80); }, { passive: true });
      dialog.addEventListener('click', (event) => {
        const step = event.target.closest('[data-cm-lightbox-step]');
        if (step) go(current() + Number(step.dataset.cmLightboxStep));
      });
      dialog.addEventListener('close', () => this.lightboxOpener?.focus({ preventScroll: true }));
      dialog.addEventListener('keydown', (event) => {
        const rtl = document.dir === 'rtl';
        if (event.key === 'ArrowRight') go(current() + (rtl ? -1 : 1));
        if (event.key === 'ArrowLeft') go(current() + (rtl ? 1 : -1));
      });
    }
    dialog.showModal();
    go(Math.max(0, frames.indexOf(fromFrame)));
    track.focus({ preventScroll: true });
  }

  showMedia(mediaId) {
    if (!mediaId) return;
    const frame = this.querySelector(`[data-media-id="${mediaId}"]`);
    const sheet = frame?.parentElement;
    if (!frame || !sheet) return;
    this.querySelectorAll('.cm-gallery__frame.is-current').forEach((el) => el.classList.remove('is-current'));
    frame.classList.add('is-current');
    const scrolls = sheet.scrollWidth > sheet.clientWidth + 1;
    if (scrolls) {
      const start = sheet.getBoundingClientRect();
      const box = frame.getBoundingClientRect();
      const delta = document.dir === 'rtl' ? box.right - start.right : box.left - start.left;
      sheet.scrollBy({ left: delta, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    } else {
      sheet.prepend(frame);
    }
  }

  setupModels() {
    const json = this.querySelector('[data-cm-models]');
    if (!json || !window.Shopify?.loadFeatures) return;
    window.Shopify.loadFeatures([{
      name: 'shopify-xr',
      version: '1.0',
      onLoad: (error) => {
        if (error || !window.ShopifyXR) return;
        window.ShopifyXR.addModels(JSON.parse(json.textContent));
        window.ShopifyXR.setupXRElements();
      }
    }]);
  }
}
defineOnce('cm-product', CmProduct);

/* ---------- Deferred media: video and 3D load on request ---------- */
class CmDeferredMedia extends HTMLElement {
  connectedCallback() {
    this.querySelector('[data-cm-load]')?.addEventListener('click', () => this.load(), { once: true });
  }

  load() {
    const template = this.querySelector('template');
    const poster = this.querySelector('[data-cm-load]');
    if (!template || !poster) return null;
    const content = template.content.firstElementChild.cloneNode(true);
    poster.replaceWith(content);
    const media = content.matches('video, iframe, model-viewer') ? content : content.querySelector('video, iframe, model-viewer');
    if (media?.tagName === 'VIDEO') media.play().catch(() => {});
    media?.focus?.();
    return content;
  }
}
defineOnce('cm-deferred-media', CmDeferredMedia);

class CmModel extends CmDeferredMedia {
  load() {
    const content = super.load();
    if (!content || !window.Shopify?.loadFeatures) return content;
    window.Shopify.loadFeatures([{
      name: 'model-viewer-ui',
      version: '1.0',
      onLoad: (error) => {
        if (error || !window.Shopify.ModelViewerUI) return;
        const viewer = content.matches('model-viewer') ? content : content.querySelector('model-viewer');
        if (viewer) new window.Shopify.ModelViewerUI(viewer);
      }
    }]);
    return content;
  }
}
defineOnce('cm-model', CmModel);

/* ---------- Recommendations (related and complementary) ---------- */
class CmRecommendations extends HTMLElement {
  connectedCallback() {
    if (!this.dataset.url || this.dataset.loaded) return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      this.load();
    }, { rootMargin: '0px 0px 600px 0px' });
    observer.observe(this);
  }

  async load() {
    this.dataset.loaded = 'true';
    try {
      const doc = parseHTML(await (await fetch(this.dataset.url)).text());
      const selector = this.dataset.block ? `cm-recommendations[data-block="${this.dataset.block}"]` : 'cm-recommendations';
      const fresh = doc.querySelector(selector);
      if (fresh && fresh.innerHTML.trim()) this.innerHTML = fresh.innerHTML;
    } catch (error) {
      // Recommendations are optional, so a failed request leaves the page unchanged.
    }
  }
}
defineOnce('cm-recommendations', CmRecommendations);

/* ---------- Pickup availability ---------- */
class CmPickup extends HTMLElement {
  async connectedCallback() {
    if (!this.dataset.url) return;
    try {
      const response = await fetch(this.dataset.url);
      if (!response.ok) return;
      const section = parseHTML(await response.text()).querySelector('.shopify-section');
      this.innerHTML = section ? section.innerHTML.trim() : '';
    } catch (error) {
      this.innerHTML = '';
    }
  }
}
defineOnce('cm-pickup', CmPickup);

/* ---------- Ambient hero video with pause control ---------- */
class CmAmbientVideo extends HTMLElement {
  connectedCallback() {
    this.video = this.querySelector('video');
    this.button = this.querySelector('[data-cm-pause]');
    if (!this.video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.video.removeAttribute('autoplay');
      this.video.pause();
    }
    this.sync();
    this.button?.addEventListener('click', () => {
      if (this.video.paused) this.video.play().catch(() => {}); else this.video.pause();
      this.sync();
    });
  }

  sync() { this.button?.setAttribute('aria-pressed', String(this.video.paused)); }
}
defineOnce('cm-ambient-video', CmAmbientVideo);

/* ---------- Product form ---------- */
class CmProductForm extends HTMLElement {
  connectedCallback() {
    this.form = this.querySelector('form');
    this.form?.addEventListener('submit', (event) => this.submit(event));
  }

  async submit(event) {
    event.preventDefault();
    const button = this.form.querySelector('[type="submit"]');
    const error = this.form.querySelector('[data-cm-error]');
    if (!button || button.getAttribute('aria-busy') === 'true') return;
    button.setAttribute('aria-busy', 'true');
    error.hidden = true;
    const body = new FormData(this.form);
    body.append('sections', cartSectionIds().join(','));
    body.append('sections_url', window.location.pathname);
    try {
      const response = await fetch(`${routes.cartAdd}.js`, { method: 'POST', headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' }, body });
      afterAdd(await readJSON(response));
    } catch (err) {
      error.textContent = err.message;
      error.hidden = false;
    } finally {
      button.removeAttribute('aria-busy');
    }
  }
}
defineOnce('cm-product-form', CmProductForm);
