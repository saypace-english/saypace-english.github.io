/* Saypace Zero-Framework Progressive Enhancement (v4) — Android Bezel Switcher, Local file:// Click Adapter, Strictly NO auto-language redirect & NO tracking */
(function () {
  "use strict";

  var html = document.documentElement;
  var THEME_ORDER = ["midnight", "dawn", "parchment"];
  var THEME_META_COLOR = { midnight: "#0D1017", dawn: "#FAF7F2", parchment: "#F4EFE4" };

  var saved = null;
  try { saved = localStorage.getItem("saypace_theme"); } catch (e) {}
  if (saved === "midnight" || saved === "dawn" || saved === "parchment") {
    html.setAttribute("data-theme", saved);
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

  /* Local file:// preview helper ONLY — zero effect on http:/https:/Googlebot! */
  var IS_FILE_PROTO = window.location.protocol === "file:";
  var ROOT_PREFIX = html.getAttribute("data-root") || "";

  /* Two-Hop Zero-Cookie UTM -> Google Play single-encoded &referrer= pass-through */
  try {
    var qs = new URLSearchParams(window.location.search);
    var src = qs.get("utm_source");
    if (src) {
      var refPairs = new URLSearchParams();
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (k) {
        var v = qs.get(k);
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

  document.addEventListener("click", function (ev) {
    /* Close open language switcher when tapping outside */
    var openLang = document.querySelector(".lang-switcher[open]");
    if (openLang && !openLang.contains(ev.target)) {
      openLang.removeAttribute("open");
    }

    /* Local file:// click adapter so double-clicked local previews navigate cleanly */
    if (IS_FILE_PROTO) {
      var anchor = ev.target.closest("a[href]");
      if (anchor) {
        var rawHref = anchor.getAttribute("href");
        if (rawHref && rawHref.charAt(0) === "/" && rawHref.charAt(1) !== "/") {
          ev.preventDefault();
          var clean = rawHref.slice(1);
          var dest;
          if (!clean) {
            dest = ROOT_PREFIX + "index.html";
          } else if (clean.charAt(clean.length - 1) === "/") {
            dest = ROOT_PREFIX + clean + "index.html";
          } else {
            dest = ROOT_PREFIX + clean;
          }
          window.location.href = dest;
          return;
        }
      }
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
      try { localStorage.setItem("saypace_theme", nextTheme); } catch (e) {}
      return;
    }

    var tBtn = ev.target.closest("[data-set-theme]");
    if (tBtn) {
      var next = tBtn.getAttribute("data-set-theme");
      applyTheme(next);
      try { localStorage.setItem("saypace_theme", next); } catch (e) {}
      return;
    }

    var uBtn = ev.target.closest("[data-upgrade-idx]");
    if (uBtn) {
      var wrap = uBtn.closest("[data-upgrade-demo]");
      if (!wrap) return;
      var idx = Number(uBtn.getAttribute("data-upgrade-idx"));
      var cards = [
        { old: "Could I please obtain a glass of water?", real: "Can I grab a glass of water?", ipa: "/kən aɪ ɡræb ə ɡlæs əv ˈwɔɾɚ/ · Flap-T /ɾ/" },
        { old: "What is the current progress of this task?", real: "Where are we at on this?", ipa: "/wɛr ɑr wi æt ɑn ðɪs/ · US Standup" },
        { old: "I am going to review the email shortly.", real: "I'm going to look over the email in a sec.", ipa: "/aɪm ˈɡʌnə lʊk ˈoʊvɚ ði ˈiːmeɪl/ · /ði/ + Vowel" },
        { old: "Please wait a moment while I check.", real: "Hang on a sec—let me check for you.", ipa: "/hæŋ ɑn ə sɛk, lɛt mi tʃɛk/ · Connected Speech" }
      ];
      var item = cards[idx] || cards[0];
      var oldEl = wrap.querySelector("[data-u-old]");
      var newEl = wrap.querySelector("[data-u-new]");
      var ipaEl = wrap.querySelector("[data-u-ipa]");
      if (oldEl) oldEl.textContent = item.old;
      if (newEl) newEl.textContent = item.real;
      if (ipaEl) ipaEl.textContent = item.ipa;
      var siblings = wrap.querySelectorAll("[data-upgrade-idx]");
      for (var j = 0; j < siblings.length; j++) {
        siblings[j].setAttribute("aria-selected", siblings[j] === uBtn ? "true" : "false");
      }
      return;
    }

    var pBtn = ev.target.closest("[data-phoneme-idx]");
    if (pBtn) {
      var pWrap = pBtn.closest("[data-phoneme-demo]");
      if (!pWrap) return;
      var pIdx = Number(pBtn.getAttribute("data-phoneme-idx"));
      var phs = [
        { sym: "/θ/", word: "think · /θɪŋk/", cue: "Tongue tip gently between upper & lower front teeth; voiceless soft airflow (0.55x isolated cue)." },
        { sym: "/ɾ/", word: "water · /ˈwɔɾɚ/", cue: "Single rapid alveolar tap between vowels — authentic General American Flap-T." },
        { sym: "/æ/", word: "back · /bæk/", cue: "Open jaw wide with tongue blade low and forward; contrasts cleanly with /ɛ/ in 'beck'." },
        { sym: "/ɝ/", word: "work · /wɝk/", cue: "Bunched or retroflex tongue body without touching the roof; steady American r-colored vowel." }
      ];
      var ph = phs[pIdx] || phs[0];
      var sEl = pWrap.querySelector("[data-p-sym]");
      var wEl = pWrap.querySelector("[data-p-word]");
      var cEl = pWrap.querySelector("[data-p-cue]");
      if (sEl) sEl.textContent = ph.sym;
      if (wEl) wEl.textContent = ph.word;
      if (cEl) cEl.textContent = ph.cue;
      var pSibs = pWrap.querySelectorAll("[data-phoneme-idx]");
      for (var k = 0; k < pSibs.length; k++) {
        pSibs[k].setAttribute("aria-selected", pSibs[k] === pBtn ? "true" : "false");
      }
    }
  });
})();
