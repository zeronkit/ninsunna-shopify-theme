# Ninsunna changelog

Changes to the Ninsunna Shopify theme by ZeronKit. English first, Arabic below.

## 1.1.2 (26 November 2026)

A patch after the store owner's second review of 26 November 2026. Measured on every collection page of the demo store at 1440 and 390 pixels in English and Arabic before and after the change. The design is unchanged; no section, block or setting was removed or renamed.

### Fixed

- **Titles with "&" in the last band.** On a collection with several product bands, the last band heading read "More in Cleanse &amp; Tone" instead of "More in Cleanse & Tone" (also "More in Serums &amp; Treatments"), and its scroll region and previous and next buttons were read out the same way. Shopify's translation filter already escapes the title it puts into "More in ...", and the band escaped it again. The title now goes in after the translation, so it is escaped once.
  Why: the owner's review saw a literal "&amp;" on two collection pages.
- **Meta description and structured data with "&" or quotes.** Translated sentences and rich text already hold entities (`&amp;`, `&quot;`), and the meta description escaped them again; a search for "&" had a description ending in "match &amp;.". The same text in the description of collection and article structured data kept `&amp;` and `&quot;` as letters. A new snippet `nn-plain-text` turns them back into characters before the single escape.
  Why: found while checking every place that prints a collection, product or section title, as the review asked. All other title outputs were checked and were already escaped once.

### How to update

1. In Shopify admin, open **Online Store > Themes**, and on your current Ninsunna choose **... > Duplicate**. This keeps a backup with your settings.
2. Choose **Add theme > Upload zip file** and upload `ninsunna-1.1.2.zip`. It arrives unpublished.
3. Copy your settings to the new theme: open **Customize** on both themes and repeat your choices, or copy `config/settings_data.json` and your JSON templates from the old theme's code editor.
4. Check a collection whose name has "&" and a product page in every language you sell in. Then publish.

---

## 1.1.1 (26 November 2026)

A patch after the store owner's review of 26 November 2026. Each point was measured on the demo store at 1440 and 390 pixels in English and Arabic before and after the change. The design is unchanged; no section, block or setting was removed or renamed.

### Added

- **Favicon on phones too.** `Theme settings > Brand assets > Favicon` now also gives a 192px icon and a 180px apple-touch-icon (the icon used when the shop is saved to a phone's home screen), cut square.
  Why: the review found no favicon in the page head; the theme had the setting, but only a 32px link.
- **`Theme settings > Brand assets > Default share image`** (1200 x 630 px). Every page now has a share picture (`og:image` and `twitter:image`): the page's own image (product, collection, article), else this image, else the brand logo for sharing.
  Why: the home, about, contact, FAQ, policy and journal pages had no share picture, so links to them showed no image on social media.
- **Structured data for lists and posts.** Collection pages are a `CollectionPage` with an `ItemList` of the products on the page; the journal page is a `Blog` with its posts; articles are a `BlogPosting` with headline, image, dates, author and publisher. The Product, BreadcrumbList, Organization and WebSite data are unchanged.
  Why: search engines could not read the collection and journal pages as lists.
- **Shade finder: `Shade product` setting and a `Product shade` per swatch.** Each swatch now leads to one shade of the product (by default the store's first foundation with shades): a card with that shade's image, a "Your shade" line and a button to that variant. A swatch's shade is its name as in the product (for example `Vanilla`) or its number in the list (a number also works in translated stores); empty swatches share the shades in order. A swatch with a collection still shows that collection.
  Why: without collections the shade finder showed whatever products came first in the store (a cream and a serum) instead of foundation shades.

### Fixed

- A collection whose products form a single band showed its title twice: the page title and the band heading above the products, with the product count twice as well. The band heading is now for screen readers only and the count is left out; the previous and next buttons stay.
- Phone tap targets that only show once something is opened were under 44px: the Shipping policy and Returns links in the product's Shipping and returns fold (17px tall) and the country choices in the footer's country picker (40px). Both are now 44px.

### Demo store (not part of the zip)

- Home `Routine steps` ("Four steps to calm skin"): each step links to its product (Cleanse: Cloud Milk Cleanser, Treat: Bright C Serum, Moisturise: Hydra Dew Water Cream, Protect: Daily Mineral Shield SPF 50). Without a product a step takes a store product by position, so set a product on each step in your own store.
- Shade finder: Second Skin Foundation, Fair to Vanilla, Light and Medium to Almond, Tan and Deep to Caramel. A favicon and a share image made from the store's own look.

### How to update

1. In Shopify admin, open **Online Store > Themes**, and on your current Ninsunna choose **... > Duplicate**. This keeps a backup with your settings.
2. Choose **Add theme > Upload zip file** and upload `ninsunna-1.1.1.zip`. It arrives unpublished.
3. Copy your settings to the new theme: open **Customize** on both themes and repeat your choices, or copy `config/settings_data.json` and your JSON templates from the old theme's code editor.
4. In the new theme, set **Theme settings > Brand assets > Favicon** (a square image of at least 180 px) and **Default share image** (1200 x 630 px). In the home page's **Shade finder**, choose your foundation as **Shade product**, and in **Routine steps** choose a product for each step.
5. Check the home page, a collection, a product, the journal and an article in every language you sell in. Then publish.

---

## 1.1.0 (25 November 2026)

Four store reviews of sister themes found the same weak spots again and again, because the themes share a base. This release checks each of those points in Ninsunna at 1440, 820 and 390 pixels, in English and Arabic, and fixes the ones that were really there. The Seal Roll look (kohl and alabaster, Marcellus and Karla, the seal rail header and the ledger footer) is unchanged. No section, block or setting was removed or renamed.

### Changed: page layouts

The store's pages were laid out like the other ZeronKit stores (one header bar, a list and tile menu, title band, toolbar and card grid, gallery beside the buy box, a side summary box). Every page now follows Ninsunna's own idea, the cylinder seal: things run in long rolls and bands. Every roll scrolls with the keyboard (a labelled scroll region) and has previous and next buttons, never moves by itself, and starts on the right in Arabic.

- **Header:** a fixed rail on the start edge with the shop name pressed vertically into a kohl seal, a frieze, Shop, Search, Account and Bag stacked with short captions, and the languages at its foot. Phones and tablets: a slim name bar and a floating capsule at the bottom of the screen with Shop, Search and Bag. The `Seal on its side` header layout is the new default (`Header > Layout`).
- **Menu:** a band that unrolls from the top: the top level items as tabs divided by frieze marks, the chosen tab as one strip of square impressions (collections, products or articles) ending in a View all impression, and skin type pills under it. A sheet from the capsule on phones.
- **Search sheet:** two columns hanging from the rail: the field, suggestions and popular searches on one side, the products as a roll ending in See all results on the other (the newest products before typing).
- **Collection:** no banner; a compact head line, a bar that stays at the top of the window with the skin type pills, Sort, Filter and on phones a List view switch, and the products grouped into bands by product type, each band a sideways roll.
- **Search results:** the field pressed into a frieze band with the type tabs as pills on its lower edge, products as bands, articles and pages as a ruled list; an empty search shows one line, the popular searches and a New on the shelf roll.
- **Product:** all images in one strip of square frames across the top, then the name and story on one side and a buy tray that stays in view on the other. You may also like is one band. New option `Gallery layout > Impression strip` (default).
- **Cart drawer:** a 400px card that opens from the rail's Bag, with a short roll of suggestions; a sheet from the capsule on phones.
- **Cart page:** a single centred receipt column with the subtotal and Checkout in it, and a band of suggestions under it.
- **Home:** the hero is an image band with the title under it, On the counter is a fixed tray (one large and four small products), the spotlight shows the product as a specimen with its facts at the corners, and Join the list is a seal with the perks on a curved line.
- **Collections list:** one strip of tall impressions (the first twice as wide) with a ruled list of every collection under it; stacked bands on phones.
- **Contact:** one centred column with the facts as pills and the topic as pill buttons; the side card is gone. New setting `Reply time line`.
- **404:** everything in one square card, the collections as one line of pills under it.
- **Password page:** a seal band with the shop name across the middle of the window, the message above it and the two forms side by side under it.

### Added: templates

- **`page.about`** (section `About with image roll`): the text beside a vertical roll of square images that stays in view.
- **`page.faq`** (section `Question cards`): every h3 in the page text becomes a square card that opens to the full row; topic blocks add pills that jump to a question.
- **Header settings `Concern links in the menu` and `Concern tag prefix`**: the skin type pills in the menu come from product tags such as `skin:Dry`, or from a menu you choose.

### Added

- **Free delivery tally in the cart drawer and the cart page.** A line such as "Add $36 more for free standard delivery on United States orders", with a progress rule where the frieze rolls towards a small square seal, which is pressed in once the order qualifies ("Your United States order gets free standard delivery"). Gift cards do not count towards the amount.
  Why: shoppers could not see how close they were to free delivery, and the cart said "Shipping calculated at checkout" while the announcement promised free delivery.
- **Two settings for it: `Theme settings > Cart > Free delivery from` and `Free delivery countries`.** The amount is in the store currency. The country list (for example `US`) hides the free delivery message for visitors from other countries.
- **One delivery line under the product price**, written from the same two settings, instead of "Shipping calculated at checkout". When no free delivery applies it says that the delivery cost for the address is shown at checkout.
  Why: the old line contradicted the free delivery message and repeated the Shipping and returns fold.
- **Sale stamp and struck price beside the product price**, in the same stamp style as the cards, visible to everyone (not only to screen readers).
- **`Theme settings > Brand > Store contact email`**, empty by default. When filled, the address shows on the contact page and as a ruled line with a wedge mark in the footer. When empty, no email line shows and the contact form stays.
  Why: the demo texts showed the theme maker's address as if it were the store's.
- **`Theme settings > Brand > Search engine description`**, used when a page has no description and the store has none.
- **Meta description on every template** (home, collections list, collection, product, blog, article, page, search, cart, policies, 404), taken from the page's own text first, then from the shop, then from the setting, then from a sentence in the locale files.
- **BreadcrumbList structured data** on product pages, next to the existing Product data.

### Changed

- **Product page on desktop:** the gallery stays in view while a longer label scrolls, so no empty strip opens beside it (it was up to 525px in Arabic).
- **Product page on tablet:** each picture is at most 70% of the screen tall and the next one peeks in, so the price and Add to cart come sooner.
- **Cards show one stamp:** Sold out, else Sale, else New. New means the product is tagged `new` or was created within `Show New badge for` days (now 30 by default). The Sale stamp now reads "Sale" instead of "Sale price".
- **Cart lines:** the line total shows once. The price for one item only appears when the quantity is more than one ("$34 each"). Photos are 112px wide in the drawer and on the cart page.
- **Collection and search lists with fewer than 12 products** no longer show the Filter button or the per page choice. Filter groups with fewer than two real choices are left out.
- **Phone tap targets** are at least 44px: footer links, policy links, card titles, header buttons, announcement buttons, carousel arrows, pills, concern chips and quantity buttons.
- **Announcement on one line at 390 pixels** in English and Arabic. The icon steps aside on phones. The theme's default delivery message now carries a currency sign.
- **Search placeholder** shortened so it fits the field on phones in both languages.
- **Cart and checkout texts** say "Taxes and any delivery cost are confirmed at checkout" so they never contradict the free delivery tally.
- Shade option names in Arabic ("الدرجة", "درجة اللون") are now recognised as colour options.

### Fixed

- Images meant to be decorative received the photo's alt text, because an empty alt fell back to the image's own alt. Decorative frames now get `alt=""`, and real photos keep a descriptive alt with the product, collection or article title as fallback.
- Gift card products show no Buy it now button and no delivery fold or delivery line.
- The contact form showed "Translation missing: en.nn.contact_form.name_placeholder" (and the same for email and message) inside the fields, in English and Arabic. The theme's check for absent texts looked for a lower case "translation missing" while Shopify writes it with a capital T. All 64 checks now match both, so an absent text is simply left out.
- Arabic product descriptions repeated "How to use" and "Key ingredients" in the product label although the formula band below already shows them. Arabic headings are now recognised too, so the label stays as short as in English.
- Arabic shade names (for example "فانيليا" or "لوزي") showed a letter instead of their colour swatch. Arabic colour and shade words are now known to the swatch list.
- On tablets the four "Complete your routine" products sit on one row instead of three and one.
- Arabic search suggestions never appeared: Shopify refuses the Arabic language on its suggestion service. The search sheet now asks the search page for the same results when that happens.
- Arabic popular searches showed as one long pill because the Arabic list uses the Arabic comma; both commas now separate searches.
- The shop name was a second h1 on the home page next to the hero title.
- Footer menu links (36px) and card colour swatches (26px) were under 44px on phones.

### How to update

1. In Shopify admin, open **Online Store > Themes**, and on your current Ninsunna choose **... > Duplicate**. This keeps a backup with your settings.
2. Choose **Add theme > Upload zip file** and upload `ninsunna-1.1.0.zip`. It arrives unpublished.
3. Copy your settings to the new theme: open **Customize** on both themes and repeat your choices, or copy `config/settings_data.json` and your JSON templates from the old theme's code editor.
4. In the new theme set **Theme settings > Cart > Free delivery from** and **Free delivery countries** to match **Settings > Shipping and delivery**, and fill **Theme settings > Brand > Store contact email** if you want an address shown.
5. If your store has About and FAQ pages, open each page in **Online Store > Pages** and choose the template `about` or `faq`. The contact page keeps the `contact` template.
6. Check the home page, a collection, a product with and without a sale price, the cart drawer, the cart page, search, the contact page and a policy page, in every language you sell in. Then publish.

---

## ‏1.1.2 (26 نوفمبر 2026)

إصدار تصحيحي بعد المراجعة الثانية لصاحب المتجر في 26 نوفمبر 2026. قيست كل صفحات المجموعات في متجر العرض بعرض 1440 و390 بكسل بالعربية والإنجليزية قبل التغيير وبعده. التصميم لم يتغيّر، ولم يُحذف أو يُعاد تسمية أي قسم أو كتلة أو إعداد.

### أُصلح

- **العناوين التي فيها "&" في الشريط الأخير.** في المجموعة التي لها عدة أشرطة منتجات كان عنوان الشريط الأخير يظهر "More in Cleanse &amp; Tone" بدل "More in Cleanse & Tone" (وكذلك "More in Serums &amp; Treatments")، وكانت منطقة التمرير وزرّا السابق والتالي تُقرأ بالطريقة نفسها. مرشّح الترجمة في Shopify يهرّب العنوان الذي يضعه في "المزيد من ..."، ثم كان الشريط يهرّبه مرة ثانية. صار العنوان يوضع بعد الترجمة فيُهرَّب مرة واحدة.
  السبب: رأت المراجعة "&amp;" حرفيًا في صفحتي مجموعتين.
- **وصف الصفحة والبيانات المنظّمة مع "&" أو علامات الاقتباس.** الجمل المترجمة والنص المنسّق فيها رموز (`&amp;` و`&quot;`)، وكان وصف الصفحة يهرّبها مرة ثانية؛ البحث عن "&" كان وصفه ينتهي بـ "&amp;". والنص نفسه في وصف البيانات المنظّمة للمجموعة والمقال كان يحتفظ بـ `&amp;` و`&quot;` حروفًا. مقطع جديد `nn-plain-text` يعيدها حروفًا قبل التهريب الوحيد.
  السبب: ظهر ذلك عند فحص كل موضع يطبع عنوان مجموعة أو منتج أو قسم كما طلبت المراجعة. فُحصت بقية المواضع وكانت تهرّب مرة واحدة فقط.

### طريقة التحديث

1. في لوحة Shopify افتح **المتجر الإلكتروني > القوالب**، واختر على قالب نينسونا الحالي **... > تكرار**. هكذا تبقى نسخة احتياطية بإعداداتك.
2. اختر **إضافة قالب > رفع ملف zip** وارفع `ninsunna-1.1.2.zip`. يصل القالب غير منشور.
3. انقل إعداداتك إلى القالب الجديد: افتح **تخصيص** في القالبين وكرّر اختياراتك، أو انسخ `config/settings_data.json` وقوالب JSON من محرّر الشيفرة في القالب القديم.
4. تحقّق من مجموعة في اسمها "&" ومن صفحة منتج بكل لغة تبيع بها، ثم انشر.

---

## ‏1.1.1 (26 نوفمبر 2026)

إصدار تصحيحي بعد مراجعة صاحب المتجر في 26 نوفمبر 2026. قيس كل بند على متجر العرض بعرض 1440 و390 بكسل بالعربية والإنجليزية قبل التغيير وبعده. التصميم لم يتغيّر، ولم يُحذف أو يُعاد تسمية أي قسم أو كتلة أو إعداد.

### أُضيف

- **أيقونة الموقع على الهاتف أيضًا.** صار إعداد `إعدادات القالب > عناصر العلامة التجارية > أيقونة الموقع` يعطي كذلك أيقونة بعرض 192 بكسل وأيقونة apple-touch-icon بعرض 180 بكسل (التي تظهر عند حفظ المتجر على الشاشة الرئيسية للهاتف)، مقصوصة مربعة.
  السبب: لم تجد المراجعة أيقونة في رأس الصفحة؛ كان الإعداد موجودًا لكن برابط واحد بعرض 32 بكسل فقط.
- **`إعدادات القالب > عناصر العلامة التجارية > صورة المشاركة الافتراضية`** (1200 × 630 بكسل). لكل صفحة الآن صورة مشاركة (`og:image` و`twitter:image`): صورة الصفحة نفسها (منتج أو مجموعة أو مقال)، وإلا هذه الصورة، وإلا شعار العلامة للمشاركة.
  السبب: صفحات الرئيسية ومن نحن والتواصل والأسئلة الشائعة والسياسات والمدوّنة لم تكن لها صورة، فظهرت روابطها بلا صورة على مواقع التواصل.
- **بيانات منظّمة للقوائم والمقالات.** صفحة المجموعة `CollectionPage` مع `ItemList` بمنتجات الصفحة، وصفحة المدوّنة `Blog` مع مقالاتها، والمقال `BlogPosting` بالعنوان والصورة والتواريخ والكاتب والناشر. بيانات Product وBreadcrumbList وOrganization وWebSite بقيت كما هي.
  السبب: لم تكن محركات البحث تقرأ صفحات المجموعات والمدوّنة على أنها قوائم.
- **مكتشف الدرجات: إعداد `منتج الدرجات` و`درجة المنتج` لكل عيّنة.** كل عيّنة تقود الآن إلى درجة واحدة من المنتج (افتراضيًا أول كريم أساس له درجات في المتجر): بطاقة بصورة تلك الدرجة وسطر "درجتك" وزر إلى تلك النسخة. درجة العيّنة اسمها كما في المنتج (مثل `Vanilla`) أو رقمها في القائمة (والرقم يعمل في المتاجر المترجمة أيضًا)، والعيّنات الفارغة تتوزّع عليها الدرجات بالترتيب. العيّنة التي لها مجموعة تبقى تعرض تلك المجموعة.
  السبب: دون مجموعات كان مكتشف الدرجات يعرض أول منتجات المتجر (كريمًا وسيرومًا) بدل درجات كريم الأساس.

### أُصلح

- المجموعة التي تشكّل منتجاتها شريطًا واحدًا كانت تُظهر عنوانها مرتين: عنوان الصفحة وعنوان الشريط فوق المنتجات، ومعه عدد المنتجات مرة ثانية. صار عنوان الشريط لقارئات الشاشة فقط وحُذف العدد المكرّر، وبقي زرّا السابق والتالي.
- أهداف لمس على الهاتف لا تظهر إلا بعد فتح شيء ما كانت أقل من 44 بكسل: رابطا سياسة الشحن والإرجاع في طيّة الشحن والإرجاع في صفحة المنتج (ارتفاع 17 بكسل)، واختيارات الدولة في منتقي الدولة في التذييل (40 بكسل). صار كلاهما 44 بكسل.

### متجر العرض (ليس جزءًا من الملف)

- قسم `خطوات الروتين` في الرئيسية ("أربع خطوات لبشرة هادئة"): كل خطوة مرتبطة بمنتجها (التنظيف: Cloud Milk Cleanser، العلاج: Bright C Serum، الترطيب: Hydra Dew Water Cream، الحماية: Daily Mineral Shield SPF 50). الخطوة التي لا منتج لها تأخذ منتجًا من المتجر حسب ترتيبها، لذا اختر منتجًا لكل خطوة في متجرك.
- مكتشف الدرجات: Second Skin Foundation، الفاتحة جدًا إلى Vanilla، والفاتحة والمتوسطة إلى Almond، والسمراء والداكنة إلى Caramel. أيقونة موقع وصورة مشاركة مصنوعتان من مظهر المتجر نفسه.

### طريقة التحديث

1. في لوحة Shopify افتح **المتجر الإلكتروني > القوالب**، واختر على قالب نينسونا الحالي **... > تكرار**. هكذا تبقى نسخة احتياطية بإعداداتك.
2. اختر **إضافة قالب > رفع ملف zip** وارفع `ninsunna-1.1.1.zip`. يصل القالب غير منشور.
3. انقل إعداداتك إلى القالب الجديد: افتح **تخصيص** في القالبين وكرّر اختياراتك، أو انسخ `config/settings_data.json` وقوالب JSON من محرّر الشيفرة في القالب القديم.
4. في القالب الجديد عيّن **إعدادات القالب > عناصر العلامة التجارية > أيقونة الموقع** (صورة مربعة لا تقل عن 180 بكسل) و**صورة المشاركة الافتراضية** (1200 × 630 بكسل). وفي قسم **مكتشف الدرجات** في الرئيسية اختر كريم الأساس في **منتج الدرجات**، وفي **خطوات الروتين** اختر منتجًا لكل خطوة.
5. تحقّق من الرئيسية ومجموعة ومنتج والمدوّنة ومقال بكل لغة تبيع بها، ثم انشر.

---

## ‏1.1.0 (25 نوفمبر 2026)

راجعنا أربعة متاجر لقوالب شقيقة فتكرّرت الملاحظات نفسها لأنها مبنية على أساس مشترك. في هذا الإصدار فُحصت كل ملاحظة في قالب نينسونا على عرض 1440 و820 و390 بكسل، بالعربية والإنجليزية، وأُصلح ما كان موجودًا منها فعلًا. هوية القالب (الكحل والمرمر، خطا Marcellus وKarla، شريط الختم في الرأس ودفتر التذييل) لم تتغيّر، ولم يُحذف أو يُعاد تسمية أي قسم أو كتلة أو إعداد.

### تغيّر: تخطيط الصفحات

كانت صفحات المتجر مرتّبة مثل متاجر ZeronKit الأخرى. صارت كل صفحة تتبع فكرة نينسونا الخاصة، الختم الأسطواني: عناصر تمتد في أشرطة ولفائف طويلة. كل شريط يُمرَّر بلوحة المفاتيح وله زرّا السابق والتالي، ولا يتحرك وحده، ويبدأ من اليمين بالعربية.

- **الترويسة:** شريط ثابت على حافة البداية يحمل اسم المتجر عموديًا داخل ختم داكن، ثم إفريز، ثم تسوّق وبحث والحساب والحقيبة بعناوين قصيرة، واللغات في أسفله. على الهاتف والجهاز اللوحي: سطر رفيع للاسم وكبسولة عائمة أسفل الشاشة فيها تسوّق وبحث والحقيبة.
- **القائمة:** شريط ينفتح من الأعلى: العناصر الرئيسية كألسنة، والقسم المختار شريط واحد من الطبعات المربعة، وتحته أزرار أنواع البشرة. لوحة من الكبسولة على الهاتف.
- **لوحة البحث:** عمودان: الحقل والاقتراحات وعمليات البحث الشائعة في جهة، والمنتجات شريطًا ينتهي بـ "عرض كل النتائج" في الجهة الأخرى.
- **المجموعة:** بلا لافتة كبيرة؛ سطر عنوان مختصر، وشريط ثابت أعلى النافذة فيه أنواع البشرة والترتيب والتصفية، والمنتجات مجمّعة في أشرطة حسب نوع المنتج.
- **نتائج البحث:** الحقل داخل شريط الإفريز والألسنة على حافته السفلى، والمنتجات أشرطة، والمقالات والصفحات قائمة مسطّرة.
- **المنتج:** كل الصور في شريط واحد من الإطارات المربعة في الأعلى، ثم الاسم والقصة في جهة وصندوق الشراء الثابت في الأخرى.
- **درج السلة:** بطاقة بعرض 400 بكسل تنفتح من زر الحقيبة، ولوحة من الكبسولة على الهاتف.
- **صفحة السلة:** عمود إيصال واحد في الوسط، وتحته شريط اقتراحات.
- **الرئيسية:** شريط صورة عريض والعنوان تحته، وصينية منتجات (منتج كبير وأربعة صغيرة)، والمنتج المميز كعيّنة حولها معلوماتها، والنشرة ختم دائري تدور حوله المزايا.
- **قائمة المجموعات:** شريط واحد من الطبعات الطويلة وتحته قائمة مسطّرة بكل المجموعات.
- **التواصل:** عمود واحد في الوسط، والمعلومات أزرار، والموضوع أزرار اختيار.
- **صفحة 404:** كل شيء في بطاقة مربعة واحدة، والمجموعات سطرًا تحتها.
- **صفحة كلمة المرور:** شريط ختم باسم المتجر في وسط النافذة، والرسالة فوقه، والنموذجان جنبًا إلى جنب تحته.

### أُضيف: قوالب صفحات

- **`page.about`:** نص الصفحة بجانب شريط عمودي من الصور المربعة.
- **`page.faq`:** كل عنوان h3 في نص الصفحة يصير بطاقة سؤال مربعة تنفتح بعرض الصف، مع أزرار مواضيع.
- **إعدادا الترويسة `روابط الاهتمامات في القائمة` و`بادئة وسم الاهتمام`.**

### أُضيف

- **مؤشر التوصيل المجاني في درج السلة وصفحة السلة:** سطر مثل "يتبقّى $36 للحصول على توصيل عادي مجاني إلى الولايات المتحدة" مع شريط يتقدّم فيه إفريز الختم نحو ختم مربع صغير يمتلئ عند بلوغ المبلغ. بطاقات الهدايا لا تُحتسب ضمن المبلغ.
  السبب: لم يكن المتسوق يعرف كم يتبقّى له، وكانت السلة تقول إن الشحن يُحسب عند الدفع بينما يَعِد الإعلان بتوصيل مجاني.
- **إعدادان لذلك:** `إعدادات القالب > السلة > التوصيل مجاني ابتداءً من` و`دول التوصيل المجاني` (مثل `US`).
- **سطر توصيل واحد تحت سعر المنتج** من الإعدادين نفسيهما، بدل عبارة "يُحسب الشحن عند الدفع".
- **ختم التخفيض والسعر المشطوب بجانب سعر المنتج** بالأسلوب نفسه المستخدم في البطاقات، ظاهرًا للجميع.
- **`إعدادات القالب > العلامة التجارية > بريد التواصل مع المتجر`**، فارغ افتراضيًا. عند تعبئته يظهر في صفحة التواصل وفي سطر بالتذييل، وعند تركه فارغًا لا يظهر أي بريد ويبقى نموذج التواصل.
- **وصف لمحركات البحث في كل القوالب**، ومعه إعداد `وصف محركات البحث` يُستخدم عند غياب أي وصف آخر.
- **بيانات BreadcrumbList المنظمة** في صفحات المنتجات.

### تغيّر

- **صفحة المنتج على الحاسوب:** يبقى معرض الصور ظاهرًا أثناء تمرير معلومات المنتج الأطول، فلا تظهر مساحة فارغة بجانبه.
- **صفحة المنتج على الجهاز اللوحي:** لا يتجاوز ارتفاع الصورة 70% من الشاشة، فيظهر السعر وزر الإضافة إلى السلة أسرع.
- **ختم واحد لكل بطاقة:** نفدت الكمية، ثم تخفيض، ثم جديد. "جديد" للمنتجات الموسومة بـ `new` أو التي أُنشئت خلال عدد الأيام المحدد (30 افتراضيًا).
- **أسطر السلة:** يظهر إجمالي السطر مرة واحدة، وسعر القطعة فقط عند تعدد الكمية. الصور بعرض 112 بكسل.
- **القوائم التي فيها أقل من 12 منتجًا** لا تعرض زر التصفية ولا خيار عدد المنتجات في الصفحة، وتُخفى مجموعات التصفية التي فيها أقل من خيارين.
- **أهداف اللمس على الهاتف** لا تقل عن 44 بكسل.
- **شريط الإعلانات في سطر واحد** على عرض 390 بكسل بالعربية والإنجليزية، مع رمز العملة في رسالة التوصيل.
- **نص البحث التوضيحي** صار أقصر ليتّسع له الحقل على الهاتف.
- تُعرَف أسماء خيار الدرجة بالعربية ("الدرجة" و"درجة اللون") كخيارات لون.

### أُصلح

- الصور الزخرفية كانت تأخذ النص البديل للصورة. صارت تأخذ `alt=""`، وتحتفظ الصور الحقيقية بنص بديل وصفي مع اسم المنتج أو المجموعة أو المقالة احتياطيًا.
- لا يظهر زر "اشترِ الآن" ولا سطر التوصيل في صفحات بطاقات الهدايا.
- كانت حقول نموذج التواصل تعرض عبارة "Translation missing" بدل النص التوضيحي، وصار النص الغائب يُترك فارغًا.
- كانت أوصاف المنتجات بالعربية تكرر "طريقة الاستخدام" و"المكونات الرئيسية" رغم ظهورهما في شريط التركيبة، وصارت العناوين العربية معروفة أيضًا.
- أسماء الدرجات بالعربية (مثل "فانيليا" و"لوزي") صارت تظهر بلونها بدل حرف واحد.
- منتجات "أكمل روتينك" الأربعة في صف واحد على الجهاز اللوحي.
- لم تكن اقتراحات البحث تظهر بالعربية لأن خدمة الاقتراحات في Shopify لا تقبل اللغة العربية، وصارت النتائج تُجلب من صفحة البحث عندئذٍ.
- كانت عمليات البحث الشائعة بالعربية تظهر زرًا واحدًا طويلًا بسبب الفاصلة العربية، وصارت الفاصلتان تفصلان بينها.
- كان اسم المتجر عنوانًا رئيسيًا ثانيًا في الصفحة الرئيسية.
- روابط قوائم التذييل وأزرار ألوان البطاقات صارت لا تقل عن 44 بكسل على الهاتف.

### طريقة التحديث

1. من لوحة Shopify افتح **المتجر الإلكتروني > القوالب**، واختر **... > نسخ** على قالب نينسونا الحالي للاحتفاظ بنسخة احتياطية.
2. اختر **إضافة قالب > رفع ملف zip** وارفع `ninsunna-1.1.0.zip`، ويصل غير منشور.
3. انقل إعداداتك إلى القالب الجديد من **تخصيص**، أو انسخ `config/settings_data.json` وقوالب JSON من محرر الشيفرة في القالب القديم.
4. اضبط **التوصيل مجاني ابتداءً من** و**دول التوصيل المجاني** لتطابق **الإعدادات > الشحن والتوصيل**، واملأ **بريد التواصل مع المتجر** إن أردت إظهار بريد.
5. إن كان في متجرك صفحتا "من نحن" و"الأسئلة الشائعة"، افتح كل صفحة من **المتجر الإلكتروني > الصفحات** واختر القالب `about` أو `faq`.
6. راجع الصفحة الرئيسية ومجموعة ومنتجًا بسعر مخفّض وآخر بدونه ودرج السلة وصفحة السلة والبحث وصفحة التواصل وصفحة سياسة، بكل لغة تبيع بها، ثم انشر القالب.
