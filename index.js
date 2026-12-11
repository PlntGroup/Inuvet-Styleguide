/* index.js — Sprachwahl DE/EN für die Mockup-Übersicht */
(function () {
  var STORAGE_KEY = 'inuvet-index-lang';

  var UI = {
    de: {
      docTitle: 'Mockups – inuvet',
      docDesc: 'Übersicht der zentralen HTML-Mockups des inuvet Design Systems.',
      skip: 'Zum Inhalt springen',
      logoAria: 'Zur Übersicht',
      navAria: 'Seiten-Navigation',
      langMenuAria: 'Sprache wählen',
      title: 'Mockups',
      secStyleguide: 'Styleguide',
      cardDesignTitle: 'Design System',
      cardDesignBody: 'Tokens, Atome, Moleküle und Organismen — die verbindliche Referenz für Typografie, Farben, Spacing und alle UI-Bausteine. Hier prüft ihr, welche Klasse schon existiert, bevor etwas Neues gebaut wird; der Guide spiegelt 1:1 die Styles aus planet-brands.css.',
      ctaStyleguide: 'Zum Styleguide',
      secTe: 'Tierarzt-Empfehlung',
      cardTeTitle: 'tierarzt-empfehlung.com · Shop',
      cardTeBody: 'Sicht der Tierhalter auf tierarzt-empfehlung.com: anmelden, Empfehlung anfragen und freigegebene Produkte kaufen. Collection, PDP mit Freigabe-Logik, Warenkorb und die Zustände vor/nach Freigabe — Menu B (Home · Alle Produkte · Dokumentation).',
      cardFreigabeTitle: 'inuvet.com · Vet-Portal',
      cardFreigabeBody: 'Sicht der Tierarztpraxis auf inuvet.com: Freigabe direkt ausstellen (Empfänger, Consent, Produkte und Mengen). Einstieg ins Freigabe-Menü (Offene Anfragen, Historie mit Auswertung, Programm) — Menu A wie im Standard-Shop.',
      ctaMockup: 'Zum Mockup',
      ctaLive: 'Zum Live-Theme',
      secShopify: 'Standard Shopify',
      cardShopTitle: 'Startseite',
      cardShopBody: 'Shopify-Startseite mit Hero, Produktteasern und Shop-Chrome (Announcement, Navigation Menu A, Suche, Warenkorb) — ohne Tierarzt-Empfehlungs-Sonderlogik. Referenz ist das Live-Theme (Passwort nix).',
      cardPdpTitle: 'Produktdetailseite',
      cardPdpBody: 'Produktdetailseite mit Sticky-Galerie, Kaufblock, Naturalrabatt-Widget, Social Proof und Sticky ATC. Zeigt das Produktmodell (Familie vs. Einzelprodukt, Varianten) im Live-Theme — Beispiel Hepax forte (Passwort nix).',
      cardCollectionTitle: 'Collection',
      cardCollectionBody: 'Produktübersicht mit Filter-Sidebar, Sortierung und Empty-State gemäß Collection-Spec (E.3). Referenz ist das Live-Theme, Collection „Alle Produkte“ (Passwort nix).',
      cardCheckoutTitle: 'Checkout',
      cardCheckoutBody: 'Individueller Checkout der Praxisbestellung (kein Shopify-Standard): Versandadresse, Rechnungs-E-Mail, Bestellpositionen mit Gratisprodukten und Naturalrabatt, Rabattcode, Mitteilung und zahlungspflichtige Bestellung. Preise netto, zzgl. 7 % USt.',
      secSections: 'Sections',
      cardBundleTitle: 'Personalisiertes Angebot',
      cardBundleBody: 'Bundle-Builder („Persönliches Angebot“) mit Naturalrabatt-Staffeln, Mengenwahl und Übernahme in den Warenkorb. Fokus auf der Konditionslogik pro Einzelprodukt-Position — ohne ablenkende Collection- oder Testimonial-Blöcke.',
      secStandalone: 'Stand Alone Pages',
      cardFormTitle: 'Formular für Nebenwirkungen',
      cardFormBody: 'Stand-alone-Meldeformular für unerwünschte Wirkungen aus der Tierarztpraxis: Floating Labels, Validierung und Danke-Zustand auf Weiß/Grün — Vorlage für vergleichbare Form-Pages außerhalb des Shop-Chrome.',
      cardManukaTitle: 'ManukaLind Produktfeedback',
      cardManukaBody: 'Stand-alone-Feedbackformular für Tierarztpraxen nach einem ManukaLind-Einsatz: Praxis, Patient, Wunde, Verlauf und Bewertung.',
      ctaForm: 'Zum Formular',
      cardBadgeTitle: 'Partnerpraxis-Badge · Download',
      cardBadgeBody: 'Download-Seite für Tierarztpraxen: Badge „inuvet Partnerpraxis“ mit und ohne Veti in mehreren Farben, Einbaucode zum Kopieren, PNG und SVG. Ziel sind Backlinks von Praxis-Websites auf inuvet.com.',
      secLogic: 'System-Logik',
      logicLead: 'Drei Schichten, die wir nicht mischen: System (wie etwas gebaut ist), Haut (was die Marke abweichend macht), Kühlschrank (Inhalte im jeweiligen Shop). Ein Guide für alle Marken dieser Familie — nicht ein Styleguide pro Marke.',
      logicSystemTitle: 'System',
      logicSystemBody: 'planet-brands.css und planet-brands.js: Tokens, Buttons, Raster. inuvet ist der Default in :root. Was alle Shops teilen, gehört hierher — nie in eine Marken-Datei.',
      logicSkinTitle: 'Haut',
      logicSkinBody: 'Eine Datei pro Marke: brand-campus.css, brand-planimol.css, brand-manukalind.css, brand-eqx.css. Nur Abweichungen (Tokens, Campus-Weiche, Ausnahmen). Im Theme nach dem System laden. Im Guide: Schalter Campus / Planimol / ManukaLind / EQX.',
      logicFridgeTitle: 'Kühlschrank',
      logicFridgeBody: 'Texte, Logos, Lotties und Benefits liegen im Shopify-Store, nicht im CSS. Logos im Guide unter assets/brands/{handle}/. Jede Marke hat ihren eigenen Store.',
      logicThemesTitle: 'Themes',
      logicThemesBody: 'Ein Theme-Repo pro Shop: inuvet-theme, inuvet-campus-theme, später Planimol. Kein Marken-Schalter im Theme. Git nur nach staging.',
      logicClose: 'Kein zweiter Styleguide für Planimol oder EQX — das würde das System forken. Planet-Styleguide bleibt (Gruppen-Website, anderes System). temp.css und temp.js sind leer und nur zum Testen, bevor etwas ins System wandert.'
    },
    en: {
      docTitle: 'Mockups – inuvet',
      docDesc: 'Overview of the main HTML mockups of the inuvet design system.',
      skip: 'Skip to content',
      logoAria: 'Back to overview',
      navAria: 'Site navigation',
      langMenuAria: 'Choose language',
      title: 'Mockups',
      secStyleguide: 'Styleguide',
      cardDesignTitle: 'Design system',
      cardDesignBody: 'Tokens, atoms, molecules and organisms — the binding reference for typography, colour, spacing and all UI building blocks. Use it to check which class already exists before building anything new; the guide mirrors planet-brands.css 1:1.',
      ctaStyleguide: 'Open styleguide',
      secTe: 'Vet recommendation',
      cardTeTitle: 'tierarzt-empfehlung.com · Shop',
      cardTeBody: 'Pet-owner view on tierarzt-empfehlung.com: sign in, request a recommendation and buy approved products. Collection, PDP with approval logic, cart and pre-/post-approval states — Menu B (Home · All products · Documentation).',
      cardFreigabeTitle: 'inuvet.com · Vet portal',
      cardFreigabeBody: 'Practice view on inuvet.com: issue an approval without a prior request (recipient, consent, products and quantities). Entry to the approval menu (open requests, history with insights, how it works) — Menu A like the standard shop.',
      ctaMockup: 'Open mockup',
      ctaLive: 'Open live theme',
      secShopify: 'Standard Shopify',
      cardShopTitle: 'Homepage',
      cardShopBody: 'Shopify homepage with hero, product teasers and shop chrome (announcement, Menu A, search, cart) — without vet-recommendation special logic. Reference is the live theme (password nix).',
      cardPdpTitle: 'Product detail page',
      cardPdpBody: 'Product detail page with sticky gallery, buy block, natural-discount widget, social proof and sticky ATC. Shows the product model (family vs. single product, variants) on the live theme — example Hepax forte (password nix).',
      cardCollectionTitle: 'Collection',
      cardCollectionBody: 'Product listing with filter sidebar, sorting and empty state per collection spec (E.3). Reference is the live theme, “All products” collection (password nix).',
      cardCheckoutTitle: 'Checkout',
      cardCheckoutBody: 'Custom checkout for practice orders (not the Shopify checkout): shipping address, invoice email, line items with free products and natural discount, discount code, order note and the binding order button. Net prices, plus 7% VAT.',
      secSections: 'Sections',
      cardBundleTitle: 'Personalised offer',
      cardBundleBody: 'Bundle builder (“personalised offer”) with natural-discount tiers, quantity selection and hand-off to the cart. Focus on condition logic per single-product line item — without distracting collection or testimonial blocks.',
      secStandalone: 'Stand-alone pages',
      cardFormTitle: 'Adverse reaction form',
      cardFormBody: 'Stand-alone form for reporting adverse effects from the veterinary practice: floating labels, validation and thank-you state on white/green — template for similar form pages outside shop chrome.',
      cardManukaTitle: 'ManukaLind product feedback',
      cardManukaBody: 'Stand-alone feedback form for veterinary clinics after using ManukaLind: practice, patient, wound, course and evaluation.',
      ctaForm: 'Open form',
      cardBadgeTitle: 'Partner practice badge · Download',
      cardBadgeBody: 'Download page for veterinary practices: “inuvet Partnerpraxis” badge with and without Veti in several colours, embed code to copy, PNG and SVG. Goal: backlinks from practice websites to inuvet.com.',
      secLogic: 'How it is structured',
      logicLead: 'Three layers we do not mix: system (how things are built), skin (what the brand changes), fridge (content in each shop). One guide for every brand in this family — not a styleguide per brand.',
      logicSystemTitle: 'System',
      logicSystemBody: 'planet-brands.css and planet-brands.js: tokens, buttons, grid. inuvet is the default in :root. Anything every shop shares belongs here — never in a brand file.',
      logicSkinTitle: 'Skin',
      logicSkinBody: 'One file per brand: brand-campus.css, brand-planimol.css, brand-manukalind.css, brand-eqx.css. Deltas only (tokens, Campus weiche, exceptions). Load it after the system in the theme. In the guide: Campus / Planimol / ManukaLind / EQX switch.',
      logicFridgeTitle: 'Fridge',
      logicFridgeBody: 'Copy, logos, Lotties and benefits live in the Shopify store, not in CSS. Guide logos sit in assets/brands/{handle}/. Each brand has its own store.',
      logicThemesTitle: 'Themes',
      logicThemesBody: 'One theme repo per shop: inuvet-theme, inuvet-campus-theme, Planimol later. No brand switch in the theme. Git only to staging.',
      logicClose: 'No second styleguide for Planimol or EQX — that would fork the system. Planet-Styleguide stays (group website, a different system). temp.css and temp.js stay empty and are only for testing before something moves into the system.'
    }
  };

  function applyLang(lang) {
    var ui = UI[lang] || UI.de;
    document.documentElement.lang = lang;
    document.title = ui.docTitle;

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', ui.docDesc);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (ui[key] != null) el.textContent = ui[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (ui[key] != null) el.setAttribute('aria-label', ui[key]);
    });

    var nav = document.querySelector('.site-nav');
    if (nav && ui.navAria) nav.setAttribute('aria-label', ui.navAria);

    var label = document.querySelector('[data-lang-label]');
    if (label) label.textContent = lang === 'en' ? 'EN' : 'DE';

    document.querySelectorAll('[data-lang]').forEach(function (el) {
      var active = el.getAttribute('data-lang') === lang;
      if (active) {
        el.setAttribute('aria-current', 'true');
        el.setAttribute('aria-pressed', 'true');
      } else {
        el.removeAttribute('aria-current');
        el.setAttribute('aria-pressed', 'false');
      }
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore */ }
  }

  function init() {
    var options = document.querySelectorAll('[data-lang]');
    if (!options.length) return;

    var trigger = document.getElementById('langTrigger');
    if (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
      });
    }

    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) { /* ignore */ }

    var initial = (saved === 'en' || saved === 'de') ? saved : 'de';
    applyLang(initial);

    options.forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        applyLang(el.getAttribute('data-lang') === 'en' ? 'en' : 'de');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
