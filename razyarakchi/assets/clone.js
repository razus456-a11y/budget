/* Behaviour layer for the static copy of razyarakchi.co.il (replaces Wix's runtime). */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 1. Desktop dropdown menu (hover) ---------- */
  function initDropdown() {
    $$('.wixui-dropdown-menu__item').forEach(function (li) {
      var sub = li.querySelector(':scope > ul');
      if (!sub) return;
      var nav = li.closest('nav');
      var wrap = nav && nav.querySelector('[id$="dropWrapper"]');
      var list = wrap && wrap.querySelector('ul');
      if (!wrap || !list) return;
      var timer;
      function show() {
        clearTimeout(timer);
        var base = nav.id.replace(/navContainer$/, '');
        list.innerHTML = '';
        $$(':scope > li', sub).forEach(function (c, i) {
          var a = c.querySelector('a');
          var item = document.createElement('li');
          item.id = base + 'moreContainer' + i;
          item.setAttribute('data-direction', 'rtl');
          item.setAttribute('data-listposition', i === 0 ? 'top' : 'dropCenter');
          item.setAttribute('data-state', 'drop false  link');
          item.setAttribute('data-index', i);
          item.setAttribute('data-dropdown', 'true');
          item.className = 'DvAlIP agzDLy';
          item.style.minWidth = li.offsetWidth + 'px';
          item.innerHTML = '<a data-testid="linkElement" href="' + a.getAttribute('href') + '" target="_self" class="wNTNML"><div class="MKZTGU"><div class=""><p class="VhM8Ji" style="min-width:0px;line-height:35px">' + a.textContent + '</p></div></div></a>';
          list.appendChild(item);
        });
        var left = li.getBoundingClientRect().left - nav.getBoundingClientRect().left;
        wrap.style.inset = li.offsetHeight + 'px auto auto ' + left + 'px';
        list.style.left = left + 'px';
        list.style.right = 'auto';
        list.setAttribute('data-hover', '1');
        wrap.setAttribute('data-dropdown-shown', 'true');
        wrap.classList.add('QC0XZe');
        var btn = li.querySelector('[aria-haspopup]');
        if (btn) btn.setAttribute('aria-expanded', 'true');
      }
      function hide() {
        timer = setTimeout(function () {
          wrap.setAttribute('data-dropdown-shown', 'false');
          wrap.classList.remove('QC0XZe');
          var btn = li.querySelector('[aria-haspopup]');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }, 300);
      }
      li.addEventListener('mouseenter', show);
      li.addEventListener('mouseleave', hide);
      wrap.addEventListener('mouseenter', function () { clearTimeout(timer); });
      wrap.addEventListener('mouseleave', hide);
      li.addEventListener('focusin', show);
      li.addEventListener('keydown', function (e) { if (e.key === 'Escape') { clearTimeout(timer); hide(); } });
    });
  }

  /* ---------- 2. Mobile menu ---------- */
  function initMobileMenu() {
    var toggle = $('#MENU_AS_CONTAINER_TOGGLE');
    var menu = $('#MENU_AS_CONTAINER');
    if (!toggle || !menu) return;
    var overlay = $('#overlay-MENU_AS_CONTAINER');
    var container = $('#container-MENU_AS_CONTAINER');
    var isOpen = false;
    function set(open) {
      isOpen = open;
      menu.setAttribute('data-undisplayed', open ? 'false' : 'true');
      menu.classList.toggle('I_VSKP', open);
      if (overlay) { overlay.style.opacity = open ? '1' : ''; overlay.style.visibility = open ? 'inherit' : ''; }
      if (container) container.style.visibility = open ? 'inherit' : '';
      toggle.classList.toggle('d0L2ow', open);
      var a = toggle.firstElementChild; if (a) { a.classList.toggle('d0L2ow', open); if (a.firstElementChild) a.firstElementChild.classList.toggle('WpOYnf', open); }
      toggle.setAttribute('aria-label', open ? 'סגירת תפריט הניווט' : 'פתיחת תפריט הניווט');
      document.body.classList.toggle('siteScrollingBlockedIOSFix', open);
    }
    toggle.addEventListener('click', function () { set(!isOpen); });
    toggle.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(!isOpen); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen) set(false); });
    menu.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (a && !a.closest('[aria-haspopup]')) set(false);
    });
    /* collapsible sub-items inside the mobile menu */
    $$('[aria-haspopup="true"][aria-expanded]', menu).forEach(function (b) {
      b.addEventListener('click', function () { b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); });
    });
  }

  /* ---------- 3. Anchors / scroll-to-top ---------- */
  function initAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-anchor]');
      if (!a) return;
      var kind = a.getAttribute('data-anchor');
      if (kind === 'SCROLL_TO_TOP') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      var f = $('form');
      var target = f && (f.closest('section') || f);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); var i = $('input,textarea', f); if (i) setTimeout(function () { i.focus({ preventScroll: true }); }, 700); }
    });
  }

  /* ---------- 4. Looping CSS animations Wix starts when in view ---------- */
  function initMotion() {
    var els = $$('*').filter(function (el) {
      var cs = getComputedStyle(el);
      return cs.animationPlayState === 'paused' && cs.animationName !== 'none';
    });
    if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.style.animationPlayState = en.isIntersecting ? 'running' : 'paused'; });
    });
    els.forEach(function (el) { io.observe(el); });
  }


  /* ---------- 5. Scroll-driven background parallax / header fade (sampled from the original) ---------- */
  function initScrollMotion() {
    var data = window.__motion || {};
    var items = Object.keys(data).map(function (id) { var el = document.getElementById(id); return el ? { el: el, pts: data[id] } : null; }).filter(Boolean);
    if (!items.length) return;
    function at(pts, s) {
      if (s <= pts[0][0]) return pts[0];
      var last = pts[pts.length - 1];
      if (s >= last[0]) return last;
      for (var i = 1; i < pts.length; i++) {
        if (s <= pts[i][0]) {
          var a = pts[i - 1], b = pts[i], t = (s - a[0]) / (b[0] - a[0]);
          return [s, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
        }
      }
      return last;
    }
    var ticking = false;
    function apply() {
      ticking = false;
      var s = window.pageYOffset || document.documentElement.scrollTop || 0;
      items.forEach(function (it) {
        var v = at(it.pts, s);
        it.el.style.transform = 'translate3d(0,' + v[1].toFixed(2) + 'px,0)';
        it.el.style.opacity = v[2] === 1 ? '' : v[2].toFixed(3);
      });
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(apply); } }, { passive: true });
    apply();
  }

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () { initDropdown(); initMobileMenu(); initAnchors(); initMotion(); initScrollMotion(); });
})();
