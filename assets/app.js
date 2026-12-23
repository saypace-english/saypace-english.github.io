/* Saypace: Spoken English — Zero-Dependency Interactive Engine (v9: 45-Page 32-Lang Smart Sync + Lazy Pillar i18n + Studio Audio) */
(function () {
  "use strict";

  var html = document.documentElement;
  var ROOT_PREFIX = html.getAttribute("data-root") || "";
  var PAGE_LANG = html.getAttribute("data-page-lang") || "en";
  var ASSET_VER = html.getAttribute("data-asset-ver") || "9";
  var IS_BETA_PAGE = html.getAttribute("data-beta-page") === "true";
  var LEGAL_PAGE_TYPE = html.getAttribute("data-legal-page") || "";
  var PILLAR_SLUG = html.getAttribute("data-pillar-slug") || "";
  var IS_PILLAR_PAGE = Boolean(PILLAR_SLUG);
  var IS_DYNAMIC_PAGE = IS_BETA_PAGE || Boolean(LEGAL_PAGE_TYPE) || IS_PILLAR_PAGE;
  var IS_HOME_PAGE = !IS_DYNAMIC_PAGE;
  var IS_FILE_PROTO = window.location.protocol === "file:";
  var SUPPORT_EMAIL = "phoenixglobalstudios@gmail.com";

  var THEME_ORDER = ["midnight", "dawn", "parchment"];
  var THEME_META_COLOR = {
    midnight: "#0D1017",
    dawn: "#FAF7F2",
    parchment: "#F4EFE4"
  };

  /* 32-language routing & non-intrusive suggestion metadata:
     [url_slug, prompt_text, button_label, dir, html_lang, native_label] */
  var SYNC_PROMPTS = {
    "en":     ["",       "Switch to English (US)?",               "Use English",      "ltr", "en",      "English (US)"],
    "zh-cn":  ["zh-cn",  "检测到简体中文系统，切换至中文页面？", "切换简体中文",     "ltr", "zh-Hans", "简体中文"],
    "zh-tw":  ["zh-tw",  "偵測到繁體中文系統，切換至繁體中文頁？", "切換繁體中文",     "ltr", "zh-Hant", "繁體中文"],
    "es-419": ["es-419", "¿Cambiar a Español (Latinoamérica)?",   "Ver en Español",   "ltr", "es-419",  "Español (LatAm)"],
    "pt-br":  ["pt-br",  "Mudar para Português (Brasil)?",        "Ver em Português", "ltr", "pt-br",   "Português (Brasil)"],
    "ja":     ["ja",     "日本語ページに切り替えますか？",         "日本語で見る",     "ltr", "ja",      "日本語"],
    "ko":     ["ko",     "한국어 페이지로 전환할까요?",            "한국어로 보기",    "ltr", "ko",      "한국어"],
    "de":     ["de",     "Zur deutschen Version wechseln?",       "Auf Deutsch",      "ltr", "de",      "Deutsch"],
    "fr":     ["fr",     "Passer à la version française ?",       "Voir en Français", "ltr", "fr",      "Français"],
    "it":     ["it",     "Passare alla versione in italiano?",    "Vai all'Italiano", "ltr", "it",      "Italiano"],
    "vi":     ["vi",     "Chuyển sang phiên bản Tiếng Việt?",     "Xem Tiếng Việt",   "ltr", "vi",      "Tiếng Việt"],
    "th":     ["th",     "สลับเป็นหน้าภาษาไทยหรือไม่?",            "ดูเป็นภาษาไทย",    "ltr", "th",      "ไทย"],
    "id":     ["id",     "Beralih ke Bahasa Indonesia?",          "Buka Indonesia",   "ltr", "id",      "Bahasa Indonesia"],
    "fil":    ["fil",    "Lumipat sa Filipino?",                  "Gamitin Filipino", "ltr", "fil",     "Filipino"],
    "ms":     ["ms",     "Tukar ke Bahasa Melayu?",               "Guna Melayu",      "ltr", "ms",      "Bahasa Melayu"],
    "ru":     ["ru",     "Переключить на русский?",               "На русском",       "ltr", "ru",      "Русский"],
    "hi":     ["hi",     "क्या हिन्दी में देखना चाहते हैं?",        "हिन्दी चुनें",       "ltr", "hi",      "हिन्दी"],
    "bn":     ["bn",     "বাংলায় দেখতে চান?",                     "বাংলা বেছে নিন",    "ltr", "bn",      "বাংলা"],
    "mr":     ["mr",     "मराठीत पाहायचे का?",                     "मराठी निवडा",      "ltr", "mr",      "मराठी"],
    "te":     ["te",     "తెలుగులోకి మారాలా?",                    "తెలుగు ఎంచుకోండి", "ltr", "te",      "తెలుగు"],
    "ta":     ["ta",     "தமிழ் பதிப்புக்கு மாறவா?",              "தமிழ் தேர்வு",      "ltr", "ta",      "தமிழ்"],
    "gu":     ["gu",     "ગુજરાતીમાં જોવું છે?",                   "ગુજરાતી પસંદ કરો", "ltr", "gu",      "ગુજરાતી"],
    "kn":     ["kn",     "ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸುವುದೇ?",               "ಕನ್ನಡ ಆಯ್ಕೆ",      "ltr", "kn",      "ಕನ್ನಡ"],
    "pa":     ["pa",     "ਪੰਜਾਬੀ ਵਿੱਚ ਦੇਖਣਾ ਚਾਹੁੰਦੇ ਹੋ?",          "ਪੰਜਾਬੀ ਚੁਣੋ",      "ltr", "pa",      "ਪੰਜਾਬੀ"],
    "ur":     ["ur",     "اردو ورژن پر جائیں؟",                   "اردو منتخب کریں",  "rtl", "ur",      "اردو"],
    "ar":     ["ar",     "هل تريد التبديل إلى العربية؟",          "عرض بالعربية",     "rtl", "ar",      "العربية"],
    "fa":     ["fa",     "نمایش به زبان فارسی؟",                  "انتخاب فارسی",     "rtl", "fa",      "فارسی"],
    "tr":     ["tr",     "Türkçe sürüme geçilsin mi?",            "Türkçe'ye Geç",    "ltr", "tr",      "Türkçe"],
    "pl":     ["pl",     "Przełączyć na język polski?",           "Wybierz Polski",   "ltr", "pl",      "Polski"],
    "uk":     ["uk",     "Перейти на українську?",                "Українською",      "ltr", "uk",      "Українська"],
    "nl":     ["nl",     "Overschakelen naar Nederlands?",        "Naar Nederlands",  "ltr", "nl",      "Nederlands"],
    "sw":     ["sw",     "Badilisha kwenda Kiswahili?",           "Tumia Kiswahili",  "ltr", "sw",      "Kiswahili"]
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

  function getSearchParams() {
    try { return new URLSearchParams(window.location.search); } catch (e) { return null; }
  }
  function getQueryLang() {
    var qs = getSearchParams();
    return qs ? normalizeLocaleCode(qs.get("lang")) : null;
  }
  function isQueryManual() {
    var qs = getSearchParams();
    return Boolean(qs && qs.get("m") === "1");
  }
  function getManualLang() {
    return normalizeLocaleCode(safeStorageGet(localStorage, "saypace_lang_manual"));
  }
  function setManualLang(code) {
    if (!code) return;
    safeStorageSet(localStorage, "saypace_lang_manual", code);
    safeStorageRemove(sessionStorage, "saypace_sync_dismissed");
  }
  function clearManualLang() {
    safeStorageRemove(localStorage, "saypace_lang_manual");
    safeStorageRemove(sessionStorage, "saypace_sync_dismissed");
  }

  function homeHrefForCode(code) {
    var meta = SYNC_PROMPTS[code];
    if (!meta || !meta[0]) return "/";
    return "/" + meta[0] + "/";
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

  /* Append ?lang=... ONLY on local file:/// so Chrome's isolated file:// origins preserve language seamlessly */
  function buildNavUrl(rawHref, langCode, isManual) {
    var base = IS_FILE_PROTO ? resolveHref(rawHref) : rawHref;
    if (!IS_FILE_PROTO || !langCode) return base;
    var hashIdx = base.indexOf("#");
    var hash = hashIdx >= 0 ? base.slice(hashIdx) : "";
    var noHash = hashIdx >= 0 ? base.slice(0, hashIdx) : base;
    var qIdx = noHash.indexOf("?");
    var pathPart = qIdx >= 0 ? noHash.slice(0, qIdx) : noHash;
    var qs = new URLSearchParams(qIdx >= 0 ? noHash.slice(qIdx + 1) : "");
    qs.set("lang", langCode);
    if (isManual) qs.set("m", "1");
    else qs.delete("m");
    return pathPart + "?" + qs.toString() + hash;
  }

  var activeLangState = PAGE_LANG;
  var isManualState = Boolean(getManualLang()) || isQueryManual();

  function syncInternalLinks(code) {
    activeLangState = code || "en";
    var homeHref = homeHrefForCode(activeLangState);
    var homeLinks = document.querySelectorAll("[data-home-link], [data-beta-home], [data-legal-home]");
    for (var i = 0; i < homeLinks.length; i++) {
      homeLinks[i].setAttribute("href", homeHref);
    }
    var brandLink = document.querySelector(".site-header .brand");
    if (brandLink) {
      brandLink.setAttribute("href", homeHref);
    }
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

    var listNodes = document.querySelectorAll("[data-beta-list]");
    for (var ln = 0; ln < listNodes.length; ln++) {
      var listKey = listNodes[ln].getAttribute("data-beta-list");
      var arr = listKey && Array.isArray(d[listKey]) ? d[listKey] : null;
      if (arr && arr.length) {
        while (listNodes[ln].firstChild) listNodes[ln].removeChild(listNodes[ln].firstChild);
        for (var liIdx = 0; liIdx < arr.length; liIdx++) {
          var li = document.createElement("li");
          li.textContent = arr[liIdx];
          listNodes[ln].appendChild(li);
        }
      }
    }

    if (Array.isArray(d.faq_items) && d.faq_items.length) {
      var faqQs = document.querySelectorAll("[data-beta-faq-q]");
      for (var fq = 0; fq < faqQs.length; fq++) {
        var qi = parseInt(faqQs[fq].getAttribute("data-beta-faq-q"), 10);
        if (!isNaN(qi) && d.faq_items[qi] && d.faq_items[qi][0]) {
          faqQs[fq].textContent = d.faq_items[qi][0];
        }
      }
      var faqAs = document.querySelectorAll("[data-beta-faq-a]");
      for (var fa = 0; fa < faqAs.length; fa++) {
        var ai = parseInt(faqAs[fa].getAttribute("data-beta-faq-a"), 10);
        if (!isNaN(ai) && d.faq_items[ai] && d.faq_items[ai][1]) {
          faqAs[fa].textContent = d.faq_items[ai][1];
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
    var fgImgsLoc = document.querySelectorAll("[data-localized-fg-img]");
    for (var fl = 0; fl < fgImgsLoc.length; fl++) {
      fgImgsLoc[fl].setAttribute("src", ROOT_PREFIX + "assets/fg/" + code + ".webp?v=" + ASSET_VER);
    }
    var betaCanonicalUrl = "https://saypace-english.github.io/beta/" + (code && code !== "en" ? "?lang=" + encodeURIComponent(code) : "");
    var chromeLink = document.getElementById("beta-open-chrome");
    if (chromeLink) {
      var intentPath = "saypace-english.github.io/beta/" + (code && code !== "en" ? "?lang=" + encodeURIComponent(code) : "");
      chromeLink.setAttribute(
        "href",
        "intent://" + intentPath + "#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=" + encodeURIComponent(betaCanonicalUrl) + ";end"
      );
    }
    var copyBtn = document.getElementById("beta-copy-link");
    if (copyBtn) {
      copyBtn.setAttribute("data-copy-url", betaCanonicalUrl);
      copyBtn.setAttribute("data-copy-done", d.copy_done || "Link Copied! Paste in Chrome");
      copyBtn.setAttribute("data-copy-orig", d.copy_cta || "Copy Link for Chrome");
      if (!copyBtn._saypaceBound) {
        copyBtn._saypaceBound = true;
        copyBtn.addEventListener("click", function () {
          var targetUrl = copyBtn.getAttribute("data-copy-url") || window.location.href;
          var doneTxt = copyBtn.getAttribute("data-copy-done") || "Copied!";
          var origTxt = copyBtn.getAttribute("data-copy-orig") || "Copy Link";
          var span = copyBtn.querySelector("span") || copyBtn;
          function showCopied() {
            span.textContent = doneTxt;
            setTimeout(function () { span.textContent = origTxt; }, 2600);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(targetUrl).then(showCopied, function () {
              try {
                var ta = document.createElement("textarea");
                ta.value = targetUrl;
                ta.style.position = "fixed";
                ta.style.opacity = "0";
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                document.body.removeChild(ta);
                showCopied();
              } catch (e) {}
            });
          } else {
            try {
              var ta2 = document.createElement("textarea");
              ta2.value = targetUrl;
              ta2.style.position = "fixed";
              ta2.style.opacity = "0";
              document.body.appendChild(ta2);
              ta2.select();
              document.execCommand("copy");
              document.body.removeChild(ta2);
              showCopied();
            } catch (e2) {}
          }
        });
      }
    }
    var webviewCard = document.getElementById("beta-webview-card");
    if (webviewCard && /FBAN|FBAV|Instagram|Line\/|MicroMessenger|BytedanceWebview|TikTok|; wv\)/i.test(navigator.userAgent || "")) {
      webviewCard.classList.add("is-webview");
    }
    var syncBtn = document.getElementById("beta-sync-timer-btn");
    var syncStatus = document.getElementById("beta-sync-status");
    if (syncBtn && syncStatus) {
      syncBtn.setAttribute("data-timer-running", d.s2_timer_running || "Google Play syncing\u2026 {t} left (bookmark this page)");
      syncBtn.setAttribute("data-timer-done", d.s2_timer_done || "20 min reached! Close & reopen Google Play Store, then tap Download below.");
      function renderSyncTimer() {
        var rawUntil = parseInt(safeStorageGet(localStorage, "saypace_sync_until") || "0", 10);
        if (!rawUntil || isNaN(rawUntil)) {
          syncStatus.hidden = true;
          syncStatus.classList.remove("is-done");
          return;
        }
        var remSec = Math.ceil((rawUntil - Date.now()) / 1000);
        syncStatus.hidden = false;
        if (remSec <= 0) {
          syncStatus.textContent = "\u2705 " + (syncBtn.getAttribute("data-timer-done") || "");
          syncStatus.classList.add("is-done");
          if (window._saypaceSyncInterval) {
            clearInterval(window._saypaceSyncInterval);
            window._saypaceSyncInterval = null;
          }
          return;
        }
        var mins = Math.floor(remSec / 60);
        var secs = remSec % 60;
        var fmt = (mins < 10 ? "0" : "") + mins + ":" + (secs < 10 ? "0" : "") + secs;
        var tpl = syncBtn.getAttribute("data-timer-running") || "{t}";
        syncStatus.textContent = "\u23F3 " + tpl.replace("{t}", fmt);
        syncStatus.classList.remove("is-done");
      }
      if (!syncBtn._saypaceTimerBound) {
        syncBtn._saypaceTimerBound = true;
        syncBtn.addEventListener("click", function () {
          var targetTs = Date.now() + 20 * 60 * 1000;
          safeStorageSet(localStorage, "saypace_sync_until", String(targetTs));
          renderSyncTimer();
          if (window._saypaceSyncInterval) clearInterval(window._saypaceSyncInterval);
          window._saypaceSyncInterval = setInterval(renderSyncTimer, 1000);
        });
      }
      renderSyncTimer();
      var existingUntil = parseInt(safeStorageGet(localStorage, "saypace_sync_until") || "0", 10);
      if (existingUntil > Date.now() && !window._saypaceSyncInterval) {
        window._saypaceSyncInterval = setInterval(renderSyncTimer, 1000);
      }
    }
    syncInternalLinks(code);
  }

  /* =========================================================
     3. PRIVACY.HTML & TERMS.HTML 32-LANG IN-PLACE LEGAL READER
        (Raw SSR HTML stays 100% binding English for Play bots;
         auto-syncs to user's device/chosen language with 1-click
         toggle back to Binding English Original!)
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

    var menuLinks = document.querySelectorAll(".lang-menu a[data-pick-lang]");
    for (var m = 0; m < menuLinks.length; m++) {
      if (menuLinks[m].getAttribute("data-pick-lang") === code) {
        menuLinks[m].setAttribute("aria-current", "true");
      } else {
        menuLinks[m].removeAttribute("aria-current");
      }
    }
    var fgImgsLoc = document.querySelectorAll("[data-localized-fg-img]");
    for (var fl = 0; fl < fgImgsLoc.length; fl++) {
      fgImgsLoc[fl].setAttribute("src", ROOT_PREFIX + "assets/fg/" + code + ".webp?v=" + ASSET_VER);
    }
    syncInternalLinks(code);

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
     4. FULL 32-LANGUAGE LAZY IN-PLACE PILLAR ENGINE (ALL 10 PILLARS)
        (Zero extra HTML URLs · Zero bytes for EN/bots · Works on https:// & file:///)
     ========================================================= */
  var pillarEnglishSnapshot = null;
  var pendingPillarLang = null;

  function capturePillarEnglishSnapshot() {
    if (pillarEnglishSnapshot || !IS_PILLAR_PAGE) return;
    var snap = {
      title: document.title,
      uiText: [],
      pageText: [],
      h2Text: [],
      pText: [],
      liB: [],
      liT: [],
      thText: [],
      tdText: [],
      hubCards: [],
      fHubTitles: [],
      colLabels: [],
      phrases: [],
      ipaTiles: [],
      rthCards: [],
      flaptArt: (document.querySelector("[data-flapt-art]") || {}).textContent || "",
      flaptTip: (document.querySelector("[data-flapt-tip]") || {}).textContent || ""
    };
    var uiEls = document.querySelectorAll("[data-pi-ui]");
    for (var i = 0; i < uiEls.length; i++) snap.uiText.push(uiEls[i].textContent);
    var pEls = document.querySelectorAll("[data-pi-page]");
    for (var j = 0; j < pEls.length; j++) snap.pageText.push(pEls[j].textContent);
    var h2Els = document.querySelectorAll("[data-pi-h2]");
    for (var h = 0; h < h2Els.length; h++) snap.h2Text.push(h2Els[h].textContent);
    var parEls = document.querySelectorAll("[data-pi-p]");
    for (var pp = 0; pp < parEls.length; pp++) snap.pText.push(parEls[pp].textContent);
    var lbEls = document.querySelectorAll("[data-pi-li-b]");
    for (var lb = 0; lb < lbEls.length; lb++) snap.liB.push(lbEls[lb].textContent);
    var ltEls = document.querySelectorAll("[data-pi-li-t]");
    for (var lt = 0; lt < ltEls.length; lt++) snap.liT.push(ltEls[lt].textContent);
    var thEls = document.querySelectorAll("[data-pi-th]");
    for (var th = 0; th < thEls.length; th++) snap.thText.push(thEls[th].textContent);
    var tdEls = document.querySelectorAll("[data-pi-td]");
    for (var td = 0; td < tdEls.length; td++) {
      snap.tdText.push([tdEls[td].textContent, tdEls[td].getAttribute("data-label") || ""]);
    }
    var hubEls = document.querySelectorAll("[data-hub-slug]");
    for (var hb = 0; hb < hubEls.length; hb++) {
      var hTag = hubEls[hb].querySelector(".pillar-link-tag");
      var hStr = hubEls[hb].querySelector("strong");
      var hSub = hubEls[hb].querySelector("[data-hub-sub]");
      snap.hubCards.push([
        hTag ? hTag.textContent : "",
        hStr ? hStr.textContent : "",
        hSub ? hSub.textContent : ""
      ]);
    }
    var fHubEls = document.querySelectorAll("[data-pi-hub-title]");
    for (var fh = 0; fh < fHubEls.length; fh++) snap.fHubTitles.push(fHubEls[fh].textContent);
    var colLblEls = document.querySelectorAll("[data-pi-th-col]");
    for (var cl = 0; cl < colLblEls.length; cl++) snap.colLabels.push(colLblEls[cl].getAttribute("data-label") || "");
    var phrEls = document.querySelectorAll("[data-phrase-id]");
    for (var ph = 0; ph < phrEls.length; ph++) {
      var tipEl = phrEls[ph].querySelector(".phrase-tip");
      snap.phrases.push(tipEl ? tipEl.textContent : "");
    }
    var tileEls = document.querySelectorAll("[data-ipa-tile]");
    for (var ti = 0; ti < tileEls.length; ti++) {
      snap.ipaTiles.push([
        tileEls[ti].getAttribute("data-ipa-art") || "",
        tileEls[ti].getAttribute("data-ipa-tip") || "",
        tileEls[ti].getAttribute("data-ipa-contrast") || ""
      ]);
    }
    var rthEls = document.querySelectorAll("[data-rth-idx]");
    for (var rt = 0; rt < rthEls.length; rt++) {
      var rMeta = rthEls[rt].querySelector("[data-rth-meta]");
      var rTip = rthEls[rt].querySelector("[data-rth-tip]");
      snap.rthCards.push([rMeta ? rMeta.textContent : "", rTip ? rTip.textContent : ""]);
    }
    pillarEnglishSnapshot = snap;
  }

  function refreshActiveIpaInspectorFromSelectedTile() {
    var activeTile = document.querySelector('[data-ipa-tile][aria-pressed="true"]');
    if (!activeTile) return;
    var chart = activeTile.closest("[data-ipa-chart]") || document;
    var elArt = chart.querySelector("[data-ins-art]");
    var elCon = chart.querySelector("[data-ins-contrast]");
    var elTip = chart.querySelector("[data-ins-tip]");
    if (elArt) elArt.textContent = activeTile.getAttribute("data-ipa-art") || "";
    if (elCon) elCon.textContent = activeTile.getAttribute("data-ipa-contrast") || "";
    if (elTip) elTip.textContent = activeTile.getAttribute("data-ipa-tip") || "";
  }

  function restorePillarEnglish() {
    if (!IS_PILLAR_PAGE) return;
    html.setAttribute("lang", "en");
    html.setAttribute("dir", "ltr");
    html.setAttribute("data-page-lang", "en");

    var lblEl = document.querySelector("[data-pillar-lang-label]");
    if (lblEl) lblEl.textContent = "English (US) ▾";
    var pillEl = document.querySelector("[data-pillar-active-pill]");
    if (pillEl) pillEl.textContent = "English (US)";

    var menuLinks = document.querySelectorAll(".lang-menu a[data-pick-lang]");
    for (var m = 0; m < menuLinks.length; m++) {
      if (menuLinks[m].getAttribute("data-pick-lang") === "en") menuLinks[m].setAttribute("aria-current", "true");
      else menuLinks[m].removeAttribute("aria-current");
    }

    if (pillarEnglishSnapshot) {
      var s = pillarEnglishSnapshot;
      document.title = s.title;
      var uiEls = document.querySelectorAll("[data-pi-ui]");
      for (var i = 0; i < uiEls.length; i++) if (s.uiText[i] !== undefined) uiEls[i].textContent = s.uiText[i];
      var tBtns = document.querySelectorAll("[data-pi-theme]");
      var enThemes = ["Midnight", "Dawn", "Parchment"];
      for (var tb = 0; tb < tBtns.length; tb++) {
        var tidx = parseInt(tBtns[tb].getAttribute("data-pi-theme"), 10);
        if (!isNaN(tidx) && enThemes[tidx]) tBtns[tb].textContent = enThemes[tidx];
      }
      applyTheme(html.getAttribute("data-theme") || "midnight");

      var pEls = document.querySelectorAll("[data-pi-page]");
      for (var j = 0; j < pEls.length; j++) if (s.pageText[j] !== undefined) pEls[j].textContent = s.pageText[j];
      var h2Els = document.querySelectorAll("[data-pi-h2]");
      for (var h = 0; h < h2Els.length; h++) if (s.h2Text[h] !== undefined) h2Els[h].textContent = s.h2Text[h];
      var parEls = document.querySelectorAll("[data-pi-p]");
      for (var pp = 0; pp < parEls.length; pp++) if (s.pText[pp] !== undefined) parEls[pp].textContent = s.pText[pp];
      var lbEls = document.querySelectorAll("[data-pi-li-b]");
      for (var lb = 0; lb < lbEls.length; lb++) if (s.liB[lb] !== undefined) lbEls[lb].textContent = s.liB[lb];
      var ltEls = document.querySelectorAll("[data-pi-li-t]");
      for (var lt = 0; lt < ltEls.length; lt++) if (s.liT[lt] !== undefined) ltEls[lt].textContent = s.liT[lt];
      var thEls = document.querySelectorAll("[data-pi-th]");
      for (var th = 0; th < thEls.length; th++) if (s.thText[th] !== undefined) thEls[th].textContent = s.thText[th];
      var tdEls = document.querySelectorAll("[data-pi-td]");
      for (var td = 0; td < tdEls.length; td++) {
        if (s.tdText[td]) {
          tdEls[td].textContent = s.tdText[td][0];
          if (s.tdText[td][1]) tdEls[td].setAttribute("data-label", s.tdText[td][1]);
        }
      }
      var hubEls = document.querySelectorAll("[data-hub-slug]");
      for (var hb = 0; hb < hubEls.length; hb++) {
        if (s.hubCards[hb]) {
          var hTag = hubEls[hb].querySelector(".pillar-link-tag");
          var hStr = hubEls[hb].querySelector("strong");
          var hSub = hubEls[hb].querySelector("[data-hub-sub]");
          if (hTag) hTag.textContent = s.hubCards[hb][0];
          if (hStr) hStr.textContent = s.hubCards[hb][1];
          if (hSub) hSub.textContent = s.hubCards[hb][2];
        }
      }
      var fHubEls = document.querySelectorAll("[data-pi-hub-title]");
      for (var fh = 0; fh < fHubEls.length; fh++) {
        if (s.fHubTitles[fh] !== undefined) fHubEls[fh].textContent = s.fHubTitles[fh];
      }
      var colLblEls = document.querySelectorAll("[data-pi-th-col]");
      for (var cl = 0; cl < colLblEls.length; cl++) {
        if (s.colLabels[cl]) colLblEls[cl].setAttribute("data-label", s.colLabels[cl]);
      }
      var phrEls = document.querySelectorAll("[data-phrase-id]");
      for (var ph = 0; ph < phrEls.length; ph++) {
        var natEl = phrEls[ph].querySelector("[data-phrase-trans]");
        if (natEl) { natEl.textContent = ""; natEl.setAttribute("hidden", "hidden"); }
        var tipEl = phrEls[ph].querySelector(".phrase-tip");
        if (tipEl && s.phrases[ph] !== undefined) tipEl.textContent = s.phrases[ph];
      }
      var tileEls = document.querySelectorAll("[data-ipa-tile]");
      for (var ti = 0; ti < tileEls.length; ti++) {
        if (s.ipaTiles[ti]) {
          tileEls[ti].setAttribute("data-ipa-art", s.ipaTiles[ti][0]);
          tileEls[ti].setAttribute("data-ipa-tip", s.ipaTiles[ti][1]);
          tileEls[ti].setAttribute("data-ipa-contrast", s.ipaTiles[ti][2]);
        }
      }
      refreshActiveIpaInspectorFromSelectedTile();
      var rthEls = document.querySelectorAll("[data-rth-idx]");
      for (var rt = 0; rt < rthEls.length; rt++) {
        if (s.rthCards[rt]) {
          var rMeta = rthEls[rt].querySelector("[data-rth-meta]");
          var rTip = rthEls[rt].querySelector("[data-rth-tip]");
          if (rMeta) rMeta.textContent = s.rthCards[rt][0];
          if (rTip) rTip.textContent = s.rthCards[rt][1];
        }
      }
      var fArt = document.querySelector("[data-flapt-art]");
      var fTip = document.querySelector("[data-flapt-tip]");
      if (fArt && s.flaptArt) fArt.textContent = s.flaptArt;
      if (fTip && s.flaptTip) fTip.textContent = s.flaptTip;
    }
    var fgImgsEn = document.querySelectorAll("[data-localized-fg-img]");
    for (var fi = 0; fi < fgImgsEn.length; fi++) {
      fgImgsEn[fi].setAttribute("src", ROOT_PREFIX + "assets/fg/en.webp?v=" + ASSET_VER);
    }
    syncInternalLinks("en");
  }

  function applyPillarPackNow(code) {
    var store = window.SAYPACE_PILLAR_I18N;
    if (!IS_PILLAR_PAGE || !store || !store[code]) return;
    capturePillarEnglishSnapshot();

    var pack = store[code];
    var meta = pack.meta || {};
    var ui = pack.ui || {};
    var page = (pack.pages && pack.pages[PILLAR_SLUG]) || {};
    var phList = pack.ph || [];
    var phrases = pack.phrases || {};

    html.setAttribute("lang", meta.html_lang || code);
    html.setAttribute("dir", meta.dir || "ltr");
    html.setAttribute("data-page-lang", code);
    if (page.title) document.title = page.title;

    var nativeLabel = meta.native_label || (SYNC_PROMPTS[code] && SYNC_PROMPTS[code][5]) || code;
    var lblEl = document.querySelector("[data-pillar-lang-label]");
    if (lblEl) lblEl.textContent = nativeLabel + " ▾";
    var pillEl = document.querySelector("[data-pillar-active-pill]");
    if (pillEl) pillEl.textContent = nativeLabel;

    var menuLinks = document.querySelectorAll(".lang-menu a[data-pick-lang]");
    for (var m = 0; m < menuLinks.length; m++) {
      if (menuLinks[m].getAttribute("data-pick-lang") === code) menuLinks[m].setAttribute("aria-current", "true");
      else menuLinks[m].removeAttribute("aria-current");
    }

    var uiEls = document.querySelectorAll("[data-pi-ui]");
    for (var i = 0; i < uiEls.length; i++) {
      var uk = uiEls[i].getAttribute("data-pi-ui");
      if (uk && typeof ui[uk] === "string") uiEls[i].textContent = ui[uk];
    }

    if (ui.themes && ui.themes.length === 3) {
      var tBtns = document.querySelectorAll("[data-pi-theme]");
      for (var tb = 0; tb < tBtns.length; tb++) {
        var tidx = parseInt(tBtns[tb].getAttribute("data-pi-theme"), 10);
        if (!isNaN(tidx) && ui.themes[tidx]) tBtns[tb].textContent = ui.themes[tidx];
      }
      applyTheme(html.getAttribute("data-theme") || "midnight");
    }

    var pEls = document.querySelectorAll("[data-pi-page]");
    for (var j = 0; j < pEls.length; j++) {
      var pk = pEls[j].getAttribute("data-pi-page");
      if (pk && typeof page[pk] === "string") pEls[j].textContent = page[pk];
    }

    if (page.h2) {
      var h2Els = document.querySelectorAll("[data-pi-h2]");
      for (var h = 0; h < h2Els.length; h++) {
        var hi = parseInt(h2Els[h].getAttribute("data-pi-h2"), 10);
        if (!isNaN(hi) && page.h2[hi]) h2Els[h].textContent = page.h2[hi];
      }
    }

    if (page.p) {
      var parEls = document.querySelectorAll("[data-pi-p]");
      for (var pp = 0; pp < parEls.length; pp++) {
        var pi = parseInt(parEls[pp].getAttribute("data-pi-p"), 10);
        if (!isNaN(pi) && page.p[pi]) parEls[pp].textContent = page.p[pi];
      }
    }

    if (page.li) {
      var lbEls = document.querySelectorAll("[data-pi-li-b]");
      for (var lb = 0; lb < lbEls.length; lb++) {
        var lbi = parseInt(lbEls[lb].getAttribute("data-pi-li-b"), 10);
        if (!isNaN(lbi) && page.li[lbi] && page.li[lbi][0]) lbEls[lb].textContent = page.li[lbi][0];
      }
      var ltEls = document.querySelectorAll("[data-pi-li-t]");
      for (var lt = 0; lt < ltEls.length; lt++) {
        var lti = parseInt(ltEls[lt].getAttribute("data-pi-li-t"), 10);
        if (!isNaN(lti) && page.li[lti] && page.li[lti][1]) ltEls[lt].textContent = page.li[lti][1];
      }
    }

    if (page.th) {
      var thEls = document.querySelectorAll("[data-pi-th]");
      for (var th = 0; th < thEls.length; th++) {
        var thi = parseInt(thEls[th].getAttribute("data-pi-th"), 10);
        if (!isNaN(thi) && page.th[thi]) thEls[th].textContent = page.th[thi];
      }
      var colLblEls = document.querySelectorAll("[data-pi-th-col]");
      for (var cl = 0; cl < colLblEls.length; cl++) {
        var clIdx = parseInt(colLblEls[cl].getAttribute("data-pi-th-col") || "", 10);
        if (!isNaN(clIdx) && page.th[clIdx]) {
          colLblEls[cl].setAttribute("data-label", page.th[clIdx]);
        }
      }
    }

    if (page.td) {
      var tdEls = document.querySelectorAll("[data-pi-td]");
      for (var td = 0; td < tdEls.length; td++) {
        var coord = (tdEls[td].getAttribute("data-pi-td") || "").split("_");
        var rIdx = parseInt(coord[0], 10);
        var cIdx = parseInt(coord[1], 10);
        if (!isNaN(rIdx) && !isNaN(cIdx) && page.td[rIdx] && page.td[rIdx][cIdx]) {
          tdEls[td].textContent = page.td[rIdx][cIdx];
        }
      }
    }

    if (ui.hub) {
      var hubEls = document.querySelectorAll("[data-hub-slug]");
      for (var hb = 0; hb < hubEls.length; hb++) {
        var slug = hubEls[hb].getAttribute("data-hub-slug");
        var hArr = slug ? ui.hub[slug] : null;
        if (hArr && hArr.length === 3) {
          var hTag = hubEls[hb].querySelector(".pillar-link-tag");
          var hStr = hubEls[hb].querySelector("strong");
          var hSub = hubEls[hb].querySelector("[data-hub-sub]");
          if (hTag) hTag.textContent = hArr[0];
          if (hStr) hStr.textContent = hArr[1];
          if (hSub) hSub.textContent = hArr[2];
        }
      }
      var fHubEls = document.querySelectorAll("[data-pi-hub-title]");
      for (var fh = 0; fh < fHubEls.length; fh++) {
        var fSlug = fHubEls[fh].getAttribute("data-pi-hub-title");
        if (fSlug && ui.hub[fSlug] && ui.hub[fSlug][1]) {
          fHubEls[fh].textContent = ui.hub[fSlug][1];
        }
      }
    }

    var phrEls = document.querySelectorAll("[data-phrase-id]");
    for (var ph = 0; ph < phrEls.length; ph++) {
      var sid = phrEls[ph].getAttribute("data-phrase-id");
      var pair = sid ? phrases[sid] : null;
      if (pair) {
        var natEl = phrEls[ph].querySelector("[data-phrase-trans]");
        if (natEl && pair[0]) {
          natEl.textContent = pair[0];
          natEl.removeAttribute("hidden");
        }
        var tipEl = phrEls[ph].querySelector(".phrase-tip");
        if (tipEl && pair[1]) {
          tipEl.textContent = pair[1];
        }
      }
    }

    var tileEls = document.querySelectorAll("[data-ipa-tile]");
    for (var ti = 0; ti < tileEls.length; ti++) {
      var pIdx = parseInt(tileEls[ti].getAttribute("data-ipa-idx") || "", 10);
      if (!isNaN(pIdx) && phList[pIdx]) {
        tileEls[ti].setAttribute("data-ipa-art", phList[pIdx][0]);
        tileEls[ti].setAttribute("data-ipa-tip", phList[pIdx][1]);
        var baseCon = tileEls[ti].getAttribute("data-ipa-contrast-raw") || "";
        if (baseCon && ui.vs_label) {
          tileEls[ti].setAttribute("data-ipa-contrast", ui.vs_label + " " + baseCon);
        }
      }
    }
    refreshActiveIpaInspectorFromSelectedTile();

    var rthEls = document.querySelectorAll("[data-rth-idx]");
    for (var rt = 0; rt < rthEls.length; rt++) {
      var rIdx2 = parseInt(rthEls[rt].getAttribute("data-rth-idx") || "", 10);
      if (!isNaN(rIdx2) && phList[rIdx2]) {
        var rMeta = rthEls[rt].querySelector("[data-rth-meta]");
        var rTip = rthEls[rt].querySelector("[data-rth-tip]");
        var rConRaw = rthEls[rt].getAttribute("data-rth-contrast-raw") || "";
        if (rMeta) rMeta.textContent = phList[rIdx2][0] + (rConRaw ? " · " + (ui.contrast_label || "Contrast:") + " " + rConRaw : "");
        if (rTip) rTip.textContent = phList[rIdx2][1];
      }
    }

    var fArt = document.querySelector("[data-flapt-art]");
    var fTip = document.querySelector("[data-flapt-tip]");
    if (fArt && phList[44]) fArt.textContent = phList[44][0];
    if (fTip && phList[44]) fTip.textContent = phList[44][1];

    var fgImgsLoc = document.querySelectorAll("[data-localized-fg-img]");
    for (var fl = 0; fl < fgImgsLoc.length; fl++) {
      fgImgsLoc[fl].setAttribute("src", ROOT_PREFIX + "assets/fg/" + code + ".webp?v=" + ASSET_VER);
    }
    syncInternalLinks(code);
  }

  window.__saypacePillarReady = function (loadedCode) {
    if (pendingPillarLang === loadedCode) {
      applyPillarPackNow(loadedCode);
    }
  };

  function applyPillarLang(rawCode) {
    if (!IS_PILLAR_PAGE) return;
    var code = normalizeLocaleCode(rawCode) || "en";
    pendingPillarLang = code;
    if (code === "en") {
      restorePillarEnglish();
      return;
    }
    if (window.SAYPACE_PILLAR_I18N && window.SAYPACE_PILLAR_I18N[code]) {
      applyPillarPackNow(code);
      return;
    }
    var scriptId = "saypace-pillar-i18n-" + code;
    if (!document.getElementById(scriptId)) {
      var sc = document.createElement("script");
      sc.id = scriptId;
      sc.src = ROOT_PREFIX + "assets/i18n/pillars/" + code + ".js?v=" + ASSET_VER;
      sc.async = true;
      document.head.appendChild(sc);
    }
  }

  /* =========================================================
     5. UNIFIED 45-PAGE REAL-TIME GLOBAL LANGUAGE SYNC ENGINE
        (0 UA-sniffing · 0 Googlebot redirects on any of 44 URLs ·
         Automatic device-language sync + 1-click site-wide memory
         + cross-tab sync + live OS languagechange sync!)
     ========================================================= */
  function renderLangSyncBar(targetCode) {
    var existing = document.getElementById("saypace-lang-sync-bar");
    var meta = SYNC_PROMPTS[targetCode];
    if (!meta || targetCode === PAGE_LANG || IS_DYNAMIC_PAGE) {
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

    var destHref = buildNavUrl(homeHrefForCode(targetCode), targetCode, true);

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

  function safeNavigateHome(targetCode, isManual) {
    var guardKey = "saypace_nav_guard";
    var now = Date.now ? Date.now() : 0;
    var stamp = PAGE_LANG + "->" + targetCode;
    var prev = safeStorageGet(sessionStorage, guardKey) || "";
    if (prev) {
      var parts = prev.split("|");
      var prevTs = parseInt(parts[1] || "0", 10);
      if (parts[0] === stamp && now && prevTs && (now - prevTs) < 3000) {
        return;
      }
    }
    safeStorageSet(sessionStorage, guardKey, stamp + "|" + now);
    window.location.replace(buildNavUrl(homeHrefForCode(targetCode), targetCode, isManual));
  }

  function runLanguageSync(isLiveChange) {
    var detected = detectSystemLocale();
    var queryLang = getQueryLang();
    var queryManual = isQueryManual();
    var manual = getManualLang();

    if (isLiveChange) {
      /* User changed OS/browser language live -> override old manual lock & sync immediately! */
      clearManualLang();
      isManualState = false;
      if (IS_BETA_PAGE) {
        applyBetaLang(detected);
      } else if (LEGAL_PAGE_TYPE) {
        applyLegalLang(detected);
      } else if (IS_PILLAR_PAGE) {
        applyPillarLang(detected);
      } else if (detected !== PAGE_LANG) {
        safeNavigateHome(detected, false);
      } else {
        syncInternalLinks(PAGE_LANG);
      }
      return;
    }

    if (queryLang && queryManual) {
      setManualLang(queryLang);
      manual = queryLang;
    }
    isManualState = Boolean(manual) || queryManual;

    var target = queryLang || manual || detected;

    if (IS_BETA_PAGE) {
      applyBetaLang(target);
      return;
    }

    if (LEGAL_PAGE_TYPE) {
      applyLegalLang(target);
      return;
    }

    if (IS_PILLAR_PAGE) {
      applyPillarLang(target);
      return;
    }

    /* Static Homepages (root / + 31 localized /<slug>/) */
    if (PAGE_LANG === "en") {
      /* Root x-default homepage: Googlebot (en-US, empty storage) has target==="en" -> ZERO redirect!
         Non-English users or users with saved language preference auto-sync immediately! */
      if (target !== "en") {
        safeNavigateHome(target, Boolean(manual));
        return;
      }
      var fgImgsEn = document.querySelectorAll("[data-localized-fg-img]");
    for (var fi = 0; fi < fgImgsEn.length; fi++) {
      fgImgsEn[fi].setAttribute("src", ROOT_PREFIX + "assets/fg/en.webp?v=" + ASSET_VER);
    }
    syncInternalLinks("en");
      return;
    }

    /* Localized /zh-cn/ .. /sw/ homepages:
       - If user explicitly chose another language globally -> auto-sync immediately!
       - Never redirect away on bare navigator.language==="en" (protects Googlebot crawling all 31 locales!) */
    if (manual && manual !== PAGE_LANG) {
      safeNavigateHome(manual, true);
      return;
    }
    if (queryLang && queryManual && queryLang !== PAGE_LANG) {
      safeNavigateHome(queryLang, true);
      return;
    }

    syncInternalLinks(PAGE_LANG);
    var dismissed = safeStorageGet(sessionStorage, "saypace_sync_dismissed") === "1";
    if (!dismissed && detected !== PAGE_LANG && !manual) {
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
  window.addEventListener("storage", function (ev) {
    if (ev && ev.key === "saypace_lang_manual") {
      runLanguageSync(false);
    }
  });

  /* =========================================================
     6. SHARED SINGLE-INSTANCE LAZY STUDIO AUDIO PLAYER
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
     7. UNIFIED INTERACTIVE CLICK DELEGATION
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

    /* Open 32-language switcher from hero pill trigger on pillar, /beta/, or legal pages */
    if (ev.target.closest("[data-open-lang-switcher]")) {
      var sw = document.querySelector(".lang-switcher");
      if (sw) sw.setAttribute("open", "open");
      return;
    }

    /* Legal 1-click native suggestion or temporary toggle to binding English original */
    var applyLegalBtn = ev.target.closest("[data-apply-legal-lang]");
    if (applyLegalBtn && LEGAL_PAGE_TYPE) {
      var targetLeg = applyLegalBtn.getAttribute("data-apply-legal-lang") || "en";
      applyLegalLang(targetLeg);
      return;
    }

    /* Explicit user language selection (header dropdown, footer languages, or sync bar)
       Applies GLOBALLY across ALL 45 pages immediately! */
    var pickLang = ev.target.closest("[data-pick-lang]");
    if (pickLang) {
      var picked = normalizeLocaleCode(pickLang.getAttribute("data-pick-lang"));
      if (picked) {
        setManualLang(picked);
        isManualState = true;
        var swEl = document.querySelector(".lang-switcher");
        if (swEl) swEl.removeAttribute("open");

        if (IS_DYNAMIC_PAGE) {
          ev.preventDefault();
          if (IS_BETA_PAGE) applyBetaLang(picked);
          else if (LEGAL_PAGE_TYPE) applyLegalLang(picked);
          else if (IS_PILLAR_PAGE) applyPillarLang(picked);
          if (!IS_FILE_PROTO && window.history && window.history.replaceState) {
            try {
              window.history.replaceState(null, "", window.location.pathname);
            } catch (e) {}
          }
          return;
        }

        /* On static homepage */
        if (picked === PAGE_LANG) {
          ev.preventDefault();
          syncInternalLinks(picked);
          var oldBar2 = document.getElementById("saypace-lang-sync-bar");
          if (oldBar2) oldBar2.remove();
          return;
        }
        ev.preventDefault();
        window.location.href = buildNavUrl(homeHrefForCode(picked), picked, true);
        return;
      }
    }

    /* Local file:// click adapter preserving active language + ?query & #hash */
    if (IS_FILE_PROTO) {
      var anchor = ev.target.closest("a[href]");
      if (anchor) {
        var rawHref = anchor.getAttribute("href");
        if (rawHref && rawHref.charAt(0) === "/" && rawHref.charAt(1) !== "/") {
          ev.preventDefault();
          window.location.href = buildNavUrl(rawHref, activeLangState, isManualState);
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
