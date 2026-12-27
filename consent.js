// Hinweis-Leiste zu technisch notwendigen Cookies - DSGVO-konform
(function () {
  function getStored() {
    try { return localStorage.getItem('siteConsent'); } catch (e) { return null; }
  }
  function setStored(value) {
    try { localStorage.setItem('siteConsent', value); } catch (e) { /* Speichern nicht möglich, Banner erscheint dann beim nächsten Besuch erneut */ }
  }

  if (getStored()) return;

  function showBanner() {
    var banner = document.createElement('div');
    banner.id = 'site-consent';
    banner.innerHTML = [
      '<p>Diese Website verwendet nur technisch notwendige Cookies. ',
      '<a href="datenschutz.html">Mehr in unserer Datenschutzerklärung</a>.</p>',
      '<div class="consent-actions">',
      '<button id="consent-accept" class="btn btn-gold">Akzeptieren</button>',
      '<button id="consent-decline" class="btn btn-outline">Ablehnen</button>',
      '</div>'
    ].join('');

    document.body.appendChild(banner);
    document.body.style.paddingBottom = (banner.offsetHeight + 24) + 'px';

    function close(value) {
      setStored(value);
      banner.classList.add('is-hidden');
      document.body.style.paddingBottom = '';
      setTimeout(function () { banner.remove(); }, 300);
    }

    document.getElementById('consent-accept').addEventListener('click', function () { close('accepted'); });
    document.getElementById('consent-decline').addEventListener('click', function () { close('declined'); });
  }

  if (document.body) {
    showBanner();
  } else {
    document.addEventListener('DOMContentLoaded', showBanner);
  }
})();

// Besucherzähler (GoatCounter, ohne Cookies).
// Hier den Kontonamen eintragen, z. B. 'meinname' für meinname.goatcounter.com. Leer = Zähler ist aus.
(function () {
  var ZAEHLER_KONTO = 'hofimkerei-schaefers';

  function lesen(name) {
    try { return localStorage.getItem(name); } catch (e) { return null; }
  }
  function merken(name, wert) {
    try { localStorage.setItem(name, wert); return true; } catch (e) { return false; }
  }

  // Eigene Besuche nicht mitzählen: Seite einmal mit #eigener-besuch am Ende der Adresse öffnen
  if (location.hash === '#eigener-besuch') {
    alert(merken('eigenerBesuch', 'ja')
      ? 'Alles klar: Deine Besuche mit diesem Gerät werden nicht mitgezählt.'
      : 'Das konnte in diesem Browser nicht gespeichert werden.');
  }

  // Knopf "Besucherzählung ausschalten" auf der Datenschutzseite
  var aus = document.getElementById('zaehler-aus');
  if (aus) {
    aus.addEventListener('click', function () {
      var ok = merken('siteConsent', 'declined');
      document.getElementById('zaehler-status').textContent = ok
        ? 'Ihre Besuche werden in diesem Browser nicht mehr gezählt.'
        : 'Das konnte in Ihrem Browser nicht gespeichert werden.';
      var banner = document.getElementById('site-consent');
      if (ok && banner) { banner.remove(); document.body.style.paddingBottom = ''; }
    });
  }

  if (!ZAEHLER_KONTO) return;
  if (!/(^|\.)hofimkerei-schaefers\.de$/.test(location.hostname)) return;
  if (lesen('siteConsent') === 'declined' || lesen('eigenerBesuch') || navigator.webdriver) return;

  // Nur die Domain der verweisenden Seite übertragen, nie die ganze Adresse
  var herkunft = '';
  try {
    var von = new URL(document.referrer);
    if (von.hostname !== location.hostname) herkunft = von.origin;
  } catch (e) { /* direkter Aufruf */ }

  function zaehlen() {
    new Image().src = 'https://' + ZAEHLER_KONTO + '.goatcounter.com/count' +
      '?p=' + encodeURIComponent(location.pathname.replace(/index\.html$/, '')) +
      '&t=' + encodeURIComponent(document.title) +
      '&r=' + encodeURIComponent(herkunft) +
      '&rnd=' + Math.random().toString(36).slice(2);
  }
  // Im Hintergrund vorgeladene Seiten erst zählen, wenn sie wirklich angesehen werden
  if (document.visibilityState === 'visible') {
    zaehlen();
  } else {
    document.addEventListener('visibilitychange', function sichtbar() {
      if (document.visibilityState !== 'visible') return;
      document.removeEventListener('visibilitychange', sichtbar);
      zaehlen();
    });
  }
})();
