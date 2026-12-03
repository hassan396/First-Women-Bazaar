/* =====================================================================
   MAIN.JS: makes the page work (language switch, countdown, menu,
   animations). You don't need to edit this file; all words are in
   js/content.js.
   ===================================================================== */
(function () {
  "use strict";

  var S = window.SITE;
  var T = S.text;
  var root = document.documentElement;
  var lang = "en";
  try { lang = localStorage.getItem("fwb-lang") || "en"; } catch (e) {}
  var qs = /[?&]lang=(en|ur)/.exec(location.search);   // a link ending ?lang=ur opens in Urdu
  if (qs) lang = qs[1];
  if (lang !== "en" && lang !== "ur") lang = "en";

  root.setAttribute("data-theme", S.theme || "maroon");

  /* ---------- helpers ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function fill(str) {
    return String(str)
      .replace(/\{\{name\}\}/g, S.name[lang] || S.name.en)
      .replace(/\{\{age\}\}/g, S.boysAge);
  }
  function tr(obj) { return obj ? fill(obj[lang] != null ? obj[lang] : obj.en) : ""; }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function waLink(msg) {
    var num = String(S.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(tr(msg));
  }
  var CAMERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';

  /* Shows your photo if you've added one in content.js, otherwise a patterned box.
     Photos listed in "impressions" get a small "Artist's impression" label. */
  function photo(fig, key, alt, caption) {
    fig.innerHTML = "";
    fig.classList.remove("ph");
    fig.removeAttribute("aria-hidden");
    var file = S.photos && S.photos[key];
    if (file) {
      var tagText = (S.impressions || []).indexOf(key) > -1 ? tr(T.impressionTag)
                  : (S.samples || []).indexOf(key) > -1 ? tr(T.sampleTag) : "";
      var img = new Image();
      img.src = "images/" + file;
      img.alt = alt + (tagText ? " (" + tagText + ")" : "");
      img.loading = key === "hero" ? "eager" : "lazy";
      img.decoding = "async";
      fig.appendChild(img);
      if (tagText) fig.appendChild(el("span", "tag", tagText));
    } else {
      fig.classList.add("ph");
      fig.setAttribute("aria-hidden", "true");
      var mark = el("span", "ph-mark");
      mark.appendChild(el("i"));
      if (caption) mark.appendChild(el("span", null, caption));
      fig.appendChild(mark);
    }
  }

  /* ---------- put every piece of text on the page ---------- */
  function render() {
    root.lang = lang;
    root.dir = lang === "ur" ? "rtl" : "ltr";

    $$("[data-t]").forEach(function (n) { n.textContent = tr(T[n.getAttribute("data-t")]); });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    $(".menu-btn").setAttribute("aria-label", tr(T.menu));

    // Big name at the top: each word slides up. The last word is in italic gold (English only).
    var h1 = $(".hero-title");
    h1.innerHTML = "";
    h1.setAttribute("aria-label", tr(S.name));
    var words = tr(S.name).split(" ");
    var line = el("span", "line");
    words.forEach(function (w, i) {
      var span = el("span", "w", w);
      span.style.setProperty("--i", i);
      span.setAttribute("aria-hidden", "true");
      if (lang === "en" && words.length > 1 && i === words.length - 1) span.classList.add("italic");
      // break the name onto 2 lines before the last word, like the design
      if (words.length > 1 && i === words.length - 1) { h1.appendChild(line); line = el("span", "line"); }
      line.appendChild(span);
      line.appendChild(document.createTextNode(" "));
    });
    h1.appendChild(line);
    $$("[data-name-plain]").forEach(function (n) { n.textContent = tr(S.name); });

    // Buttons and links
    $$("[data-wa]").forEach(function (a) { a.href = waLink(S.whatsappMessage); });
    $$("[data-wa-sell]").forEach(function (a) { a.href = waLink(S.sellMessage); });
    var maps = S.mapsLink || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Nishat Colony, Lahore");
    $$("[data-maps]").forEach(function (a) { a.href = maps; });
    $("[data-address]").textContent = tr(S.address);

    // Photos
    $$("[data-photo]").forEach(function (f) {
      var label = tr(T[f.getAttribute("data-label")]);
      photo(f, f.getAttribute("data-photo"), label, label);
    });

    // Moving band (the list is repeated so it loops smoothly)
    var mq = $("[data-marquee]");
    mq.innerHTML = "";
    var words2 = T.marquee[lang] || T.marquee.en;
    words2.concat(words2).concat(words2).concat(words2).forEach(function (w) { mq.appendChild(el("span", null, w)); });

    // Why ladies only
    var why = $("[data-why]");
    why.innerHTML = "";
    T.whyItems.forEach(function (it, i) {
      var li = el("li");
      li.style.setProperty("--i", i);
      li.appendChild(el("span", "n", "0" + (i + 1)));
      var d = el("div");
      d.appendChild(el("span", "t", tr(it.title)));
      d.appendChild(el("span", "b", tr(it.body)));
      li.appendChild(d);
      why.appendChild(li);
    });

    // Product panels
    var panels = $("[data-panels]");
    panels.innerHTML = "";
    T.panels.forEach(function (p, i) {
      var fig = el("figure", "panel");
      fig.style.setProperty("--i", i);
      var box = el("div", "panel-img");
      photo(box, p.photo, tr(p.label), "");
      fig.appendChild(box);
      var cap = el("figcaption");
      cap.appendChild(el("span", "no", "N° " + (i + 1)));
      cap.appendChild(el("span", "lb", tr(p.label)));
      fig.appendChild(cap);
      panels.appendChild(fig);
    });

    // Lists
    function list(sel, items) {
      var ul = $(sel);
      ul.innerHTML = "";
      items.forEach(function (x, i) {
        var li = el("li", null, typeof x === "string" ? x : tr(x));
        li.style.setProperty("--i", i);
        ul.appendChild(li);
      });
    }
    list("[data-findall]", T.findAll);
    list("[data-rules]", T.rules);
    list("[data-foodmenu]", T.foodMenu[lang] || T.foodMenu.en);

    // Offers: hide the whole section when there are none
    var offers = (S.offers || []).filter(function (o) { return o && (o.en || o.ur); });
    $("#offers").hidden = offers.length === 0;
    list("[data-offers]", offers);

    // Map
    var map = $("[data-map]");
    map.innerHTML = "";
    if (S.mapEmbed) {
      map.classList.remove("ph");
      var f = document.createElement("iframe");
      f.src = S.mapEmbed;
      f.loading = "lazy";
      f.title = tr(T.mapLabel);
      f.referrerPolicy = "no-referrer-when-downgrade";
      map.appendChild(f);
    } else {
      map.classList.add("ph");
      var lab = el("span", "ph-label");
      lab.innerHTML = CAMERA.replace("M4 8h3l2-3h6l2 3h3v11H4z", "M12 21s-6-5.7-6-11a6 6 0 0 1 12 0c0 5.3-6 11-6 11z").replace('cx="12" cy="13" r="3.5"', 'cx="12" cy="10" r="2"');
      lab.appendChild(el("span", null, tr(T.mapLabel)));
      map.appendChild(lab);
    }

    // Footer contact list
    var c = $("[data-contact]");
    c.innerHTML = "";
    function row(label, value, href) {
      if (!value || /\[|XXX/.test(value)) return;   // not filled in yet: hide it
      var d = el("div");
      d.appendChild(el("dt", null, label));
      var dd = el("dd");
      if (href) {
        var a = el("a", null, value);
        a.href = href;
        if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
        dd.appendChild(a);
      } else { dd.textContent = value; }
      d.appendChild(dd);
      c.appendChild(d);
    }
    var num = String(S.whatsapp || "").replace(/\D/g, "");
    row(tr(T.whatsappLabel), "+" + String(S.whatsapp || "").replace(/[^\dX]/gi, ""), waLink(S.whatsappMessage));
    row(tr(T.phoneLabel), S.phone, S.phone && /\d/.test(S.phone) ? "tel:" + S.phone.replace(/[^\d+]/g, "") : null);
    row("Facebook", S.facebook ? "Facebook" : "", S.facebook);
    row("Instagram", S.instagram ? "Instagram" : "", S.instagram);
    row(tr(T.hoursLabel), tr(T.openValue));

    // Hide any detail that is empty or still has [BRACKETS]
    $$(".facts div").forEach(function (d) {
      var t = d.querySelector("dd").textContent.trim();
      d.hidden = !t || t.indexOf("[") > -1;
    });

    tick();
    observe();
  }

  /* ---------- load the full Urdu font only when someone picks Urdu ---------- */
  var urduLoaded = false;
  function loadUrdu() {
    if (urduLoaded) return;
    urduLoaded = true;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600&display=swap";
    document.head.appendChild(l);
  }

  $$("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("fwb-lang", lang); } catch (e) {}
      if (lang === "ur") loadUrdu();
      render();
    });
  });
  if (lang === "ur") loadUrdu();

  /* ---------- countdown ---------- */
  var cd = $(".countdown");
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function tick() {
    var now = Date.now();
    var d = S.dates, target = null, label = null;
    var open = Date.parse(d.opening), s1 = Date.parse(d.saleStart), s2 = Date.parse(d.saleEnd);
    if (now < open) { target = open; label = T.countOpening; }
    else if (now < s1) { target = s1; label = T.countSaleStart; }
    else if (now < s2) { target = s2; label = T.countSaleEnd; }
    if (!target) { cd.hidden = true; return; }
    cd.hidden = false;
    var left = Math.max(0, Math.floor((target - now) / 1000));
    $("[data-count-label]").textContent = tr(label);
    $('[data-unit="d"]').textContent = Math.floor(left / 86400);
    $('[data-unit="h"]').textContent = pad(Math.floor(left % 86400 / 3600));
    $('[data-unit="m"]').textContent = pad(Math.floor(left % 3600 / 60));
    $('[data-unit="s"]').textContent = pad(left % 60);
  }
  setInterval(tick, 1000);

  /* ---------- phone menu ---------- */
  var menu = $("#menu"), menuBtn = $(".menu-btn");
  function closeMenu() {
    menu.hidden = true; menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  menuBtn.addEventListener("click", function () {
    menu.hidden = false;
    requestAnimationFrame(function () { menu.classList.add("open"); });
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    $(".menu-close").focus();
  });
  $(".menu-close").addEventListener("click", function () { closeMenu(); menuBtn.focus(); });
  $$("#menu a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  menu.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeMenu(); menuBtn.focus(); } });

  /* ---------- things fade in as you scroll ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }) : null;

  function observe() {
    $$(".reveal, .numbered, .panels").forEach(function (n) {
      if (io) io.observe(n); else n.classList.add("in");
    });
  }

  /* ---------- WhatsApp button that follows you on phones ---------- */
  var float = $(".wa-float"), actions = $(".actions"), footer = $(".footer");
  float.hidden = false;
  if ("IntersectionObserver" in window) {
    var heroVisible = true, footVisible = false;
    var upd = function () { float.classList.toggle("show", !heroVisible && !footVisible); };
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; upd(); }).observe(actions);
    new IntersectionObserver(function (e) { footVisible = e[0].isIntersecting; upd(); }).observe(footer);
  }

  render();
})();
