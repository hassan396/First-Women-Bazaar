/* =====================================================================
   CONTENT.JS: ALL the words on your website live in this one file.

   How to edit:
   - Change only the text between the quote marks "like this".
   - Every line has English (en) and Urdu (ur) side by side.
   - Keep the commas and quote marks exactly as they are.
   - {{name}} is replaced with your bazaar's name automatically.
   - {{age}} is replaced with the boys' age limit (boysAge below).
   - Lines marked  // CHECK URDU  should be read by a native speaker.
   - Save the file, then refresh the page in your browser to see it.
   ===================================================================== */

window.SITE = {

  /* ---------- 1. Basic details (fill the [BRACKETS]) ---------- */

  // The name of the bazaar. Change it HERE and it changes everywhere on the page.
  // (Also change it in the 4 lines marked "NAME" at the top of index.html,
  //  because WhatsApp and Google read those before the page loads.)
  name: { en: "First Women Bazaar", ur: "فرسٹ ویمن بازار" },

  // Colour scheme: "maroon" (closest to the reel), "magenta", "emerald" or "plum"
  theme: "magenta",

  // WhatsApp number: country code 92, then the number, no + no spaces no dashes.
  // Example: "923001234567"
  whatsapp: "92XXXXXXXXXX",

  // Phone number as you want people to see it. Example: "0300 1234567"
  phone: "[PHONE]",

  // Email shown in the footer. Leave "" until the Zoho mailbox works.
  email: "info@firstwomenbazaar.com",

  // Full web addresses. Leave "" (empty) to hide that link.
  facebook: "",
  instagram: "",

  // Google Maps "Share" link (open your place in Google Maps > Share > Copy link)
  mapsLink: "https://www.google.com/maps/search/?api=1&query=31.4932015,74.3977028",

  // Google Maps "Embed a map" address. In Google Maps: Share > Embed a map >
  // Copy HTML. Paste ONLY the part inside src="..." here. Leave "" to show a box instead.
  mapEmbed: "https://maps.google.com/maps?q=31.4932015,74.3977028&z=17&output=embed",

  address: {
    en: "Saleemi Marriage Hall, Akhri Stop, Nishat Colony, Cantt, Lahore",
    ur: "سلیمی میرج ہال، آخری اسٹاپ، نشاط کالونی، کینٹ، لاہور" // CHECK URDU
  },

  // Boys under this age may come in with their mothers.
  boysAge: 10,

  // Dates (Pakistan time, +05:00). Used for the countdown at the top.
  dates: {
    opening:   "2026-12-19T11:00:00+05:00",
    saleStart: "2026-12-25T11:00:00+05:00",
    saleEnd:   "2027-01-10T21:00:00+05:00"
  },

  // The message that is already typed when someone taps a WhatsApp button.
  whatsappMessage: {
    en: "Hello! I saw your website. I'd like to know more about First Women Bazaar.",
    ur: "السلام علیکم! میں نے آپ کی ویب سائٹ دیکھی۔ فرسٹ ویمن بازار کے بارے میں مزید جاننا چاہتی ہوں۔" // CHECK URDU
  },
  sellMessage: {
    en: "Hello! I run a home business and I'm interested in selling at First Women Bazaar.",
    ur: "السلام علیکم! میرا گھریلو کاروبار ہے اور میں فرسٹ ویمن بازار میں اسٹال لگانا چاہتی ہوں۔" // CHECK URDU
  },


  /* ---------- 2. Current offers ----------
     Add one line per offer, like this:
       { en: "Shawl corner: 20% off all stoles", ur: "شال کارنر: تمام اسٹولز پر 20 فیصد رعایت" },
     If the list is empty [ ], the whole Offers section hides itself. */
  offers: [
  ],


  /* ---------- 3. Photos ----------
     1. Put your photo in the "images" folder (WebP, about 1200px wide; see README).
     2. Type its file name between the quotes, e.g. hero: "hero.webp"
     Empty "" shows a patterned box until you add a photo. */
  photos: {
    hero:      "hall-top.webp",
    hall:      "hall.webp",
    shawls:    "shawls.webp",
    suits:     "suits.webp",
    jewellery: "jewellery.webp",
    bags:      "bags.webp",
    kids:      "kids.webp",
    home:      "home.webp",
    food:      "food.webp",
    play:      "play.webp"
  },

  // Pictures that are NOT real photos of the bazaar (AI pictures).
  // They get a small "Artist's impression" note. Remove a name when you use a real photo.
  impressions: ["hero", "hall"],

  // true = the footer says product photos are for illustration (stock photos).
  // Change to false once all photos are your own.
  illustrativePhotos: true,


  /* ---------- 4. All other text on the page (kept short on purpose) ---------- */
  text: {

    // Menu
    navWhy:   { en: "Ladies only", ur: "صرف خواتین" },
    navHall:  { en: "The hall",    ur: "ہال" },
    navFind:  { en: "Stalls",      ur: "اسٹالز" },
    navFood:  { en: "Food court",  ur: "فوڈ کورٹ" },
    navKids:  { en: "Play area",   ur: "کھیل کی جگہ" },
    navVisit: { en: "Visit",       ur: "پتہ" },
    navSell:  { en: "Sell with us", ur: "اسٹال لگائیں" },
    menu:     { en: "Menu",  ur: "مینیو" },
    close:    { en: "Close", ur: "بند کریں" },
    skip:     { en: "Skip to main content", ur: "مرکزی مواد پر جائیں" },

    // Top of page
    heroEyebrow: { en: "Ladies only · Nishat Colony", ur: "صرف خواتین · نشاط کالونی" },
    heroDates:   { en: "Opens Sat 19 Dec · Sale 25 Dec – 10 Jan", ur: "افتتاح ہفتہ 19 دسمبر · سیل 25 دسمبر تا 10 جنوری" },
    btnWhatsapp: { en: "Message us on WhatsApp", ur: "واٹس ایپ پر پیغام بھیجیں" },
    btnDirections: { en: "Get directions", ur: "راستہ دیکھیں" },

    // Countdown
    countOpening:   { en: "Doors open in",  ur: "افتتاح میں باقی" },
    countSaleStart: { en: "Sale starts in", ur: "سیل شروع ہونے میں" },
    countSaleEnd:   { en: "Sale ends in",   ur: "سیل ختم ہونے میں" },
    days:  { en: "days",  ur: "دن" },
    hours: { en: "hrs",   ur: "گھنٹے" },
    mins:  { en: "min",   ur: "منٹ" },
    secs:  { en: "sec",   ur: "سیکنڈ" },

    // Moving band of words
    marquee: {
      en: ["Shawls", "Stoles", "Bangles", "Clutches", "Unstitched suits", "Chaat", "Gol gappay", "Chai"],
      ur: ["شالیں", "اسٹولز", "چوڑیاں", "کلچ", "ان سلے سوٹ", "چاٹ", "گول گپے", "چائے"]
    },

    // Ladies only
    whyEyebrow: { en: "Ladies only", ur: "صرف خواتین" },
    whyTitle:   { en: "Shop freely, at your own pace", ur: "بلا جھجک، اپنی مرضی سے خریداری" }, // CHECK URDU
    whyItems: [
      { en: "Women staff only",   ur: "صرف خواتین عملہ" },
      { en: "Private trial room", ur: "ٹرائل روم" },
      { en: "No men inside",      ur: "اندر کوئی مرد نہیں" },
      { en: "Safe play area",     ur: "بچوں کے لیے محفوظ جگہ" }
    ],

    // The hall
    hallEyebrow: { en: "Saleemi Marriage Hall", ur: "سلیمی میرج ہال" }, // CHECK URDU
    hallTitle:   { en: "A first look", ur: "ایک جھلک" },
    impression:  { en: "Artist's impression", ur: "خاکہ" }, // CHECK URDU

    // Stalls
    findEyebrow: { en: "The stalls", ur: "اسٹالز" },
    findTitle:   { en: "Dressed for winter", ur: "سردیوں کی تیاری" }, // CHECK URDU
    panels: [
      { photo: "shawls",    label: { en: "Shawls & stoles",  ur: "شالیں اور اسٹولز" } },
      { photo: "suits",     label: { en: "Winter suits",     ur: "سردیوں کے سوٹ" } },
      { photo: "jewellery", label: { en: "Bangles & jewellery", ur: "چوڑیاں اور زیورات" } },
      { photo: "bags",      label: { en: "Bags & clutches",  ur: "بیگ اور کلچ" } },
      { photo: "kids",      label: { en: "Kids' wear",       ur: "بچوں کے کپڑے" } },
      { photo: "home",      label: { en: "Gifts & decor",    ur: "تحائف اور سجاوٹ" } }
    ],
    findMore: { en: "Also cosmetics, toys and household items", ur: "کاسمیٹکس، کھلونے اور گھریلو سامان بھی" },

    // Food court
    foodEyebrow: { en: "First floor · Run by women", ur: "پہلی منزل · خواتین کے زیرِ انتظام" }, // CHECK URDU
    foodTitle:   { en: "Food court", ur: "فوڈ کورٹ" },
    foodMenu:    { en: ["Chaat", "Dahi bhallay", "Gol gappay", "Chai"], ur: ["چاٹ", "دہی بھلے", "گول گپے", "چائے"] },

    // Play area
    kidsEyebrow: { en: "For the children", ur: "بچوں کے لیے" },
    kidsTitle:   { en: "Play area", ur: "کھیل کی جگہ" },
    kidsBody:    { en: "A jumping castle, watched by a woman attendant.", ur: "جمپنگ کاسل، خاتون نگران کے ساتھ۔" }, // CHECK URDU

    // Offers (only shown when the offers list above has something in it)
    offersEyebrow: { en: "Christmas & Quaid Day Sale", ur: "کرسمس اور یومِ قائد سیل" },
    offersTitle:   { en: "Current offers", ur: "موجودہ آفرز" },

    // House rules
    rulesEyebrow: { en: "House rules", ur: "بازار کے اصول" },
    rules: [
      { en: "Ladies only", ur: "صرف خواتین" },
      { en: "Boys under {{age}} with their mothers", ur: "{{age}} سال سے کم عمر لڑکے والدہ کے ساتھ" },
      { en: "Men wait at the gate", ur: "مرد حضرات گیٹ پر انتظار کریں" }, // CHECK URDU
      { en: "No photos of other customers", ur: "دوسری خواتین کی تصویر نہ لیں" } // CHECK URDU
    ],

    // Visit
    visitEyebrow: { en: "Visit", ur: "پتہ" },
    visitTitle:   { en: "Every day, 11am – 9pm", ur: "روزانہ صبح 11 سے رات 9 بجے تک" },
    btnMaps:      { en: "Open in Google Maps", ur: "گوگل میپس میں کھولیں" },
    mapLabel:     { en: "Map", ur: "نقشہ" },

    // Sell with us
    sellEyebrow: { en: "Coming soon", ur: "جلد آ رہا ہے" },
    sellTitle:   { en: "Sell with us", ur: "ہمارے ساتھ اسٹال لگائیں" }, // CHECK URDU
    sellBody:    { en: "Stalls for women with home businesses.", ur: "گھریلو کاروبار کرنے والی خواتین کے لیے اسٹالز۔" }, // CHECK URDU
    btnSell:     { en: "Register on WhatsApp", ur: "واٹس ایپ پر رجسٹر کریں" },

    // Footer
    whatsappLabel: { en: "WhatsApp", ur: "واٹس ایپ" },
    phoneLabel:    { en: "Phone", ur: "فون" },
    emailLabel:    { en: "Email", ur: "ای میل" },
    hoursLabel:    { en: "Hours", ur: "اوقات" },
    photosNote: { en: "Hall picture is an artist's impression; product photos are for illustration.",
                  ur: "ہال کی تصویر خاکہ ہے؛ مصنوعات کی تصاویر صرف وضاحت کے لیے ہیں۔" }, // CHECK URDU
    notBank: { en: "{{name}} is an independent business and is not part of First Women Bank Ltd.",
               ur: "فرسٹ ویمن بازار ایک آزاد کاروبار ہے اور فرسٹ ویمن بینک لمیٹڈ کا حصہ نہیں ہے۔" }, // CHECK URDU
    rights:  { en: "© 2026 {{name}}", ur: "© 2026 فرسٹ ویمن بازار" },

    // Shown only in frames that have no photo yet
    photoHero: { en: "The hall", ur: "ہال" },
    photoHall: { en: "The hall", ur: "ہال" },
    photoFood: { en: "Food court", ur: "فوڈ کورٹ" },
    photoPlay: { en: "Play area", ur: "کھیل کی جگہ" }
  }
};
