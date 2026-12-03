# First Women Bazaar: website

A simple one-page website for First Women Bazaar, a ladies-only bazaar in Nishat Colony, Lahore.
It is plain HTML, CSS and JavaScript: no database, no logins, no payments, nothing to install.

> First Women Bazaar is an independent business and is not part of First Women Bank Ltd.

---

## What's in this folder

| File / folder        | What it is |
|----------------------|------------|
| `index.html`         | The page itself. You rarely need to touch it. |
| `js/content.js`      | **ALL the words, phone numbers, links, offers and photo names.** This is the file you edit. |
| `css/style.css`      | How it looks (colours, fonts, spacing). |
| `js/main.js`         | Makes things work: language button, countdown, menu, animations. Don't edit. |
| `images/`            | Your photos go here. `og-image.jpg` is the picture WhatsApp/Facebook show when someone shares your link. |
| `favicon.svg`        | The little icon in the browser tab. |
| `sitemap.xml`, `robots.txt` | Help Google find the site. |

---

## 1. See the website on your computer

1. Open the folder `D:\fwb` in File Explorer.
2. Double-click `index.html`. It opens in your browser (Chrome or Edge).
3. After you change something, save the file and press **F5** in the browser to refresh.

To see it as it looks on a phone: in Chrome or Edge press **F12**, then **Ctrl + Shift + M**, and pick a phone at the top.

To see the Urdu version directly, add `?lang=ur` to the end of the address.

---

## 2. Change the text

1. Right-click `js/content.js` → **Open with** → **Notepad** (or the free app *Visual Studio Code*, which is easier to read).
2. Find the sentence you want to change. English is next to `en:` and Urdu next to `ur:`.
3. Change only the words **between the quote marks**. Keep the quote marks `"` and commas `,` exactly as they are.
4. Save (**Ctrl + S**) and refresh the browser.

If the page goes blank after an edit, you probably deleted a quote mark or a comma. Undo (**Ctrl + Z**) and try again.

**Fill these in first** (search the file for `[`):
- `whatsapp`: your number like `923001234567` (92, then the number without the first 0).
- `phone`, `facebook`, `instagram`, `mapsLink`, `mapEmbed`
- `address`, the rickshaw landmark, and where to park a bike (an empty line or one still in [BRACKETS] is hidden on the website).

Lines marked `// CHECK URDU` should be read by a native Urdu speaker before you go live.

**Changing the name:** change `name` in `content.js`, and also the 4 lines marked `NAME` at the top of `index.html` (Google and WhatsApp read those).

**Changing colours:** in `content.js`, change `theme: "maroon"` to `"magenta"`, `"emerald"` or `"plum"`.

---

## 3. Add your photos

**What to photograph** (good daylight, phone held steady, **never customers' faces**):

| Photo name in content.js | What to take |
|---|---|
| `hero` | The entrance, or shawls stacked neatly on a table (tall/portrait photo) |
| `shawls` | Shawls folded in a stack |
| `suits` | Unstitched suit fabric laid out flat |
| `jewellery` | Bangles on a stand, close up |
| `bags` | Clutches lined up on a shelf |
| `kids` | Small sweaters on hangers |
| `home` | A table of decor pieces |
| `food` | A food counter, or chai being poured (hands are fine, no faces) |
| `play` | The jumping castle, **empty** |

**Using AI pictures until you have real photos**

You can make stall pictures with a free AI image tool (ChatGPT, Google Gemini or Meta AI) and use them the same way as photos. Two rules:
1. Add the photo's name to the `impressions` list in `content.js`, e.g. `impressions: ["hero", "hall", "shawls"],`. The site then shows a small **"Artist's impression"** label on it, so customers aren't misled.
2. When you replace it with a real photo, remove the name from that list.

Example prompt (change the item for each stall):
> Close-up photo of a neat stall table in a Pakistani ladies' bazaar, folded winter shawls and stoles stacked in warm colours (magenta, mustard, cream, maroon) on a red tablecloth, soft warm indoor light, marriage hall setting, no people, no faces, no text, portrait 4:5

**Make the photo small and fast** (important on mobile data):
1. Go to **https://squoosh.app** in your browser.
2. Drag your photo in.
3. On the right: **Resize** → width **1200**. Format: **WebP**, quality about **75**.
4. Click the download button. Aim for under 200 KB per photo.
5. Rename it simply, e.g. `food.webp`, and put it in the `images` folder.

**Tell the website about it:** in `content.js`, under `photos`, type the file name:
```js
food: "food.webp",
```
Refresh: the labelled box is replaced by your photo.

---

## 4. Update offers

In `content.js`, find `offers: [` and add one line per offer:
```js
offers: [
  { en: "Shawl corner: 20% off all stoles", ur: "شال کارنر: تمام اسٹولز پر 20 فیصد رعایت" },
  { en: "Bangle stall: buy 2 sets, get 1 free", ur: "چوڑیوں کا اسٹال: 2 سیٹ لیں، 1 مفت" },
],
```
When the list is empty `[ ]`, the Offers section hides itself.

---

## 5. Publish again after a change

Once the site is connected to Netlify (see below), **every change you save to GitHub goes live by itself within about a minute.**

Two easy ways to save changes to GitHub:

**A. On the GitHub website (simplest for small text changes)**
1. Go to your repository on github.com and click `js` → `content.js`.
2. Click the **pencil icon** (Edit).
3. Make your change, then click **Commit changes** → **Commit changes**.

**B. With GitHub Desktop (best for adding photos)**
1. Install **GitHub Desktop** from https://desktop.github.com and sign in.
2. **File → Add local repository** → choose `D:\fwb`.
3. After editing files or adding photos, write a short note bottom-left (e.g. "added food photo"), click **Commit to main**, then **Push origin** at the top.

---

## 6. Put it online for free (Netlify)

1. Go to **https://app.netlify.com** and click **Sign up** → **Sign up with GitHub**.
2. Click **Add new site** (or **Add new project**) → **Import an existing project**.
3. Click **GitHub**, allow access, and pick the **first-women-bazaar** repository.
4. Leave **Build command** empty and **Publish directory** as `.` (or empty). Click **Deploy**.
5. After a minute you get an address like `random-name-123.netlify.app`.
6. Click **Site configuration → Change site name** and type `first-women-bazaar` (if it's free). Your address becomes `https://first-women-bazaar.netlify.app`.

The site's own address is now **https://firstwomenbazaar.com**. It is written in `index.html` (search for "firstwomenbazaar"), `sitemap.xml` and `robots.txt`. Change all of them if the domain ever changes.

*(Cloudflare Pages works the same way: https://pages.cloudflare.com → Create → Connect to Git.)*

---

## 7. Your own domain later (.pk or .com)

- **.pk / .com.pk**: registered through **PKNIC** (https://pknic.net.pk) or a Pakistani reseller.
- **.com**: Namecheap (https://namecheap.com), Cloudflare Registrar (https://www.cloudflare.com/products/registrar/), or Porkbun.
- **Prices change**, so check the current price on those sites before you buy, and check the **renewal** price, not just the first year.

To connect it: in Netlify go to **Domain management → Add a domain**, type your domain, and Netlify shows the exact settings (DNS records) to copy into the place you bought it. HTTPS (the padlock) is turned on for free automatically.

Then update the address in `index.html`, `sitemap.xml` and `robots.txt` as in step 6 (already done for firstwomenbazaar.com).

**Free email (Zoho Mail).** Sign up for Zoho Mail's *Forever Free* plan with your domain. Add the TXT, MX, SPF and DKIM records Zoho shows you at the place you bought the domain, next to the Netlify records. When the mailbox works, put the address in `content.js` → `email: "info@firstwomenbazaar.com",` and it appears in the footer.

---

## 8. After you go live

- Paste your link into a WhatsApp chat to yourself to check the preview picture appears.
- Create a free **Google Business Profile** (https://business.google.com) for the bazaar and add the website link. This matters more than anything else for showing up on Google Maps.
- Don't add reviews, prices or claims you can't back up.
