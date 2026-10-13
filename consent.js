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
