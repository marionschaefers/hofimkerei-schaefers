// Widerrufsfunktion (§ 356a BGB): sendet die Erklärung und zeigt einen Beleg mit Datum und Uhrzeit
(function () {
  // EmailJS: oeffentliche Kennungen (kein Passwort)
  const MAIL = { service_id: 'service_ippn81b', template_id: 'template_mw10jy7', user_id: '6CWXTaIroF7ZoqkEs' };
  const form = document.getElementById('widerruf-form');
  if (!form) return;

  const status = document.getElementById('form-status');
  const success = document.getElementById('form-success');
  const beleg = document.getElementById('widerruf-beleg');

  function bestaetigen(data) {
    const felder = {};
    ['name', 'bestellung', 'artikel', 'email', 'eingang'].forEach(function (k) { felder[k] = data.get(k); });
    felder.artikel = felder.artikel || 'ganze Bestellung';
    return fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.assign({ template_params: felder }, MAIL))
    }).then(function (res) { if (!res.ok) throw new Error('Mail ' + res.status); });
  }

  function zeigeBeleg(inhalt) {
    beleg.textContent = inhalt;
    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    status.textContent = 'Wird gesendet ...';
    status.className = 'form-status';

    const zeit = new Date().toLocaleString('de-DE', { dateStyle: 'long', timeStyle: 'medium', timeZone: 'Europe/Berlin' });
    const data = new FormData(form);
    data.append('eingang', zeit);
    const text = 'Hiermit widerrufe ich den Vertrag.\n\n' +
      'Name: ' + data.get('name') + '\n' +
      'Bestellung: ' + data.get('bestellung') + '\n' +
      'Artikel: ' + (data.get('artikel') || 'ganze Bestellung') + '\n' +
      'E-Mail: ' + data.get('email') + '\n\n' +
      'Eingegangen am ' + zeit + ' Uhr';

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: data
    })
      .then(function (res) { return res.json(); })
      .then(function (antwort) {
        if (!antwort.success) throw new Error(antwort.message || 'Unbekannter Fehler');
        return bestaetigen(data).then(function () {
          zeigeBeleg(text + '\n\nEine Bestätigung wurde an ' + data.get('email') + ' geschickt.');
        }, function () {
          // Widerruf ist angekommen, nur die Mail nicht: Hofimkerei benachrichtigen
          data.set('subject', 'BITTE SELBST BESTÄTIGEN - Widerruf ohne Bestätigungsmail');
          fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Accept': 'application/json' }, body: data }).catch(function () {});
          zeigeBeleg(text + '\n\nDie Bestätigung per E-Mail konnte nicht verschickt werden. Bitte drucken oder speichern Sie diesen Beleg.');
        });
      })
      .catch(function () {
        status.textContent = 'Das Senden hat nicht geklappt. Bitte schreiben Sie an info@hofimkerei-schaefers.de.';
        status.className = 'form-status error';
        submitBtn.disabled = false;
      });
  });
})();
