/*
 * Prestige Lookbook flipbook.
 * Adapted from the client's Prestige_Flipbook_SingleFile.html: same page order,
 * page turn, spreads, swipe, thumbnails, keyboard control and #p12 deep links.
 * Changed here: pages load only as they are needed, the book can sit inside the
 * page or fill the window, and a turning leaf stays on top while it turns.
 *
 * New edition: replace the images in assets/pages and update PAGES below.
 */
(function () {
  'use strict';

  var PAGES = [
    'Cover',
    'Kisara Sushi & Bar',
    'The Willowbrook Hotel',
    'Crescent Aviation',
    'Maison Elara Med Spa',
    'Alden & Co. Private Real Estate',
    'Alden & Co. Private Real Estate',
    'Parkview Institute of Plastic Surgery',
    'Halverson Prime Steakhouse',
    'Lumière House Lighting & Design',
    'The Ellington Assisted Living',
    'Vantage Men’s Health',
    'Avenridge Estate Landscapes',
    'Arden & Loom Drapery & Interiors',
    'Ellison & Co. Fine Jewelers',
    'Say It With Roses',
    'Medicos Family Practice',
    'Pawshire Mobile Dog Grooming',
    'Northpoint Orthodontics & Smile Studio',
    'Aldermere University',
    'Bluewaters Pool Services',
    'Clearhaven Junk Removal',
    'Premier Limousine Service',
    'Parkstone Urgent Care',
    'Canopy & Crown Tree Specialists',
    'Atelier Portes Bespoke French Doors',
    'Willow & Paw Veterinary Clinic',
    'St. Matthew Christian Academy',
    'Crestwell Custom Homes',
    'Villa Bellavigna',
    'Tabriz & Thread Fine Rugs',
    'Westmere Home Remodeling',
    'Solenne Outdoor Living',
    'Havenwell Home Healthcare',
    'Serrelle Weightloss & Wellness',
    'Elmwood Luxury Leasing'
  ];
  var N = PAGES.length;            // must be even
  var LEAVES = N / 2;
  var SPREAD = [6, 7];             // one continuous image: no fold shadow
  var RATIO = 12 / 10.5;
  var TURN = 900, TURN_HALF = 300; // ms; the easing reaches 90 degrees at about 300ms

  var $ = function (id) { return document.getElementById(id); };
  var viewer = $('viewer'), stage = $('v-stage'), book = $('v-book'), single = $('v-single');
  if (!viewer || !book) return;
  var slot = $('viewer-slot'), reader = $('reader');
  var prevB = $('v-prev'), nextB = $('v-next'), countEl = $('v-count'), titleEl = $('v-title');
  var thumbsEl = $('v-thumbs'), pagesB = $('v-pages'), fullB = $('v-full');

  var page = 1;                    // the page being read; in book mode, the left one
  var mode = 'book';
  var flipped = 0;                 // leaves turned in book mode
  var started = false, expanded = false, nativeFull = false;
  var opener = null, returnTo = 0;
  var leaves = [], holders = {};   // holders[n] = { box, img }

  function id(n) { return (n < 10 ? '0' : '') + n; }
  function src(n, size) { return 'assets/pages/' + id(n) + (size || '') + '.webp'; }
  function alt(n) { return n === 1 ? 'Magazine cover' : 'Page ' + n + ': ' + PAGES[n - 1] + ' advertisement'; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- loading ---------- */

  function fill(holder, n) {
    var width = Math.ceil(parseFloat(viewer.style.getPropertyValue('--pw'))) || 400;
    var img = holder.img;
    if (holder.n === n && !holder.failed) { img.sizes = width + 'px'; return; }
    holder.n = n;
    holder.failed = false;
    holder.box.style.backgroundImage = 'url("' + src(n, '-thumb') + '")';
    holder.box.classList.add('loading');
    img.alt = alt(n);
    img.onload = function () { holder.box.classList.remove('loading'); };
    img.onerror = function () { holder.failed = true; holder.box.classList.remove('loading'); };
    img.sizes = width + 'px';
    img.srcset = src(n, '-800') + ' 800w, ' + src(n) + ' 1400w';
    img.src = src(n, '-800');
  }

  function loadNearby() {
    if (!started) return;
    if (mode === 'book') {
      for (var k = 2 * flipped - 1; k <= 2 * flipped + 3; k++) if (holders[k]) fill(holders[k], k);
    } else {
      fill(holders.single, page);
      [page + 1, page - 1].forEach(function (n) {
        if (n < 1 || n > N) return;
        var ahead = new Image();
        ahead.sizes = holders.single.img.sizes;
        ahead.srcset = src(n, '-800') + ' 800w, ' + src(n) + ' 1400w';
      });
    }
  }

  /* ---------- building ---------- */

  function makeFace(n, side) {
    var box = document.createElement('div');
    box.className = 'face ' + side + (SPREAD.indexOf(n) >= 0 || n === 1 || n === N ? ' plain' : '');
    var img = document.createElement('img');
    img.alt = '';
    img.decoding = 'async';
    box.appendChild(img);
    holders[n] = { box: box, img: img, n: 0 };
    return box;
  }

  for (var i = 0; i < LEAVES; i++) (function (index) {
    var leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.appendChild(makeFace(2 * index + 1, 'fore'));
    leaf.appendChild(makeFace(2 * index + 2, 'rear'));
    leaf.addEventListener('click', function () { turn(index < flipped ? -1 : 1); });
    book.appendChild(leaf);
    leaves.push(leaf);
  })(i);

  var singleImg = document.createElement('img');
  singleImg.alt = '';
  single.appendChild(singleImg);
  holders.single = { box: single, img: singleImg, n: 0 };
  single.addEventListener('click', function (e) {
    var r = single.getBoundingClientRect();
    turn(e.clientX - r.left < r.width / 2 ? -1 : 1);
  });

  function buildThumbs() {
    if (thumbsEl.children.length) return;
    for (var p = 1; p <= N; p++) (function (n) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', n === 1 ? 'Cover' : 'Page ' + n + ', ' + PAGES[n - 1]);
      b.innerHTML = '<img loading="lazy" width="176" height="201" alt="" src="' + src(n, '-thumb') + '">';
      b.addEventListener('click', function () { goTo(n); });
      thumbsEl.appendChild(b);
    })(p);
  }

  /* ---------- turning ---------- */

  function restZ(i) { return i < flipped ? i + 1 : LEAVES - i; }

  function setFlipped(next, animate) {
    var before = flipped;
    flipped = clamp(next, 0, LEAVES);
    leaves.forEach(function (leaf, i) {
      var was = i < before, is = i < flipped;
      leaf.classList.toggle('flipped', is);
      clearTimeout(leaf._half); clearTimeout(leaf._done);
      if (was !== is && animate) {
        // Above every resting leaf: old stacking order until upright, then the new one.
        leaf.style.zIndex = 100 + (was ? i + 1 : LEAVES - i);
        leaf._half = setTimeout(function () { leaf.style.zIndex = 100 + restZ(i); }, TURN_HALF);
        leaf._done = setTimeout(function () { leaf.style.zIndex = restZ(i); }, TURN);
      } else {
        leaf.style.zIndex = restZ(i);
      }
    });
    book.classList.toggle('front', flipped === 0);
    book.classList.toggle('back', flipped === LEAVES);
  }

  function leafFor(n) { return Math.floor(n / 2); }

  function goTo(n) {
    n = clamp(n, 1, N);
    if (mode === 'book') {
      var target = leafFor(n);
      if (target !== flipped) setFlipped(target, true);
      page = target === 0 ? 1 : 2 * target;
    } else if (n !== page) {
      single.classList.remove('turn-next', 'turn-prev');
      void single.offsetWidth;     // restart the animation
      single.classList.add(n > page ? 'turn-next' : 'turn-prev');
      page = n;
    }
    update();
  }

  function turn(dir) {
    if (mode === 'book') {
      var f = clamp(flipped + dir, 0, LEAVES);
      goTo(f === 0 ? 1 : 2 * f);
    } else {
      goTo(page + dir);
    }
  }

  function update() {
    var shown, label;
    if (mode === 'book' && flipped > 0 && flipped < LEAVES) {
      shown = [2 * flipped, 2 * flipped + 1];
      label = 'Pages ' + shown[0] + '–' + shown[1] + ' of ' + N;
    } else {
      shown = [page];
      label = page === 1 ? 'Cover' : page === N ? 'Back cover' : 'Page ' + page + ' of ' + N;
    }
    var names = shown.map(function (n) { return n === 1 ? 'Prestige Lookbook Magazine' : PAGES[n - 1]; });
    if (names[0] === names[1]) names.pop();
    countEl.textContent = label;
    titleEl.textContent = names.join('  /  ');
    prevB.disabled = page === 1;
    nextB.disabled = page >= N;

    [].forEach.call(thumbsEl.children, function (b, i) {
      if (shown.indexOf(i + 1) >= 0) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    centerThumb();
    loadNearby();
    if (expanded) history.replaceState({ reader: true }, '', '#p' + page);
  }

  function centerThumb() {
    var cur = thumbsEl.querySelector('[aria-current]');
    if (cur && !thumbsEl.hidden) thumbsEl.scrollLeft = cur.offsetLeft - thumbsEl.offsetLeft - thumbsEl.clientWidth / 2 + cur.offsetWidth / 2;
  }

  /* ---------- sizing ---------- */

  function layout() {
    var W = expanded ? window.innerWidth : slot.clientWidth;
    var vh = window.innerHeight;
    var wantSingle = W < 760 || W < vh * 0.9;
    mode = wantSingle ? 'single' : 'book';
    viewer.classList.toggle('single', wantSingle);

    var roomW, roomH;
    if (expanded) {
      // Measure what the bars take and give the rest to the pages.
      var used = 0;
      [].forEach.call(viewer.children, function (el) {
        if (el === stage || (wantSingle && el === nextB) || (!wantSingle && (el === prevB || el === nextB)) || !el.offsetHeight) return;
        if (wantSingle && el === prevB) return; // shares its row with the status
        var s = getComputedStyle(el);
        used += el.offsetHeight + parseFloat(s.marginTop) + parseFloat(s.marginBottom);
      });
      roomH = vh - used - 14;
      roomW = W - (wantSingle ? 24 : 170);
    } else {
      roomH = wantSingle ? vh * 0.7 : clamp(vh * 0.62, 360, 820);
      roomW = W - (wantSingle ? 40 : 190);
    }
    var ph = Math.max(120, Math.min(roomH, (roomW / (wantSingle ? 1 : 2)) * RATIO));
    viewer.style.setProperty('--pw', Math.floor(ph / RATIO) + 'px');
    viewer.style.setProperty('--ph', Math.floor(ph) + 'px');

    if (mode === 'book') {
      setFlipped(leafFor(page), false);
      page = flipped === 0 ? 1 : 2 * flipped;
    }
    update();
  }

  /* ---------- full window ---------- */

  function showReader(n, wantNative, from) {
    started = true;
    if (!expanded) {
      opener = from || document.activeElement;
      returnTo = window.scrollY;
      // Drop any #section first, so closing doesn't jump back to that anchor.
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      history.pushState({ reader: true }, '', '#p' + (n || page));
      expanded = true;
      reader.appendChild(viewer);
      viewer.classList.add('expanded');
      document.documentElement.style.overflow = 'hidden';
      reader.showModal();
      viewer.focus({ preventScroll: true });
    }
    if (n) page = n;
    layout();
    var req = viewer.requestFullscreen || viewer.webkitRequestFullscreen;
    if (wantNative && req) {
      try {
        var p = req.call(viewer);
        if (p && p.catch) p.catch(function () {}); // the window-filling reader still works
      } catch (e) {}
    }
  }

  function hideReader() {
    if (!expanded) return;
    expanded = false;
    nativeFull = false;
    if (fullElement()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    slot.appendChild(viewer);
    viewer.classList.remove('expanded');
    reader.close();
    document.documentElement.style.overflow = '';
    layout();
    // After the browser finishes its own history handling, put the reader's place back.
    setTimeout(function () {
      window.scrollTo({ top: returnTo, behavior: 'instant' });
      if (opener && opener.focus) opener.focus({ preventScroll: true });
    }, 0);
  }

  // Closing goes through history, so the phone's Back button also closes the reader.
  function requestClose() { if (expanded) history.back(); }
  function fullElement() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function onFull() {
    var on = !!fullElement();
    if (on) nativeFull = true;
    else if (nativeFull) { nativeFull = false; requestClose(); }
    setTimeout(layout, 60);
  }

  window.addEventListener('popstate', function () {
    if (expanded && !(history.state && history.state.reader)) hideReader();
    else if (!expanded) openFromHash();
  });
  reader.addEventListener('cancel', function (e) { e.preventDefault(); requestClose(); });
  document.addEventListener('fullscreenchange', onFull);
  document.addEventListener('webkitfullscreenchange', onFull);

  /* ---------- controls ---------- */

  prevB.addEventListener('click', function () { turn(-1); });
  nextB.addEventListener('click', function () { turn(1); });
  $('v-cover').addEventListener('click', function () { goTo(1); });
  $('v-close').addEventListener('click', requestClose);
  fullB.addEventListener('click', function () {
    if (fullElement()) requestClose(); else showReader(0, true, fullB);
  });
  pagesB.addEventListener('click', function () {
    buildThumbs();
    thumbsEl.hidden = !thumbsEl.hidden;
    pagesB.setAttribute('aria-expanded', String(!thumbsEl.hidden));
    layout();
  });

  viewer.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown') turn(1);
    else if (k === 'ArrowLeft' || k === 'PageUp') turn(-1);
    else if (k === 'Home') goTo(1);
    else if (k === 'End') goTo(N);
    else return;
    e.preventDefault();
  });

  var sx = null, sy = null;
  stage.addEventListener('touchstart', function (e) {
    if (e.touches.length > 1) { sx = null; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    sx = null;
    if (window.visualViewport && visualViewport.scale > 1.05) return; // panning a zoomed page
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) turn(dx < 0 ? 1 : -1);
  }, { passive: true });

  document.addEventListener('click', function (e) {
    var sample = e.target.closest('[data-open-page]');
    if (sample) showReader(+sample.dataset.openPage, false, sample);
    else {
      var full = e.target.closest('[data-open-fullscreen]');
      if (full) showReader(0, true, full);
    }
  });

  var timer;
  window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(layout, 120); });

  function openFromHash() {
    var m = /^#p(\d+)$/.exec(location.hash);
    if (!m) return;
    history.replaceState(null, '', location.pathname + location.search);
    showReader(clamp(+m[1], 1, N), false);
  }

  /* ---------- start ---------- */

  layout();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (x) { return x.isIntersecting; })) { started = true; loadNearby(); io.disconnect(); }
    }, { rootMargin: '600px 0px' });
    io.observe(slot);
  } else { started = true; loadNearby(); }
  openFromHash();
})();
