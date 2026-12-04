/* Verity home v2 — MOCKUP ONLY. No network, no storage.
   Scroll-in fade, own-page views (#about #support #clinicians #workplaces #facts),
   phone menu, Light/Dark switch, share note, mock cookie banner. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  var BASE_TITLE = 'Verity: free perimenopause and menopause app';

  /* ---------- Scroll-in fade ---------- */
  var items = document.querySelectorAll('.reveal');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io = null;
  if (calm || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Phone menu ---------- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  function setMenu(open, returnFocus) {
    if (!toggle || !links) return;
    links.classList.toggle('open', open);
    root.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open && returnFocus) toggle.focus();
  }
  if (toggle && links) {
    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      setMenu(!links.classList.contains('open'));
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('open')) setMenu(false, true);
    });
    document.addEventListener('click', function (e) {
      if (links.classList.contains('open') && !e.target.closest('#navLinks') && !e.target.closest('#navToggle')) setMenu(false);
    });
  }

  /* ---------- Own pages: hash views ---------- */
  var home = document.getElementById('home');
  var views = Array.prototype.slice.call(document.querySelectorAll('[data-view]'));
  var lastHomeY = 0;
  var onView = false;
  /* Each history entry gets a number in history.state, so route() can tell a step Back
     (a smaller number) from a new tap. homeN is the entry she left the home page from. */
  var seq = 0, curN = 0, homeN = null;
  function stamp() {
    var st = history.state;
    if (st && typeof st.verityN === 'number') { seq = Math.max(seq, st.verityN); return st.verityN; }
    seq += 1;
    try { history.replaceState({ verityN: seq }, ''); } catch (err) { /* ignore */ }
    return seq;
  }

  function jump(y) {
    try { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); }
    catch (err) { window.scrollTo(0, y); }
  }

  function route(initial) {
    var name = '';
    try { name = decodeURIComponent(location.hash.slice(1)); } catch (err) { name = ''; }
    var view = null;
    views.forEach(function (v) { if (v.getAttribute('data-view') === name) view = v; });
    setMenu(false);
    var n = stamp();
    var stepBack = n < curN;
    var leavingFromN = curN;
    curN = n;

    if (view) {
      // Remember where she was on the home page, whichever link brought her here
      // (first screen, header menu, cards, footer). A cold address has no home entry.
      if (!onView && !initial) { lastHomeY = window.pageYOffset; homeN = leavingFromN; }
      if (initial) homeN = null;
      home.hidden = true;
      views.forEach(function (v) { v.hidden = v !== view; });
      onView = true;
      var h1 = view.querySelector('h1');
      document.title = (h1 ? h1.textContent : name) + ' · ' + BASE_TITLE;
      jump(0);
      if (h1) h1.focus({ preventScroll: true });
      return;
    }

    var wasOnView = onView;
    views.forEach(function (v) { v.hidden = true; });
    home.hidden = false;
    onView = false;
    document.title = BASE_TITLE;

    var target = name && name !== 'home' ? document.getElementById(name) : null;
    if (wasOnView && stepBack && homeN !== null && n <= homeN) {
      jump(lastHomeY); // Back (link or browser) from an own page: where she tapped from
    } else if (target && home.contains(target) && target !== home) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
      if (wasOnView) {
        var heading = target.querySelector('h2, h1');
        if (heading) {
          if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
      }
    } else if (name === '' && wasOnView) {
      jump(lastHomeY); // browser Back from a view to the plain home address: back where she was
    } else if (name === 'home' || (name !== '' && name !== 'main' && !target)) {
      jump(0); // the logo, or an unknown address, opens the top of the home page
    } else if (name === '' && !initial) {
      jump(0);
    }
  }
  window.addEventListener('hashchange', function () { route(false); });

  /* "Back to the home page": one step back through history to where she tapped from.
     Opened cold (no home page behind it), it opens the top of the home page. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.back-link');
    if (!a || !onView) return;
    e.preventDefault();
    if (homeN !== null && homeN < curN) history.go(homeN - curN);
    else location.hash = 'home';
  });
  route(true);

  /* Skip link: move focus to the page content without changing the address,
     so it never switches an own page back to the home page. */
  var skip = document.querySelector('.skip-link');
  var main = document.getElementById('main');
  if (skip && main) {
    skip.addEventListener('click', function (e) {
      e.preventDefault();
      var current = onView ? views.filter(function (v) { return !v.hidden; })[0] : null;
      var h1 = current ? current.querySelector('h1') : null;
      (h1 || main).focus({ preventScroll: true });
      (h1 || main).scrollIntoView({ block: 'start' });
    });
  }

  /* ---------- Light / Dark switch (mockup only; never stored) ---------- */
  var sw = document.querySelector('.theme-switch');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function effective() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return mq && mq.matches ? 'dark' : 'light';
  }
  function paintSwitch() {
    if (!sw) return;
    var now = effective();
    sw.querySelectorAll('[data-theme-choice]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-theme-choice') === now ? 'true' : 'false');
    });
  }
  if (sw) {
    sw.hidden = false;
    sw.addEventListener('click', function (e) {
      var b = e.target.closest('[data-theme-choice]');
      if (!b) return;
      root.setAttribute('data-theme', b.getAttribute('data-theme-choice'));
      paintSwitch();
    });
    if (mq) {
      if (mq.addEventListener) mq.addEventListener('change', paintSwitch);
      else if (mq.addListener) mq.addListener(paintSwitch);
    }
    // The host page may set data-theme itself; keep the buttons honest.
    if ('MutationObserver' in window) {
      new MutationObserver(paintSwitch).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    }
    paintSwitch();
  }

  /* ---------- Send Verity to a friend: mock note only ---------- */
  var share = document.getElementById('shareBtn');
  var shareNote = document.getElementById('shareNote');
  if (share && shareNote) {
    share.addEventListener('click', function () {
      shareNote.hidden = false;
      share.setAttribute('aria-expanded', 'true');
    });
  }

  /* ---------- Mock cookie banner: both buttons just close it. Nothing is stored, nothing loads. ---------- */
  var banner = document.getElementById('cookie');
  if (banner) {
    banner.addEventListener('click', function (ev) {
      if (ev.target.closest('[data-cookie]')) banner.hidden = true;
    });
  }
})();
