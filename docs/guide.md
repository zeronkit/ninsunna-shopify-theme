# Ninsunna theme guide

Version 1.1.0, 25 November 2026. Made by ZeronKit (https://zeronkit.com).

Ninsunna is a Shopify theme for beauty stores. People who buy skincare or make-up online want answers before they pay: will this shade match my skin, what is in the jar, and where does it go in my routine. Ninsunna puts those answers on the page, using data you add to each product. This guide starts with that product data, then walks through the store page by page. Labels in `code style` are the exact words you see in the Shopify theme editor.

## 1. What Ninsunna is for

Ninsunna is a free theme for stores that sell skincare, make-up and haircare. It works in English and Arabic. When a shopper picks Arabic, the whole layout turns around and reads from right to left.

[![Ninsunna home page: The full Seal Roll beauty home page, from the store name seal in the header down to the footer.](images/home-overview-en.jpg)](images/home-overview-en.jpg)

### The name and the look

Ninsunna, also called Ninsun, was a goddess in ancient Sumer. In the Epic of Gilgamesh she is the mother of Gilgamesh. She is wise. She reads his dreams and prays for him before he leaves on his journey. Her name means "lady of the wild cows".

The Sumerians signed and sealed with cylinder seals. A seal was a small stone cylinder carved with figures. You rolled it over wet clay and it left a long strip of pictures. The theme's design is called Seal Roll, and it takes its look from those clay prints:

- Kohl ink on alabaster stone, with rose and berry as the accent colours.
- Square cut frames with a pressed inner edge, like a picture pressed into clay.
- Frieze bands of small wedge marks between the panels.
- Thin hairline rules that set out text like the rows on a clay tablet.
- Your store name sits in its own dark seal at the start of the header. In the footer it rolls across the top, the way a seal rolls over clay.

The pale stone and dark ink leave room for what a beauty shopper studies most: product photos and shade swatches.

### What it does for a beauty store

- A shade finder on the home page and on the product page. Shoppers pick their skin depth and undertone and see the shades and products that match.
- Formula details on every product. Skin types, key ingredients with what each one does, a "free from" list, the full ingredient list, how to use, and the product's place in a routine. The theme reads all of it from product metafields.
- Routine steps. Cleanse, treat, moisturise and protect stand in four columns, with a switch for morning and evening.
- A product shelf with tabs, so one section can hold skincare, make-up and haircare.
- Collection pages with "Shop by concern" links, a shade bar, and routine tip tiles between the products.
- A cart laid out like a receipt. A small seal tally shows how much is left until free delivery, and "Complete your routine" suggests what goes with the order.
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

- `Main menu` drives the header links and the Shop navigator. A link with child links opens as a panel. A link to a collection shows the collection photo.
- `Footer menu` fills one footer column. Add a second menu for a second column.
- A small menu of skin concerns, for example Dryness, Dullness and Blemishes, can drive the "Shop by concern" links on collection pages.

### 3.5 Pages

Create these pages in `Online Store`, `Pages` so every link in the theme leads somewhere:

- `Contact`, with the theme template `page.contact`.
- `About`, `Shipping and returns` and `FAQ`.

### 3.6 The Journal

Create a blog called `Journal` and write a few posts. Give each post an image and one or two tags. The tags turn into topic links at the top of the journal page.

## 4. The product page

The product page is where a beauty shopper decides, so Ninsunna puts most of its work here. Open a product in the editor and click `Product information`.

[![Ninsunna product page: The photos across the top, then the title and skin types beside a framed buy box with the price, the delivery line, shade swatches, the shade finder and Add to cart.](images/product-top-en.jpg)](images/product-top-en.jpg)

The section settings shape the page:

- `Gallery layout`: `Viewer with thumbnails` or `Single column`.
- `Gallery position` puts the photos at the start or the end. `Details panel` can be `Soft tray` or `Plain`.
- `Keep product details in view while scrolling` keeps the details beside the photos while the shopper scrolls down the gallery.
- `Show only the selected colour's images` shows only the photos of the picked shade (see 3.2).

On a computer the gallery stays in view while a long details panel scrolls past it, so no empty strip opens beside the photos. On a tablet each photo takes at most 70% of the screen height and the next one peeks in, so the price and `Add to cart` come into view sooner.

[![Ninsunna product price: A serum on sale with its struck old price, the Sale stamp and the free delivery line under the price.](images/product-price-en.jpg)](images/product-price-en.jpg)

The `Price` block shows the old price struck through and a Sale stamp when a variant has a compare at price. Under the price sits one delivery line. It comes from `Free delivery from` and `Free delivery countries` in `Theme settings`, `Cart` (see 8). A shopper in a listed country reads, for example, "Free standard delivery on United States orders of $70 or more". For visitors from anywhere else, the line says the cost for their address shows at checkout. Leave `Free delivery from` empty and the line goes away.

The details panel is a stack of blocks. Drag them to change the order, or remove the ones you do not need:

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

[![Ninsunna related products: A "You may also like" row of make-up products with arrows, under the product page.](images/product-related-en.jpg)](images/product-related-en.jpg)

Shopify picks these products, and you can change its picks in the Search & Discovery app. Until Shopify has recommendations for a product, the row shows products from the same collection, then from the whole store.

## 5. Collection and search pages

### 5.1 Collection page

[![Ninsunna collection head: The collection title and description on one line with the product count seal, and the skin type links beside the sort menu.](images/collection-head-en.jpg)](images/collection-head-en.jpg)

[![Ninsunna collection page: The products grouped in bands by product type, such as Moisturiser and Serum, each card with one Sale or New stamp.](images/collection-grid-en.jpg)](images/collection-grid-en.jpg)

Open any collection in the editor (page picker, `Collections`) and click `Product grid`.

The top of the page:

- `Banner style`: `Image beside the text`, `Soft panel` or `Minimal`. `Show collection description`, `Show collection image` and `Banner colour scheme` finish the top of the page.
- `Show concern links` adds the "Shop by concern" row, with its own `Heading` and `Menu`. Leave the menu empty and the row lists your other collections instead.

The products:

- `Products per page` and `Pagination`: `Numbered pages`, `Load more button` or `Infinite scroll`.
- A list of fewer than 12 products keeps the bar short: the product count and the sort menu. The Filter button and the per page choice come back once a list has 12 products or more. Filter groups with only one real choice are left out.
- `Let shoppers choose how many products to show`, `Columns on desktop` and `Columns on mobile`.
- `Enable filtering` and `Enable sorting`. The filters come from the Search & Discovery app.
- `Show shade bar` turns the colour filter into a row of shade links above the products. It needs a colour filter in Search & Discovery.
- Each card carries one stamp at most. Sold out comes first, then Sale, then New. Section 11.4 explains when a product counts as new.
- A `Routine tip tile` block places a tile between the products, with its own text, image and link. `Show before product number` sets where it goes. Tiles show on the first page only. Use one to send shoppers from a cleanser collection to the next step, for example.

### 5.2 Search page

[![Ninsunna search page: The search box pressed into a frieze band, with concern chips, popular searches and new products below.](images/search-page-en.jpg)](images/search-page-en.jpg)

[![Ninsunna search results: Matching products under the same ruled count and sort bar as the collection pages, each card with one stamp.](images/search-results-en.jpg)](images/search-results-en.jpg)

The search page has the same filter and sort bar as collections, and the same rule: a short list of results shows only the count and the sort menu. `Show concern links` and `Concern searches` (separate them with commas) set the chips that show before a search. `Suggested collection when nothing is found` picks what shows when a search finds nothing. The popular searches come from `Theme settings`, `Search`.

## 6. The home page

Each part of the home page is a section. In the theme editor:

- Click a section in the left list to open its settings.
- Drag the six-dot handle to move it up or down.
- Click the eye icon to hide it and keep its settings.
- Click `Add section` to add a new one, for example `Opening frame`, `Featured collection`, `Featured product`, `Collection list`, `Content canvas` or `Apps`.
- Inside a section, `Add block` adds items such as chips, promises, shades or steps.

Ninsunna comes with nine home sections. Each one fills itself from your own products and collections when you have not chosen anything, so none of them shows up empty. They run in the order a shopper tends to ask questions: who are you, what do you sell, which shade is mine, how do I use it.

### 6.1 Impression hero

[![Ninsunna Impression hero: The heading and two buttons beside a square cut photo, with ingredient chips and a floating product card.](images/home-hero-en.jpg)](images/home-hero-en.jpg)

The first thing a shopper sees. Use it to say what kind of beauty brand you are.

- `Eyebrow text`, `Heading` and `Text` set the words. `HTML tag` makes the heading the main page heading (H1) or a section heading (H2). Pick H1 when this is the top of the home page.
- Two buttons: `Button label` with `Link`, and `Second button label` with `Second button link`.
- `Image` sets the photo. Without one, `Use image from collection` takes a collection image. `Image side` puts the photo at the start or the end.
- `Product` and `Show floating product card` add the small product card under the photo.
- Each `Chip` block adds one short line beside the photo, such as "Fragrance free".
- `Height` and `Spacing`.

### 6.2 Promise strip

[![Ninsunna Promise strip: Four store promises set as ruled rows on one tray.](images/home-promise-en.jpg)](images/home-promise-en.jpg)

Each `Promise` block has an `Icon`, a `Heading` and a `Text`. Use it for what your shoppers check first, such as clean formulas, cruelty free or refillable jars.

### 6.3 Product shelf

[![Ninsunna Product shelf: Collection tabs above a scrolling row of products, with arrows and a View all link.](images/home-shelf-en.jpg)](images/home-shelf-en.jpg)

Add one `Tab` block per collection, with a `Tab label` and a `Collection`. You can add up to six. `Products to show`, `Columns on desktop`, `Show arrows on the scrolling row` and `Show View all link` set the rows.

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

[![Ninsunna Product spotlight: One product in a square cut frame, with fact rows and the full buy form on the home page.](images/home-spotlight-en.jpg)](images/home-spotlight-en.jpg)

Use it for a bestseller or a new launch. Choose a `Product`. Each `Fact` block adds one row with a `Label` and a `Value`, for example skin type, finish or size. `Show quantity selector` and `Show accelerated checkout buttons` set the buy form. `Image side` moves the photo.

### 6.8 Ingredient glossary

[![Ninsunna Ingredient glossary: Ingredient entries that say what each one does and which skin types it suits.](images/home-ingredients-en.jpg)](images/home-ingredients-en.jpg)

Each `Ingredient` block has a `Heading`, a `Text`, `Good for` (skin types, separated by commas), an `Accent and links` colour, an optional `Image` and a `Link`. Link each entry to a collection or a search for that ingredient.

### 6.9 Join the list

[![Ninsunna Join the list: The newsletter sign-up between two frieze bands, with a photo and a list of perks.](images/home-newsletter-en.jpg)](images/home-newsletter-en.jpg)

`Eyebrow text`, `Heading` and `Text` set the words. `Show image` and `Image` set the photo. Each `Perk` block adds one line to the list, for example early access to new shades. Sign-ups go to your customer list with the newsletter tag.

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
- `Show the Shop navigator button` adds the Shop button. It opens the menu with collection photos. `Navigator button label` changes its word. On phones the navigator is always the menu.
- `Quick link menu` adds an optional row of pill links under the header.
- `Hide the first menu item` hides the first link. Use it when that link is a "Shop" link the Shop button already covers.

[![Ninsunna Shop menu: The top menu items as tabs across the top, a row of collection photos with their product counts, skin type links and the country and language pickers.](images/navigator-en.jpg)](images/navigator-en.jpg)

- `Show search` adds "Search the shelf" to the rail. It opens a panel under the header with a search box, live suggestions and your popular searches.

[![Ninsunna search panel: The search box opened from the rail, with suggestions, matching products, a collection and popular searches.](images/search-overlay-en.jpg)](images/search-overlay-en.jpg)

- `Show account`, `Show cart`, `Show country/region selector` and `Show language selector` turn the other icons on or off.
- `Sticky header`: `Not sticky`, `Always visible` or `Show when scrolling up`.
- `Transparent over the first section on the home page` lets the header sit over the first section until the shopper scrolls. `Text and icon colour when transparent` and `Logo when transparent` keep it readable over a photo.
- `Color scheme` and `Menu and search color scheme` set the header colours.

## 8. The cart

[![Ninsunna cart drawer: A card that opens from the Bag on the rail, with the free delivery tally, a foundation with its line total, Complete your routine photos and checkout.](images/cart-drawer-en.jpg)](images/cart-drawer-en.jpg)

[![Ninsunna cart page: The order in one centred column with the free delivery tally, the subtotal and checkout, and a row of routine suggestions below.](images/cart-page-en.jpg)](images/cart-page-en.jpg)

In `Theme settings`, `Cart`, `Cart type` chooses between the drawer and a full page.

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

[![Ninsunna contact page: The title in a frieze band, the intro text, then the Write to us form beside an advice card, the opening hours and a links menu.](images/contact-en.jpg)](images/contact-en.jpg)

Beauty shoppers often write before they buy, to ask about a shade or a skin reaction. The contact page uses the `page.contact` template. It holds the `Page` section for the title and the `Contact form` section:

- `Heading`, `Intro text`, `Button label` and `Success message`.
- `Layout`: `Form only` or `Form and information column`.
- Each form field is a block: `Name field`, `Email field`, `Phone field`, `Order number field`, `Topic dropdown`, `Message field` and `Consent checkbox`. Each has a `Label`, a `Placeholder`, `Required` and `Width`. `Topics` takes a list separated by commas, for example Shade help, An order, Something else.
- The side column has `Contact email`, `Opening hours`, `Address` and `Links menu`. Leave `Contact email` empty and the column uses `Store contact email` from `Theme settings`, `Brand assets`. When both are empty, the page shows no email address and shoppers write through the form.
- `Advice card` has its own `Heading`, `Text` and `Advice card colour scheme`.

Every text has an English and an Arabic default, including the hints inside the fields ("Your name", "Your email", "Your message"). Type into a field only when you want your own words in place of the default.

Messages go to your store email, which you set in `Settings`, `General`.

### 10.2 Journal and posts

[![Ninsunna Journal: The index head with topic links, the newest post as a feature, then the other posts.](images/journal-en.jpg)](images/journal-en.jpg)

[![Ninsunna journal post: A skincare article with its date, reading time and author above a framed cover photo.](images/article-en.jpg)](images/article-en.jpg)

Turn on `Feature the newest post` in the `Blog posts` section to show the newest post large at the top. `Show topics` adds the topic links from your post tags.

On a post, the `Blog post` section can show the author and the reading time. Under `Shop the routine` it adds a panel of products at the end of the post. Pick them in `Products`, or leave it empty to show your newest products. A post about reading labels can end with the serums it mentions.

### 10.3 Normal pages

[![Ninsunna normal page: A Shipping and returns page under a soft title panel framed by frieze bands.](images/page-en.jpg)](images/page-en.jpg)

Pages such as shipping or FAQ use the `Page` section. `Title style` can be `Soft panel` or `Minimal`.

### 10.4 Collections list and 404

[![Ninsunna collections list: Every collection as a framed card with its number of products.](images/collections-list-en.jpg)](images/collections-list-en.jpg)

[![Ninsunna 404 page: A broken seal roll beside the message and a search box, then popular collections and new products.](images/not-found-en.jpg)](images/not-found-en.jpg)

The `Collections list page` section sets the heading and the columns. The `Page not found` section has its own `Heading` and `Text`. `Show collections` and `Show products` add links back into the store.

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

[![Ninsunna home page on a phone: The announcement bar, the store name seal centred in a slim top bar and the hero photo with its ingredient chips.](images/m-home-en.jpg)](images/m-home-en.jpg)

[![Ninsunna phone menu: A sheet that rises from the bottom with the menu items as pills and a scrolling row of collection photos.](images/m-menu-en.jpg)](images/m-menu-en.jpg)

[![Ninsunna product page on a phone: The price with the free delivery line, shade swatches, the Find your shade button and Add to cart in a framed box.](images/m-product-en.jpg)](images/m-product-en.jpg)

[![Ninsunna collection on a phone: Skin type links and the sort menu, then a band of moisturisers with arrows and stamped cards.](images/m-collection-en.jpg)](images/m-collection-en.jpg)

[![Ninsunna cart on a phone: A sheet from the bottom with the free delivery tally and a foundation in the bag with its line total.](images/m-cart-en.jpg)](images/m-cart-en.jpg)

[![Ninsunna contact page on a phone: The opening hours and reply time as pills under the title, then the intro text above the form.](images/m-contact-en.jpg)](images/m-contact-en.jpg)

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

**The contact form sends nothing.** Check the store email in `Settings`, `General`, and look in your spam folder.

## 16. Support

Email info@zeronkit.com. Help is best effort.

## 17. Changelog

### 1.1.0 (25 November 2026)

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

To update, follow 2.3. Then set `Free delivery from` and `Free delivery countries` in the new copy, because a new theme starts with them empty.

### 1.0.0

First release.
