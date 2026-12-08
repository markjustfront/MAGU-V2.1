/* Cookie consent: Microsoft Clarity loads only after the visitor accepts. */
(function () {
  "use strict";

  const CONSENT_KEY = "magu-consent";
  const CLARITY_ID = "zprzpso5ky";

  const TEXT = {
    en: {
      message: "This site uses Microsoft Clarity analytics cookies to understand how visitors use it. They are only set if you accept.",
      accept: "Accept",
      reject: "Reject",
      settings: "Cookie settings",
      label: "Cookie consent"
    },
    es: {
      message: "Esta web utiliza cookies analíticas de Microsoft Clarity para entender cómo se usa. Solo se activan si las aceptas.",
      accept: "Aceptar",
      reject: "Rechazar",
      settings: "Configuración de cookies",
      label: "Consentimiento de cookies"
    }
  };

  let clarityLoaded = false;
  let banner = null;

  function currentLang() {
    const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return TEXT[lang] ? lang : "en";
  }

  function readConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }

  function saveConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
  }

  function loadClarity() {
    if (clarityLoaded) return;
    clarityLoaded = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", CLARITY_ID);
    window.clarity("consent");
  }

  function clearClarityCookies() {
    ["_clck", "_clsk", "CLID", "ANONCHK", "MR", "MUID", "SM"].forEach(function (name) {
      document.cookie = name + "=; Max-Age=0; path=/";
      document.cookie = name + "=; Max-Age=0; path=/; domain=." + location.hostname.replace(/^www\./, "");
    });
  }

  function setText(el, value) {
    if (el && el.textContent !== value) el.textContent = value;
  }

  function translate() {
    const t = TEXT[currentLang()];
    if (banner) {
      if (banner.getAttribute("aria-label") !== t.label) banner.setAttribute("aria-label", t.label);
      setText(banner.querySelector(".consent-text"), t.message);
      setText(banner.querySelector("[data-consent=accept]"), t.accept);
      setText(banner.querySelector("[data-consent=reject]"), t.reject);
    }
    document.querySelectorAll("[data-cookie-settings]").forEach(function (el) {
      setText(el, t.settings);
    });
  }

  function hideBanner() {
    if (banner) banner.hidden = true;
  }

  function showBanner() {
    if (!banner) {
      banner = document.createElement("div");
      banner.className = "consent-banner";
      banner.setAttribute("role", "region");
      banner.innerHTML =
        '<p class="consent-text"></p>' +
        '<div class="consent-actions">' +
        '<button type="button" class="consent-btn" data-consent="reject"></button>' +
        '<button type="button" class="consent-btn consent-btn--primary" data-consent="accept"></button>' +
        "</div>";
      banner.addEventListener("click", function (event) {
        const choice = event.target.getAttribute("data-consent");
        if (!choice) return;
        saveConsent(choice === "accept" ? "granted" : "denied");
        if (choice === "accept") {
          loadClarity();
        } else {
          if (clarityLoaded && window.clarity) window.clarity("consent", false);
          clearClarityCookies();
        }
        hideBanner();
      });
      document.body.appendChild(banner);
    }
    translate();
    banner.hidden = false;
  }

  function init() {
    const consent = readConsent();
    if (consent === "granted") loadClarity();
    else if (consent !== "denied") showBanner();

    document.addEventListener("click", function (event) {
      const trigger = event.target.closest("[data-cookie-settings]");
      if (!trigger) return;
      event.preventDefault();
      showBanner();
    });

    new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    new MutationObserver(translate).observe(document.body, { childList: true, subtree: true });
    translate();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
