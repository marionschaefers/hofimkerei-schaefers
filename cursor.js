// Biene statt Mauszeiger (nur Desktop, nicht bei Touch)
(function () {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.add('has-bee-cursor');

  var BEE_SVG =
    '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="hb-wing" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#D9EAF4"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>' +
        '<radialGradient id="hb-head" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#F3D27A"/><stop offset="1" stop-color="#D9A13F"/></radialGradient>' +
        '<clipPath id="hb-body"><ellipse cx="39" cy="40" rx="16" ry="11.5"/></clipPath>' +
      '</defs>' +
      // hintere Fluegel
      '<g class="pc-wing pc-wing-far pc-wing-a"><ellipse cx="45" cy="18.5" rx="12" ry="5.5" transform="rotate(-52 45 18.5)" fill="url(#hb-wing)" fill-opacity="0.65" stroke="#D9C28A" stroke-opacity="0.8" stroke-width="0.5"/>' +
        '<path d="M38 27 Q45 19 52 10 M40 25 Q44 22 49 20" stroke="#B7D2E2" stroke-width="0.45" fill="none"/></g>' +
      '<g class="pc-wing pc-wing-far pc-wing-b"><ellipse cx="51" cy="25" rx="9" ry="4.3" transform="rotate(-22 51 25)" fill="url(#hb-wing)" fill-opacity="0.6" stroke="#D9C28A" stroke-opacity="0.8" stroke-width="0.5"/>' +
        '<path d="M44 28 Q51 25 58 22" stroke="#B7D2E2" stroke-width="0.45" fill="none"/></g>' +
      // Beinchen
      '<g stroke="#9C5A14" stroke-width="1.5" stroke-linecap="round" fill="none"><path d="M33 49 L31 58"/><path d="M40 50.5 L41.5 59"/><path d="M47 48.5 L50 56"/></g>' +
      // Koerper mit braunen Streifen
      '<ellipse cx="39" cy="40" rx="16" ry="11.5" fill="#EBBB4D"/>' +
      '<g clip-path="url(#hb-body)" fill="#6B4423"><rect x="31" y="24" width="4.5" height="32"/><rect x="40.5" y="24" width="4.5" height="32"/><rect x="50" y="24" width="8" height="32"/></g>' +
      '<ellipse cx="39" cy="40" rx="16" ry="11.5" fill="none" stroke="#B97A22" stroke-width="0.7"/>' +
      '<ellipse cx="36" cy="33.5" rx="8" ry="1.8" fill="#FFF3C9" opacity="0.45"/>' +
      // vordere Fluegel
      '<g class="pc-wing pc-wing-near pc-wing-c"><ellipse cx="46.6" cy="26.6" rx="12.5" ry="5.5" transform="rotate(-14 46.6 26.6)" fill="url(#hb-wing)" fill-opacity="0.62" stroke="#D9C28A" stroke-opacity="0.9" stroke-width="0.5"/>' +
        '<path d="M36 29.5 Q47 26 58 23.5 M38 28 Q45 27.5 52 25" stroke="#B7D2E2" stroke-width="0.45" fill="none"/></g>' +
      '<g class="pc-wing pc-wing-near pc-wing-d"><ellipse cx="45.9" cy="32.9" rx="10" ry="4.6" transform="rotate(8 45.9 32.9)" fill="url(#hb-wing)" fill-opacity="0.6" stroke="#D9C28A" stroke-opacity="0.9" stroke-width="0.5"/>' +
        '<path d="M37 31.5 Q46 33 55 34" stroke="#B7D2E2" stroke-width="0.45" fill="none"/></g>' +
      // schlanke Fuehler
      '<g fill="none" stroke="#9C5A14" stroke-width="1.3" stroke-linecap="round"><path d="M13 17 Q10.5 10 7.8 8.2"/><path d="M22 17 Q23.5 10 27.2 7.6"/></g>' +
      '<circle cx="7.5" cy="8" r="1.4" fill="#9C5A14"/><circle cx="27.5" cy="7.4" r="1.4" fill="#9C5A14"/>' +
      // Kopf (gleiche weiche Form wie Paulina, aber ohne Baeckchen und Laecheln)
      '<path d="M4 35.5 C3.5 28.5 6.5 23.5 9.8 20.6 C11.8 18 14.2 16.6 17.5 16.6 C20.8 16.6 23.2 18 25.2 20.6 C28.5 23.5 31.5 28.5 31 35.5 C30.5 40.6 25 43.4 17.5 43.4 C10 43.4 4.5 40.6 4 35.5Z" fill="url(#hb-head)" stroke="#B97A22" stroke-width="0.7"/>' +
      '<circle cx="9.6" cy="36" r="2.6" fill="#E9A27A" fill-opacity="0.3"/><circle cx="25.4" cy="36" r="2.6" fill="#E9A27A" fill-opacity="0.3"/>' +
      '<ellipse cx="12" cy="30.5" rx="1.8" ry="2.4" fill="#3A2616"/><ellipse cx="23" cy="30.5" rx="1.8" ry="2.4" fill="#3A2616"/>' +
      '<circle cx="11.4" cy="29.6" r="0.7" fill="#fff"/><circle cx="22.4" cy="29.6" r="0.7" fill="#fff"/>' +
      '<path d="M14.8 36.6 Q17.5 38.6 20.2 36.6" fill="none" stroke="#6B4423" stroke-width="0.9" stroke-linecap="round"/>' +
    '</svg>';

  // Paulina (Figurenbibel): breiter Kopf, rosige Wangen, dicke braune Fuehler, kein Stachel, helle Fluegel
  var PAULINA_SVG =
    '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="pc-wing" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#CFE3F0"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>' +
        '<radialGradient id="pc-head" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#FDE27A"/><stop offset="1" stop-color="#F2C238"/></radialGradient>' +
        '<clipPath id="pc-body"><ellipse cx="39" cy="40" rx="15" ry="13"/></clipPath>' +
      '</defs>' +
      '<g class="pc-wing pc-wing-far pc-wing-a"><ellipse cx="45" cy="18.5" rx="12" ry="5.5" transform="rotate(-52 45 18.5)" fill="url(#pc-wing)" fill-opacity="0.65" stroke="#E8D9A8" stroke-opacity="0.7" stroke-width="0.5"/>' +
        '<path d="M38 27 Q45 19 52 10 M40 25 Q44 22 49 20" stroke="#B7D2E2" stroke-width="0.45" fill="none"/></g>' +
      '<g class="pc-wing pc-wing-far pc-wing-b"><ellipse cx="51" cy="25" rx="9" ry="4.3" transform="rotate(-22 51 25)" fill="url(#pc-wing)" fill-opacity="0.6" stroke="#E8D9A8" stroke-opacity="0.7" stroke-width="0.5"/>' +
        '<path d="M44 28 Q51 25 58 22" stroke="#B7D2E2" stroke-width="0.45" fill="none"/></g>' +
      '<g stroke="#F8DB6A" stroke-width="4.2" stroke-linecap="round" fill="none"><path d="M34 50 L32 58"/><path d="M42 51 L43.5 58.5"/></g>' +
      '<ellipse cx="39" cy="40" rx="15" ry="13" fill="#F6CC40"/>' +
      '<g clip-path="url(#pc-body)" fill="#7B4A22"><rect x="31.5" y="24" width="5" height="32"/><rect x="41" y="24" width="5" height="32"/><rect x="50" y="24" width="8" height="32"/></g>' +
      '<ellipse cx="39" cy="40" rx="15" ry="13" fill="none" stroke="#DDA73A" stroke-width="0.6"/>' +
      '<g class="pc-wing pc-wing-near pc-wing-c"><ellipse cx="46.6" cy="26.6" rx="12.5" ry="5.5" transform="rotate(-14 46.6 26.6)" fill="url(#pc-wing)" fill-opacity="0.62" stroke="#E8D9A8" stroke-opacity="0.8" stroke-width="0.5"/>' +
        '<path d="M36 29.5 Q47 26 58 23.5 M38 28 Q45 27.5 52 25" stroke="#B7D2E2" stroke-width="0.45" fill="none"/></g>' +
      '<g class="pc-wing pc-wing-near pc-wing-d"><ellipse cx="45.9" cy="32.9" rx="10" ry="4.6" transform="rotate(8 45.9 32.9)" fill="url(#pc-wing)" fill-opacity="0.6" stroke="#E8D9A8" stroke-opacity="0.8" stroke-width="0.5"/>' +
        '<path d="M37 31.5 Q46 33 55 34" stroke="#B7D2E2" stroke-width="0.45" fill="none"/></g>' +
      '<path d="M25 43 Q22 47 18.5 47.5" stroke="#F8DB6A" stroke-width="4.2" stroke-linecap="round" fill="none"/>' +
      '<g fill="none" stroke="#D88A2C" stroke-width="2.6" stroke-linecap="round"><path d="M13 17 Q10.5 10 7.8 8.2"/><path d="M22 17 Q23.5 10 27.2 7.6"/></g>' +
      '<circle cx="7.4" cy="8" r="2.1" fill="#D88A2C"/><circle cx="27.6" cy="7.4" r="2.1" fill="#D88A2C"/>' +
      '<path d="M4 35.5 C3.5 28.5 6.5 23.5 9.8 20.6 C11.8 18 14.2 16.6 17.5 16.6 C20.8 16.6 23.2 18 25.2 20.6 C28.5 23.5 31.5 28.5 31 35.5 C30.5 40.6 25 43.4 17.5 43.4 C10 43.4 4.5 40.6 4 35.5Z" fill="url(#pc-head)" stroke="#E0A93A" stroke-width="0.6"/>' +
      '<circle cx="9.2" cy="35.6" r="3.1" fill="#F39A82" fill-opacity="0.8"/><circle cx="25.8" cy="35.6" r="3.1" fill="#F39A82" fill-opacity="0.8"/>' +
      '<ellipse cx="12" cy="30" rx="1.9" ry="2.5" fill="#2B1D14"/><ellipse cx="23" cy="30" rx="1.9" ry="2.5" fill="#2B1D14"/>' +
      '<circle cx="11.4" cy="29.1" r="0.7" fill="#fff"/><circle cx="22.4" cy="29.1" r="0.7" fill="#fff"/>' +
      '<path d="M14.6 37 Q17.5 39.2 20.4 37" fill="none" stroke="#3A2A1E" stroke-width="0.9" stroke-linecap="round"/>' +
    '</svg>';

  // Auf Paulinas Seiten fliegt Paulina, sonst die Hofimkerei-Biene
  var isPaulinaPage = !!document.querySelector('.paulina-hero, .section-eyebrow a[href="paulinas-bienenwelt.html"]');

  var bee = document.createElement('div');
  bee.id = 'bee-cursor';
  bee.className = isPaulinaPage ? 'is-paulina' : 'is-hof';
  bee.innerHTML = '<div class="bee-body">' + (isPaulinaPage ? PAULINA_SVG : BEE_SVG) + '</div>';
  document.body.appendChild(bee);
  var body = bee.firstChild;

  var mouseX = 0, mouseY = 0;
  var beeX = 0, beeY = 0;
  var facing = 1;      // 1 = Biene schaut nach links, -1 = nach rechts
  var tilt = 0;
  var visible = false;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!visible) { beeX = mouseX; beeY = mouseY; }
    // Ueber Formularfeldern ausblenden, damit sie nichts verdeckt
    bee.style.opacity = e.target.closest('input, textarea, select, .form-check, .mengen-wahl') ? '0' : '1';
    visible = true;
  });

  document.addEventListener('mouseleave', function () {
    bee.style.opacity = '0';
    visible = false;
  });

  function animate() {
    var follow = reduceMotion ? 1 : 0.22;
    var dx = (mouseX - beeX) * follow;
    var dy = (mouseY - beeY) * follow;
    beeX += dx;
    beeY += dy;

    if (!reduceMotion) {
      if (Math.abs(dx) > 0.4) facing = dx > 0 ? -1 : 1;
      var targetTilt = Math.max(-22, Math.min(22, -dy * 2.2 * facing));
      tilt += (targetTilt - tilt) * 0.2;
      body.style.transform = 'rotate(' + tilt.toFixed(1) + 'deg) scaleX(' + facing + ')';
    }

    bee.style.transform = 'translate(' + beeX + 'px,' + beeY + 'px)';
    requestAnimationFrame(animate);
  }
  animate();

  document.addEventListener('mouseover', function (e) {
    if (e.target.closest('a, button, .btn, input, label, summary')) {
      bee.classList.add('is-hover');
    }
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest('a, button, .btn, input, label, summary')) {
      bee.classList.remove('is-hover');
    }
  });

  document.addEventListener('mousedown', function () { bee.classList.add('is-down'); });
  document.addEventListener('mouseup', function () { bee.classList.remove('is-down'); });
})();




