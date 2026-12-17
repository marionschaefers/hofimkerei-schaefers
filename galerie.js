// Kleine Bildchen unter dem Produktfoto: Klick zeigt das Foto groß in derselben Kachel.
document.querySelectorAll('.product-thumbs').forEach((thumbs) => {
  const main = thumbs.parentElement.querySelector('.product-image img');
  const buttons = thumbs.querySelectorAll('.product-thumb');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const img = button.querySelector('img');
      main.src = img.getAttribute('src');
      main.alt = button.dataset.alt;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    });
  });
});
