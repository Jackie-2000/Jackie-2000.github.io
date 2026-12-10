// Homepage interactions for _layouts/home.html
(function () {
  var root = document.documentElement;

  // Theme toggle
  var toggle = document.getElementById('theme-toggle');
  if (toggle) toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // Scroll progress bar + header border
  var bar = document.querySelector('.progress span');
  var header = document.querySelector('.site-header');
  function onScroll() {
    var max = root.scrollHeight - root.clientHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal-on-scroll and active nav link
  var navLinks = document.querySelectorAll('.nav a');
  if ('IntersectionObserver' in window) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) { revealer.observe(el); });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  // Publication filters
  var buttons = document.querySelectorAll('.filters button');
  var pubs = document.querySelectorAll('.pub');
  var groups = document.querySelectorAll('.pub-group');
  var empty = document.querySelector('.pub-empty');
  function applyFilter(key) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === key)); });
    var shown = 0;
    pubs.forEach(function (p) {
      var ok = key === 'all' || (' ' + p.dataset.topics + ' ').indexOf(' ' + key + ' ') !== -1;
      p.hidden = !ok;
      if (ok) shown++;
    });
    groups.forEach(function (g) { g.hidden = !g.querySelector('.pub:not([hidden])'); });
    if (empty) empty.hidden = shown > 0;
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { applyFilter(b.dataset.filter); });
  });

  // Research cards jump to the matching publications
  document.querySelectorAll('.theme[data-jump]').forEach(function (card) {
    card.addEventListener('click', function () {
      applyFilter(card.dataset.jump);
      document.getElementById('publications').scrollIntoView();
    });
  });
})();
