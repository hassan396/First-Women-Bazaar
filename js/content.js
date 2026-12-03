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

  // Photos that are NOT real photos yet (AI pictures / artist's impressions).
  // They get a small "Artist's impression" label so customers aren't misled.
  // Remove a name from this list when you replace it with a real photo.
  impressions: ["hero", "hall"],

  // Free stock photos (from Unsplash, see images/CREDITS.md), not taken at the bazaar.
  // They get a small "Sample photo" label. Remove a name when you use your own photo.
  samples: ["shawls", "suits", "jewellery", "bags", "kids", "home", "food", "play"],


  /* ---------- 4. All other text on the page ---------- */
  text: {

    // Menu
    navWhy:    { en: "Why ladies only", ur: "صرف خواتین کیوں" },
    navFind:   { en: "What you'll find", ur: "کیا ملے گا" },
    navFood:   { en: "Food court",       ur: "فوڈ کورٹ" },
    navKids:   { en: "Kids' play area",  ur: "بچوں کے کھیلنے کی جگہ" },
    navVisit:  { en: "Visit us",         ur: "ہم سے ملیں" },
    navSell:   { en: "Sell with us",     ur: "ہمارے ساتھ فروخت کریں" },
    menu:      { en: "Menu",  ur: "مینیو" },
    close:     { en: "Close", ur: "بند کریں" },
    skip:      { en: "Skip to main content", ur: "مرکزی مواد پر جائیں" },

    // Hero (top of page)
    heroEyebrow: { en: "Ladies only · Nishat Colony, Lahore", ur: "صرف خواتین · نشاط کالونی، لاہور" },
    tagline:     { en: "Ladies only", ur: "صرف خواتین کے لیے" },
    heroLine:    { en: "A bazaar of our own: shopping, chaat and a play area for the children, with no men inside.",
                   ur: "ہمارا اپنا بازار: خریداری، چاٹ اور بچوں کے کھیلنے کی جگہ، اندر کوئی مرد نہیں۔" }, // CHECK URDU
    openingLabel:{ en: "Soft opening", ur: "سافٹ اوپننگ" },
    openingDate: { en: "Saturday 19 December 2026", ur: "ہفتہ، 19 دسمبر 2026" },
    saleLabel:   { en: "Christmas & Quaid Day Sale", ur: "کرسمس اور یومِ قائد سیل" },
    saleDate:    { en: "25 December – 10 January", ur: "25 دسمبر تا 10 جنوری" },
    hoursShort:  { en: "Open every day, 11am – 9pm", ur: "روزانہ صبح 11 بجے سے رات 9 بجے تک" },
    btnWhatsapp: { en: "Message us on WhatsApp", ur: "واٹس ایپ پر پیغام بھیجیں" },
    btnDirections:{ en: "Get directions", ur: "راستہ دیکھیں" },

    // Countdown
    countOpening:   { en: "Doors open in",   ur: "افتتاح میں باقی" },
    countSaleStart: { en: "Sale starts in",  ur: "سیل شروع ہونے میں" },
    countSaleEnd:   { en: "Sale ends in",    ur: "سیل ختم ہونے میں" },
    days:  { en: "days",  ur: "دن" },
    hours: { en: "hours", ur: "گھنٹے" },
    mins:  { en: "mins",  ur: "منٹ" },
    secs:  { en: "secs",  ur: "سیکنڈ" },

    // Moving band of words
    marquee: {
      en: ["Shawls", "Stoles", "Bangles", "Clutches", "Unstitched suits", "Chaat", "Gol gappay", "Chai", "Toys", "Home decor"],
      ur: ["شالیں", "اسٹولز", "چوڑیاں", "کلچ", "ان سلے سوٹ", "چاٹ", "گول گپے", "چائے", "کھلونے", "گھر کی سجاوٹ"]
    },

    // Why ladies only
    whyEyebrow: { en: "Why ladies only", ur: "صرف خواتین کیوں؟" },
    whyTitle:   { en: "Shop freely, at your own pace", ur: "بلا جھجک، اپنی مرضی سے خریداری" }, // CHECK URDU
    whyItems: [
      { title: { en: "Women staff only", ur: "صرف خواتین عملہ" },
        body:  { en: "Every counter is run by women.", ur: "ہر کاؤنٹر پر خواتین۔" } },
      { title: { en: "A trial room", ur: "ٹرائل روم" },
        body:  { en: "Try things on before you buy.", ur: "خریدنے سے پہلے پہن کر دیکھیں۔" } },
      { title: { en: "No men inside", ur: "اندر کوئی مرد نہیں" },
        body:  { en: "Men wait in the waiting area at the gate.", ur: "مرد حضرات گیٹ پر انتظار گاہ میں بیٹھیں۔" } }, // CHECK URDU
      { title: { en: "A safe play area", ur: "بچوں کے لیے محفوظ جگہ" },
        body:  { en: "Children play nearby while you shop.", ur: "آپ خریداری کریں، بچے قریب ہی کھیلیں۔" } }
    ],

    // What you'll find
    findEyebrow: { en: "What you'll find", ur: "کیا ملے گا" },
    findTitle:   { en: "Everything for the winter season", ur: "سردیوں کی ہر ضرورت" }, // CHECK URDU
    findHint:    { en: "Swipe to see more", ur: "مزید دیکھنے کے لیے سوائپ کریں" },
    panels: [
      { photo: "shawls",    label: { en: "Shawls, stoles & sweaters", ur: "شالیں، اسٹولز اور سویٹر" }, shot: "Shawls folded in a stack, daylight" },
      { photo: "suits",     label: { en: "Unstitched winter suits",   ur: "سردیوں کے ان سلے سوٹ" },   shot: "Suit fabric laid out flat" },
      { photo: "jewellery", label: { en: "Jewellery & bangles",       ur: "زیورات اور چوڑیاں" },      shot: "Bangles on a stand, close up" },
      { photo: "bags",      label: { en: "Bags & clutches",           ur: "بیگ اور کلچ" },            shot: "Clutches lined up on a shelf" },
      { photo: "kids",      label: { en: "Kids' winter wear",         ur: "بچوں کے سردیوں کے کپڑے" }, shot: "Small sweaters on hangers" },
      { photo: "home",      label: { en: "Gifts & home decor",        ur: "تحائف اور گھر کی سجاوٹ" }, shot: "A table of decor pieces" }
    ],
    findAllTitle: { en: "The full list", ur: "مکمل فہرست" },
    findAll: [
      { en: "Winter shawls, stoles & sweaters", ur: "سردیوں کی شالیں، اسٹولز اور سویٹر" },
      { en: "Unstitched winter suits",          ur: "سردیوں کے ان سلے سوٹ" },
      { en: "Artificial jewellery & bangles",   ur: "مصنوعی زیورات اور چوڑیاں" },
      { en: "Bags & clutches",                  ur: "بیگ اور کلچ" },
      { en: "Cosmetics & hair accessories",     ur: "کاسمیٹکس اور بالوں کی اشیاء" },
      { en: "Kids' winter wear",                ur: "بچوں کے سردیوں کے کپڑے" },
      { en: "Toys",                             ur: "کھلونے" },
      { en: "Gifts & home decor",               ur: "تحائف اور گھر کی سجاوٹ" },
      { en: "Kitchen & household items",        ur: "کچن اور گھریلو سامان" }
    ],

    // How the hall will look
    hallEyebrow: { en: "A first look", ur: "ایک جھلک" },
    hallTitle:   { en: "How the hall will look", ur: "ہال کیسا دکھائی دے گا" }, // CHECK URDU
    hallBody:    { en: "Stalls of shawls, suits, jewellery, bags and cosmetics under one roof at Saleemi Marriage Hall.",
                   ur: "سلیمی میرج ہال میں ایک ہی چھت تلے شالوں، سوٹوں، زیورات، بیگز اور کاسمیٹکس کے اسٹالز۔" }, // CHECK URDU
    impression:  { en: "Artist's impression. The real hall may look different.", ur: "یہ ایک خاکہ ہے، اصل ہال مختلف ہو سکتا ہے۔" }, // CHECK URDU
    impressionTag: { en: "Artist's impression", ur: "خاکہ" }, // CHECK URDU
    sampleTag:     { en: "Sample photo", ur: "نمونے کی تصویر" }, // CHECK URDU

    // Food court
    foodEyebrow: { en: "First floor", ur: "پہلی منزل" },
    foodTitle:   { en: "The food court", ur: "فوڈ کورٹ" },
    foodBody:    { en: "Chaat, dahi bhallay, gol gappay and hot chai, all run by women.",
                   ur: "چاٹ، دہی بھلے، گول گپے اور گرم چائے، سب خواتین کے ہاتھوں۔" }, // CHECK URDU
    foodMenu:    { en: ["Chaat", "Dahi bhallay", "Gol gappay", "Chai"], ur: ["چاٹ", "دہی بھلے", "گول گپے", "چائے"] },

    // Kids
    kidsEyebrow: { en: "For the children", ur: "بچوں کے لیے" },
    kidsTitle:   { en: "Kids' play area", ur: "بچوں کے کھیلنے کی جگہ" },
    kidsBody:    { en: "A jumping castle during the winter holidays, looked after by a woman attendant. Boys under {{age}} may come in with their mothers.",
                   ur: "سردیوں کی چھٹیوں میں جمپنگ کاسل، جس کی نگرانی ایک خاتون کرتی ہیں۔ {{age}} سال سے کم عمر لڑکے اپنی والدہ کے ساتھ آ سکتے ہیں۔" }, // CHECK URDU

    // Offers
    offersEyebrow: { en: "Christmas & Quaid Day Sale", ur: "کرسمس اور یومِ قائد سیل" },
    offersTitle:   { en: "Current offers", ur: "موجودہ آفرز" },

    // House rules
    rulesEyebrow: { en: "House rules", ur: "بازار کے اصول" },
    rulesTitle:   { en: "A few simple rules", ur: "چند آسان اصول" },
    rules: [
      { en: "Ladies only.", ur: "صرف خواتین۔" },
      { en: "Boys under {{age}} may come with their mothers.", ur: "{{age}} سال سے کم عمر لڑکے والدہ کے ساتھ آ سکتے ہیں۔" },
      { en: "Men wait in the waiting area at the gate.", ur: "مرد حضرات گیٹ پر انتظار گاہ میں انتظار کریں۔" }, // CHECK URDU
      { en: "Please don't take photos of other customers.", ur: "براہِ کرم دوسری خواتین کی تصویر نہ لیں۔" } // CHECK URDU
    ],

    // Visit us
    visitEyebrow: { en: "Visit us", ur: "ہم سے ملیں" },
    visitTitle:   { en: "Nishat Colony, Lahore", ur: "نشاط کالونی، لاہور" },
    openLabel:    { en: "Open", ur: "اوقات" },
    openValue:    { en: "Every day, 11am – 9pm", ur: "روزانہ صبح 11 سے رات 9 بجے تک" },
    rickshawLabel:{ en: "By rickshaw", ur: "رکشے سے" },
    rickshawValue:{ en: "Ask for Saleemi Marriage Hall, Akhri Stop, Nishat Colony", ur: "نشاط کالونی، آخری اسٹاپ، سلیمی میرج ہال کا کہیں" }, // CHECK URDU
    bikeLabel:    { en: "By bike", ur: "بائیک سے" },
    bikeValue:    { en: "", ur: "" },   // e.g. where to park. Empty = this line is hidden
    btnMaps:      { en: "Open in Google Maps", ur: "گوگل میپس میں کھولیں" },
    mapLabel:     { en: "Google Map", ur: "گوگل میپ" },

    // Sell with us
    sellEyebrow: { en: "Coming soon", ur: "جلد آ رہا ہے" },
    sellTitle:   { en: "Sell with us", ur: "ہمارے ساتھ فروخت کریں" },
    sellBody:    { en: "Run a business from home? We're planning stalls for women sellers. Message us on WhatsApp to register your interest.",
                   ur: "گھر سے کاروبار کرتی ہیں؟ ہم خواتین کے لیے اسٹالز کا انتظام کر رہے ہیں۔ دلچسپی ہو تو واٹس ایپ پر پیغام بھیجیں۔" }, // CHECK URDU
    btnSell:     { en: "Register interest on WhatsApp", ur: "واٹس ایپ پر رابطہ کریں" },

    // Footer
    whatsappLabel: { en: "WhatsApp", ur: "واٹس ایپ" },
    phoneLabel:    { en: "Phone", ur: "فون" },
    hoursLabel:    { en: "Hours", ur: "اوقات" },
    notBank: { en: "{{name}} is an independent business and is not part of First Women Bank Ltd.",
               ur: "فرسٹ ویمن بازار ایک آزاد کاروبار ہے اور فرسٹ ویمن بینک لمیٹڈ کا حصہ نہیں ہے۔" }, // CHECK URDU
    rights:  { en: "© 2026 {{name}}", ur: "© 2026 فرسٹ ویمن بازار" },

    // Photo placeholders (shown until you add your photos)
    photoHero: { en: "The hall", ur: "ہال" },
    photoHall: { en: "How the hall will look, with stalls and shoppers", ur: "اسٹالز اور خریداروں کے ساتھ ہال کا خاکہ" },
    photoFood: { en: "Food court", ur: "فوڈ کورٹ" },
    photoPlay: { en: "Kids' play area", ur: "بچوں کے کھیلنے کی جگہ" }
  }
};
