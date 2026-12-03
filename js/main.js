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

  root.setAttribute("data-theme", S.theme || "magenta");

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
  function isImpression(key) { return (S.impressions || []).indexOf(key) > -1; }

  /* Shows your photo if you've added one in content.js, otherwise a patterned box. */
  function photo(fig, key, alt, caption) {
    fig.innerHTML = "";
    fig.classList.remove("ph");
    fig.removeAttribute("aria-hidden");
    var file = S.photos && S.photos[key];
    if (file) {
      var img = new Image();
      img.src = "images/" + file;
      img.alt = alt + (isImpression(key) ? " (" + tr(T.impression) + ")" : "");
      img.loading = key === "hero" ? "eager" : "lazy";
      img.decoding = "async";
      fig.appendChild(img);
    } else {
      fig.classList.add("ph");
      fig.setAttribute("aria-hidden", "true");
      var mark = el("span", "ph-mark");
      mark.appendChild(el("i"));
      if (caption) mark.appendChild(el("span", null, caption));
      fig.appendChild(mark);
    }
  }

  /* Splits a heading into words so they can rise one after another */
  function split(node, text) {
    node.textContent = "";
    node.setAttribute("aria-label", text);
    text.split(" ").forEach(function (w, i) {
      var mask = el("span", "wm");
      var word = el("span", "w", w);
      word.style.setProperty("--i", i);
      mask.setAttribute("aria-hidden", "true");
      mask.appendChild(word);
      node.appendChild(mask);
      node.appendChild(document.createTextNode(" "));
    });
  }

  /* ---------- put every piece of text on the page ---------- */
  function render() {
    root.lang = lang;
    root.dir = lang === "ur" ? "rtl" : "ltr";

    $$("[data-t]").forEach(function (n) {
      var txt = tr(T[n.getAttribute("data-t")]);
      if (n.hasAttribute("data-split")) split(n, txt); else n.textContent = txt;
    });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    $(".menu-btn").setAttribute("aria-label", tr(T.menu));

    // The big name: letters rise one by one. Last word in gold italic (English).
    var h1 = $(".hero-title");
    h1.innerHTML = "";
    h1.setAttribute("aria-label", tr(S.name));
    var words = tr(S.name).split(" "), n = 0;
    words.forEach(function (w, wi) {
      var line = el("span", "line" + (lang === "en" && words.length > 1 && wi === words.length - 1 ? " italic" : ""));
      line.setAttribute("aria-hidden", "true");
      var chars = lang === "ur" ? [w] : w.split("");   // Urdu letters join, so animate whole words
      chars.forEach(function (c) {
        var ch = el("span", "ch", c);
        ch.style.setProperty("--i", n++);
        line.appendChild(ch);
      });
      h1.appendChild(line);
      if (wi < words.length - 1) h1.appendChild(document.createTextNode(" "));
    });
    $$("[data-name-plain]").forEach(function (x) { x.textContent = tr(S.name); });

    // Links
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
    $$("[data-impression-note]").forEach(function (p) {
      var key = p.getAttribute("data-impression-note");
      p.textContent = S.photos[key] && isImpression(key) ? tr(T.impression) : "";
    });
    $("[data-photos-note]").textContent = S.illustrativePhotos ? tr(T.photosNote) : "";

    // Moving band
    var mq = $("[data-marquee]");
    mq.innerHTML = "";
    var mw = T.marquee[lang] || T.marquee.en;
    mw.concat(mw).concat(mw).concat(mw).forEach(function (w) { mq.appendChild(el("span", null, w)); });

    // Ladies only tiles
    var why = $("[data-why]");
    why.innerHTML = "";
    T.whyItems.forEach(function (it, i) {
      var li = el("li", "tile");
      li.style.setProperty("--i", i);
      li.appendChild(el("span", "n", "0" + (i + 1)));
      li.appendChild(el("span", "t", tr(it)));
      why.appendChild(li);
    });

    // Stall panels
    var panels = $("[data-panels]"), dots = $("[data-dots]");
    panels.innerHTML = ""; dots.innerHTML = "";
    T.panels.forEach(function (p, i) {
      var fig = el("figure", "panel");
      fig.style.setProperty("--i", i);
      var box = el("div", "panel-img");
      photo(box, p.photo, tr(p.label), "");
      fig.appendChild(box);
      var cap = el("figcaption");
      cap.appendChild(el("span", "no", (i < 9 ? "0" : "") + (i + 1)));
      cap.appendChild(el("span", "lb", tr(p.label)));
      fig.appendChild(cap);
      panels.appendChild(fig);
      dots.appendChild(el("span", i === 0 ? "on" : null));
    });

    function list(sel, items) {
      var ul = $(sel);
      ul.innerHTML = "";
      items.forEach(function (x, i) {
        var li = el("li", null, typeof x === "string" ? x : tr(x));
        li.style.setProperty("--i", i);
        ul.appendChild(li);
      });
    }
    list("[data-rules]", T.rules);
    list("[data-foodmenu]", T.foodMenu[lang] || T.foodMenu.en);

    var offers = (S.offers || []).filter(function (o) { return o && (o.en || o.ur); });
    $("#offers").hidden = offers.length === 0;
    list("[data-offers]", offers);

    // Map
    var map = $("[data-map]");
    map.innerHTML = "";
    if (S.mapEmbed) {
      var f = document.createElement("iframe");
      f.src = S.mapEmbed;
      f.loading = "lazy";
      f.title = tr(T.mapLabel);
      f.referrerPolicy = "no-referrer-when-downgrade";
      map.appendChild(f);
    } else {
      map.classList.add("ph");
    }

    // Footer contact list (anything not filled in yet is hidden)
    var c = $("[data-contact]");
    c.innerHTML = "";
    function row(label, value, href) {
      if (!value || /\[|XXX/.test(value)) return;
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
    row(tr(T.whatsappLabel), "+" + String(S.whatsapp || "").replace(/[^\dX]/gi, ""), waLink(S.whatsappMessage));
    row(tr(T.phoneLabel), S.phone, S.phone && /\d/.test(S.phone) ? "tel:" + S.phone.replace(/[^\d+]/g, "") : null);
    row(tr(T.emailLabel), S.email, S.email ? "mailto:" + S.email : null);
    row("Facebook", S.facebook ? "Facebook" : "", S.facebook);
    row("Instagram", S.instagram ? "Instagram" : "", S.instagram);
    row(tr(T.hoursLabel), tr(T.visitTitle));

    tick();
    observe();
  }

  /* ---------- full Urdu font loads only when someone picks Urdu ---------- */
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

  /* ---------- countdown (numbers flip when they change) ---------- */
  var cd = $(".countdown");
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function setUnit(u, v) {
    var b = $('[data-unit="' + u + '"]');
    if (b.textContent === String(v)) return;
    b.textContent = v;
    b.classList.remove("flip"); void b.offsetWidth; b.classList.add("flip");
  }
  function tick() {
    var now = Date.now(), d = S.dates, target = null, label = null;
    var open = Date.parse(d.opening), s1 = Date.parse(d.saleStart), s2 = Date.parse(d.saleEnd);
    if (now < open) { target = open; label = T.countOpening; }
    else if (now < s1) { target = s1; label = T.countSaleStart; }
    else if (now < s2) { target = s2; label = T.countSaleEnd; }
    if (!target) { cd.hidden = true; return; }
    cd.hidden = false;
    var left = Math.max(0, Math.floor((target - now) / 1000));
    $("[data-count-label]").textContent = tr(label);
    setUnit("d", Math.floor(left / 86400));
    setUnit("h", pad(Math.floor(left % 86400 / 3600)));
    setUnit("m", pad(Math.floor(left % 3600 / 60)));
    setUnit("s", pad(left % 60));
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

  /* ---------- things animate in as they scroll into view ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$(".wipe", e.target).forEach(function (w) { w.classList.add("in"); });
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }) : null;
  function observe() {
    $$(".reveal, .wipe, [data-split], .tiles, .panels, .diamonds").forEach(function (n) {
      if (n.classList.contains("in")) return;
      // a fully hidden picture can't be "seen", so watch the box around it instead
      if (n.classList.contains("wipe")) n = n.parentElement;
      if (io) io.observe(n); else n.classList.add("in");
    });
  }

  /* ---------- stall panels: dots follow the swipe ---------- */
  var panelsEl = $("[data-panels]");
  panelsEl.addEventListener("scroll", function () {
    var w = panelsEl.firstElementChild ? panelsEl.firstElementChild.offsetWidth + 12 : 1;
    var i = Math.round(Math.abs(panelsEl.scrollLeft) / w);
    $$("[data-dots] span").forEach(function (d, k) { d.classList.toggle("on", k === i); });
  }, { passive: true });

  /* ---------- gentle depth effect on big pictures while scrolling ---------- */
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var px = $$("[data-parallax]"), ticking = false;
  function parallax() {
    ticking = false;
    var vh = window.innerHeight;
    px.forEach(function (n) {
      var r = n.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = (r.top + r.height / 2 - vh / 2) / vh;          // about -1 … 1
      var img = n.querySelector("img");
      if (img) img.style.setProperty("--py", (p * -22).toFixed(1) + "px");
    });
  }
  if (!still) {
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
    }, { passive: true });
  }

  /* ---------- WhatsApp button that follows you on phones ---------- */
  var float = $(".wa-float");
  float.hidden = false;
  if ("IntersectionObserver" in window) {
    var heroOn = true, footOn = false;
    var upd = function () { float.classList.toggle("show", !heroOn && !footOn); };
    new IntersectionObserver(function (e) { heroOn = e[0].isIntersecting; upd(); }).observe($(".actions"));
    new IntersectionObserver(function (e) { footOn = e[0].isIntersecting; upd(); }).observe($(".footer"));
  }

  render();
  if (!still) parallax();

  /* ---------- start: logo intro (first visit), then the top section plays ---------- */
  var introMs = root.classList.contains("intro") && !still ? 1500 : 0;
  setTimeout(function () {
    root.classList.remove("intro");
    root.classList.add("ready");
  }, introMs);
})();
