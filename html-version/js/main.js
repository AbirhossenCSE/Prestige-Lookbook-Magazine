(function () {
  'use strict';
  var cfg = window.PRESTIGE || {};
  var all = function (s) { return [].slice.call(document.querySelectorAll(s)); };

  /* Menu */
  var nav = document.getElementById('site-nav');
  var toggle = document.querySelector('.menu-toggle');
  function menu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
  }
  toggle.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.site-header')) menu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); toggle.focus(); }
  });

  /* Header line, and the current section in the menu */
  var header = document.querySelector('.site-header');
  var links = all('.site-nav a:not(.btn)');
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var queued = false;
  function onScroll() {
    queued = false;
    header.classList.toggle('scrolled', window.scrollY > 8);
    var line = window.innerHeight * 0.4, current = 0;
    for (var i = 1; i < sections.length; i++) if (sections[i].getBoundingClientRect().top <= line) current = i;
    links.forEach(function (a, i) {
      if (i === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Advertising buttons pre-select the matching interest */
  all('[data-interest]').forEach(function (a) {
    a.addEventListener('click', function () {
      var select = document.getElementById('f-interest');
      if (select) select.value = a.dataset.interest;
    });
  });

  /* Scroll reveals */
  var items = all('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('in'); });

  /* Details from config.js; anything blank stays hidden */
  function link(href, text) {
    var a = document.createElement('a');
    a.className = 'text-link';
    a.href = href;
    a.textContent = text;
    return a;
  }
  var contact = cfg.contact || {}, box = document.querySelector('[data-contact]');
  if (contact.email) box.appendChild(link('mailto:' + contact.email, contact.email));
  if (contact.phone) box.appendChild(link('tel:' + contact.phone.replace(/[^\d+]/g, ''), contact.phone));
  box.hidden = !box.children.length;

  if (cfg.privacyUrl) all('[data-privacy]').forEach(function (a) { a.href = cfg.privacyUrl; a.hidden = false; });

  var social = document.querySelector('[data-social]');
  (cfg.social || []).forEach(function (s) {
    var a = document.createElement('a');
    a.href = s.url; a.textContent = s.label; a.rel = 'noopener'; a.target = '_blank';
    social.appendChild(a);
    social.hidden = false;
  });
  document.querySelector('[data-year]').textContent = new Date().getFullYear();
})();
