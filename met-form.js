// Sendet die Met-Reservierung per Web3Forms ab, ohne die Seite zu verlassen
(function () {
  const form = document.getElementById('met-form');
  if (!form) return;

  const status = document.getElementById('met-status');
  const success = document.getElementById('met-success');

  // Grosse Minus-/Plus-Knoepfe fuer die Flaschenzahl
  form.querySelectorAll('.mengen-knopf').forEach(function (knopf) {
    knopf.addEventListener('click', function () {
      const feld = knopf.parentElement.querySelector('input');
      const neu = Number(feld.value || 0) + Number(knopf.dataset.schritt);
      feld.value = Math.min(Number(feld.max), Math.max(Number(feld.min), neu));
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const flaschen = [...form.querySelectorAll('input[type="number"]')].reduce(function (summe, feld) { return summe + Number(feld.value || 0); }, 0);
    if (flaschen < 1) {
      status.textContent = 'Bitte trag bei mindestens einer Sorte eine Anzahl ein.';
      status.className = 'form-status error';
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    status.textContent = 'Wird gesendet ...';
    status.className = 'met-status';

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.success) {
          form.reset();
          form.hidden = true;
          success.hidden = false;
          success.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          throw new Error(data.message || 'Unbekannter Fehler');
        }
      })
      .catch(function () {
        status.textContent = 'Da ist leider etwas schiefgelaufen. Schreib uns gern an info@hofimkerei-schaefers.de oder ruf an unter 02523 953829.';
        status.className = 'form-status error';
        submitBtn.disabled = false;
      });
  });
})();
