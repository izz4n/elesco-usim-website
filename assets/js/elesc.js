/* ELESCO site helpers: a single floating tooltip for icon-only controls.
   Controls opt in with data-tooltip="Label"; aria-label stays the accessible
   name. The tooltip is visual only and is clamped to the viewport, so it is
   never clipped by card/carousel overflow. */
(function () {
  var tip = document.createElement('div');
  tip.className = 'e-tooltip';
  tip.setAttribute('aria-hidden', 'true');
  document.body.appendChild(tip);

  var active = null;
  var showTimer = null;

  function targetOf(el) {
    return el && el.closest ? el.closest('[data-tooltip]') : null;
  }

  function place() {
    if (!active) return;
    var rect = active.getBoundingClientRect();
    var pad = 8;
    var width = tip.offsetWidth;
    var height = tip.offsetHeight;
    var top = rect.bottom + pad;
    if (top + height > window.innerHeight - pad && rect.top - pad - height > pad) {
      top = rect.top - pad - height;
    }
    var left = rect.left + rect.width / 2 - width / 2;
    left = Math.max(pad, Math.min(left, window.innerWidth - width - pad));
    tip.style.left = Math.round(left) + 'px';
    tip.style.top = Math.round(top) + 'px';
  }

  function show(target) {
    var label = target.getAttribute('data-tooltip');
    if (!label) return;
    tip.textContent = label;
    tip.classList.add('is-visible');
    place();
    requestAnimationFrame(place);
  }

  function hide() {
    window.clearTimeout(showTimer);
    showTimer = null;
    active = null;
    tip.classList.remove('is-visible');
  }

  document.addEventListener('pointerover', function (event) {
    if (event.pointerType === 'touch') return;
    var target = targetOf(event.target);
    if (!target || target === active) return;
    window.clearTimeout(showTimer);
    active = target;
    showTimer = window.setTimeout(function () {
      if (active === target) show(target);
    }, 120);
  });

  document.addEventListener('pointerout', function (event) {
    var target = targetOf(event.target);
    if (!target || target !== active) return;
    if (event.relatedTarget && target.contains(event.relatedTarget)) return;
    hide();
  });

  document.addEventListener('focusin', function (event) {
    var target = targetOf(event.target);
    if (!target || !target.matches(':focus-visible')) return;
    window.clearTimeout(showTimer);
    active = target;
    show(target);
  });

  document.addEventListener('focusout', function (event) {
    var target = targetOf(event.target);
    if (target && target === active) hide();
  });

  document.addEventListener('click', function () {
    window.setTimeout(function () {
      if (!active) return;
      var label = active.getAttribute('data-tooltip');
      if (label) {
        tip.textContent = label;
        place();
      }
    }, 0);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') hide();
  });

  window.addEventListener('scroll', function () {
    if (active) place();
  }, true);
  window.addEventListener('resize', hide);
})();
