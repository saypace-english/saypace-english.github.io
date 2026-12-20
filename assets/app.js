/* Saypace Zero-Framework Progressive Enhancement (v8 · 100% White-Hat SEO)
   - Lazy-loaded Web Studio Audio Player (1.0x / 0.7x / 0.55x preservesPitch, 0 KB loaded until click!)
   - Interactive 45 General American IPA Chart Inspector
   - 100% White-Hat Real-Time Device Language Sync:
       * ZERO User-Agent sniffing & ZERO forced JS auto-redirect on indexable SEO pages
       * Non-intrusive live native switch bar (.lang-sync-bar + languagechange) on indexable pages
       * Full 32-language in-place real-time switching on /beta/ (noindex)
       * Binding-English SSR + optional 32-language in-place reference reader on privacy.html & terms.html
   - Hero Android Bezel 4-Screen Switcher & 3 Eye-Care Themes
   - Local file:// Click Adapter (zero effect on http/https/Googlebot) */
(function () {
  "use strict";

  var html = document.documentElement;
  var THEME_ORDER = ["midnight", "dawn", "parchment"];
  var THEME_META_COLOR = { midnight: "#0D1017", dawn: "#FAF7F2", parchment: "#F4EFE4" };
  var SUPPORT_EMAIL = "phoenixglobalstudios@gmail.com";

  var IS_FILE_PROTO = window.location.protocol === "file:";
  var ROOT_PREFIX = html.getAttribute("data-root") || "";
  var IS_BETA_PAGE = html.getAttribute("data-beta-page") === "true";
  var LEGAL_PAGE_TYPE = html.getAttribute("data-legal-page") || ""; /* "privacy" | "terms" | "" */
  var PAGE_LANG = html.getAttribute("data-page-lang") || "en";

  /* Compact 32-language real-time system sync prompts: code -> [slug, msg, btn, dir, html_lang] */
  var SYNC_PROMPTS = {
    "en":["","Switch to English (US)?","Switch","ltr","en"],
    "zh-cn":["zh-cn","检测到您的设备使用简体中文","切换简体中文","ltr","zh-Hans"],
    "zh-tw":["zh-tw","偵測到您的裝置使用繁體中文","切換繁體中文","ltr","zh-Hant"],
    "es-419":["es-419","¿Cambiar a Español?","Ver en Español","ltr","es"],
    "pt-br":["pt-br","Mudar para Português (Brasil)?","Mudar idioma","ltr","pt-BR"],
    "ja":["ja","日本語ページに切り替えますか？","日本語にする","ltr","ja"],
    "ko":["ko","한국어 페이지로 전환할까요?","한국어로 보기","ltr","ko"],
    "de":["de","Zur deutschen Version wechseln?","Auf Deutsch","ltr","de"],
    "fr":["fr","Passer en français ?","Voir en français","ltr","fr"],
    "it":["it","Passare all'italiano?","Vai in Italiano","ltr","it"],
    "vi":["vi","Chuyển sang Tiếng Việt?","Dùng Tiếng Việt","ltr","vi"],
    "th":["th","เปลี่ยนเป็นภาษาไทยหรือไม่?","ใช้ภาษาไทย","ltr","th"],
    "id":["id","Beralih ke Bahasa Indonesia?","Pakai Indonesia","ltr","id"],
    "fil":["fil","Lumipat sa Filipino?","Gamitin ang Filipino","ltr","tl"],
    "ms":["ms","Tukar ke Bahasa Melayu?","Guna Melayu","ltr","ms"],
    "ru":["ru","Переключить на русский?","На русском","ltr","ru"],
    "hi":["hi","क्या हिन्दी में देखना चाहते हैं?","हिन्दी चुनें","ltr","hi"],
    "bn":["bn","বাংলায় দেখতে চান?","বাংলা বেছে নিন","ltr","bn"],
    "mr":["mr","मराठीत पाहायचे का?","मराठी निवडा","ltr","mr"],
    "te":["te","తెలుగులోకి మారాలా?","తెలుగు ఎంచుకోండి","ltr","te"],
    "ta":["ta","தமிழ் பதிப்புக்கு மாறவா?","தமிழ் தேர்வு","ltr","ta"],
    "gu":["gu","ગુજરાતીમાં જોવું છે?","ગુજરાતી પસંદ કરો","ltr","gu"],
    "kn":["kn","ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸುವುದೇ?","ಕನ್ನಡ ಆಯ್ಕೆ","ltr","kn"],
    "pa":["pa","ਪੰਜਾਬੀ ਵਿੱਚ ਦੇਖਣਾ ਚਾਹੁੰਦੇ ਹੋ?","ਪੰਜਾਬੀ ਚੁਣੋ","ltr","pa"],
    "ur":["ur","اردو ورژن پر جائیں؟","اردو منتخب کریں","rtl","ur"],
    "ar":["ar","هل تريد التبديل إلى العربية؟","عرض بالعربية","rtl","ar"],
    "fa":["fa","نمایش به زبان فارسی؟","انتخاب فارسی","rtl","fa"],
    "tr":["tr","Türkçe sürüme geçilsin mi?","Türkçe'ye Geç","ltr","tr"],
    "pl":["pl","Przełączyć na język polski?","Wybierz Polski","ltr","pl"],
    "uk":["uk","Перейти на українську?","Українською","ltr","uk"],
    "nl":["nl","Overschakelen naar Nederlands?","Naar Nederlands","ltr","nl"],
    "sw":["sw","Badilisha kwenda Kiswahili?","Tumia Kiswahili","ltr","sw"]
  };

  function safeStorageGet(store, key) {
    try { return store.getItem(key); } catch (e) { return null; }
  }
  function safeStorageSet(store, key, val) {
    try { store.setItem(key, val); } catch (e) {}
  }
  function safeStorageRemove(store, key) {
    try { store.removeItem(key); } catch (e) {}
  }

  /* Map any BCP-47 / Android / browser language tag to one of the 32 Saypace locale codes */
  function normalizeLocaleCode(rawTag) {
    if (!rawTag) return null;
    var t = String(rawTag).trim().toLowerCase().replace(/_/g, "-");
    if (!t) return null;
    if (SYNC_PROMPTS[t]) return t;
    if (t === "zh-tw" || t === "zh-hk" || t === "zh-mo" || t.indexOf("zh-hant") === 0 || t.indexOf("-hant") !== -1) {
      return "zh-tw";
    }
    if (t === "zh" || t.indexOf("zh-") === 0) return "zh-cn";
    var base = t.split("-")[0];
    if (base === "es") return "es-419";
    if (base === "pt") return "pt-br";
    if (base === "id" || base === "in") return "id";
    if (base === "fil" || base === "tl") return "fil";
    if (base === "ms") return "ms";
    if (SYNC_PROMPTS[base]) return base;
    return null;
  }

  function detectSystemLocale() {
    var list = [];
    if (navigator.languages && navigator.languages.length) {
      for (var i = 0; i < navigator.languages.length; i++) {
        list.push(navigator.languages[i]);
      }
    }
    if (navigator.language) list.push(navigator.language);
    if (navigator.userLanguage) list.push(navigator.userLanguage);
    for (var j = 0; j < list.length; j++) {
      var code = normalizeLocaleCode(list[j]);
      if (code) return code;
    }
    return "en";
  }

  function resolveHref(rawHref) {
    if (!IS_FILE_PROTO) return rawHref;
    var m = rawHref.match(/^\/([^?#]*)(\?[^#]*)?(#.*)?$/);
    if (!m) return rawHref;
    var cleanPath = m[1] || "";
    var query = m[2] || "";
    var hash = m[3] || "";
    var dest;
    if (!cleanPath) {
      dest = ROOT_PREFIX + "index.html";
    } else if (cleanPath.charAt(cleanPath.length - 1) === "/") {
      dest = ROOT_PREFIX + cleanPath + "index.html";
    } else {
      dest = ROOT_PREFIX + cleanPath;
    }
    return dest + query + hash;
  }

  function homeHrefForCode(code) {
    var meta = SYNC_PROMPTS[code];
    if (!meta || !meta[0]) return "/";
    return "/" + meta[0] + "/";
  }

  /* =========================================================
     1. EYE-CARE THEME CONTROLLER (3 WCAG AA THEMES)
     ========================================================= */
  var savedTheme = safeStorageGet(localStorage, "saypace_theme");
  if (savedTheme === "midnight" || savedTheme === "dawn" || savedTheme === "parchment") {
    html.setAttribute("data-theme", savedTheme);
  }

  function applyTheme(active) {
    html.setAttribute("data-theme", active);
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && THEME_META_COLOR[active]) {
      metaTheme.setAttribute("content", THEME_META_COLOR[active]);
    }
    var btns = document.querySelectorAll("[data-set-theme]");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      b.setAttribute("aria-pressed", b.getAttribute("data-set-theme") === active ? "true" : "false");
    }
    var cyc = document.querySelector("[data-cycle-theme]");
    if (cyc) {
      var activeBtn = document.querySelector('[data-set-theme="' + active + '"]');
      var lbl = cyc.querySelector("[data-cycle-label]");
      if (lbl && activeBtn) lbl.textContent = activeBtn.textContent;
    }
  }

  applyTheme(html.getAttribute("data-theme") || "midnight");

  /* =========================================================
     2. FULL 32-LANGUAGE REAL-TIME /BETA/ CONTROLLER
     ========================================================= */
  function applyBetaLang(rawCode) {
    var pack = window.SAYPACE_BETA_I18N;
    if (!IS_BETA_PAGE || !pack) return;
    var code = normalizeLocaleCode(rawCode) || "en";
    var d = pack[code] || pack.en;
    if (!d) return;

    html.setAttribute("lang", d.html_lang || "en");
    html.setAttribute("dir", d.dir || "ltr");
    html.setAttribute("data-page-lang", code);
    if (d.title) document.title = d.title;

    var nodes = document.querySelectorAll("[data-beta-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-beta-i18n");
      if (key && typeof d[key] === "string") {
        nodes[i].textContent = d[key];
      }
    }

    if (d.test_items && d.test_items.length) {
      var items = document.querySelectorAll("[data-beta-item]");
      for (var k = 0; k < items.length; k++) {
        var idx = parseInt(items[k].getAttribute("data-beta-item"), 10);
        if (!isNaN(idx) && d.test_items[idx]) {
          items[k].textContent = d.test_items[idx];
        }
      }
    }

    if (d.themes && d.themes.length === 3) {
      var tEls = document.querySelectorAll("[data-beta-theme]");
      for (var t = 0; t < tEls.length; t++) {
        var ti = parseInt(tEls[t].getAttribute("data-beta-theme"), 10);
        if (!isNaN(ti) && d.themes[ti]) {
          tEls[t].textContent = d.themes[ti];
        }
      }
      applyTheme(html.getAttribute("data-theme") || "midnight");
    }

    var mailEl = document.querySelector('[data-beta-mail="mailto"]');
    if (mailEl && d.mail_subject && d.mail_body) {
      mailEl.setAttribute(
        "href",
        "mailto:" + SUPPORT_EMAIL +
          "?subject=" + encodeURIComponent(d.mail_subject) +
          "&body=" + encodeURIComponent(d.mail_body)
      );
    }

    var homeHref = homeHrefForCode(code);
    var homeLinks = document.querySelectorAll("[data-beta-home]");
    for (var h = 0; h < homeLinks.length; h++) {
      homeLinks[h].setAttribute("href", homeHref);
    }

    var lblEl = document.querySelector("[data-beta-lang-label]");
    if (lblEl && d.native_label) lblEl.textContent = d.native_label + " ▾";
    var pillEl = document.querySelector("[data-beta-active-pill]");
    if (pillEl && d.native_label) pillEl.textContent = d.native_label;

    var menuLinks = document.querySelectorAll(".lang-menu a[data-pick-lang]");
    for (var m = 0; m < menuLinks.length; m++) {
      if (menuLinks[m].getAttribute("data-pick-lang") === code) {
        menuLinks[m].setAttribute("aria-current", "true");
      } else {
        menuLinks[m].removeAttribute("aria-current");
      }
    }
  }

  /* =========================================================
     3. PRIVACY.HTML & TERMS.HTML 32-LANG IN-PLACE LEGAL READER
        (Raw SSR HTML stays 100% binding English for Play bots;
         users with ?lang= or tapping 1-click pill read in native!)
     ========================================================= */
  var legalEnglishSnapshot = null;

  function captureLegalEnglishSnapshot() {
    if (legalEnglishSnapshot || !LEGAL_PAGE_TYPE) return;
    var bodyHost = document.getElementById("legal-doc-body");
    legalEnglishSnapshot = {
      title: document.title,
      eyebrow: (document.querySelector("[data-legal-eyebrow]") || {}).textContent || "",
      h1: (document.querySelector("[data-legal-h1]") || {}).textContent || "",
      lead: (document.querySelector("[data-legal-lead]") || {}).textContent || "",
      navHome: (document.querySelector("[data-legal-nav='home']") || {}).textContent || "Home",
      navPrivacy: (document.querySelector("[data-legal-nav='privacy']") || {}).textContent || "Privacy Policy",
      navTerms: (document.querySelector("[data-legal-nav='terms']") || {}).textContent || "Terms of Use",
      bodyHtml: bodyHost ? bodyHost.innerHTML : ""
    };
  }

  function applyLegalLang(rawCode) {
    var pack = window.SAYPACE_LEGAL_I18N;
    if (!LEGAL_PAGE_TYPE || !pack) return;
    captureLegalEnglishSnapshot();

    var code = normalizeLocaleCode(rawCode) || "en";
    var d = pack[code] || pack.en;
    if (!d) return;

    var bodyHost = document.getElementById("legal-doc-body");
    var bindingBox = document.getElementById("legal-binding-note");
    var bindingTxt = document.querySelector("[data-legal-binding-text]");
    var origBtn = document.querySelector("[data-legal-orig-btn]");
    var suggestBtn = document.getElementById("legal-suggest-btn");

    html.setAttribute("lang", d.html_lang || "en");
    html.setAttribute("dir", d.dir || "ltr");
    html.setAttribute("data-page-lang", code);

    var lblEl = document.querySelector("[data-legal-lang-label]");
    if (lblEl && d.native_label) lblEl.textContent = d.native_label + " ▾";
    var activePill = document.querySelector("[data-legal-active-pill]");
    if (activePill && d.native_label) activePill.textContent = d.native_label;

    var homeHref = homeHrefForCode(code);
    var homeLinks = document.querySelectorAll("[data-legal-home]");
    for (var h = 0; h < homeLinks.length; h++) {
      homeLinks[h].setAttribute("href", homeHref);
    }

    var menuLinks = document.querySelectorAll(".lang-menu a[data-pick-lang]");
    for (var m = 0; m < menuLinks.length; m++) {
      if (menuLinks[m].getAttribute("data-pick-lang") === code) {
        menuLinks[m].setAttribute("aria-current", "true");
      } else {
        menuLinks[m].removeAttribute("aria-current");
      }
    }

    if (code === "en") {
      if (legalEnglishSnapshot) {
        document.title = legalEnglishSnapshot.title;
        var eEl = document.querySelector("[data-legal-eyebrow]");
        var h1El = document.querySelector("[data-legal-h1]");
        var lEl = document.querySelector("[data-legal-lead]");
        if (eEl) eEl.textContent = legalEnglishSnapshot.eyebrow;
        if (h1El) h1El.textContent = legalEnglishSnapshot.h1;
        if (lEl) lEl.textContent = legalEnglishSnapshot.lead;
        if (bodyHost) bodyHost.innerHTML = legalEnglishSnapshot.bodyHtml;
      }
      var nhs = document.querySelectorAll("[data-legal-nav='home']");
      for (var a = 0; a < nhs.length; a++) nhs[a].textContent = "Home";
      var nps = document.querySelectorAll("[data-legal-nav='privacy']");
      for (var b = 0; b < nps.length; b++) nps[b].textContent = "Privacy Policy";
      var nts = document.querySelectorAll("[data-legal-nav='terms']");
      for (var c = 0; c < nts.length; c++) nts[c].textContent = "Terms of Use";
      if (bindingBox) bindingBox.setAttribute("hidden", "hidden");

      var det = detectSystemLocale();
      if (suggestBtn && det && det !== "en" && pack[det] && pack[det].read_in_lang_prompt) {
        suggestBtn.textContent = "🌐 " + pack[det].read_in_lang_prompt;
        suggestBtn.setAttribute("data-apply-legal-lang", det);
        suggestBtn.removeAttribute("hidden");
      } else if (suggestBtn) {
        suggestBtn.setAttribute("hidden", "hidden");
      }
      return;
    }

    /* Render clean native reference translation while preserving 1-click return to binding English */
    var isPriv = LEGAL_PAGE_TYPE === "privacy";
    document.title = isPriv ? d.p_title : d.t_title;
    var ey = document.querySelector("[data-legal-eyebrow]");
    var h1 = document.querySelector("[data-legal-h1]");
    var ld = document.querySelector("[data-legal-lead]");
    if (ey) ey.textContent = isPriv ? d.p_eyebrow : d.t_eyebrow;
    if (h1) h1.textContent = isPriv ? d.p_h1 : d.t_h1;
    if (ld) ld.textContent = isPriv ? d.p_lead : d.t_lead;

    var nhs2 = document.querySelectorAll("[data-legal-nav='home']");
    for (var a2 = 0; a2 < nhs2.length; a2++) nhs2[a2].textContent = d.nav_home;
    var nps2 = document.querySelectorAll("[data-legal-nav='privacy']");
    for (var b2 = 0; b2 < nps2.length; b2++) nps2[b2].textContent = d.nav_privacy;
    var nts2 = document.querySelectorAll("[data-legal-nav='terms']");
    for (var c2 = 0; c2 < nts2.length; c2++) nts2[c2].textContent = d.nav_terms;

    if (bindingBox && bindingTxt && origBtn) {
      bindingTxt.textContent = d.binding_note;
      origBtn.textContent = d.view_english_btn;
      bindingBox.removeAttribute("hidden");
    }
    if (suggestBtn) suggestBtn.setAttribute("hidden", "hidden");

    if (bodyHost) {
      bodyHost.innerHTML = "";
      if (isPriv && d.sum_rows && d.sum_rows.length) {
        var card = document.createElement("div");
        card.className = "legal-summary-card";
        var sh2 = document.createElement("h2");
        sh2.textContent = d.sum_title;
        card.appendChild(sh2);
        var kvGrid = document.createElement("div");
        kvGrid.className = "legal-kv-grid";
        for (var r = 0; r < d.sum_rows.length; r++) {
          var item = document.createElement("div");
          item.className = "legal-kv-item";
          var kSpan = document.createElement("span");
          kSpan.className = "legal-kv-label";
          kSpan.textContent = d.sum_rows[r][0];
          var vSpan = document.createElement("span");
          vSpan.className = "legal-kv-val";
          vSpan.textContent = d.sum_rows[r][1];
          item.appendChild(kSpan);
          item.appendChild(vSpan);
          kvGrid.appendChild(item);
        }
        card.appendChild(kvGrid);
        bodyHost.appendChild(card);
      }
      var secs = isPriv ? d.p_sections : d.t_sections;
      if (secs && secs.length) {
        for (var s = 0; s < secs.length; s++) {
          var secH2 = document.createElement("h2");
          secH2.id = "sec-" + (s + 1);
          secH2.textContent = secs[s].h2;
          var secP = document.createElement("p");
          secP.textContent = secs[s].body;
          bodyHost.appendChild(secH2);
          bodyHost.appendChild(secP);
        }
      }
    }
  }

  /* =========================================================
     4. 100% WHITE-HAT REAL-TIME SYSTEM-LANGUAGE SYNC
        (ZERO UA-sniffing · ZERO forced JS redirect on SEO pages!)
     ========================================================= */
  function renderLangSyncBar(targetCode) {
    var existing = document.getElementById("saypace-lang-sync-bar");
    var meta = SYNC_PROMPTS[targetCode];
    if (!meta || targetCode === PAGE_LANG || IS_BETA_PAGE || LEGAL_PAGE_TYPE) {
      if (existing) existing.remove();
      return;
    }
    var header = document.querySelector(".site-header");
    if (!header) return;

    var bar = existing;
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "saypace-lang-sync-bar";
      bar.className = "lang-sync-bar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Language switch suggestion");
      header.insertAdjacentElement("afterend", bar);
    }
    bar.setAttribute("dir", meta[3] || "ltr");
    bar.setAttribute("lang", meta[4] || "en");

    var rawDest = homeHrefForCode(targetCode);
    var destHref = IS_FILE_PROTO ? resolveHref(rawDest) : rawDest;

    bar.innerHTML = "";
    var inner = document.createElement("div");
    inner.className = "container lang-sync-inner";

    var msg = document.createElement("span");
    msg.className = "lang-sync-msg";
    msg.textContent = meta[1];

    var actions = document.createElement("div");
    actions.className = "lang-sync-actions";

    var go = document.createElement("a");
    go.className = "lang-sync-go";
    go.setAttribute("href", destHref);
    go.setAttribute("data-pick-lang", targetCode);
    go.textContent = meta[2];

    var close = document.createElement("button");
    close.type = "button";
    close.className = "lang-sync-close";
    close.setAttribute("aria-label", "Dismiss language suggestion");
    close.setAttribute("data-dismiss-sync", "true");
    close.textContent = "✕";

    actions.appendChild(go);
    actions.appendChild(close);
    inner.appendChild(msg);
    inner.appendChild(actions);
    bar.appendChild(inner);
  }

  function runLanguageSync(isLiveChange) {
    var qs = null;
    try { qs = new URLSearchParams(window.location.search); } catch (e) {}
    var queryLang = qs ? normalizeLocaleCode(qs.get("lang")) : null;
    var detected = detectSystemLocale();

    if (IS_BETA_PAGE) {
      var chosenBeta = isLiveChange
        ? detected
        : (queryLang || normalizeLocaleCode(safeStorageGet(localStorage, "saypace_lang_manual")) || detected);
      applyBetaLang(chosenBeta);
      return;
    }

    if (LEGAL_PAGE_TYPE) {
      /* Legal pages keep binding English on default load (for Play reviewers/bots),
         auto-translate ONLY when explicit ?lang= is passed (e.g. from Android app),
         and surface a 1-click native translation pill when browser language != en. */
      if (isLiveChange) {
        if (html.getAttribute("data-page-lang") !== "en") {
          applyLegalLang(detected);
        } else {
          applyLegalLang("en");
        }
      } else if (queryLang && queryLang !== "en") {
        applyLegalLang(queryLang);
      } else {
        applyLegalLang("en");
      }
      return;
    }

    var manual = normalizeLocaleCode(safeStorageGet(localStorage, "saypace_lang_manual"));
    if (isLiveChange) {
      safeStorageRemove(sessionStorage, "saypace_sync_dismissed");
    }
    var dismissed = safeStorageGet(sessionStorage, "saypace_sync_dismissed") === "1";
    if (!dismissed && detected !== PAGE_LANG && manual !== PAGE_LANG) {
      renderLangSyncBar(detected);
    } else {
      var oldBar = document.getElementById("saypace-lang-sync-bar");
      if (oldBar) oldBar.remove();
    }
  }

  runLanguageSync(false);
  window.addEventListener("languagechange", function () {
    runLanguageSync(true);
  });

  /* =========================================================
     5. SHARED SINGLE-INSTANCE LAZY STUDIO AUDIO PLAYER
     ========================================================= */
  var activeAudio = null;
  var activeBtn = null;

  function stopStudioAudio() {
    if (activeAudio) {
      try { activeAudio.pause(); } catch (e) {}
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio = null;
    }
    if (activeBtn) {
      activeBtn.classList.remove("is-playing");
      activeBtn.setAttribute("aria-pressed", "false");
      activeBtn = null;
    }
  }

  function playStudioAudio(src, rate, btn) {
    if (!src) return;
    if (activeBtn && btn && activeBtn === btn && activeAudio && !activeAudio.paused) {
      stopStudioAudio();
      return;
    }
    stopStudioAudio();
    var audio = new Audio(src);
    var r = parseFloat(rate || "1.0");
    if (!isNaN(r) && r >= 0.45 && r <= 1.5) {
      audio.playbackRate = r;
      if ("preservesPitch" in audio) audio.preservesPitch = true;
      else if ("webkitPreservesPitch" in audio) audio.webkitPreservesPitch = true;
    }
    activeAudio = audio;
    activeBtn = btn || null;
    if (activeBtn) {
      activeBtn.classList.add("is-playing");
      activeBtn.setAttribute("aria-pressed", "true");
    }
    audio.onended = function () { stopStudioAudio(); };
    audio.onerror = function () { stopStudioAudio(); };
    try {
      var p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () { stopStudioAudio(); });
      }
    } catch (e) {
      stopStudioAudio();
    }
  }

  /* Two-Hop Zero-Cookie UTM -> Google Play single-encoded &referrer= pass-through */
  try {
    var qsUtm = new URLSearchParams(window.location.search);
    var utmSrc = qsUtm.get("utm_source");
    if (utmSrc) {
      var refPairs = new URLSearchParams();
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (k) {
        var v = qsUtm.get(k);
        if (v) refPairs.set(k, v.slice(0, 80));
      });
      var refStr = refPairs.toString();
      if (refStr && refStr.length <= 480) {
        var playLinks = document.querySelectorAll('a[href*="play.google.com/store/apps/details"]');
        for (var p = 0; p < playLinks.length; p++) {
          var u = new URL(playLinks[p].href);
          u.searchParams.set("referrer", refStr);
          playLinks[p].href = u.toString();
        }
      }
    }
  } catch (e) {}

  /* =========================================================
     6. UNIFIED INTERACTIVE CLICK DELEGATION
     ========================================================= */
  document.addEventListener("click", function (ev) {
    /* Close open language switcher when tapping outside */
    var openLang = document.querySelector(".lang-switcher[open]");
    if (openLang && !openLang.contains(ev.target) && !ev.target.closest("[data-open-lang-switcher]")) {
      openLang.removeAttribute("open");
    }

    /* Dismiss smart system-language sync bar */
    if (ev.target.closest("[data-dismiss-sync]")) {
      safeStorageSet(sessionStorage, "saypace_sync_dismissed", "1");
      var bar = document.getElementById("saypace-lang-sync-bar");
      if (bar) bar.remove();
      return;
    }

    /* Open 32-language switcher from hero pill trigger on /beta/ or legal pages */
    if (ev.target.closest("[data-open-lang-switcher]")) {
      var sw = document.querySelector(".lang-switcher");
      if (sw) sw.setAttribute("open", "open");
      return;
    }

    /* Legal 1-click native suggestion or return to binding English original */
    var applyLegalBtn = ev.target.closest("[data-apply-legal-lang]");
    if (applyLegalBtn && LEGAL_PAGE_TYPE) {
      var targetLeg = applyLegalBtn.getAttribute("data-apply-legal-lang") || "en";
      applyLegalLang(targetLeg);
      if (!IS_FILE_PROTO && window.history && window.history.replaceState) {
        try {
          var u2 = targetLeg === "en" ? window.location.pathname : (window.location.pathname + "?lang=" + encodeURIComponent(targetLeg));
          window.history.replaceState(null, "", u2);
        } catch (e) {}
      }
      return;
    }

    /* Explicit user language selection */
    var pickLang = ev.target.closest("[data-pick-lang]");
    if (pickLang) {
      var picked = normalizeLocaleCode(pickLang.getAttribute("data-pick-lang"));
      if (picked) {
        safeStorageSet(localStorage, "saypace_lang_manual", picked);
        if ((IS_BETA_PAGE || LEGAL_PAGE_TYPE) && pickLang.closest(".lang-menu")) {
          ev.preventDefault();
          if (IS_BETA_PAGE) applyBetaLang(picked);
          else applyLegalLang(picked);
          var swEl = document.querySelector(".lang-switcher");
          if (swEl) swEl.removeAttribute("open");
          if (!IS_FILE_PROTO && window.history && window.history.replaceState) {
            try {
              var nextUrl = picked === "en" ? window.location.pathname : (window.location.pathname + "?lang=" + encodeURIComponent(picked));
              window.history.replaceState(null, "", nextUrl);
            } catch (e) {}
          }
          return;
        }
      }
    }

    /* Local file:// click adapter preserving ?query & #hash */
    if (IS_FILE_PROTO) {
      var anchor = ev.target.closest("a[href]");
      if (anchor) {
        var rawHref = anchor.getAttribute("href");
        if (rawHref && rawHref.charAt(0) === "/" && rawHref.charAt(1) !== "/") {
          ev.preventDefault();
          window.location.href = resolveHref(rawHref);
          return;
        }
      }
    }

    /* Universal lazy studio audio playback buttons (1.0x / 0.7x / 0.55x) */
    var audioBtn = ev.target.closest("[data-audio-src]");
    if (audioBtn) {
      playStudioAudio(
        audioBtn.getAttribute("data-audio-src"),
        audioBtn.getAttribute("data-audio-rate") || "1.0",
        audioBtn
      );
      return;
    }

    /* Full 45-Phoneme Interactive IPA Chart tile selection + immediate studio playback */
    var ipaTile = ev.target.closest("[data-ipa-tile]");
    if (ipaTile) {
      var chart = ipaTile.closest("[data-ipa-chart]") || document;
      var allTiles = chart.querySelectorAll("[data-ipa-tile]");
      for (var ti = 0; ti < allTiles.length; ti++) {
        allTiles[ti].setAttribute("aria-pressed", allTiles[ti] === ipaTile ? "true" : "false");
      }
      var sym = ipaTile.getAttribute("data-ipa-sym") || "";
      var art = ipaTile.getAttribute("data-ipa-art") || "";
      var word = ipaTile.getAttribute("data-ipa-word") || "";
      var contrast = ipaTile.getAttribute("data-ipa-contrast") || "";
      var tip = ipaTile.getAttribute("data-ipa-tip") || "";
      var sSrc = ipaTile.getAttribute("data-sound-src") || "";
      var wSrc = ipaTile.getAttribute("data-word-src") || "";

      var elSym = chart.querySelector("[data-ins-sym]");
      var elArt = chart.querySelector("[data-ins-art]");
      var elWord = chart.querySelector("[data-ins-word]");
      var elCon = chart.querySelector("[data-ins-contrast]");
      var elTip = chart.querySelector("[data-ins-tip]");
      var btnS1 = chart.querySelector("[data-ins-play-sound]");
      var btnS55 = chart.querySelector("[data-ins-play-slow]");
      var btnW = chart.querySelector("[data-ins-play-word]");

      if (elSym) elSym.textContent = "/" + sym + "/";
      if (elArt) elArt.textContent = art;
      if (elWord) elWord.textContent = word;
      if (elCon) elCon.textContent = contrast;
      if (elTip) elTip.textContent = tip;
      if (btnS1) btnS1.setAttribute("data-audio-src", sSrc);
      if (btnS55) btnS55.setAttribute("data-audio-src", sSrc);
      if (btnW) {
        btnW.setAttribute("data-audio-src", wSrc);
        var wLbl = btnW.querySelector("[data-ins-word-btn]");
        if (wLbl) wLbl.textContent = word.split(" ")[0];
      }
      if (sSrc) playStudioAudio(sSrc, "1.0", btnS1 || ipaTile);
      return;
    }

    /* Hero Flagship Android Bezel Interactive 4-Screen Switcher */
    var phoneBtn = ev.target.closest("[data-phone-shot]");
    if (phoneBtn) {
      var showcase = phoneBtn.closest("[data-phone-showcase]");
      if (!showcase) return;
      var img = showcase.querySelector("[data-phone-img]");
      var nextSrc = phoneBtn.getAttribute("data-phone-shot");
      var nextAlt = phoneBtn.getAttribute("data-phone-alt");
      if (img && nextSrc && img.getAttribute("src") !== nextSrc) {
        img.style.opacity = "0.25";
        setTimeout(function () {
          img.setAttribute("src", nextSrc);
          if (nextAlt) img.setAttribute("alt", nextAlt);
          img.style.opacity = "1";
        }, 90);
      }
      var pTabs = showcase.querySelectorAll("[data-phone-shot]");
      for (var t = 0; t < pTabs.length; t++) {
        pTabs[t].setAttribute("aria-selected", pTabs[t] === phoneBtn ? "true" : "false");
      }
      return;
    }

    var cycBtn = ev.target.closest("[data-cycle-theme]");
    if (cycBtn) {
      var cur = html.getAttribute("data-theme") || "midnight";
      var nextTheme = THEME_ORDER[(THEME_ORDER.indexOf(cur) + 1) % THEME_ORDER.length];
      applyTheme(nextTheme);
      safeStorageSet(localStorage, "saypace_theme", nextTheme);
      return;
    }

    var tBtn = ev.target.closest("[data-set-theme]");
    if (tBtn) {
      var next = tBtn.getAttribute("data-set-theme");
      applyTheme(next);
      safeStorageSet(localStorage, "saypace_theme", next);
      return;
    }

    /* Homepage Interactive Textbook -> Real US Upgrade Preview */
    var uBtn = ev.target.closest("[data-upgrade-idx]");
    if (uBtn) {
      var wrap = uBtn.closest("[data-upgrade-demo]");
      if (!wrap) return;
      var oldEl = wrap.querySelector("[data-u-old]");
      var newEl = wrap.querySelector("[data-u-new]");
      var ipaEl = wrap.querySelector("[data-u-ipa]");
      var uPlay1 = wrap.querySelector("[data-u-play-10]");
      var uPlay7 = wrap.querySelector("[data-u-play-07]");
      var aSrc = uBtn.getAttribute("data-src") || "";
      if (oldEl) oldEl.textContent = uBtn.getAttribute("data-old") || "";
      if (newEl) newEl.textContent = uBtn.getAttribute("data-real") || "";
      if (ipaEl) ipaEl.textContent = uBtn.getAttribute("data-ipa") || "";
      if (uPlay1) uPlay1.setAttribute("data-audio-src", aSrc);
      if (uPlay7) uPlay7.setAttribute("data-audio-src", aSrc);
      var siblings = wrap.querySelectorAll("[data-upgrade-idx]");
      for (var j = 0; j < siblings.length; j++) {
        siblings[j].setAttribute("aria-selected", siblings[j] === uBtn ? "true" : "false");
      }
      if (aSrc) playStudioAudio(aSrc, "1.0", uPlay1);
      return;
    }

    /* Homepage 4-Phoneme Preview */
    var pBtn = ev.target.closest("[data-phoneme-idx]");
    if (pBtn) {
      var pWrap = pBtn.closest("[data-phoneme-demo]");
      if (!pWrap) return;
      var sEl = pWrap.querySelector("[data-p-sym]");
      var wEl = pWrap.querySelector("[data-p-word]");
      var cEl = pWrap.querySelector("[data-p-cue]");
      var pPlayS = pWrap.querySelector("[data-p-play-sound]");
      var pPlay55 = pWrap.querySelector("[data-p-play-slow]");
      var pPlayW = pWrap.querySelector("[data-p-play-word]");
      var sUrl = pBtn.getAttribute("data-sound-src") || "";
      var wUrl = pBtn.getAttribute("data-word-src") || "";
      if (sEl) sEl.textContent = pBtn.getAttribute("data-sym") || "";
      if (wEl) wEl.textContent = pBtn.getAttribute("data-word") || "";
      if (cEl) cEl.textContent = pBtn.getAttribute("data-cue") || "";
      if (pPlayS) pPlayS.setAttribute("data-audio-src", sUrl);
      if (pPlay55) pPlay55.setAttribute("data-audio-src", sUrl);
      if (pPlayW) pPlayW.setAttribute("data-audio-src", wUrl);
      var pSibs = pWrap.querySelectorAll("[data-phoneme-idx]");
      for (var k = 0; k < pSibs.length; k++) {
        pSibs[k].setAttribute("aria-selected", pSibs[k] === pBtn ? "true" : "false");
      }
      if (sUrl) playStudioAudio(sUrl, "1.0", pPlayS);
    }
  });
})();
