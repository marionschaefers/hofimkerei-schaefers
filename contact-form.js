// Sendet das Kontaktformular per Web3Forms ab, ohne die Seite zu verlassen
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = document.getElementById('form-status');
  const success = document.getElementById('form-success');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    status.textContent = 'Wird gesendet ...';
    status.className = 'form-status';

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
        status.textContent = 'Da ist leider etwas schiefgelaufen. Schreib uns gern direkt an info@hofimkerei-schaefers.de.';
        status.className = 'form-status error';
        submitBtn.disabled = false;
      });
  });
})();
