// Kleine Bildchen unter dem Produktfoto: Klick zeigt das Foto groß in derselben Kachel.
// Der Klick wird auf der ganzen Seite abgefangen, damit auch nachgeladene Kacheln funktionieren.
document.addEventListener('click', (event) => {
  const button = event.target.closest('.product-thumb');
  if (!button) return;
  const thumbs = button.closest('.product-thumbs');
  const main = thumbs.parentElement.querySelector('.product-image img');
  main.src = button.querySelector('img').getAttribute('src');
  main.alt = button.dataset.alt;
  thumbs.querySelectorAll('.product-thumb').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
});
