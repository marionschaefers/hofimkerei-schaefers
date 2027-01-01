// Schalter für den Onlineshop (SumUp).
// Solange SHOP_OFFEN = false ist, passiert auf der Webseite nichts: Die Produktkacheln
// zeigen weiter "Bald bestellbar". Zum Shop-Start (1. Januar 2027) hier auf true stellen,
// dann bekommen alle Kacheln den Button "Im Onlineshop bestellen" und die Shop-Seiten
// einen Button "Zum Onlineshop".
const SHOP_OFFEN = true;
const SHOP_URL = 'https://hofimkerei-schaefers.sumupstore.com';

// Vor dem Start: Hinweis "Unser Onlineshop startet am 1. Januar 2027" auf Startseite und Shop-Seiten.
// Sobald SHOP_OFFEN = true ist, verschwindet der Hinweis von selbst.
const SHOP_START_TEXT = 'Unser Onlineshop startet am 1. Januar 2027.';

(function () {
  if (!SHOP_OFFEN) {
    document.addEventListener('DOMContentLoaded', () => {
      const hinweis = document.createElement('p');
      hinweis.className = 'shop-start-note';
      hinweis.textContent = SHOP_START_TEXT;
      const hero = document.querySelector('.hero-buttons');
      const kopf = document.querySelector('.page-intro .section-inner');
      if (hero) hero.before(hinweis);
      else if (kopf) kopf.append(hinweis);
    });
    return;
  }

  function knopf(text, klasse) {
    const a = document.createElement('a');
    a.href = SHOP_URL;
    a.target = '_blank';
    a.rel = 'noopener';
    a.className = klasse;
    a.textContent = text;
    return a;
  }

  // "Bald bestellbar" in den Produktkacheln durch einen Bestell-Button ersetzen
  function kachelnUmstellen(wurzel) {
    wurzel.querySelectorAll('.product-card .entsteht-status:not(.noch-nicht)').forEach((status) => {
      status.replaceWith(knopf('Im Onlineshop bestellen', 'btn btn-gold shop-order-btn'));
    });
  }

  // Button "Zum Onlineshop" auf der Shop-Seite und bei "Alle Produkte"
  function shopKnopfEinfuegen() {
    const ziel = document.querySelector('.shop-all-link');
    if (ziel && !ziel.querySelector('.shop-open-btn')) {
      ziel.append(knopf('Zum Onlineshop', 'btn btn-gold shop-open-btn'));
      return;
    }
    const kopf = document.querySelector('.page-intro .section-inner');
    if (kopf && document.body.dataset.shopKnopf !== 'nein' && !kopf.querySelector('.shop-open-btn')) {
      const p = document.createElement('p');
      p.style.marginTop = '1.2rem';
      p.append(knopf('Zum Onlineshop', 'btn btn-gold shop-open-btn'));
      kopf.append(p);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    kachelnUmstellen(document);
    if (document.querySelector('.shop-all-link') || document.querySelector('[data-quelle]')) shopKnopfEinfuegen();
    // Auf "Alle Produkte" werden Kacheln nachgeladen: mitbeobachten
    if (document.querySelector('[data-quelle]')) {
      new MutationObserver(() => kachelnUmstellen(document)).observe(document.body, { childList: true, subtree: true });
    }
  });
})();
