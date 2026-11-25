# Ninsunna changelog

Changes to the Ninsunna Shopify theme by ZeronKit. English first, Arabic below.

## 1.1.0 (25 November 2026)

Four store reviews of sister themes found the same weak spots again and again, because the themes share a base. This release checks each of those points in Ninsunna at 1440, 820 and 390 pixels, in English and Arabic, and fixes the ones that were really there. The Seal Roll look (kohl and alabaster, Marcellus and Karla, the seal rail header and the ledger footer) is unchanged. No section, block or setting was removed or renamed.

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

### How to update

1. In Shopify admin, open **Online Store > Themes**, and on your current Ninsunna choose **... > Duplicate**. This keeps a backup with your settings.
2. Choose **Add theme > Upload zip file** and upload `ninsunna-1.1.0.zip`. It arrives unpublished.
3. Copy your settings to the new theme: open **Customize** on both themes and repeat your choices, or copy `config/settings_data.json` and your JSON templates from the old theme's code editor.
4. In the new theme set **Theme settings > Cart > Free delivery from** and **Free delivery countries** to match **Settings > Shipping and delivery**, and fill **Theme settings > Brand > Store contact email** if you want an address shown.
5. Check the home page, a collection, a product with and without a sale price, the cart drawer, the cart page, search, the contact page and a policy page, in every language you sell in. Then publish.

---

## ‏1.1.0 (25 نوفمبر 2026)

راجعنا أربعة متاجر لقوالب شقيقة فتكرّرت الملاحظات نفسها لأنها مبنية على أساس مشترك. في هذا الإصدار فُحصت كل ملاحظة في قالب نينسونا على عرض 1440 و820 و390 بكسل، بالعربية والإنجليزية، وأُصلح ما كان موجودًا منها فعلًا. هوية القالب (الكحل والمرمر، خطا Marcellus وKarla، شريط الختم في الرأس ودفتر التذييل) لم تتغيّر، ولم يُحذف أو يُعاد تسمية أي قسم أو كتلة أو إعداد.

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

### طريقة التحديث

1. من لوحة Shopify افتح **المتجر الإلكتروني > القوالب**، واختر **... > نسخ** على قالب نينسونا الحالي للاحتفاظ بنسخة احتياطية.
2. اختر **إضافة قالب > رفع ملف zip** وارفع `ninsunna-1.1.0.zip`، ويصل غير منشور.
3. انقل إعداداتك إلى القالب الجديد من **تخصيص**، أو انسخ `config/settings_data.json` وقوالب JSON من محرر الشيفرة في القالب القديم.
4. اضبط **التوصيل مجاني ابتداءً من** و**دول التوصيل المجاني** لتطابق **الإعدادات > الشحن والتوصيل**، واملأ **بريد التواصل مع المتجر** إن أردت إظهار بريد.
5. راجع الصفحة الرئيسية ومجموعة ومنتجًا بسعر مخفّض وآخر بدونه ودرج السلة وصفحة السلة والبحث وصفحة التواصل وصفحة سياسة، بكل لغة تبيع بها، ثم انشر القالب.
