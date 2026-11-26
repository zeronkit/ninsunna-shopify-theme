# Ninsunna theme guide

Version 1.1.0, 25 November 2026. Made by ZeronKit (https://zeronkit.com).

Ninsunna is a Shopify theme for beauty stores. People who buy skincare or make-up online want answers before they pay: will this shade match my skin, what is in the jar, and where does it go in my routine. Ninsunna puts those answers on the page, using data you add to each product. This guide starts with that product data, then walks through the store page by page. Labels in `code style` are the exact words you see in the Shopify theme editor.

## 1. What Ninsunna is for

Ninsunna is a free theme for stores that sell skincare, make-up and haircare. It works in English and Arabic. When a shopper picks Arabic, the whole layout turns around and reads from right to left.

[![Ninsunna home page: The full Seal Roll beauty home page beside the name rail, from the hero image band and the On the counter tray down to the round sign-up seal and the footer.](images/home-overview-en.jpg)](images/home-overview-en.jpg)

### The name and the look

Ninsunna, also called Ninsun, was a goddess in ancient Sumer. In the Epic of Gilgamesh she is the mother of Gilgamesh. She is wise. She reads his dreams and prays for him before he leaves on his journey. Her name means "lady of the wild cows".

The Sumerians signed and sealed with cylinder seals. A seal was a small stone cylinder carved with figures. You rolled it over wet clay and it left a long strip of pictures. The theme's design is called Seal Roll, and it takes its look from those clay prints:

- Kohl ink on alabaster stone, with rose and berry as the accent colours.
- Square cut frames with a pressed inner edge, like a picture pressed into clay.
- Frieze bands of small wedge marks between the panels.
- Thin hairline rules that set out text like the rows on a clay tablet.
- Long rolls and bands. Product photos, collections and suggestions run in strips that scroll sideways, like the print a seal leaves on clay. A strip never moves by itself, and it has previous and next buttons.
- Your store name stands on its side in a dark seal, on a rail down the edge of the page. In the footer it rolls across the top, the way a seal rolls over clay.

The pale stone and dark ink leave room for what a beauty shopper studies most: product photos and shade swatches.

### What it does for a beauty store

- A shade finder on the home page and on the product page. Shoppers pick their skin depth and undertone and see the shades and products that match.
- Formula details on every product. Skin types, key ingredients with what each one does, a "free from" list, the full ingredient list, how to use, and the product's place in a routine. The theme reads all of it from product metafields.
- Routine steps. Cleanse, treat, moisturise and protect stand in four columns, with a switch for morning and evening.
- A product counter on the home page with tabs, so one section can hold skincare, make-up and haircare: one large product and four small ones per tab.
- A product page that opens with all its photos in one strip, so a shopper sees the texture, the pack and the shade swatch at once.
- Collection pages that sort the products into bands by type, such as cleansers, serums and moisturisers. Skin type pills stay in view while the shopper scrolls, and routine tip tiles sit between the products.
- A bag that opens as a small card right beside the Bag button, and a cart page laid out like a receipt. A small seal tally shows how much is left until free delivery, and "Complete your routine" suggests what goes with the order.
- Ready templates for an About page with a roll of product photos, and a FAQ page with one card per question.
- Arabic built in. The Cairo font loads only on Arabic pages.

### Licence

- You can use and change Ninsunna for free on stores you own or run.
- You may not resell or redistribute it. Do not sell it, share the files, upload it to theme marketplaces or present it as your own work.
- The copyright and author notices must stay in the files.
- The theme comes as is, with no warranty. The full text is in the `LICENSE` file inside the download.

### What you need

1. A Shopify store on any plan that allows custom themes.
2. Products with photos.
3. For filters on collection and search pages: the free Shopify app Search & Discovery.
4. For a second language: the free Shopify app Translate & Adapt.

The theme needs no other app.

## 2. Install, preview and publish

### 2.1 Upload the theme

1. Download the Ninsunna zip file from https://zeronkit.com/ninsunna/. Keep it zipped.
2. In Shopify admin, open `Online Store` and then `Themes`.
3. Click `Add theme` (on some stores it is `Import`) and choose `Upload zip file`.
4. Pick the Ninsunna zip file. After a few seconds it shows up in your theme library.

### 2.2 Preview and publish

1. In the theme library, click `Customize` next to Ninsunna. The theme editor opens.
2. Look at the home page, a collection, a product and the cart. The page picker at the top of the editor moves you between them.
3. When everything looks right, go back to `Themes`, open the `...` menu next to Ninsunna and click `Publish`.

### 2.3 Updating to a new version

A theme you upload from a zip file does not update by itself. When a new version comes out:

1. In `Themes`, open the `...` menu of your current Ninsunna and click `Duplicate`. The copy is your backup.
2. Upload the new zip file as in 2.1. It arrives as a new theme in the library.
3. Open the new theme in the editor and set it up. Your old settings stay in the old theme, so check the header, the home page and your colours.
4. Publish the new theme only when every page looks right. Keep the old copy for a while in case you need something from it.

If you use GitHub, you can also connect a copy of the theme with `Add theme`, `Connect from GitHub`. Shopify then pulls each change you push to that branch.

## 3. Set up your products first

Ninsunna builds its pages from your catalogue. Its sections fill themselves with your real products and collections, so the store looks finished from the first minute. The shade finder, the formula band and the skin type tags all read product data too. That is why this guide starts here, before colours and fonts.

### 3.1 Collections

Make one collection per kind of product or per step of a routine. For example: Skincare, Make-up, Body and hair, Cleanse and tone, Serums, Moisturisers and Sun care.

Give every collection an image. You will see it in the category windows, the Shop navigator, the collection page and the collections list.

### 3.2 Products, shades and sizes

- Add at least three photos to each product. The first one is the main photo. The second one shows when a shopper hovers over the card.
- Call the shade option `Shade`, `Colour` or `Color`, and the size option `Size` or `Volume`. The theme looks for those names. To use other names, add them to `Colour option names` and `Size option names` in `Theme settings`, `Product cards`.
- Give each shade its own variant image. The gallery then shows only the photos of the shade the shopper picks. If your shades have no images of their own, end the alt text of each photo with "in" and the shade, for example "Lip tint in berry". The gallery sorts the photos by that.
- If you do not use the skin types metafield, tag products with their skin type instead, for example `skin:dry` or `skin:oily`.

### 3.3 Product metafields

Metafields are extra fields on a product. Add them in `Settings`, `Custom data`, `Products`. Ninsunna reads these, all in the `ninsunna` namespace:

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

Two more sit on variants. Add them in `Settings`, `Custom data`, `Variants`:

| Metafield | Values | Where it shows |
|---|---|---|
| `ninsunna.shade_depth` | fair, light, medium, tan or deep | Shade finder |
| `ninsunna.undertone` | cool, neutral, warm or olive | Shade finder |

You can skip any of them. Each block hides the parts that have no data. With no metafields at all, the Ingredients and How to use blocks look for headings with those names in the product description. The shade finder reads the shade name instead, for example "Light neutral" or "2N". Metafields take longer to fill in, but they put the same details in the same place on every product.

### 3.4 Menus

In `Online Store`, `Navigation`:

- `Main menu` fills the menu that opens from Shop. Each top link becomes a tab. The chosen tab shows its child links as a strip of square pictures. A collection shows its photo and its number of products. A top link with no child links shows the products of its collection, or the posts of its blog. The strip always ends with a dark View all square. Links to pages, such as About and Contact, sit as plain links in the same row as the tabs.
- `Footer menu` fills one footer column. Add a second menu for a second column.
- The skin type pills in the menu and on collection pages come from product tags such as `skin:dry` and `skin:oily`. Tag your products this way and the pills appear. To choose the pills yourself, make a small menu, for example Dryness, Dullness and Blemishes, and pick it in `Concern links in the menu` in `Header`, or in `Menu` under `Concern links` in `Product grid`.

### 3.5 Pages

Create these pages in `Online Store`, `Pages` so every link in the theme leads somewhere:

- `Contact`, with the theme template `page.contact`.
- `About`, with the theme template `page.about`.
- `FAQ`, with the theme template `page.faq`. Write each question as a Heading 3 in the page text and the answer under it. Every question becomes its own card (see 10.3).
- `Shipping and returns`, with the default page template.

To pick a template, open the page in `Online Store`, `Pages` and change `Theme template` on the right.

### 3.6 The Journal

Create a blog called `Journal` and write a few posts. Give each post an image and one or two tags. The tags turn into topic links at the top of the journal page.

## 4. The product page

The product page is where a beauty shopper decides, so Ninsunna puts most of its work here. Open a product in the editor and click `Product information`.

[![Ninsunna product page: The impression strip of square photos across the top with its counter and caption, then the name, subtitle and skin types beside the buy tray with the price, delivery line, shade swatches, shade finder and Add to cart.](images/product-top-en.jpg)](images/product-top-en.jpg)

The page reads like a seal print. All the photos of the product stand side by side in one strip across the top, in square frames of the same height. Under the strip, a counter such as "1 / 4" and the caption of the photo sit on one side, with previous and next buttons on the other. On a phone the strip shows one photo at a time, with dots.

Under the strip the page splits in two. The name, the subtitle, the skin types and the description tell the product's story on the start side. The buy tray sits on the end side with the price, the shades, the shade finder, the quantity, `Add to cart` and Buy it now. On a computer and on a tablet, `Add to cart` is in the first screen, before any scrolling.

The section settings shape the page:

- `Gallery layout`: `Impression strip (all images in one row)` is the default. `Viewer with thumbnails` and `Single column` put the photos beside the details instead.
- `Keep product details in view while scrolling` keeps the buy tray in view while the shopper reads the story beside it.
- `Show only the selected colour's images` shows only the photos of the picked shade (see 3.2). Once a shopper picks a shade, the strip and its counter change to that shade's photos.

[![Ninsunna product price: A serum on sale with its struck old price, the Sale stamp and the free delivery line under the price.](images/product-price-en.jpg)](images/product-price-en.jpg)

The `Price` block shows the old price struck through and a Sale stamp when a variant has a compare at price. Under the price sits one delivery line. It comes from `Free delivery from` and `Free delivery countries` in `Theme settings`, `Cart` (see 8). A shopper in a listed country reads, for example, "Free standard delivery on United States orders of $70 or more". For visitors from anywhere else, the line says the cost for their address shows at checkout. Leave `Free delivery from` empty and the line goes away.

The page is a stack of blocks. The theme puts each block in its place: `Title` heads the page, the buying blocks (`Price`, `Variant picker`, `Shade finder` and `Buy buttons`) go into the tray, and the others go into the story. A `Collapsible tab` that shows shipping and returns goes into the tray too. Drag blocks to change their order inside each part, or remove the ones you do not need:

- `Title` (with vendor and subtitle), `Price`, `Variant picker` (buttons or a dropdown) and `Text`.
- `Skin types`: tags from the `ninsunna.skin_types` metafield first. Without it, the block uses product tags that start with `Tag prefix`. With neither, it shows `Text when nothing is set`.
- `Shade finder`: see 4.1.
- `Buy buttons`: quantity, add to cart, the Buy it now button and pickup availability.
- `Description`, `Collapsible tab`, `Complementary products` and `Custom Liquid`.

### 4.1 The shade finder block

[![Ninsunna shade finder on the product page: The shopper picks a skin depth and an undertone, and the matching shades show below.](images/product-shade-finder-en.jpg)](images/product-shade-finder-en.jpg)

The `Shade finder` block opens under the variant picker. The shopper picks a skin depth and an undertone, and the matching shades appear. A click on a match selects that variant.

To sort the shades, the block reads `ninsunna.shade_depth` and `ninsunna.undertone` on each variant first. Without them it reads words in the shade name, and last of all the shade's place in the list. `Heading`, `Text` and `Note under the shades` change its words. Turn on `Open by default` to keep it open. Add this block to foundations, concealers and tints, or any product sold in many shades.

### 4.2 The Know your formula band

[![Ninsunna Know your formula band: Ingredients, how to use and the routine as three columns of one tablet under the product.](images/product-formula-en.jpg)](images/product-formula-en.jpg)

The `Ingredients`, `How to use` and `Routine` blocks sit together in a band under the product. In `Product information`, under `Formula band`, the setting `Ingredients, how to use and routine` can move them into the details panel instead. `Heading` and `Band colour scheme` set the band's title and colours.

- `Ingredients` lists key ingredients with what they do, the `Free from` chips and the full list. `Ingredients to highlight` marks words in the full list. `Open the full list by default` shows the full list without a click.
- `How to use` shows `Steps` (one per line), `Amount` and `When to use`.
- `Routine` shows `Morning steps`, `Evening steps`, `This product's step` and `Used in`. The routine marks the product's own step so it stands out.

Each of these blocks reads the product metafields first (see 3.3). Once you fill in the metafields, every product shows its own details and you can leave the editor alone.

### 4.3 Related products

[![Ninsunna related products: A "You may also like" band of make-up products in one sideways roll, with previous and next buttons, under the product page.](images/product-related-en.jpg)](images/product-related-en.jpg)

Shopify picks these products, and you can change its picks in the Search & Discovery app. Until Shopify has recommendations for a product, the row shows products from the same collection, then from the whole store.

## 5. Collection and search pages

### 5.1 Collection page

[![Ninsunna collection head: The title and description on one line with the product count and a small square of the collection photo, then the bar of skin type pills and the sort menu.](images/collection-head-en.jpg)](images/collection-head-en.jpg)

[![Ninsunna collection page: A Cleanser band and a More in Skincare band, each a sideways roll of stamped cards, with previous and next buttons and a routine tip tile.](images/collection-grid-en.jpg)](images/collection-grid-en.jpg)

Open any collection in the editor (page picker, `Collections`) and click `Product grid`.

The top of the page is one line. The title and the description sit on the start side. The number of products and a small square of the collection photo sit on the end side. `Eyebrow text`, `Show collection description` and `Show collection image` set what shows there.

Under it a bar stays at the top of the window while the shopper scrolls. It holds the skin type pills, the sort menu and the Filter button:

- `Show concern links` turns the pills on. They come from the `skin:` tags of the products in this collection (see 3.4), or from the menu you pick in `Menu`. The chosen pill looks pressed in, and a View all pill leads back to the whole collection.
- `Enable sorting` and `Enable filtering`. The filters come from the Search & Discovery app.
- A list of fewer than 12 products keeps the bar short: the product count and the sort menu. The Filter button and the per page choice come back once a list has 12 products or more. Filter groups with only one real choice are left out.

The products come in bands, one band per product type. A skincare collection shows a Moisturiser band, a Serum band and a Cleanser band, for example. Types with only one product share a last band called "More in" and the collection name. Each band is a sideways roll with previous and next buttons: three and a half cards in view on a computer, one and a half on a phone. The theme groups by the product type, so fill in `Type` under `Product organization` on every product. On phones a List view switch shows every band as two columns, so nothing needs a sideways swipe.

- `Products per page` and `Pagination`: `Numbered pages`, `Load more button` or `Infinite scroll`. Each new page adds its own bands under the others.
- `Let shoppers choose how many products to show`.
- `Show shade bar` turns the colour filter into a row of shade links. It needs a colour filter in Search & Discovery.
- Each card carries one stamp at most. Sold out comes first, then Sale, then New. Section 11.4 explains when a product counts as new.
- A `Routine tip tile` block places a tile in the band of the product at its position. `Show before product number` sets that position. Tiles show on the first page only. Use one to send shoppers from a cleanser collection to the next step, for example.

### 5.2 Search page

[![Ninsunna search page: The search box pressed into a frieze band, with skin concern pills on the band's lower edge and popular searches below.](images/search-page-en.jpg)](images/search-page-en.jpg)

[![Ninsunna search results: Result type tabs on the lower edge of the frieze band, the sort menu, and the matching serums in a product band with their Sale and New stamps.](images/search-results-en.jpg)](images/search-results-en.jpg)

The top of the search page is a frieze band with the search box pressed into its middle. Before a search, skin concern pills sit on the band's lower edge. `Show concern links` turns them on, and `Concern searches` sets them (separate them with commas). `Panel colour scheme` colours the band.

After a search, the pills change to tabs for All, Products, Articles and Pages, each with its count. Under the band come the matching collections, then the same bar as on collections, then the products in bands by product type. Articles and pages follow as a ruled list. A short list of results shows only the count and the sort menu.

If a search finds nothing, the page shows one line, your popular searches and a "New on the shelf" roll. `Suggested collection when nothing is found` picks the products in that roll. Without it, the roll shows your newest products. The popular searches come from `Theme settings`, `Search`.

## 6. The home page

Each part of the home page is a section. In the theme editor:

- Click a section in the left list to open its settings.
- Drag the six-dot handle to move it up or down.
- Click the eye icon to hide it and keep its settings.
- Click `Add section` to add a new one, for example `Opening frame`, `Featured collection`, `Featured product`, `Collection list`, `Content canvas` or `Apps`.
- Inside a section, `Add block` adds items such as chips, promises, shades or steps.

Ninsunna comes with nine home sections. Each one fills itself from your own products and collections when you have not chosen anything, so none of them shows up empty. They run in the order a shopper tends to ask questions: who are you, what do you sell, which shade is mine, how do I use it.

### 6.1 Impression hero

[![Ninsunna Impression hero: A wide photo band with ingredient chips set on its lower edge, the large heading under it, and the text, two buttons and a small product card beside the heading.](images/home-hero-en.jpg)](images/home-hero-en.jpg)

The first thing a shopper sees. Use it to say what kind of beauty brand you are.

- `Eyebrow text`, `Heading` and `Text` set the words. `HTML tag` makes the heading the main page heading (H1) or a section heading (H2). Pick H1 when this is the top of the home page.
- Two buttons: `Button label` with `Link`, and `Second button label` with `Second button link`.
- `Image` sets the photo. It runs across the whole width as a band, three times as wide as it is tall (4:3 on phones), so pick a wide photo with the product near the middle. Without one, `Use image from collection` takes a collection image.
- `Product` and `Show floating product card` add the small product card under the buttons.
- Each `Chip` block adds one short line on the lower edge of the photo, such as "Fragrance free". Three chips fit well.
- `Height` (`Short` or `Tall`) and `Spacing`.

### 6.2 Promise strip

[![Ninsunna Promise strip: Four store promises set as ruled rows on one tray.](images/home-promise-en.jpg)](images/home-promise-en.jpg)

Each `Promise` block has an `Icon`, a `Heading` and a `Text`. Use it for what your shoppers check first, such as clean formulas, cruelty free or refillable jars.

### 6.3 Product shelf: on the counter

[![Ninsunna Product shelf: Collection tabs with View all at the end of the row, then one large product two rows tall beside four small ones on a fixed tray.](images/home-shelf-en.jpg)](images/home-shelf-en.jpg)

The demo calls this section "On the counter". It works like a counter top: one large product with four small ones beside it. Nothing scrolls, so it needs no arrows. Add one `Tab` block per collection, with a `Tab label` and a `Collection`. You can add up to six. Each tab shows the first five products of its collection, so put your bestseller first in the collection's sort order. `Show View all link` adds the link at the end of the tabs. On phones the large product comes first and the four small ones follow in two columns.

### 6.4 Shade finder

[![Ninsunna shade finder on the home page: Skin tone swatches, with the chosen shade's undertone, a short note and matching products.](images/home-shades-en.jpg)](images/home-shades-en.jpg)

Add one `Shade` block per skin tone. Each block has a `Shade name`, a `Swatch colour`, an `Undertone`, a short `Text` and a `Collection`. When a shopper picks a shade, the section shows your note, a link to that collection and its first products. `Products to show` sets how many. This works best when you have a collection for each shade range, for example light, medium and deep foundations.

### 6.5 Category windows

[![Ninsunna Category windows: Collections in tall frames, stepped along a scrolling row with their product counts.](images/home-categories-en.jpg)](images/home-categories-en.jpg)

Add one `Collection` block per window. `Custom title` and `Image` replace the collection's own title and image. `Image shape` can be `Tall frame` or `Circle`. `Show product count` adds the number of products.

### 6.6 Routine steps

[![Ninsunna Routine steps: Four steps as tablet columns, one product in each, with the morning and evening switch on top.](images/home-routine-en.jpg)](images/home-routine-en.jpg)

Each `Step` block has a `Heading`, a `Text`, `When to use` (`Morning and evening`, `Morning` or `Evening`) and a `Product`. Turn on `Show morning and evening switch` to add the switch at the top. Shoppers can then see only their morning steps or only their evening steps. A night cream set to `Evening` drops out of the morning view.

### 6.7 Product spotlight

[![Ninsunna Product spotlight: The product photo centred like a museum specimen, its facts set at the corners on fine rules, and the full buy form under it.](images/home-spotlight-en.jpg)](images/home-spotlight-en.jpg)

Use it for a bestseller or a new launch. The product sits in the middle like a specimen in a museum case, with its facts at the corners and the buy form under it. Choose a `Product`. Each `Fact` block fills one corner with a `Label` and a `Value`, for example skin type, finish or size. Four facts fill all four corners. On phones the facts sit as a small grid under the photo. `Show quantity selector` and `Show accelerated checkout buttons` set the buy form.

### 6.8 Ingredient glossary

[![Ninsunna Ingredient glossary: Ingredient entries that say what each one does and which skin types it suits.](images/home-ingredients-en.jpg)](images/home-ingredients-en.jpg)

Each `Ingredient` block has a `Heading`, a `Text`, `Good for` (skin types, separated by commas), an `Accent and links` colour, an optional `Image` and a `Link`. Link each entry to a collection or a search for that ingredient.

### 6.9 Join the list

[![Ninsunna Join the list: A round seal holding the heading, a line of text and the email field, with the perks running around its edge.](images/home-newsletter-en.jpg)](images/home-newsletter-en.jpg)

The sign-up is shaped like a round seal. `Eyebrow text`, `Heading` and `Text` go inside the circle with the email field, so keep the text to one short line. Each `Perk` block adds one perk to the line that runs around the outside of the circle, for example early access to new shades. Three or four short perks fit best. Screen readers read the perks as a normal list. On phones the circle becomes a rounded panel with the perks listed under it. Sign-ups go to your customer list with the newsletter tag.

## 7. The header

The header group holds the announcement bar and the header.

[![Ninsunna header: The store name pressed on its side in a dark seal, on a rail along the start edge with Shop, Search, Account, Bag and the language links.](images/header-en.jpg)](images/header-en.jpg)

### 7.1 Announcement bar

Click `Announcement bar` in the left list. Add one `Message` block per message, each with its own text, link and icon. `Display` can be `Static`, `Rotating fade` or `Marquee`. Moving messages always have a pause button. `Let shoppers close the bar` adds a close button.

On a phone the bar has room for one line of about 40 characters, so keep each message short. "Free US delivery on orders from $70" fits in English and in Arabic. If you offer free delivery, write the same amount you set in `Free delivery from` (see 8). Then shoppers see one number on every page.

### 7.2 Logo

1. Click `Header`.
2. Under `Logo`, click `Select image` and upload your logo. A transparent PNG or an SVG works best.
3. Set `Logo width on desktop` and `Logo width on mobile`.

Without a logo image, the header shows `Text logo`, or the store name when that is empty. `Text logo font` and `Text logo size` change how it looks. In the default layout the name sits inside the dark seal, so a short store name reads best.

### 7.3 Header layout

`Layout` changes the shape of the whole header:

- `Seal on its side (rail and bottom capsule)`: the default. On a computer a fixed rail runs down the start edge of the page with the store name pressed sideways in a dark seal, then Shop, Search, Account, Bag and the language links. On phones and tablets the name sits in a slim top bar and the tools move into a capsule at the bottom of the screen. `Side header edge` picks the side for the rail.
- `Logo left, menu inline`
- `Logo centred, menu below`
- `Logo centred, menu split`
- `Minimal, menu button only`
- `Editorial masthead`
- `Seal rail`: the name in a dark seal beside one long rail with the Shop button, the menu links, search, account and the bag.

`Logo position` moves the logo to the start, the centre or the end in the layouts that allow it.

### 7.4 The Shop navigator, search and icons

- `Menu` picks the menu for the header links.
- `Show the Shop navigator button` adds the Shop button. `Navigator button label` changes its word. On a computer the menu unrolls as a band from the top of the page, beside the rail. The top links are tabs, the chosen tab shows its strip of pictures (see 3.4), and the country and language pickers sit at the end of the row. On phones the same menu rises from the bottom as a sheet, with the tabs as pills.
- `Concern links in the menu` and `Concern tag prefix` set the "By skin type" pills under the strip. Leave the menu empty to build the pills from product tags that start with the prefix, `skin:` by default.
- `Quick link menu` adds an optional row of pill links under the header.
- `Hide the first menu item` hides the first link. Use it when that link is a "Shop" link the Shop button already covers.

[![Ninsunna Shop menu: The menu band beside the rail, with the top menu items as tabs, the chosen tab as a strip of collection pictures ending in View all, skin type pills, and the country and language pickers.](images/navigator-en.jpg)](images/navigator-en.jpg)

- `Show search` adds Search to the rail. It opens a wide sheet in two columns. The search box, the typed suggestions and your popular searches sit on the start side. The matching products run as a roll on the end side, and the roll ends with a dark "See all results" square. Before the shopper types, that side shows a "New in" roll. On phones the sheet rises from the bottom capsule.

[![Ninsunna search panel: The search sheet in two columns, with the search box and suggestions on one side, the matching serums as a roll ending in See all results on the other, and popular searches below.](images/search-overlay-en.jpg)](images/search-overlay-en.jpg)

- `Show account`, `Show cart`, `Show country/region selector` and `Show language selector` turn the other icons on or off.
- `Sticky header`: `Not sticky`, `Always visible` or `Show when scrolling up`.
- `Transparent over the first section on the home page` lets the header sit over the first section until the shopper scrolls. `Text and icon colour when transparent` and `Logo when transparent` keep it readable over a photo.
- `Color scheme` and `Menu and search color scheme` set the header colours.

## 8. The cart

[![Ninsunna cart drawer: The bag card beside the Bag button on the rail, with a foundation and its line total, the free delivery tally, a Complete your routine roll, the subtotal and Checkout.](images/cart-drawer-en.jpg)](images/cart-drawer-en.jpg)

[![Ninsunna cart page: The order as a receipt in one centred column, with the free delivery tally, the subtotal under a double rule and Checkout, and a band of routine suggestions below.](images/cart-page-en.jpg)](images/cart-page-en.jpg)

In `Theme settings`, `Cart`, `Cart type` chooses between the drawer and a full page.

The drawer is a small card that opens beside the Bag button on the rail, with a notch that points at it. On phones and tablets it rises from the bottom capsule as a sheet, with the subtotal and Checkout fixed at its foot. The cart page is a receipt: one centred column with the lines, the tally, the order note, the subtotal and Checkout. The suggestions run as a band under it.

Each line in the bag shows the product photo, its shade or size, and the line total once. The price for one item only shows when the quantity is two or more, for example "$34 each". Under the total, the cart says that taxes and any delivery cost are confirmed at checkout.

#### The free delivery tally

If you offer free delivery above an amount, tell the theme in two settings:

1. In `Settings`, `Shipping and delivery`, note the amount of your free rate, for example $70 for the United States.
2. In `Theme settings`, `Cart`, type that amount into `Free delivery from`. Use your store's main currency.
3. In `Free delivery countries`, type the country codes where the rate applies, separated by commas, for example `US` or `US,CA`. Leave it empty if free delivery applies everywhere you ship.

The cart drawer and the cart page then show a tally above the total: "Add $32 more for free standard delivery on United States orders". A thin rule fills as the order grows, and the frieze rolls towards a small square seal. When the order reaches the amount, the seal is pressed in and the line changes to "Your United States order gets free standard delivery". Gift cards do not count towards the amount. Shoppers from other countries see no tally at all. The same two settings write the delivery line under the product price (see 4).

`Suggestions collection` sets the "Complete your routine" products. The cart skips items that are already in it. Pick a collection of small add-ons, such as lip balms or travel sizes.

On the cart page (`Cart` section) you can change the `Heading`, `Show product suggestions`, `Suggestions heading` and the `Heading when the cart is empty`.

## 9. The footer

[![Ninsunna footer: The rolled name band, the store name, the newsletter, menu columns and the base row with policies and payment icons.](images/footer-en.jpg)](images/footer-en.jpg)

Your store email can show in the footer as a ruled line with a small wedge mark. Type it into `Store contact email` in `Theme settings`, `Brand assets`. Leave the setting empty and no email line shows (the screenshot shows the footer without it).

Click `Footer` in the left list:

- `Layout`: `Ledger rows`, `Columns`, `Brand and columns` or `Centred`.
- `Show the rolled name band` turns on the band where the store name rolls across the top, like a seal on clay.
- `Show store name` and `Text under the store name`.
- Blocks: `Menu`, `Text` and `Newsletter`.
- Switches for social icons, Follow on Shop, country and language selectors, payment icons, policy links and Powered by Shopify.

## 10. Contact, Journal and other pages

### 10.1 Contact page

[![Ninsunna contact page: One centred column with the title, the opening hours and reply time as pills, the topic as a row of pill buttons, the form fields, Send and the useful links.](images/contact-en.jpg)](images/contact-en.jpg)

Beauty shoppers often write before they buy, to ask about a shade or a skin reaction. The contact page uses the `page.contact` template, which holds one section, `Contact form`. Everything sits in one centred column: the title, the contact facts as small pills, your page text, then the form. The shopper picks a topic first, from a row of pill buttons, and then fills in the other fields. Your useful links sit on one line under the form.

- `Heading`, `Intro text`, `Button label` and `Success message`.
- `Reply time line` is the pill that tells shoppers when to expect an answer, for example "We reply within one working day".
- `Contact email`, `Opening hours` and `Address` become pills next to it. Leave `Contact email` empty and the page uses `Store contact email` from `Theme settings`, `Brand assets`. When both are empty, the page shows no email address and shoppers write through the form.
- `Links menu` sets the links under the form, for example shipping, returns and FAQ.
- Each form field is a block: `Name field`, `Email field`, `Phone field`, `Order number field`, `Topic dropdown`, `Message field` and `Consent checkbox`. Each has a `Label`, a `Placeholder`, `Required` and `Width`. The `Topic dropdown` block shows its `Topics` as pill buttons. Separate them with commas, for example Order, Product advice, Shade match, Returns, Other.

Every text has an English and an Arabic default, including the hints inside the fields ("Your name", "Your email", "Your message"). Type into a field only when you want your own words in place of the default.

Messages go to your store email, which you set in `Settings`, `General`.

### 10.2 Journal and posts

[![Ninsunna Journal: The index head with topic links, the newest post as a feature, then the other posts.](images/journal-en.jpg)](images/journal-en.jpg)

[![Ninsunna journal post: A skincare article with its date, reading time and author above a framed cover photo.](images/article-en.jpg)](images/article-en.jpg)

Turn on `Feature the newest post` in the `Blog posts` section to show the newest post large at the top. `Show topics` adds the topic links from your post tags.

On a post, the `Blog post` section can show the author and the reading time. Under `Shop the routine` it adds a panel of products at the end of the post. Pick them in `Products`, or leave it empty to show your newest products. A post about reading labels can end with the serums it mentions.

### 10.3 About, FAQ and other pages

[![Ninsunna About page: The story in one column beside a tall roll of square product photos framed by frieze bands.](images/about-en.jpg)](images/about-en.jpg)

The `page.about` template holds the `About with image roll` section. Your page text runs in one column on the start side. On the end side a tall roll of square photos stays in view while the shopper reads and scrolls within the window. By default the roll shows your product photos, and `Product photos when no image is added` sets how many. Add `Image` blocks to show your own photos instead, for example your studio or your team. On phones the roll turns into a sideways strip under the title.

[![Ninsunna FAQ page: Topic pills under the title, then the questions as numbered square cards, with one card opened across the full row to show its answer.](images/faq-en.jpg)](images/faq-en.jpg)

The `page.faq` template holds the `Question cards` section. It reads your page text: each Heading 3 starts a question, and the text under it is the answer. Every question becomes a square card with a number. A click opens the card across the full row to show the answer. To group the questions, add a `Topic` block for each group, with a `Topic name` and the `Number of its first question`. The topics show as pills that jump to that question.

[![Ninsunna normal page: A Shipping and returns page under a soft title panel framed by frieze bands.](images/page-en.jpg)](images/page-en.jpg)

Other pages, such as shipping and returns, use the `Page` section. `Title style` can be `Soft panel` or `Minimal`.

### 10.4 Collections list and 404

[![Ninsunna collections list: The title and count with previous and next, one strip of tall collection pictures with the first twice as wide, and a ruled list of every collection below.](images/collections-list-en.jpg)](images/collections-list-en.jpg)

[![Ninsunna 404 page: A square card holding the broken seal roll, the message and a search box, with the collections as a line of pills under it.](images/not-found-en.jpg)](images/not-found-en.jpg)

The collections list shows all your collections as one strip of tall pictures, with the first one twice as wide. A ruled list under the strip names every collection with its number of products, so shoppers can reach all of them without scrolling sideways. On phones each collection is a wide band with its name on a sand label. The `Collections list page` section sets the `Heading` and the `Text`.

The 404 page holds everything in one square card: the broken seal roll, the message, a search box and Continue shopping. The `Page not found` section has its own `Heading` and `Text`. `Show collections` adds your collections as a line of pills under the card.

## 11. Colours, fonts and the overall style

Once the products and pages are in place, make the store look like your brand. Open the theme editor and click the paint brush icon on the left (`Theme settings`).

### 11.1 Ready-made styles

`Style` holds choices that change the whole store at once:

- `Palette`: Porcelain, Petal, Nude, Clay, Matcha, Lilac, Serum (cool aqua), Honey, Velvet (dark) or High contrast. Pick `Custom (use the colour schemes)` to set every colour yourself. The Seal Roll colours in the demo come from the custom schemes.
- `Background style`: Solid, Soft gradient, Two-tone sections or Dark mode.
- `Font pairing`: ready pairs of heading and body fonts, including `Arabic friendly`. Pick `Custom (font pickers)` to choose your own fonts.
- `Heading scale`, `Corners`, `Button style`, `Product card style` and `Spacing`. `Product card style` can be `Apothecary label`, `Soft tray`, `Minimal` or `Text over image`.
- `Animations`: Off, Subtle or Expressive. Shoppers who ask their device for less motion see no movement at all.

A palette is the quickest start. Try Nude or Clay for a make-up store, and Matcha or Serum for skincare, then adjust.

### 11.2 Colour schemes

The theme uses six colour schemes. Each section picks one of them, so a change to a scheme changes every section that uses it.

1. In `Theme settings`, open `Colors`.
2. Click a scheme, for example `Scheme 1`.
3. Change its `Background`, `Text`, `Accent and links`, `Button` and `Button label` colours. The preview updates as you go.
4. Click `Save` at the top right.

To give one section a different look, click that section in the editor and change its `Color scheme` setting. The routine steps, for example, use scheme 4 by default, a soft sage.

`Page color scheme` sets the page background behind all sections. `Drawer and pop-up color scheme` sets the cart drawer and the menus.

Keep text and background contrast high so everyone can read your store.

### 11.3 Fonts

In `Typography`, pick a `Heading font` and a `Body font` from Shopify's font library. `Heading size` and `Body size` change their sizes. The demo uses Marcellus for headings and Karla for text.

You do not need to set anything for Arabic. When a shopper views the store in Arabic, the theme loads the Cairo font for Arabic letters only. English words keep your chosen font and the Arabic text stays clear.

### 11.4 Other theme settings

- `Layout`: `Page width` and `Corner radius`.
- `Product cards`: `Image ratio`, second image on hover, sizes in stock, colour swatches and vendor. `Show New badge for` sets how many days after you create a product it carries the New stamp (30 by default). A product tagged `new` always gets it. Set the days to 0 to stamp only the products you tag.
- `Cart`: `Cart type` (drawer or page), an order note, currency codes, `Free delivery from`, `Free delivery countries` (see 8), `Suggestions collection` and `Show suggestions in the cart drawer`.
- `Search`: `Enable search suggestions` and your `Popular searches` (separate them with commas).
- `Brand assets`: the favicon and the logo used for sharing and gift cards. Under `Store contact`, `Store contact email` puts your address on the contact page and in the footer. `Search engine description` is a sentence of about 150 characters that Google can show for pages with no description of their own, such as the cart or search page. If your store already has a description in `Online Store`, `Preferences`, the theme uses that one first.
- `Social media`: links for the footer icons.
- `Theme credit`: turns the small "Theme by ZeronKit" link in the footer on or off.

## 12. Editing any page

The page picker at the top of the theme editor lists every kind of page: home, products, collections, pages, blogs, cart, search, password and 404.

1. Pick the kind of page.
2. Pick a real item, for example one product.
3. Change sections and blocks on the left. A change here affects every page that uses the same template, for example every product.

You may want a different layout for some products, say make-up without the formula band. To do that:

1. In the page picker, open the template and choose `Create template`.
2. Name it, for example `product.makeup`, and set it up.
3. In the product admin, set `Theme template` to the new template.

For changes the editor cannot make, use `Themes`, `...`, `Edit code`. Duplicate the theme first. After you save a code edit, there is no undo.

`Edit default theme content` in the same menu lets you change any built-in text, such as button labels, in every language.

## 13. Arabic and other languages

1. In `Settings`, `Languages`, add Arabic and publish it.
2. In `Settings`, `Markets`, turn the language on for your markets.

The theme flips to right to left by itself and loads the Arabic font. Theme texts such as buttons, labels and the default section texts come in English and Arabic already. Common journal topics also show in Arabic, because Shopify does not translate tags.

Your own content still needs translating in the Translate & Adapt app: product names, descriptions, collections, pages and posts. Texts you type into section settings get translated there too, under `Theme`.

## 14. On phones

[![Ninsunna home page on a phone: The announcement bar, the store name seal in a slim top bar, the hero photo band with its ingredient chips, and the Shop, Search and Bag capsule at the bottom of the screen.](images/m-home-en.jpg)](images/m-home-en.jpg)

[![Ninsunna phone menu: A sheet that rises from the bottom with the menu tabs as pills, a strip of collection pictures, skin type pills and the page links.](images/m-menu-en.jpg)](images/m-menu-en.jpg)

[![Ninsunna product page on a phone: The buy tray with the price, the free delivery line, shade swatches, Find your shade and Add to cart, above the skin types.](images/m-product-en.jpg)](images/m-product-en.jpg)

[![Ninsunna collection on a phone: Skin type pills, the sort menu and the List view switch, then product bands with arrows and stamped cards.](images/m-collection-en.jpg)](images/m-collection-en.jpg)

[![Ninsunna cart on a phone: A sheet from the bottom with the free delivery tally, a foundation with its line total, a Complete your routine roll and Checkout.](images/m-cart-en.jpg)](images/m-cart-en.jpg)

[![Ninsunna contact page on a phone: The opening hours and reply time as pills under the title, the intro text, and the topic pills that start the form.](images/m-contact-en.jpg)](images/m-contact-en.jpg)

Each section has its own phone layout, and you do not need to set anything. A few sections have a separate setting for phones, such as `Columns on mobile` and `Logo width on mobile`.

## 15. Troubleshooting

**Products show as sold out for shoppers in some countries.** Check `Settings`, `Markets`. If a country sits in a separate market without its own product catalogue or shipping, Shopify shows products as unavailable there. Add those countries to your main market, with a shipping rate in `Settings`, `Shipping and delivery`.

**Products say sold out although you have stock.** Check that the stock is at a location that ships online orders, in `Settings`, `Locations`.

**English text shows on the Arabic store.** If you typed English into a section setting, that text shows in every language until you translate it in Translate & Adapt. Clear the field to go back to the built-in English and Arabic text.

**No filters on the collection page.** Install Search & Discovery and add filters there.

**The shade finder does not show.** The product needs a shade option. Check that its name is in `Colour option names` in `Theme settings`, `Product cards`.

**The shade finder shows in English but not in Arabic.** If you translated the option name, for example Shade to ظل, add the translated name to `Colour option names` in `Theme settings`, `Product cards`.

**The shade finder puts shades in the wrong group.** Fill in the `ninsunna.shade_depth` and `ninsunna.undertone` variant metafields.

**The gallery shows the photos of every shade.** Give each variant its own image, or end the alt text of each photo with "in" and the shade name.

**The free delivery tally does not show.** Check that `Free delivery from` has an amount and that the shopper's country is in `Free delivery countries`. A visitor from another country sees no tally.

**The free delivery tally shows the wrong amount in other currencies.** `Free delivery from` uses your main currency and does not convert. Leave it empty if you sell in several currencies.

**Every product carries a New stamp.** Products count as new for the number of days in `Show New badge for`. A fresh store has only new products. Set it to 0 to stamp only the products tagged `new`.

**The wrong email shows on the contact page.** Clear `Contact email` in the `Contact form` section and set `Store contact email` in `Theme settings`, `Brand assets`. Then check your own pages and policies for an old address.

**The About or FAQ page looks like a plain page.** Open the page in `Online Store`, `Pages` and set `Theme template` to `about` or `faq`. On the FAQ page, check that each question is a Heading 3.

**A collection shows one long band called "More in".** The theme groups products by their type. Fill in `Type` under `Product organization` on each product, for example Serum or Cleanser.

**The contact form sends nothing.** Check the store email in `Settings`, `General`, and look in your spam folder.

## 16. Support

Email info@zeronkit.com. Help is best effort.

## 17. Changelog

### 1.1.0 (25 November 2026)

- Changed: new page layouts built on the seal roll, with long rolls and bands in place of boxes and grids. The header is a rail with the name seal (a slim name bar and a bottom capsule on phones). The menu unrolls as a band with tabs and a picture strip. The search panel has two columns with the products as a roll. Collections and search results show products in bands by product type. The product page opens with all photos in one strip and a buy tray that stays in view. The cart drawer is a card beside the Bag button, and the cart page is a receipt. The home hero, On the counter, the spotlight and Join the list, the collections list, the contact page and the 404 page have new layouts too.
- Added: the `page.about` template (`About with image roll`) and the `page.faq` template (`Question cards`).
- Added: `Concern links in the menu` and `Concern tag prefix` in `Header`, `Reply time line` in `Contact form`, and the `Impression strip (all images in one row)` choice in `Gallery layout`.
- Removed: settings the new layouts no longer use, such as the collection banner style and columns, the shelf columns and arrows, the image side in the hero and the spotlight, the Join the list image, the contact advice card and the product row on the 404 page.
- Fixed: search suggestions now show on the Arabic store, and Arabic popular searches split on the Arabic comma.
- Added: a free delivery tally in the cart drawer and the cart page, with the settings `Free delivery from` and `Free delivery countries`.
- Added: one delivery line and a Sale stamp beside the product price.
- Added: `Store contact email` and `Search engine description` in `Theme settings`, `Brand assets`.
- Added: a description for search engines on every page, and breadcrumb data on product pages.
- Changed: the product gallery stays in view beside a long details panel on computers. Tablet photos are shorter.
- Changed: one stamp per product card. `Show New badge for` now counts from the day the product was created, 30 days by default.
- Changed: cart lines show the total once, with bigger photos.
- Changed: lists of fewer than 12 products show no Filter button and no per page choice.
- Changed: buttons and links on phones measure at least 44 pixels, so they are easy to tap. The announcement fits one line on phones. The search hint is shorter.
- Fixed: the contact form showed "Translation missing" inside its fields.
- Fixed: Arabic shade names showed a letter in place of their colour swatch.
- Fixed: Arabic product descriptions repeated How to use and Key ingredients.
- Fixed: decorative images repeated the alt text of the product photo.

To update, follow 2.3. Then set `Free delivery from` and `Free delivery countries` in the new copy, because a new theme starts with them empty. Set your About and FAQ pages to the `about` and `faq` templates (see 3.5), and fill in the `Type` of your products so the collection bands group them well.

### 1.0.0

First release.
