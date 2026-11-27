# Ninsunna

A free Shopify theme for beauty stores: skincare, make-up and haircare. Made by [ZeronKit](https://zeronkit.com).

Ninsunna looks like a cylinder seal rolled across clay: a kohl and alabaster palette, square cut frames with a pressed inner edge, hairline rules that set text out as a register, and frieze bands of small wedge marks binding the panels together. It is built on Online Store 2.0 (JSON templates, sections everywhere, header and footer section groups, theme blocks, app blocks and Custom Liquid). It ships in English and Arabic with full right-to-left support, and has no app dependencies, no build step, no frameworks, no tracking and no data sending.

## Free, as is, no warranty

- Ninsunna is free to use and change on your own store or stores. It is distributed only by ZeronKit, not from the Shopify Theme Store.
- It is **not for resale or redistribution**: do not sell it, share it, upload it to theme marketplaces or present it as your own work.
- It is provided **as is, without any warranty**, to the extent permitted by law. See `LICENSE`.
- **Support is best-effort, on request only**, through https://zeronkit.com. Support is not guaranteed.
- **Updates are released when needed and when time allows.** There is no schedule and no guarantee of future updates.

## Installing

1. Download the theme zip (`ninsunna-1.1.2.zip`).
2. In Shopify admin go to **Online Store > Themes > Add theme > Upload zip file**, and choose the zip.
3. Open **Customize**, pick a style preset (Petal, Botanic, Clinic or Velvet) and set your menus, collections and colours.
4. Publish when you are ready.

## Updating

Themes uploaded as a zip **do not update automatically** in Shopify. To update:

1. **Duplicate your current theme first** (Themes > ... > Duplicate). This keeps a backup of your settings and content.
2. Upload the new zip as a new theme.
3. Copy your settings across, or re-apply your customizations, and check every page before you publish.

## Store settings to check after installing

- **Theme settings > Cart > Free delivery from** and **Free delivery countries**: set them to match Settings > Shipping and delivery (for example 70 and US). They drive the one delivery line under the product price and the free delivery tally in the cart. Leave the amount empty to hide both.
- **Theme settings > Product cards > Show New badge for**: products tagged `new` always get the New stamp; other products get it for this many days after they were created. A product on sale shows Sale instead, one stamp per card.
- **Theme settings > Brand > Store contact email**: empty by default. When filled, the address shows on the contact page and as a line in the footer. The contact form always stays.
- **Theme settings > Brand > Search engine description**: used as the meta description when a page has none and the store has no home page description.

## Beauty features

### Home page
- **Impression hero**: a full width image band (3:1, 4:3 on phones) with up to three ingredient chips on its lower edge, then the large title on one side and the text, two buttons and a small product card on the other. Choose H1 or H2 for the heading.
- **Promise register**: formula promises (clean, refillable, skin tested and so on) as ruled rows on one tray.
- **Product tray**: a switch between up to six collections; each shows a fixed tray of one large product and four small ones, with View all at the end of the tab row.
- **Shade finder**: skin-tone swatches as a radio group. The chosen shade shows its undertone, a note and its match: one shade of the section's `Shade product` (by default the store's first foundation with shades), with a button to that variant. Each swatch can name its shade, or show a collection instead.
- **Category windows**: collections in tall or round windows, stepped along a carousel.
- **Routine steps**: Cleanse, Treat, Moisturise and Protect as tablet columns, one product per step, with a Morning / Evening / All switch.
- **Specimen spotlight**: the product's square image centred with up to four facts at its corners, joined to it by rules, and the full buy form centred under it.
- **Ingredient glossary**: glossary entries that say what each ingredient does and which skin types it suits.
- **Join the list**: a seal: a large circle with the title, text and email field, and the perks running around it on a curved line (a list on phones and for screen readers).

Every section falls back to your own products and collections when nothing is chosen, so it never renders empty. The tabs, shade picker and routine switch work without JavaScript.

### Product page
- **Impression strip**: all images side by side in one strip across the page (square, touching), with arrows, a counter and caption, dots on phones, a lightbox, and media filtered by the chosen shade or colour. The name and story sit beside a buy tray that stays in view.
- **Shade finder block**: the shopper picks a skin depth and an undertone and the matching shades are shown. Each result selects the real variant.
- **Skin type tags**, **Ingredients** (key ingredients with what they do, "free from" chips, the full INCI list with highlighted terms), **How to use** (numbered steps, amount and when to use) and **Routine** (morning and evening lists with this product's step highlighted).
- These can sit in a full-width "Know your formula" band, set as tablet columns, or inside the ruled details tray.
- Related products as one band roll that falls back to the same collection, then the whole store.

### Other pages
- **Collection**: a compact head line, a bar that stays at the top with skin type pills (from a menu, or `skin:` product tags), Sort, Filter and a List view switch on phones, and the products grouped into rolled bands by product type, with "Routine tip" tiles opening a band.
- **Search**: the field pressed into a frieze band with the type tabs as pills on its edge, products as rolled bands, articles and pages as a ruled list. The header search is a two column sheet with the results as a roll; it also works in Arabic.
- **Cart page and drawer**: the page is one centred receipt column; the drawer is a card that opens from the rail's Bag (a sheet on phones). Each line total shows once, 112px photos, a free delivery tally where the seal frieze rolls towards a square seal mark, "Complete your routine" suggestions that skip items already in the cart, starter picks in the empty cart.
- **Contact**: one centred column with the contact facts as pills and the topic (Product advice, Shade match...) as pill buttons.
- **About and FAQ templates**: `page.about` sets the text beside a vertical roll of images; `page.faq` turns every h3 into a square question card that opens to the full row.
- **Collections list**: one strip of tall impressions with a ruled list of every collection under it.
- **Journal and stories**: an index head, the newest post as a feature split across a kohl rule, topic pills, reading time, "Shop the routine" product panel.
- **404**: one square card with a broken seal roll drawn in SVG, the search field and Continue shopping, and the collections as a line of pills.
- **Header and menu**: a rail on the start edge with the name pressed vertically (a name bar and a bottom capsule on phones); the menu unrolls as tabs over a strip of collection impressions.

### Kept from the ZeronKit base
Cart drawer and cart page logic, predictive search, filters, products per page selector, arrow carousels (no scrollbars), shade-filtered gallery and lightbox, contact form, seven header layouts (the seal rail is the default), logo position, style presets, theme credit setting.

## Product metafields (all optional, namespace `ninsunna`)

| Key | Type | Purpose |
| --- | --- | --- |
| `subtitle` | Single line text | Line under the product title (falls back to the product type) |
| `skin_types` | List or multi-line text | Skin type tags (falls back to tags with the prefix `skin:`) |
| `ingredients` | Multi-line text | Full ingredient (INCI) list |
| `key_ingredients` | Multi-line text | One per line as `Name: what it does` |
| `free_from` | Single line text | Comma separated, for example `Fragrance, Parabens` |
| `how_to_use` | Multi-line text | One step per line |
| `amount`, `frequency` | Single line text | How much and when to use |
| `routine_step` | Single line text | This product's step, for example `Serum` |
| `routine_time` | Single line text | `am`, `pm` or `both` |
| `media_notes` | Multi-line text | One caption per image, in image order |

Variant metafields: `ninsunna.shade_depth` (`fair`, `light`, `medium`, `tan`, `deep`) and `ninsunna.undertone` (`cool`, `neutral`, `warm`, `olive`). Without them the shade finder reads the shade name (including codes like `2N`) and then the shade's position in the list.

Without metafields, Ingredients and How to use also read headings with those names in the product description.

## Theme Store feature checklist

| Feature | Where |
| --- | --- |
| Discounts per item, per order, in cart | `snippets/cart-lines.liquid`, `snippets/cart-summary.liquid` |
| Accelerated checkout on product and cart | `snippets/buy-form.liquid` (`payment_button`), `snippets/cart-summary.liquid` |
| Faceted filtering on collection and search | `snippets/facets.liquid`, `assets/facets.js` |
| Gift card page (Apple Wallet, code, QR 140 px, logo or shop name) | `templates/gift_card.liquid` |
| Image focal points | `snippets/image.liquid` |
| `page_image` for social sharing, then `Default share image`, then the brand logo | `snippets/meta-tags.liquid` |
| Country/currency and language selectors | `snippets/localization.liquid` (header navigator and footer) |
| Nested menus (3 levels) | `sections/header.liquid` |
| Newsletter | footer block, `sections/home-newsletter.liquid`, `sections/newsletter.liquid`, password page |
| Pickup availability | `sections/pickup-availability.liquid` |
| Related and complementary products | `sections/product-recommendations.liquid`, complementary block |
| Rich media (video, external video, 3D, AR) incl. featured product | `snippets/media.liquid` |
| Search template and predictive search | `sections/main-search.liquid`, `sections/predictive-search.liquid` |
| Selling plans on product and in cart | `snippets/buy-form.liquid`, `snippets/cart-lines.liquid` |
| Shop Pay Installments banner | `payment_terms` in `snippets/buy-form.liquid` |
| Unit pricing on collection, product and cart | `snippets/price.liquid`, `snippets/cart-lines.liquid` |
| Variant images and swatches | `snippets/variant-picker.liquid`, `snippets/swatch.liquid` |
| Follow on Shop | footer |
| `shopify-account` component | header |
| SEO, canonical, Open Graph, Twitter, structured data | `layout/theme.liquid`, `snippets/meta-tags.liquid`, `snippets/meta-description.liquid` (a description on every template), Product and BreadcrumbList data in `sections/main-product.liquid`, CollectionPage with an ItemList in `sections/main-collection.liquid`, Blog in `sections/main-blog.liquid`, BlogPosting in `sections/main-article.liquid`; favicon and apple-touch-icon from `Theme settings > Brand assets > Favicon` |
| Social icons | `snippets/social-icons.liquid` |
| App blocks and Custom Liquid | product, footer, canvas, hero, apps section, Custom Liquid section and block |

## Accessibility and performance

Keyboard support everywhere, visible focus, labelled controls, 4.5:1 text contrast in the default schemes, 24 px minimum touch targets (most are 44 px), `prefers-reduced-motion` and the theme's motion-off setting respected, forced colours supported, logical CSS properties for right-to-left. One base CSS file plus one per page type, one small ES module, section scripts loaded only when their section is on the page, responsive images with focal points, video and 3D loaded on request.

## Theme credit

The footer shows a small "Theme by ZeronKit" link. You can switch it off in **Theme settings > Theme credit**.

## Licence

Copyright (c) 2026 ZeronKit. Ninsunna is released under the ZeronKit Free Theme Licence (see `LICENSE`). In short:

- You may use and modify it, free of charge, on stores you own or run.
- You may not redistribute, resell, sublicense or upload it to theme marketplaces, or present it as your own work.
- Copyright, author and signature notices must stay in the files.
- It is provided as is, with no warranty.

## Credits

- Design and code: ZeronKit (https://zeronkit.com).
- Fonts are served by Shopify's font library under their own licences.
- Payment icons, the Apple Wallet badge and the QR code script are provided by Shopify at runtime and are not part of this package.
- No third-party libraries are bundled.

## Authenticity

Every copy made by ZeronKit carries the signature `ZK-NINSUNNA-3223FEB0834A`: in the `--zk-sig` property in `assets/theme.css`, a comment in `assets/theme.js`, and a comment, a generator meta tag and the `data-zk` attribute in `layout/theme.liquid` and `layout/password.liquid`. It is plain static text: it sends nothing, tracks nothing and does not change how the store works.

## Developer notes (design tokens)

These notes describe the design system for anyone extending the theme.

### Naming

- Class and custom property prefix: `cm-` (BEM style: `.cm-block__element--modifier`).
- Custom elements: `cm-*` (for example `cm-slider`, `cm-cart`, `cm-facets`). Classes in JS: `Cm*`.
- Data attributes: `data-cm-*`. Dialog open event: `cm:open`. Line item property for per page: `_cm_per_page`.
- Global JS helper: `window.Ninsunna` (`addItems`, `announce`, `parseHTML`, `strings`, `routes`, `afterAdd`, `readJSON`, `cartSectionIds`, `closeDialog`). Lazy modules are listed in `#cm-config` in `layout/theme.liquid`.
- Page CSS: `assets/theme.css` (base), `assets/home.css`, `assets/product.css`, `assets/pages.css`, each loaded by its own sections.

### Colour

Every colour scheme renders as `.color-scheme-N` and sets:

| Variable | Use |
| --- | --- |
| `--cm-bg` | scheme background |
| `--cm-bg-gradient` | background or gradient |
| `--cm-text` | text |
| `--cm-accent` | links, sale price, small highlights, eyebrow dot |
| `--cm-button`, `--cm-button-label` | primary button |
| `--cm-line` | hairlines (text 22%) |
| `--cm-muted` | secondary text |
| `--cm-tint` | 6% text overlay for hovers and chips |
| `--cm-soft` | soft panel fill (text 5% on bg) |
| `--cm-glow` | accent 14% on bg: hover fill, highlight panels |
| `--cm-veil` | translucent bg for labels over images |

Add `color-{{ section.settings.color_scheme }}` to each section root and use these variables. No hard-coded colours except white or black text over images.

Default preset schemes (Petal): 1 alabaster `#EEEDE8` / kohl `#211D27` / madder `#8C2F4B`, 2 kohl `#211D27` reversed, 3 clay `#E4D8D0`, 4 verdigris `#DDE2D8`, 5 rose clay `#EFDDDE`, 6 white high contrast. Ready palettes (Theme settings > Style > Palette): porcelain, petal, nude, clay, matcha, lilac, serum, honey, velvet (dark), contrast.

### Presets

| Preset | Fonts | Corners | Buttons | Cards | Spacing |
| --- | --- | --- | --- | --- | --- |
| Petal (default) | Marcellus 400 + Karla | square cut (2px) | solid | label | regular |
| Botanic | Cormorant 600 + Jost | soft (6px) | solid | tray | airy |
| Clinic | Jost 500 + DM Sans | 4px | outline | minimal | tight |
| Velvet | Playfair Display + Jost | 10px | solid | overlay | regular |

### Type

- `--cm-font-heading`, `--cm-font-heading-weight`, `--cm-font-heading-style`, `--cm-font-body`, `--cm-font-body-weight`, `--cm-font-body-weight-bold`, `--cm-font-script` (Arabic fallback, inside both stacks).
- `--cm-heading-scale`, `--cm-body-scale`.
- Classes: `.cm-display`, `.cm-h1` to `.cm-h4`, `.cm-eyebrow`, `.cm-text--large`, `.cm-small`, `.cm-muted`, `.cm-rte`.
- Headings are set in Marcellus with a small positive letter-spacing. Buttons are sentence case.

### Shape and depth

| Variable | Value |
| --- | --- |
| `--cm-radius` | from Style > Corners (sharp 0, soft 8, round 18, or custom 0 to 24) |
| `--cm-radius-lg` | radius x2 + 6px, for cards and panels |
| `--cm-radius-xl` | 1.25rem to 2.25rem, for large panels, footer, trays |
| `--cm-button-radius` | pill or radius |
| `--cm-pill` | 999px |
| `--nn-cut` | the square cut corner (2px) used on every frame, field and button |
| `--nn-frieze` | the wedge frieze, used as a mask for the binding bands |
| `--cm-shadow-soft`, `--cm-shadow-lift` | warm diffuse shadows |
| `--cm-ease`, `--cm-ease-soft`, `--cm-fast` (160ms), `--cm-slow` (420ms) | motion |

Wrap transforms in `@media (prefers-reduced-motion: no-preference)`. `html[data-motion="off"]` already stops animation. Reveal on scroll: add `.cm-reveal` (and `style="--cm-i: N"` for stagger).

### Spacing and layout

- `--cm-gutter`, `--cm-space-section`, `--cm-page-width`, `--cm-header-h`.
- Containers: `.cm-wrap`, `.cm-wrap--narrow`, `.cm-section`, `.cm-section__head`, `.cm-center`.
- Grid: `.cm-grid .cm-grid--{2..5}` with `.cm-grid--m1`/`--m2` for phones, `.cm-grid--rail` + `cm-slider` + `snippets/slider-controls` for arrow carousels.
- Breakpoints: 750px (tablet), 990px (desktop). Phone first.
- Logical properties only. For direction-aware transforms use `var(--cm-dir)` (1 or -1).

### Components

- Buttons: `.cm-button.cm-button--primary`, `.cm-button--ghost`, `.cm-button--text`, `.cm-button--full`, `.cm-link-button`, `.cm-icon-button`.
- Forms: `.cm-field`, `.cm-field__label`, `.cm-input`, `.cm-select`, `.cm-form`, `.cm-notice`.
- Badges and chips: `.cm-badge`, `.cm-badge--accent`, `.cm-pill`, `.cm-count`.
- Cards: `render 'product-card'` (follows `settings.card_style`: `label`, `tray`, `minimal`, `overlay`), `render 'collection-card'`, `render 'article-card'`, `.cm-text-card`.
- Icons: `render 'icon', name: 'name'`. Images: `render 'image'`. Prices: `render 'price'`.

### Translations

English only in code and setting labels. Arabic only in `locales/ar*.json`. No em dash in any text.
