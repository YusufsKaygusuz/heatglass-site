// Heatglass site: the shared frame of the inner pages (support, thanks): language, nav, footer and the
// download link. A page registers its own strings with HG.page(dict) and redraws itself in HG.onLang(fn).

(() => {
  const LANGS = ["en", "tr", "de", "fr", "es"];

  const SHELL = {
    en: {
      skip: "Skip to content", navFeatures: "Features", navNormal: "Is it normal?", navPricing: "Pricing", navFaq: "FAQ",
      navDownload: "Download", fDownload: "Download", fPortal: "Manage license",
      fSupport: "Support", fPrivacy: "Privacy", fTerms: "Terms",
    },
    tr: {
      skip: "İçeriğe geç", navFeatures: "Özellikler", navNormal: "Normal mi?", navPricing: "Fiyat", navFaq: "SSS",
      navDownload: "İndir", fDownload: "İndir", fPortal: "Lisansı yönet",
      fSupport: "Destek", fPrivacy: "Gizlilik", fTerms: "Şartlar",
    },
    de: {
      skip: "Zum Inhalt springen", navFeatures: "Funktionen", navNormal: "Ist das normal?", navPricing: "Preise", navFaq: "FAQ",
      navDownload: "Laden", fDownload: "Laden", fPortal: "Lizenz verwalten",
      fSupport: "Support", fPrivacy: "Datenschutz", fTerms: "Bedingungen",
    },
    fr: {
      skip: "Aller au contenu", navFeatures: "Fonctions", navNormal: "Est-ce normal ?", navPricing: "Tarifs", navFaq: "FAQ",
      navDownload: "Télécharger", fDownload: "Télécharger", fPortal: "Gérer la licence",
      fSupport: "Assistance", fPrivacy: "Confidentialité", fTerms: "Conditions",
    },
    es: {
      skip: "Ir al contenido", navFeatures: "Funciones", navNormal: "¿Es normal?", navPricing: "Precios", navFaq: "Preguntas",
      navDownload: "Descargar", fDownload: "Descargar", fPortal: "Gestionar licencia",
      fSupport: "Soporte", fPrivacy: "Privacidad", fTerms: "Términos",
    },
  };

  const store = (() => { try { return window.localStorage; } catch { return null; } })();
  function detectLang() {
    for (const l of navigator.languages || [navigator.language || "en"]) {
      const code = l.toLowerCase().slice(0, 2);
      if (LANGS.includes(code)) return code;
    }
    return "en";
  }

  let pageStrings = {};
  const listeners = [];

  const HG = {
    // Same choice as the main page (it stores the visitor's pick under "lang").
    lang: LANGS.includes(store?.getItem("lang")) ? store.getItem("lang") : detectLang(),
    t(key) {
      const l = HG.lang;
      return pageStrings[l]?.[key] ?? SHELL[l]?.[key] ?? pageStrings.en?.[key] ?? SHELL.en[key] ?? "";
    },
    page(strings) { pageStrings = strings; HG.apply(); },
    onLang(fn) { listeners.push(fn); fn(HG.lang); },
    apply() {
      document.documentElement.lang = HG.lang;
      const title = HG.t("docTitle");
      if (title) document.title = title;
      document.querySelectorAll("[data-t]").forEach(el => { el.textContent = HG.t(el.dataset.t); });
      // Only for strings written in this site's own files (never for fetched text).
      document.querySelectorAll("[data-th]").forEach(el => { el.innerHTML = HG.t(el.dataset.th); });
      document.querySelector("[data-lang-select]").value = HG.lang;
      listeners.forEach(fn => fn(HG.lang));
    },
  };
  window.HG = HG;

  document.querySelector("[data-lang-select]").addEventListener("change", e => {
    HG.lang = LANGS.includes(e.target.value) ? e.target.value : "en";
    store?.setItem("lang", HG.lang);
    HG.apply();
  });

  // Download buttons fetch the latest installer (.dmg; older releases only had a .zip). On a phone or tablet they
  // keep leading to the home page, whose buttons send the link to the visitor's Mac instead.
  if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1)) return;
  fetch("https://api.github.com/repos/YusufsKaygusuz/Heatglass-releases/releases/latest")
    .then(r => (r.ok ? r.json() : null))
    .then(release => {
      const file = release?.assets?.find(a => a.name.endsWith(".dmg")) || release?.assets?.find(a => a.name.endsWith(".zip"));
      if (file) document.querySelectorAll("[data-download]").forEach(a => { a.href = file.browser_download_url; });
    })
    .catch(() => {});
})();
