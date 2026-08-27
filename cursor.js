// Leuchtender Punkt statt Mauszeiger (nur Desktop, nicht bei Touch)
(function () {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.documentElement.classList.add('has-glow-cursor');

  var dot = document.createElement('div');
  dot.id = 'glow-cursor';
  document.body.appendChild(dot);

  var mouseX = 0, mouseY = 0;
  var dotX = 0, dotY = 0;
  var visible = false;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!visible) { dotX = mouseX; dotY = mouseY; }
    dot.style.opacity = '1';
    visible = true;
  });

  document.addEventListener('mouseleave', function () {
    dot.style.opacity = '0';
    visible = false;
  });

  function animate() {
    dotX += (mouseX - dotX) * 0.22;
    dotY += (mouseY - dotY) * 0.22;
    dot.style.transform = 'translate(' + dotX + 'px,' + dotY + 'px)';
    requestAnimationFrame(animate);
  }
  animate();

  document.addEventListener('mouseover', function (e) {
    if (e.target.closest('a, button, .btn, input, label')) {
      dot.classList.add('is-hover');
    }
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest('a, button, .btn, input, label')) {
      dot.classList.remove('is-hover');
    }
  });

  document.addEventListener('mousedown', function () { dot.classList.add('is-down'); });
  document.addEventListener('mouseup', function () { dot.classList.remove('is-down'); });
})();
