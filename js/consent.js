/* OrgVolution Cookie-Banner (ohne Fremdanbieter)
   - Google-Dienste werden ERST nach Einwilligung geladen (Consent Mode v2, Standard: alles abgelehnt).
   - "Ablehnen" ist so einfach wie "Akzeptieren"; Wahl jederzeit über den Footer-Link änderbar.
   - Google Search Console braucht keine Cookies und ist daher nicht Teil des Banners
     (Bestätigung per DNS-Eintrag oder Meta-Tag).

   ===== KONFIGURATION: IDs eintragen, leer lassen = Dienst wird nicht geladen ===== */
var OV_CONSENT_CONFIG = {
  GTM_ID: "GTM-WVVZM7B3",             // Google Tag Manager, z. B. "GTM-XXXXXXX". Wenn gesetzt, laufen GA/Ads über den Tag Manager.
  GA4_ID: "G-18QX55X751",             // Google Analytics 4, z. B. "G-XXXXXXXXXX" (nur ohne GTM_ID verwendet)
  ADS_ID: "AW-18442277865", // Google Ads (nur ohne GTM_ID verwendet)
  PRIVACY_URL_DE: "datenschutz.html",
  PRIVACY_URL_EN: "en-datenschutz.html",
  VERSION: 1                // erhöhen, wenn sich Dienste ändern -> Banner erscheint erneut
};
/* ===== Ende KONFIGURATION ===== */

(function () {
  var C = OV_CONSENT_CONFIG, KEY = 'ov-consent', MAX_AGE = 365 * 24 * 3600 * 1000;
  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var T = EN ? {
    title: 'Cookies & privacy',
    text: 'We use cookies to understand how our website is used (statistics) and to measure the success of our ads (marketing). We only do this with your consent. You can change your choice at any time.',
    accept: 'Accept all', reject: 'Reject all', settings: 'Settings', save: 'Save selection',
    nec: 'Necessary', necD: 'Stores your cookie choice. Always active.',
    stat: 'Statistics', statD: 'Google Analytics: anonymous usage statistics.',
    mkt: 'Marketing', mktD: 'Google Ads: measures whether our ads lead to registrations.',
    privacy: 'Privacy policy', always: 'Always on'
  } : {
    title: 'Cookies & Datenschutz',
    text: 'Wir nutzen Cookies, um zu verstehen, wie unsere Website genutzt wird (Statistik), und um den Erfolg unserer Anzeigen zu messen (Marketing). Das tun wir nur mit deiner Einwilligung. Du kannst deine Wahl jederzeit ändern.',
    accept: 'Alle akzeptieren', reject: 'Alle ablehnen', settings: 'Einstellungen', save: 'Auswahl speichern',
    nec: 'Notwendig', necD: 'Speichert deine Cookie-Auswahl. Immer aktiv.',
    stat: 'Statistik', statD: 'Google Analytics: anonyme Nutzungsstatistik.',
    mkt: 'Marketing', mktD: 'Google Ads: misst, ob unsere Anzeigen zu Anmeldungen führen.',
    privacy: 'Datenschutzerklärung', always: 'Immer aktiv'
  };

  // Consent Mode v2: Standard = abgelehnt (gilt, bevor irgendein Google-Skript lädt)
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && v.v === C.VERSION && Date.now() - v.t < MAX_AGE) return v;
    } catch (e) {}
    return null;
  }
  function write(stat, mkt) {
    var v = { v: C.VERSION, t: Date.now(), stat: !!stat, mkt: !!mkt };
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
    return v;
  }

  var loaded = false;
  function loadScript(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }
  function apply(v) {
    gtag('consent', 'update', {
      analytics_storage: v.stat ? 'granted' : 'denied',
      ad_storage: v.mkt ? 'granted' : 'denied',
      ad_user_data: v.mkt ? 'granted' : 'denied',
      ad_personalization: v.mkt ? 'granted' : 'denied'
    });
    if (loaded || !(v.stat || v.mkt)) return;   // ohne Einwilligung wird nichts von Google geladen
    loaded = true;
    if (C.GTM_ID) {
      dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      loadScript('https://www.googletagmanager.com/gtm.js?id=' + C.GTM_ID);
    } else {
      var first = (v.stat && C.GA4_ID) || (v.mkt && C.ADS_ID);
      if (!first) return;
      loadScript('https://www.googletagmanager.com/gtag/js?id=' + first);
      gtag('js', new Date());
      if (v.stat && C.GA4_ID) gtag('config', C.GA4_ID);
      if (v.mkt && C.ADS_ID) gtag('config', C.ADS_ID);
    }
  }

  // ----- Banner -----
  var css = '' +
    '.ovc{position:fixed;z-index:9999;left:12px;right:12px;bottom:12px;max-width:440px;margin-left:auto;background:#FFFFFF;color:#052D1C;border-radius:20px;box-shadow:0 12px 40px rgba(5,45,28,.25);padding:20px;font-family:var(--font, system-ui, sans-serif);font-size:15px;line-height:1.5}' +
    '.ovc h2{font-size:18px;margin:0 0 8px;color:#052D1C}' +
    '.ovc p{margin:0 0 14px;color:#3E5248}' +
    '.ovc a{color:#052D1C;font-weight:700}' +
    '.ovc-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.ovc button{font:inherit;font-weight:700;border-radius:999px;min-height:46px;padding:10px 14px;cursor:pointer;border:2px solid #052D1C}' +
    '.ovc .ovc-acc{background:#FFB108;border-color:#FFB108;color:#052D1C}' +
    '.ovc .ovc-rej{background:#FFFFFF;color:#052D1C}' +
    '.ovc .ovc-set{grid-column:1/-1;background:none;border:0;min-height:36px;text-decoration:underline;font-weight:600}' +
    '.ovc button:focus-visible,.ovc input:focus-visible{outline:3px solid #FFB108;outline-offset:2px}' +
    '.ovc-cats{display:grid;gap:10px;margin:0 0 14px}' +
    '.ovc-cat{display:flex;gap:12px;align-items:flex-start;padding:10px 12px;border:1px solid #E3E8E5;border-radius:12px}' +
    '.ovc-cat input{width:20px;height:20px;margin-top:2px;accent-color:#052D1C;flex:none}' +
    '.ovc-cat b{display:block}.ovc-cat small{color:#3E5248;font-size:13px}' +
    '[data-ovc-hidden]{display:none!important}' +
    '@media (min-width:900px){.ovc{right:24px;bottom:24px;left:auto}}';
  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var priv = EN ? C.PRIVACY_URL_EN : C.PRIVACY_URL_DE;
    var box = document.createElement('div');
    box.className = 'ovc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'false'); box.setAttribute('aria-labelledby', 'ovc-t');
    box.innerHTML =
      '<h2 id="ovc-t">' + T.title + '</h2>' +
      '<p>' + T.text + ' <a href="' + priv + '">' + T.privacy + '</a></p>' +
      '<div class="ovc-cats" data-ovc-hidden>' +
        '<label class="ovc-cat"><input type="checkbox" checked disabled><span><b>' + T.nec + '</b><small>' + T.necD + '</small></span></label>' +
        '<label class="ovc-cat"><input type="checkbox" id="ovc-stat"><span><b>' + T.stat + '</b><small>' + T.statD + '</small></span></label>' +
        '<label class="ovc-cat"><input type="checkbox" id="ovc-mkt"><span><b>' + T.mkt + '</b><small>' + T.mktD + '</small></span></label>' +
      '</div>' +
      '<div class="ovc-btns">' +
        '<button type="button" class="ovc-rej">' + T.reject + '</button>' +
        '<button type="button" class="ovc-acc">' + T.accept + '</button>' +
        '<button type="button" class="ovc-set">' + T.settings + '</button>' +
        '<button type="button" class="ovc-save ovc-acc" style="grid-column:1/-1" data-ovc-hidden>' + T.save + '</button>' +
      '</div>';
    document.body.appendChild(box);
    var cats = box.querySelector('.ovc-cats'), setBtn = box.querySelector('.ovc-set'), saveBtn = box.querySelector('.ovc-save');
    function done(stat, mkt) { apply(write(stat, mkt)); box.remove(); st.remove(); }
    box.querySelector('.ovc-acc').onclick = function () { done(true, true); };
    box.querySelector('.ovc-rej').onclick = function () { done(false, false); };
    setBtn.onclick = function () {
      var cur = read(); if (cur) { box.querySelector('#ovc-stat').checked = cur.stat; box.querySelector('#ovc-mkt').checked = cur.mkt; }
      cats.removeAttribute('data-ovc-hidden'); saveBtn.removeAttribute('data-ovc-hidden'); setBtn.setAttribute('data-ovc-hidden', '');
    };
    saveBtn.onclick = function () { done(box.querySelector('#ovc-stat').checked, box.querySelector('#ovc-mkt').checked); };
    box.querySelector('.ovc-acc').focus({ preventScroll: true });
    return { openSettings: function () { setBtn.onclick(); } };
  }

  function init() {
    var v = read();
    if (v) apply(v); else build();
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (!a) return;
      e.preventDefault();
      if (!document.querySelector('.ovc')) build().openSettings();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
