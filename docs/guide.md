# Ninsunna theme guide

Version 1.0.0. Made by ZeronKit (https://zeronkit.com).

This guide covers the whole Ninsunna theme: what it is, how to install it, how to change its colours, fonts and sections, how to edit every page, and how to update it later. Labels in `code style` are the exact words you see in the Shopify theme editor.

## 1. What Ninsunna is

Ninsunna is a free Shopify theme for beauty stores: skincare, make-up and haircare. It works in English and Arabic, and the whole layout flips to right to left when a shopper picks Arabic.

[![The whole home page: The full Ninsunna home page, from the header to the footer.](images/home-overview-en.jpg)](images/home-overview-en.jpg)

### Why the name

Ninsunna, also called Ninsun, is a goddess of ancient Sumer. In the Epic of Gilgamesh she is the mother of Gilgamesh, a wise goddess who reads his dreams and prays for him before his journey. Her name means "lady of the wild cows".

Sumerians signed and sealed with cylinder seals. A small stone cylinder, carved with figures, was rolled across wet clay and left a long band of pictures. The theme's design is called Seal Roll, and it takes its look from those impressions:

- Kohl ink on alabaster stone, with rose and berry as the accents.
- Square cut frames with a pressed inner edge, like a picture pressed into clay.
- Frieze bands of small wedge marks between the panels.
- Hairline rules that set text out like a register on a tablet.
- The store name stands in its own dark seal at the start of the header, and rolls across the top of the footer like a seal on clay.

### What makes it different

- A shade finder on the home page and on the product page. Shoppers pick their skin depth and undertone and see the matching shades and products.
- Real beauty details. Skin types, key ingredients with what they do, a "free from" list, the full ingredient list, how to use and where the product fits in a routine, all read from product metafields.
- Routine steps. Cleanse, treat, moisturise and protect as four columns, with a morning and evening switch.
- A product shelf with tabs, so one section can show skincare, make-up and haircare.
- A collection page with "Shop by concern" links, a shade bar and routine tip tiles between the products.
- A cart that works like a receipt, with free shipping progress and "Complete your routine" suggestions.
- Arabic built in, with the Cairo font loaded only for Arabic pages.

### Licence

- Ninsunna is free to use and to change on stores you own or run.
- It is not for resale or redistribution. Do not sell it, share the files, upload it to theme marketplaces or present it as your own work.
- The copyright and author notices must stay in the files.
- It comes as is, with no warranty. The full text is in the `LICENSE` file inside the download.

### What you need

1. A Shopify store on any plan that allows custom themes.
2. Products with photos.
3. For filters on collection and search pages: the free Shopify app Search & Discovery.
4. For a second language: the free Shopify app Translate & Adapt.

The theme needs no other app.

## 2. Installing, publishing and updating

### 2.1 Upload the theme

1. Download the Ninsunna zip file from https://zeronkit.com/ninsunna/. Do not unzip it.
2. In Shopify admin, open `Online Store` and then `Themes`.
3. Click `Add theme` (on some stores it is `Import`) and choose `Upload zip file`.
4. Pick the Ninsunna zip file. After a few seconds it appears in your theme library.

### 2.2 Preview and publish

1. In the theme library, click `Customize` next to Ninsunna. The theme editor opens.
2. Look at the home page, a collection, a product and the cart. Use the page picker at the top of the editor to move between them.
3. When everything looks right, go back to `Themes`, open the `...` menu next to Ninsunna and click `Publish`.

### 2.3 Updating later

A theme uploaded from a zip file does not update by itself. When a new version comes out:

1. In `Themes`, open the `...` menu of your current Ninsunna and click `Duplicate`. The copy is your backup.
2. Upload the new zip file as in 2.1. It arrives as a new theme in the library.
3. Open the new theme in the editor and set it up. Your old settings live in the old theme, so check the header, the home page and your colours.
4. Publish the new theme only when every page looks right. Keep the old copy for a while in case you need something from it.

If you use GitHub, you can also connect a copy of the theme with `Add theme`, `Connect from GitHub`. Shopify then pulls each change you push to that branch.

## 3. Getting your store content ready

The theme fills itself with your real products and collections, so it looks right from the first minute. The better your content, the better it looks.

### 3.1 Collections

Make one collection per kind of product or step of a routine, for example Skincare, Make-up, Body and hair, Cleanse and tone, Serums, Moisturisers and Sun care. Give every collection an image. Those images appear in the category windows, the shop menu, the collection page and the collections list.

### 3.2 Products

- Use at least three photos per product. The first one is the main photo, the second one shows when a shopper hovers over a card.
- Call the shade option `Shade`, `Colour` or `Color`. Call the size option `Size` or `Volume`. Other names work too when you add them to `Colour option names` and `Size option names` in `Theme settings`, `Product cards`.
- Give each shade its own variant image. If the shades have no images of their own, write alt text that ends with "in" and the shade, for example "Lip tint in berry". The gallery then shows only the photos of the shade the shopper picks.
- Tag products with their skin type, for example `skin:dry` or `skin:oily`, if you do not use the skin types metafield.

### 3.3 Product metafields

Metafields are extra product fields. Add them in `Settings`, `Custom data`, `Products`. Ninsunna reads these, all in the `ninsunna` namespace:

| Metafield | Type | Where it shows |
|---|---|---|
| `ninsunna.subtitle` | Single line text | Line under the product title |
| `ninsunna.skin_types` | List or text, comma separated | Skin types block |
| `ninsunna.key_ingredients` | Multi line text, one "Name: what it does" per line | Ingredients block |
| `ninsunna.ingredients` | Multi line text | Full ingredient list |
| `ninsunna.free_from` | Single line text, comma separated | "Free from" chips |
| `ninsunna.how_to_use` | Multi line text, one step per line | How to use block |
| `ninsunna.amount`, `ninsunna.frequency` | Single line text | Amount and when to use |
| `ninsunna.routine_step` | Single line text, for example Serum | Routine block, this product's step |
| `ninsunna.routine_time` | Single line text: am, pm or both | Routine block |
| `ninsunna.media_notes` | Multi line text, one caption per image | Captions under the gallery photos |

Two more are variant metafields, added in `Settings`, `Custom data`, `Variants`:

| Metafield | Values | Where it shows |
|---|---|---|
| `ninsunna.shade_depth` | fair, light, medium, tan or deep | Shade finder |
| `ninsunna.undertone` | cool, neutral, warm or olive | Shade finder |

You do not need all of them. Every block hides the parts that have no data. Without metafields, the Ingredients and How to use blocks read headings with those names in the product description, and the shade finder reads the shade name, for example "Light neutral" or "2N".

### 3.4 Menus

In `Online Store`, `Navigation`:

- `Main menu` drives the header links and the shop menu. A link with child links opens as a panel, and links to collections show the collection photo.
- `Footer menu` fills a footer column. Add a second menu for the second column.
- A small menu of concerns, for example Dryness, Dullness and Blemishes, can drive the "Shop by concern" links on collection pages.

### 3.5 Pages

Create these pages in `Online Store`, `Pages` so every link in the theme has somewhere to go:

- `Contact`, with the theme template `page.contact`.
- `About`, `Shipping and returns` and `FAQ`.

### 3.6 Blog

Create a blog called `Journal` with a few posts. Give every post an image and one or two tags. The tags become the topic links at the top of the journal page.

## 4. Changing colours, fonts and the overall style

Open the theme editor and click the paint brush icon on the left (`Theme settings`).

### 4.1 Ready-made style

`Style` holds choices that change the whole store at once:

- `Palette`: Porcelain, Petal, Nude, Clay, Matcha, Lilac, Serum (cool aqua), Honey, Velvet (dark) or High contrast. Pick `Custom (use the colour schemes)` to set every colour yourself. The Seal Roll colours you see in the demo are the custom schemes.
- `Background style`: Solid, Soft gradient, Two-tone sections or Dark mode.
- `Font pairing`: ready pairs of heading and body fonts, or `Custom (font pickers)` to use the font pickers.
- `Heading scale`, `Corners`, `Button style`, `Product card style` and `Spacing`. `Product card style` can be `Apothecary label`, `Soft tray`, `Minimal` or `Text over image`.
- `Animations`: Off, Subtle or Expressive. Shoppers who ask their device for less motion never see movement.

### 4.2 How to change the colours

The theme uses six colour schemes. Each section picks one of them, so changing a scheme changes every section that uses it.

1. In `Theme settings`, open `Colors`.
2. Click a scheme, for example `Scheme 1`.
3. Change its `Background`, `Text`, `Accent and links`, `Button` and `Button label` colours. The preview updates as you go.
4. Click `Save` at the top right.

To give one section a different look, click that section in the editor and change its `Color scheme` setting. For example, the routine steps use scheme 4 by default, a soft sage.

`Page color scheme` sets the page background behind all sections, and `Drawer and pop-up color scheme` sets the cart drawer and the menus.

Keep text and background contrast high so everyone can read your store.

### 4.3 Fonts

In `Typography`, pick a `Heading font` and a `Body font` from Shopify's font library, and change their sizes with `Heading size` and `Body size`. The demo uses Marcellus for headings and Karla for text.

Arabic is handled for you. When a shopper views the store in Arabic, the theme loads the Cairo font for Arabic letters only, so English words keep your chosen font and Arabic text stays clear.

### 4.4 Other theme settings

- `Layout`: `Page width` and `Corner radius`.
- `Product cards`: `Image ratio`, second image on hover, sizes in stock, colour swatches, vendor and `Show New badge for` a number of days.
- `Cart`: `Cart type` (drawer or page), an order note, currency codes, `Free shipping from`, `Suggestions collection` and `Show suggestions in the cart drawer`.
- `Search`: `Enable search suggestions` and your `Popular searches` (separate them with commas).
- `Brand assets`: the favicon and the logo used for sharing and gift cards.
- `Social media`: links for the footer icons.
- `Theme credit`: turns the small "Theme by ZeronKit" link in the footer on or off.

## 5. The header

The header group holds the announcement bar and the header.

[![Header: The announcement bar, the name seal, the rail with the menu and the frieze band under it.](images/header-en.jpg)](images/header-en.jpg)

### 5.1 Announcement bar

Click `Announcement bar` in the left list. Add one `Message` block per message, each with its own text, link and icon. `Display` can be `Static`, `Rotating fade` or `Marquee`. Moving messages always have a pause button, and `Let shoppers close the bar` adds a close button.

### 5.2 Logo

1. Click `Header`.
2. Under `Logo`, click `Select image` and upload your logo. A transparent PNG or an SVG works best.
3. Set `Logo width on desktop` and `Logo width on mobile`.

Without a logo image, the header shows `Text logo`, or the store name when that is empty. `Text logo font` and `Text logo size` change how it looks.

### 5.3 Header layout and logo position

`Layout` changes the whole header shape:

- `Seal rail`: the default. The name stands in a dark seal, and a long rail beside it holds the Shop button, the menu links, search, account and the bag.
- `Logo left, menu inline`
- `Logo centred, menu below`
- `Logo centred, menu split`
- `Minimal, menu button only`
- `Editorial masthead`
- `Side bar (desktop)`, with `Side header edge` to pick the side.

`Logo position` moves the logo to the start, the centre or the end for the layouts that allow it.

### 5.4 Menu, shop navigator and search

- `Menu` picks the menu for the header links.
- `Show the Shop navigator button` adds the Shop button that opens the menu with collection photos. `Navigator button label` changes its word. On phones this is always the menu.
- `Quick link menu` adds an optional row of pill links under the header.
- `Hide the first menu item` hides the first link, useful when it is a "Shop" link that the Shop button already covers.

[![Shop navigator: The Shop navigator open, with menu items, collection photos and the country and language pickers.](images/navigator-en.jpg)](images/navigator-en.jpg)

- `Show search` adds "Search the shelf" to the rail. It opens a panel under the header with a search box, live suggestions and your popular searches.

[![Search panel: The search panel open, with live suggestions for products and collections.](images/search-overlay-en.jpg)](images/search-overlay-en.jpg)

- `Show account`, `Show cart`, `Show country/region selector` and `Show language selector` turn the other icons on or off.
- `Sticky header`: `Not sticky`, `Always visible` or `Show when scrolling up`.
- `Transparent over the first section on the home page` lets the header sit over the first section until the shopper scrolls.
- `Color scheme` and `Menu and search color scheme` set the header colours.

## 6. The home page

Each part of the home page is a section. In the theme editor:

- Click a section in the left list to open its settings.
- Drag the six-dot handle to move it up or down.
- Click the eye icon to hide it without deleting it.
- Click `Add section` to add a new one, for example `Opening frame`, `Featured collection`, `Featured product`, `Collection list`, `Content canvas` or `Apps`.
- Inside a section, `Add block` adds items such as chips, promises, shades or steps.

Ninsunna comes with nine home sections. Every one of them fills itself from your own products and collections when nothing is chosen, so it never shows empty.

### 6.1 Impression hero

[![Impression hero: Heading and buttons beside a square cut photo, with ingredient chips and a small product card.](images/home-hero-en.jpg)](images/home-hero-en.jpg)

- `Eyebrow text`, `Heading` and `Text` set the words. `HTML tag` makes the heading the main page heading (H1) or a section heading (H2).
- Two buttons: `Button label` with `Link`, and `Second button label` with `Second button link`.
- `Image` sets the photo. Without one, `Use image from collection` takes a collection image. `Image side` puts it at the start or the end.
- `Product` and `Show floating product card` add the small product card under the photo.
- Each `Chip` block adds one short line beside the photo, such as "Fragrance free".
- `Height` and `Spacing`.

### 6.2 Promise strip

[![Promise strip: Four promises set as ruled rows on one tray.](images/home-promise-en.jpg)](images/home-promise-en.jpg)

Each `Promise` block has an `Icon`, a `Heading` and a `Text`. Use it for things like clean formulas, cruelty free or refillable jars.

### 6.3 Product shelf

[![Product shelf: Tabs for up to six collections, each with its own scrolling row.](images/home-shelf-en.jpg)](images/home-shelf-en.jpg)

Add one `Tab` block per collection, with a `Tab label` and a `Collection`. `Products to show`, `Columns on desktop`, `Show arrows on the scrolling row` and `Show View all link` set the rows.

### 6.4 Shade finder

[![Shade finder: Skin tone swatches. The chosen shade shows its undertone, a note and matching products.](images/home-shades-en.jpg)](images/home-shades-en.jpg)

Add one `Shade` block per skin tone. Each block has a `Shade name`, a `Swatch colour`, an `Undertone`, a short `Text` and a `Collection`. When a shopper picks a shade, the section shows the note, a link to that collection and the first products from it. `Products to show` sets how many.

### 6.5 Category windows

[![Category windows: Collections in tall frames, stepped along a scrolling row.](images/home-categories-en.jpg)](images/home-categories-en.jpg)

Add one `Collection` block per window. `Custom title` and `Image` replace the collection's own title and image. `Image shape` can be `Tall frame` or `Circle`, and `Show product count` adds the number of products.

### 6.6 Routine steps

[![Routine steps: Four routine steps as tablet columns, one product per step, with a morning and evening switch.](images/home-routine-en.jpg)](images/home-routine-en.jpg)

Each `Step` block has a `Heading`, a `Text`, `When to use` (`Morning and evening`, `Morning` or `Evening`) and a `Product`. `Show morning and evening switch` adds the switch at the top, so shoppers can see only their morning or evening steps.

### 6.7 Product spotlight

[![Product spotlight: One product in a square cut frame, with fact rows and the full buy form.](images/home-spotlight-en.jpg)](images/home-spotlight-en.jpg)

Choose a `Product`. Each `Fact` block adds one row with a `Label` and a `Value`, for example skin type, finish or size. `Show quantity selector` and `Show accelerated checkout buttons` set the buy form. `Image side` moves the photo.

### 6.8 Ingredient glossary

[![Ingredient glossary: Glossary entries that say what each ingredient does and which skin it suits.](images/home-ingredients-en.jpg)](images/home-ingredients-en.jpg)

Each `Ingredient` block has a `Heading`, a `Text`, `Good for` (skin types, separated by commas), an `Accent and links` colour, an optional `Image` and a `Link`.

### 6.9 Join the list

[![Join the list: The newsletter panel between two frieze bands, with a photo and a list of perks.](images/home-newsletter-en.jpg)](images/home-newsletter-en.jpg)

`Eyebrow text`, `Heading` and `Text` set the words. `Show image` and `Image` set the photo. Each `Perk` block adds one line to the list. Sign-ups go to your customer list with the newsletter tag.

## 7. Collection and search pages

### 7.1 Collection page

[![Collection header: The collection title, description and image, with the concern links under them.](images/collection-head-en.jpg)](images/collection-head-en.jpg)

[![Products and filters: The ruled filter and sort bar, product cards and a routine tip tile.](images/collection-grid-en.jpg)](images/collection-grid-en.jpg)

Open any collection in the editor (page picker, `Collections`) and click `Product grid`:

- `Banner style`: `Image beside the text`, `Soft panel` or `Minimal`. `Show collection description`, `Show collection image` and `Banner colour scheme` finish the head.
- `Show concern links` with its `Heading` and `Menu`. Leave the menu empty to list your other collections.
- `Products per page`, `Pagination` (`Numbered pages`, `Load more button` or `Infinite scroll`), `Let shoppers choose how many products to show`, `Columns on desktop` and `Columns on mobile`.
- `Enable filtering` and `Enable sorting`. Filters come from the Search & Discovery app.
- `Show shade bar` turns the colour filter into a row of shade links above the products. It needs a colour filter in Search & Discovery.
- `Routine tip tile` blocks place a tile between the products, with its own text, image and link. `Show before product number` sets its place. Tiles show on the first page only.

### 7.2 Search page

[![Search page: The search page before a search, with concern chips and popular searches.](images/search-page-en.jpg)](images/search-page-en.jpg)

[![Search results: Search results with the filter and sort bar.](images/search-results-en.jpg)](images/search-results-en.jpg)

The search page has the same filter and sort bar as collections. `Show concern links` and `Concern searches` (separated by commas) set the chips that show before a search. `Suggested collection when nothing is found` sets what shows when a search has no results. Popular searches come from `Theme settings`, `Search`.

## 8. The product page

[![Product page: The top of a product page: the square cut viewer and the details panel.](images/product-top-en.jpg)](images/product-top-en.jpg)

Open a product in the editor and click `Product information`. The section has:

- `Gallery layout`: `Viewer with thumbnails` or `Single column`.
- `Gallery position` and `Details panel` (`Soft tray` or `Plain`).
- `Keep product details in view while scrolling`.
- `Show only the selected colour's images` (see 3.2).

The details panel is made of blocks. Drag them to change their order, or remove the ones you do not need:

- `Title` (with vendor and subtitle), `Price`, `Variant picker` (buttons or a dropdown) and `Text`.
- `Skin types`: tags from the `ninsunna.skin_types` metafield, then from product tags that start with `Tag prefix`, then the `Text when nothing is set`.
- `Shade finder`: see 8.1.
- `Buy buttons`: quantity, add to cart, the Buy it now button and pickup availability.
- `Description`, `Collapsible tab`, `Complementary products` and `Custom Liquid`.

### 8.1 Shade finder block

[![Shade finder block: The shopper picks a depth and an undertone, and the matching shades show below.](images/product-shade-finder-en.jpg)](images/product-shade-finder-en.jpg)

The `Shade finder` block opens under the variant picker. Shoppers choose a skin depth and an undertone, and the matching shades appear. Clicking a match picks that variant. The block reads `ninsunna.shade_depth` and `ninsunna.undertone` on each variant first, then words in the shade name, then the shade's place in the list. `Open by default` keeps it open.

### 8.2 Know your formula band

[![Know your formula: Ingredients, how to use and the routine as three columns of one tablet.](images/product-formula-en.jpg)](images/product-formula-en.jpg)

The `Ingredients`, `How to use` and `Routine` blocks sit in a band under the product by default. In `Product information`, under `Formula band`, `Ingredients, how to use and routine` can move them into the details panel instead. `Heading` and `Band colour scheme` set the band.

- `Ingredients`: key ingredients with what they do, `Free from` chips and the full list. `Ingredients to highlight` marks words in the full list.
- `How to use`: `Steps` (one per line), `Amount` and `When to use`.
- `Routine`: `Morning steps`, `Evening steps`, `This product's step` and `Used in`. The product's own step is highlighted.

Every one of these reads the product metafields first (see 3.3), so each product shows its own details without touching the editor.

### 8.3 Related products

[![Related products: Related products in a scrolling row.](images/product-related-en.jpg)](images/product-related-en.jpg)

Shopify picks these products. You can change them in the Search & Discovery app. While Shopify has no recommendations yet, the row shows products from the same collection, then from the whole store.

## 9. Cart

[![Cart drawer: The cart drawer that slides in after adding a product, with routine suggestions.](images/cart-drawer-en.jpg)](images/cart-drawer-en.jpg)

[![Cart page: The cart page set as a receipt, with the total in a kohl bordered tally.](images/cart-page-en.jpg)](images/cart-page-en.jpg)

`Theme settings`, `Cart`, `Cart type` chooses between the drawer and a full page. `Free shipping from` adds a progress bar that tells the shopper how much is left for free shipping. Use the amount in your store's main currency. `Suggestions collection` sets the "Complete your routine" products. Items already in the cart are skipped.

On the cart page (`Cart` section) you can change the `Heading`, `Show product suggestions`, `Suggestions heading` and the `Heading when the cart is empty`.

## 10. Contact page and other pages

### 10.1 Contact

[![Contact page: A letter sheet with the form, a kohl advice card and your contact details.](images/contact-en.jpg)](images/contact-en.jpg)

The contact page uses the `page.contact` template. It holds the `Page` section for the title and the `Contact form` section:

- `Heading`, `Intro text`, `Button label` and `Success message`.
- `Layout`: `Form only` or `Form and information column`.
- Form fields are blocks: `Name field`, `Email field`, `Phone field`, `Order number field`, `Topic dropdown`, `Message field` and `Consent checkbox`. Each has a `Label`, a `Placeholder`, `Required` and `Width`. `Topics` takes a list separated by commas.
- The side column has `Contact email`, `Opening hours`, `Address` and `Links menu`.
- `Advice card` has its own `Heading`, `Text` and `Advice card colour scheme`.

Every text has an English and an Arabic default. Type your own text in a field only when you want to replace the default.

Messages go to your store email, set in `Settings`, `General`.

### 10.2 Journal and posts

[![Journal: The journal: an index head with topics, the newest post as a feature, then the other posts.](images/journal-en.jpg)](images/journal-en.jpg)

[![Journal post: A journal post with reading time and a Shop the routine panel.](images/article-en.jpg)](images/article-en.jpg)

The `Blog posts` section shows the newest post as a feature when `Feature the newest post` is on. `Show topics` adds the topic links from your post tags. On a post, the `Blog post` section can show the author and the reading time, and under `Shop the routine` it adds a panel of products. Pick them in `Products`, or leave it empty to show your newest products.

### 10.3 Normal pages

[![Normal page: A normal page with an inscribed title panel.](images/page-en.jpg)](images/page-en.jpg)

Pages such as shipping or FAQ use the `Page` section. `Title style` can be `Soft panel` or `Minimal`.

### 10.4 Collections list and 404

[![All collections: All collections as framed cards with the number of products.](images/collections-list-en.jpg)](images/collections-list-en.jpg)

[![Page not found: The page not found screen with a broken seal roll, a search box and products.](images/not-found-en.jpg)](images/not-found-en.jpg)

The `Collections list page` section sets the heading and the columns. The `Page not found` section has its own `Heading` and `Text`, and `Show collections` and `Show products` add links back into the store.

## 11. The footer

[![Footer: The footer: the rolled name band, the store name, the newsletter, menu columns and the base row.](images/footer-en.jpg)](images/footer-en.jpg)

Click `Footer` in the left list:

- `Layout`: `Ledger rows`, `Columns`, `Brand and columns` or `Centred`.
- `Show the rolled name band` turns on the band where the store name rolls across the top, like a seal on clay.
- `Show store name` and `Text under the store name`.
- Blocks: `Menu`, `Text` and `Newsletter`.
- Switches for social icons, Follow on Shop, country and language selectors, payment icons, policy links and Powered by Shopify.

## 12. Editing any page

The page picker at the top of the theme editor lists every kind of page: home, products, collections, pages, blogs, cart, search, password and 404.

1. Pick the kind of page.
2. Pick a real item, for example one product.
3. Change sections and blocks on the left. A change here affects every page that uses the same template, for example every product.

To give some products or pages a different layout:

1. In the page picker, open the template and choose `Create template`.
2. Name it, for example `product.makeup`, and set it up.
3. In the product admin, set `Theme template` to the new template.

For changes the editor cannot make, use `Themes`, `...`, `Edit code`. Duplicate the theme first, because code edits have no undo after you save.

`Edit default theme content` in the same menu lets you change any built-in text, such as button labels, in every language.

## 13. Arabic and other languages

1. In `Settings`, `Languages`, add Arabic and publish it.
2. In `Settings`, `Markets`, turn the language on for your markets.

The theme flips to right to left by itself and loads the Arabic font. Theme texts such as buttons, labels and the default section texts already come in English and Arabic. Common journal topics also show in Arabic, because Shopify does not translate tags.

Your own content (product names, descriptions, collections, pages and posts) needs translating in the Translate & Adapt app. Texts that you type into section settings also get translated there, under `Theme`.

## 14. On phones

[![Home on a phone: The home page on a phone.](images/m-home-en.jpg)](images/m-home-en.jpg)

[![Phone menu: The phone menu.](images/m-menu-en.jpg)](images/m-menu-en.jpg)

[![Product on a phone: A product page on a phone.](images/m-product-en.jpg)](images/m-product-en.jpg)

[![Collection on a phone: A collection page on a phone, with the filter and sort bar.](images/m-collection-en.jpg)](images/m-collection-en.jpg)

[![Cart on a phone: The cart drawer on a phone.](images/m-cart-en.jpg)](images/m-cart-en.jpg)

[![Contact on a phone: The contact form on a phone.](images/m-contact-en.jpg)](images/m-contact-en.jpg)

Every section has its own phone layout. You do not need to set anything. Some sections have a separate setting for phones, such as `Columns on mobile` and `Logo width on mobile`.

## 15. Troubleshooting

**Products show as sold out for shoppers in some countries.** Check `Settings`, `Markets`. If a country is in a separate market without its own product catalogue or shipping, Shopify shows products as unavailable there. Adding those countries to your main market, with a shipping rate in `Settings`, `Shipping and delivery`, fixes it.

**Products say sold out although you have stock.** Check that the stock is at a location that ships online orders, in `Settings`, `Locations`.

**English text shows on the Arabic store.** If you typed English into a section setting, that text shows in every language until you translate it in Translate & Adapt. Clear the field to go back to the built-in English and Arabic text.

**No filters on the collection page.** Install Search & Discovery and add filters there.

**The shade finder does not show.** The product needs a shade option. Check that its name is in `Colour option names` in `Theme settings`, `Product cards`.

**The shade finder shows in English but not in Arabic.** If you translated the option name, for example Shade to ظل, add the translated name to `Colour option names` in `Theme settings`, `Product cards`.

**The shade finder puts shades in the wrong group.** Fill the `ninsunna.shade_depth` and `ninsunna.undertone` variant metafields.

**The gallery shows the photos of every shade.** Give each variant its own image, or end the alt text of each photo with "in" and the shade name.

**The free shipping bar shows the wrong amount in other currencies.** `Free shipping from` uses your main currency and is not converted. Leave it empty if you sell in several currencies.

**The contact form sends nothing.** Check the store email in `Settings`, `General`, and look in your spam folder.

## 16. Support

Email info@zeronkit.com. Help is best effort.

## 17. Changelog

1.0.0: first release.
