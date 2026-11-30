/* Omega Smiles – Apokolips easter egg
   Triggers: click or tap the header logo 5 times, or type "darkseid"
   anywhere outside a form field. "Return to Earth" switches back.

   Team photos switch with the theme through CSS alone (see the
   "Team photos" section of css/style.css), so new photos never need
   changes here. */
(function () {
  var KEY = 'omega-theme';
  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var busy = false;
  var OMEGA = 'M18 84 H40 V73 C24 66 15 53 15 40 C15 22 30 11 50 11 C70 11 85 22 85 40 C85 53 76 66 60 73 V84 H82';

  function store(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} }
  function isDark() { return root.getAttribute('data-theme') === 'apokolips'; }

  /* ---- swap every piece of text that has a dark version ---- */
  function swapText(dark) {
    document.querySelectorAll('[data-dark]').forEach(function (el) {
      if (el.dataset.light === undefined) el.dataset.light = el.innerHTML;
      el.innerHTML = dark ? el.dataset.dark : el.dataset.light;
    });
    var b = document.body;
    document.title = dark ? b.dataset.darkTitle : b.dataset.title;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0B0809' : '#0A1430');
    exitBtn.hidden = !dark;
  }

  function applyTheme(dark) {
    if (dark) root.setAttribute('data-theme', 'apokolips'); else root.removeAttribute('data-theme');
    store(dark ? 'apokolips' : null);
    swapText(dark);
  }

  /* ---- "Return to Earth" button ---- */
  var exitBtn = document.createElement('button');
  exitBtn.type = 'button';
  exitBtn.className = 'earth-btn';
  exitBtn.hidden = true;
  exitBtn.innerHTML = '<span aria-hidden="true">◐</span> Return to Earth';
  exitBtn.addEventListener('click', function () { transition(false); });
  document.body.appendChild(exitBtn);

  /* ---- the Omega transition ---- */
  function transition(toDark) {
    if (busy) return;
    // never start while the booking widget's dialog is open
    if (document.body.classList.contains('MaxAssistNoScroll')) return;
    if (toDark && isDark()) return;
    busy = true;

    var ov = document.createElement('div');
    ov.className = 'omega-overlay ' + (toDark ? 'to-dark' : 'to-light');
    ov.setAttribute('role', 'status');
    ov.innerHTML = toDark
      ? '<div class="ov-nebula"></div>' +
        '<svg class="ov-omega" viewBox="0 0 100 100" aria-hidden="true"><path d="' + OMEGA + '"/></svg>' +
        '<div class="ov-beam b1"></div><div class="ov-beam b2"></div>' +
        '<div class="ov-flash"></div>' +
        '<div class="ov-text"><p class="ov-kicker">Omega protocol engaged</p>' +
        '<h2>Apokolips has arrived</h2><p class="ov-sub">Omega Smiles is under new management.</p></div>'
      : '<div class="ov-text"><p class="ov-kicker">Signal restored</p><h2>Welcome back to Earth</h2></div>';
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add('run'); });

    var swapAt = reduceMotion ? 300 : (toDark ? 2300 : 700);
    var endAt  = reduceMotion ? 1400 : (toDark ? 4300 : 1800);

    var swapped = false;
    function doSwap() { if (!swapped) { swapped = true; applyTheme(toDark); } }
    function finish() {
      doSwap();
      ov.classList.add('out');
      setTimeout(function () { ov.remove(); busy = false; }, 600);
    }
    var t1 = setTimeout(doSwap, swapAt);
    var t2 = setTimeout(finish, endAt);
    ov.addEventListener('click', function () { clearTimeout(t1); clearTimeout(t2); finish(); });
  }

  /* ---- Trigger 1: click the header logo 5 times ---- */
  var brand = document.querySelector('.brand');
  if (brand) {
    var clicks = 0, timer = null;
    brand.addEventListener('click', function (e) {
      // let ctrl/cmd/shift/middle clicks open the link normally
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      clicks++;
      clearTimeout(timer);
      brand.classList.remove('pulse'); void brand.offsetWidth; brand.classList.add('pulse');
      if (clicks >= 5) { clicks = 0; transition(true); return; }
      // fewer than 5 clicks still takes you home, just a beat later
      timer = setTimeout(function () {
        if (clicks > 0) window.location.href = brand.getAttribute('href');
        clicks = 0;
      }, 650);
    });
  }

  /* ---- Trigger 2: type "darkseid" anywhere (any letter case) ---- */
  // Ignored while someone is typing into a field. The booking widget runs in
  // its own frame, so its keystrokes never reach this page at all.
  function isTypingField(el) {
    if (!el || el === document.body) return false;
    if (el.isContentEditable) return true;
    var tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' ||
      !!(el.closest && el.closest('.MaxAssistDialog'));
  }
  var typed = '';
  document.addEventListener('keydown', function (e) {
    if (isTypingField(e.target)) { typed = ''; return; }
    if (!e.key || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
    typed = (typed + e.key.toLowerCase()).slice(-8);
    if (typed === 'darkseid') { typed = ''; transition(true); }
  });

  /* ---- keep the theme on every page ---- */
  if (isDark()) swapText(true);

  // pages restored with the Back/Forward buttons skip the head script,
  // so re-sync them with the saved theme
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    var saved = false;
    try { saved = localStorage.getItem(KEY) === 'apokolips'; } catch (err) {}
    if (saved !== isDark()) {
      if (saved) root.setAttribute('data-theme', 'apokolips'); else root.removeAttribute('data-theme');
      swapText(saved);
    }
  });
})();
