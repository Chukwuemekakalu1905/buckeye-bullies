(function () {
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (toggle.getAttribute('aria-expanded') === 'true' && !e.target.closest('.site-header')) setMenu(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1040) setMenu(false);
  });

  var form = document.getElementById('inquiry-form');
  var done = document.getElementById('form-done');
  var again = document.getElementById('form-again');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });
  again.addEventListener('click', function () {
    form.reset();
    done.hidden = true;
    form.hidden = false;
    form.querySelector('input').focus();
  });

  // Gallery lightbox
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-caption');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.g-btn'));
  var current = 0;
  var opener = null;
  function showAt(i) {
    current = (i + buttons.length) % buttons.length;
    var b = buttons[current];
    lbImg.src = b.getAttribute('data-full');
    lbImg.alt = b.querySelector('img').alt;
    lbCap.textContent = b.getAttribute('data-caption') || '';
  }
  if (lb && typeof lb.showModal === 'function') {
    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () {
        opener = b;
        showAt(i);
        lb.showModal();
        document.body.style.overflow = 'hidden';
      });
    });
    document.getElementById('lb-close').addEventListener('click', function () { lb.close(); });
    document.getElementById('lb-prev').addEventListener('click', function () { showAt(current - 1); });
    document.getElementById('lb-next').addEventListener('click', function () { showAt(current + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') showAt(current - 1);
      if (e.key === 'ArrowRight') showAt(current + 1);
    });
    lb.addEventListener('close', function () {
      document.body.style.overflow = '';
      if (opener) opener.focus();
    });
    // swipe on touch
    var sx = null;
    lb.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) showAt(current + (dx < 0 ? 1 : -1));
      sx = null;
    }, { passive: true });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
