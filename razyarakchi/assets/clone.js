/* preview only: a refresh inside the preview frame reloads the root page; return to the page the visitor was on */
(function () {
  try {
    if (window.top === window) return;
    var st = window.sessionStorage, me = document.currentScript, home = me && me.getAttribute('src') === 'assets/clone.js';
    var last = st.getItem('rz_last'), nav = st.getItem('rz_nav');
    st.removeItem('rz_nav');
    if (home && last && !nav && last !== location.href) { location.replace(last); return; }
    st.setItem('rz_last', location.href);
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a) st.setItem('rz_nav', '1'); }, true);
  } catch (e) {}
})();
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
      var li = b.closest('li'), wrap = b.parentNode;
      function tg() { var on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on ? 'true' : 'false'); if (li) li.classList.toggle('clone-sub-open', on); }
      b.addEventListener('click', function (e) { e.stopPropagation(); tg(); });
      if (wrap) wrap.addEventListener('click', function (e) { if (e.target.closest('a[href]') || e.target.closest('button')) return; tg(); });
    });
  }

  /* ---------- 3. Anchors / scroll-to-top ---------- */
  function initAnchors() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-anchor]');
      if (!a) return;
      var kind = a.getAttribute('data-anchor');
      if (kind === 'SCROLL_TO_TOP') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); document.body.scrollTo({ top: 0, behavior: 'smooth' }); return; }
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

  /* ---------- 6. Testimonials slideshow (home) ---------- */
  function initSlideshow() {
    var root = $('.wixui-slideshow');
    var dataEl = document.getElementById('slideshow-data');
    if (!root || !dataEl) return;
    var data = JSON.parse(dataEl.textContent);
    var wrap = $('[data-testid="slidesWrapper"]', root);
    var scope = root.parentElement;
    var dots = $$('a.v1smN8', scope);
    var order = data.order, slides = data.slides;
    var cur = wrap.firstElementChild.id;
    var busy = false, hover = false, timer = null;
    var DUR = 1000, PERIOD = 3030;
    function idx() { return order.indexOf(cur); }
    function mark(id) {
      dots.forEach(function (a) {
        var on = a.getAttribute('href').split('#')[1] === id;
        a.classList.toggle('JPnvZO', on);
        if (a.parentElement && a.parentElement.tagName === 'LI') { if (on) a.parentElement.setAttribute('aria-current', 'true'); else a.parentElement.removeAttribute('aria-current'); }
      });
    }
    function go(id, dir) {
      if (busy || id === cur || !slides[id]) return;
      busy = true;
      var old = wrap.firstElementChild;
      var tpl = document.createElement('div'); tpl.innerHTML = slides[id];
      var nu = tpl.firstElementChild;
      wrap.appendChild(nu);
      var W = root.getBoundingClientRect().width;
      var opts = { duration: DUR, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both' };
      nu.animate([{ transform: 'translateX(' + dir * W + 'px)' }, { transform: 'translateX(0)' }], opts);
      var a = old.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + (-dir * W) + 'px)' }], opts);
      cur = id; mark(id);
      wrap.setAttribute('aria-live', 'polite');
      a.onfinish = function () { if (old.parentNode) old.parentNode.removeChild(old); nu.getAnimations().forEach(function (x) { x.cancel(); }); busy = false; };
    }
    function step(d) { var n = order.length; go(order[(idx() + d + n) % n], d); }
    dots.forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); var id = a.getAttribute('href').split('#')[1]; var t = order.indexOf(id), c = idx(); go(id, t > c ? 1 : -1); restart(); });
    });
    var nb = $('[data-testid="nextButton"]', root), pb = $('[data-testid="prevButton"]', root);
    if (nb) nb.addEventListener('click', function () { step(1); restart(); });
    if (pb) pb.addEventListener('click', function () { step(-1); restart(); });
    function restart() { clearInterval(timer); timer = setInterval(function () { if (!hover && !document.hidden) step(1); }, PERIOD); }
    root.addEventListener('mouseenter', function () { hover = true; });
    root.addEventListener('mouseleave', function () { hover = false; });
    /* touch swipe */
    var sx = null;
    root.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) { step(dx < 0 ? 1 : -1); restart(); } });
    restart();
  }

  /* ---------- 7. Forms: validation identical to the original; submission via CLONE_CONFIG.formEndpoint ---------- */
  var ICON = '<svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20" class="s__8FFMum" aria-hidden="true"><path fill-rule="evenodd" d="M9.5,3 C13.084,3 16,5.916 16,9.5 C16,13.084 13.084,16 9.5,16 C5.916,16 3,13.084 3,9.5 C3,5.916 5.916,3 9.5,3 Z M9.5,4 C6.467,4 4,6.467 4,9.5 C4,12.533 6.467,15 9.5,15 C12.533,15 15,12.533 15,9.5 C15,6.467 12.533,4 9.5,4 Z M10,11 L10,12 L9,12 L9,11 L10,11 Z M10,7 L10,10 L9,10 L9,7 L10,7 Z"></path></svg>';
  var MSG = {
    name: 'יש להכניס שם פרטי.', phoneEmpty: 'יש להכניס מספר טלפון.', phoneBad: 'יש למלא מספר טלפון תקין.',
    numEmpty: 'יש להכניס מספר.', answer: 'יש להכניס תשובה.', radio: 'יש לבחור אפשרות.',
    check: 'כדי להמשיך יש לסמן את התיבה.', url: 'צריך להכניס כתובת URL, לדוגמה:‏ https://www.example.com.'
  };
  var errSeq = 0;

  function fieldKind(el) {
    if (el.tagName === 'TEXTAREA') return 'textarea';
    if (el.type === 'checkbox') return 'checkbox';
    if (el.type === 'radio') return 'radio';
    if (el.type === 'url') return 'url';
    if (el.type === 'phone' || el.type === 'tel' || el.getAttribute('inputmode') === 'tel') return 'phone';
    return 'text';
  }
  function validate(el, kind, form) {
    var v = (el.value || '').trim();
    if (kind === 'checkbox') return (el.required && !el.checked) ? MSG.check : '';
    if (kind === 'radio') return '';
    if (kind === 'phone') {
      if (!v) return el.required ? MSG.phoneEmpty : '';
      var d = v.replace(/\D/g, '');
      return /^(0\d{8,9}|972\d{8,9}|\d{9,10})$/.test(d) ? '' : MSG.phoneBad;
    }
    if (kind === 'url') { if (!v) return ''; return /^(https?:\/\/)?[^\s.\/]+\.[^\s]{2,}$/i.test(v) ? '' : MSG.url; }
    if (kind === 'textarea') return (el.required && !v) ? MSG.answer : '';
    if (!v) {
      if (!el.required) return '';
      var lab = (el.getAttribute('aria-label') || '') + ' ' + (el.placeholder || '');
      return /number|נייד|טלפון|מספר/i.test(lab) ? MSG.numEmpty : MSG.name;
    }
    return '';
  }
  function errBox(el) {
    var root = el.closest('[data-hook^="form-field-"]');
    return root && root.querySelector('[data-hook^="field-error-"]');
  }
  function setError(el, kind, msg) {
    var id = 'error-message-' + (++errSeq);
    var html = '<div id="' + id + '" class="sZhoYxn" data-hook="errormessagewrapper-message">' + ICON + msg + '</div>';
    clearError(el, kind);
    if (kind === 'checkbox') {
      var outer = el.closest('[data-hook="checkbox-wrapper"]');
      var inner = outer && outer.querySelector('.siWs3SG');
      if (!outer) return;
      outer.classList.add('okuQJjM--visible', 'oBoGmWO--error', 'sidOyUv');
      if (inner) inner.setAttribute('data-error', 'true');
      el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', id);
      outer.insertAdjacentHTML('beforeend', html);
      return;
    }
    var box = errBox(el);
    if (box) { box.classList.add('okuQJjM--visible'); box.innerHTML = html.replace('id="' + id + '"', 'id="' + id + '"'); }
    el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', id);
    if (kind === 'textarea') {
      var w = el.closest('.swou0jk'); if (w) { w.classList.add('o__2eR7iv--error', 'stKJdMO'); var c = w.firstElementChild; if (c) c.setAttribute('data-error', 'true'); }
    } else if (kind === 'radio') {
      var fs = el.closest('fieldset'); if (fs) fs.classList.add('sU_urEy');
      $$('.slsuD0x', fs || document).forEach(function (r) { r.classList.add('EcSJBn'); });
    } else {
      var root = el.closest('[data-hook="text-field-root"]'); if (root) root.classList.add('oOpaCnY--error');
      var core = el.closest('.siLSxkt'); if (core) { core.classList.add('oLjiDnz--error'); core.setAttribute('data-error', 'true'); }
      el.setAttribute('data-error', 'true');
    }
  }
  function clearError(el, kind) {
    el.setAttribute('aria-invalid', 'false'); el.removeAttribute('aria-describedby');
    if (kind === 'checkbox') {
      var outer = el.closest('[data-hook="checkbox-wrapper"]'); if (!outer) return;
      outer.classList.remove('okuQJjM--visible', 'oBoGmWO--error', 'sidOyUv');
      var inner = outer.querySelector('.siWs3SG'); if (inner) inner.setAttribute('data-error', 'false');
      var m = outer.querySelector('[data-hook="errormessagewrapper-message"]'); if (m) m.remove();
      return;
    }
    var box = errBox(el); if (box) { box.classList.remove('okuQJjM--visible'); box.innerHTML = ''; }
    if (kind === 'textarea') {
      var w = el.closest('.swou0jk'); if (w) { w.classList.remove('o__2eR7iv--error', 'stKJdMO'); var c = w.firstElementChild; if (c) c.setAttribute('data-error', 'false'); }
    } else if (kind === 'radio') {
      var fs = el.closest('fieldset'); if (fs) fs.classList.remove('sU_urEy');
      $$('.slsuD0x', fs || document).forEach(function (r) { r.classList.remove('EcSJBn'); });
    } else {
      var root = el.closest('[data-hook="text-field-root"]'); if (root) root.classList.remove('oOpaCnY--error');
      var core = el.closest('.siLSxkt'); if (core) { core.classList.remove('oLjiDnz--error'); core.setAttribute('data-error', 'false'); }
      el.setAttribute('data-error', 'false');
    }
  }

  function initForms() {
    $$('form').forEach(function (form) {
      var btn = form.querySelector('[data-hook="submit-button"]');
      if (!btn) return;
      var fields = $$('input, textarea', form).filter(function (e) { return e.type !== 'hidden'; });
      var radios = fields.filter(function (e) { return e.type === 'radio'; });
      var radioFs = radios.length ? radios[0].closest('fieldset') : null;
      function radioRequired() { return !!(radioFs && radioFs.getAttribute('aria-required') === 'true'); }
      function check(el, onSubmit) {
        var kind = fieldKind(el);
        if (kind === 'radio') return true;
        var msg = validate(el, kind, form);
        if (msg) { setError(el, kind, msg); return false; }
        clearError(el, kind); return true;
      }
      var TICK = '<svg viewBox="0 0 16 16" fill="currentColor" width="16" height="16"><path fill-rule="evenodd" d="M11.2931 4.29297L12.7072 5.70708L6.78508 11.6292L3.29297 8.13708L4.70707 6.72297L6.78508 8.80097L11.2931 4.29297Z" clip-rule="evenodd"></path></svg>';
      function syncCheckbox(el) {
        var outer = el.closest('[data-hook="checkbox-wrapper"]'), inner = outer && outer.querySelector('.siWs3SG'), lab = el.closest('label'), icon = lab && lab.querySelector('[data-hook="icon-wrapper"]');
        if (!outer) return;
        outer.classList.toggle('oBoGmWO--checked', el.checked);
        if (inner) inner.setAttribute('data-checked', el.checked ? 'true' : 'false');
        if (lab) lab.classList.toggle('obhD4Zw--checked', el.checked);
        if (icon) icon.innerHTML = el.checked ? TICK : '';
      }
      function syncRadios() {
        radios.forEach(function (r) {
          var box = r.closest('.slsuD0x'), core = r.closest('[data-hook="core-radio-button"]');
          if (box) { box.classList.toggle('oTVCZSx--checked', r.checked); box.setAttribute('data-checked', r.checked ? 'true' : 'false'); }
          if (core) { core.classList.toggle('ohfS7BA--checked', r.checked); core.setAttribute('data-checked', r.checked ? 'true' : 'false'); }
          r.setAttribute('aria-checked', r.checked ? 'true' : 'false');
        });
      }
      fields.forEach(function (el) {
        var kind = fieldKind(el);
        var core0 = el.closest('.siLSxkt');
        el.addEventListener('focus', function () {
          if (core0) core0.classList.add('oLjiDnz--focus');
          if (kind === 'checkbox') { var l = el.closest('label'); if (l) l.classList.add('obhD4Zw--focus'); }
          if (kind === 'radio') { var c = el.closest('[data-hook="core-radio-button"]'); if (c) { c.classList.add('ohfS7BA--focused'); c.setAttribute('data-focused', 'true'); } }
        });
        el.addEventListener('blur', function () {
          if (core0) core0.classList.remove('oLjiDnz--focus');
          if (kind === 'checkbox') { var l = el.closest('label'); if (l) l.classList.remove('obhD4Zw--focus'); }
          if (kind === 'radio') { var c = el.closest('[data-hook="core-radio-button"]'); if (c) { c.classList.remove('ohfS7BA--focused'); c.setAttribute('data-focused', 'false'); } }
        });
        if (kind === 'checkbox') el.addEventListener('change', function () { syncCheckbox(el); });
        if (kind === 'text' || kind === 'phone' || kind === 'url' || kind === 'textarea') el.addEventListener('input', function () { el.setAttribute('data-empty-state', el.value ? 'false' : 'true'); if (core0) core0.setAttribute('data-empty-state', el.value ? 'false' : 'true'); });
        if (kind === 'radio') { el.addEventListener('change', function () { syncRadios(); clearError(radios[0], 'radio'); }); return; }
        el.addEventListener('blur', function () { if (kind === 'checkbox') return; if ((el.value || '').trim()) check(el); });
        el.addEventListener(kind === 'checkbox' ? 'change' : 'input', function () {
          if (el.getAttribute('aria-invalid') === 'true') check(el);
        });
      });
      function submit() {
        var ok = true, first = null;
        fields.forEach(function (el) { if (!check(el, true)) { ok = false; if (!first) first = el; } });
        if (radios.length && radioRequired() && !radios.some(function (r) { return r.checked; })) { setError(radios[0], 'radio', MSG.radio); ok = false; if (!first) first = radios[0]; }
        if (!ok) { if (first) first.focus({ preventScroll: false }); return; }
        send(form, fields, btn);
      }
      btn.addEventListener('click', function (e) { e.preventDefault(); submit(); });
      form.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
    });
  }

  function send(form, fields, btn) {
    var cfg = window.CLONE_CONFIG || {};
    var thanks = (cfg.thankYou && cfg.thankYou[form.getAttribute('aria-label')]) || 'תודה רבה! מבטיחה לחזור בקרוב (:';
    var data = {}; fields.forEach(function (el, i) {
      var lbl = el.getAttribute('aria-label') || el.placeholder || el.name || ('field' + i);
      if (el.type === 'checkbox') { var lt = ((el.closest('label') || {}).textContent || '').replace(/\s+/g, ' ').trim(); if (lt) lbl = lt.slice(0, 80); }
      lbl = lbl.replace(/^Phone\.\s*/, '').replace(/^Long answer$/, 'הודעה').replace(/^First name$/, 'שם').replace(/^Number$/, 'טלפון').replace(/^\*\s*/, '');
      if (el.type === 'radio') { if (el.checked) data['מצב המיתוג'] = lbl; }
      else if (el.type === 'checkbox') data[lbl + '#' + i] = el.checked; else data[lbl] = el.value;
    });
    data._form = form.getAttribute('aria-label'); data._page = location.pathname;
    function done() {
      var root = form.closest('[data-hook="form-root"]') || form;
      form.setAttribute('data-sent', 'true');
      var box = document.createElement('div');
      box.setAttribute('role', 'status'); box.className = 'clone-thanks'; box.textContent = thanks;
      form.style.display = 'none'; form.parentNode.insertBefore(box, form);
    }
    if (!cfg.formEndpoint) { console.warn('[clone] CLONE_CONFIG.formEndpoint is not set — submission was NOT sent anywhere.', data); done(); return; }
    btn.setAttribute('aria-disabled', 'true');
    /* text/plain keeps this a "simple" request, so Google Apps Script endpoints work without a CORS preflight */
    fetch(cfg.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json().catch(function () { return { ok: true }; }); })
      .then(function (j) { if (j && j.ok === false) throw new Error(j.error || 'failed'); if (window.trackLead) window.trackLead(data._form); done(); })
      .catch(function () { btn.removeAttribute('aria-disabled'); alert('אירעה שגיאה בשליחת הטופס. נסו שוב או פנו אלינו בוואטסאפ.'); });
  }

  /* ---------- 8. Floating WhatsApp chat bubble + scroll-progress ring ---------- */
  function initFloaters() {
    var wa = $('#pinnedBottomLeft a[href*="wa.me"]');
    var isM = !!document.getElementById('wixMobileViewport');
    if (!wa && isM) {
      var wl = $('a[href*="wa.me"]');
      wa = document.createElement('a'); wa.className = 'm-wa'; wa.href = wl ? wl.href : 'https://wa.me/972528272109'; wa.target = '_blank'; wa.rel = 'noopener'; wa.setAttribute('aria-label', 'וואטסאפ');
      wa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.3.4-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.3 2.5 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.8.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>';
      document.body.appendChild(wa);
    }
    if (wa) {
      var b = document.createElement('div'); b.className = 'wa-bubble'; b.setAttribute('aria-hidden', 'true');
      b.innerHTML = '<span class="wa-dots"><i></i><i></i><i></i></span><span class="wa-msg">היי! אפשר לשאול אותי הכל (:</span>';
      document.body.appendChild(b);
      var dot = document.createElement('span'); dot.className = 'wa-badge'; wa.appendChild(dot);
      var run = function () {
        var r = wa.getBoundingClientRect();
        b.style.left = Math.round(r.right + 10) + 'px'; b.style.bottom = Math.round(innerHeight - r.bottom + 6) + 'px';
        b.className = 'wa-bubble typing';
        setTimeout(function () { b.className = 'wa-bubble msg'; }, 700);
        setTimeout(function () { b.className = 'wa-bubble'; }, 5200);
      };
      setTimeout(run, 700); setInterval(run, 14000);
    }
    var old = $('#pinnedBottomRight');
    if (!old && isM) { old = document.createElement('div'); document.body.appendChild(old); }
    if (old) {
      old.style.display = 'none';
      var u = document.createElement('a'); u.className = 'up-btn'; u.href = '#'; u.setAttribute('aria-label', 'חזרה לראש העמוד');
      u.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 11.5L12 4.5l7 7"/></svg>';
      var scr = function () { var b = document.body, d = document.documentElement; return (d.scrollHeight <= d.clientHeight + 2 && b.scrollHeight > b.clientHeight + 2) ? b : d; };
      u.addEventListener('click', function (e) { e.preventDefault(); scr().scrollTo({ top: 0, behavior: 'smooth' }); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      document.body.appendChild(u);
      var upd = function () { var s = scr(), h = s.scrollHeight - (s === document.body ? s.clientHeight : innerHeight), y = s === document.body ? s.scrollTop : window.pageYOffset; u.style.setProperty('--p', h > 0 ? Math.min(100, Math.max(0, (y / h) * 100)).toFixed(1) : 0); };
      var pos = function () { var r = wa ? wa.getBoundingClientRect() : null; u.style.bottom = (r ? Math.round(innerHeight - r.bottom) : 24) + 'px'; u.style.right = (r ? Math.round(r.left) : 24) + 'px'; u.style.width = u.style.height = (r ? Math.round(r.width) : 60) + 'px'; };
      addEventListener('scroll', upd, { passive: true }); document.body.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', function () { upd(); pos(); }); upd(); pos(); setTimeout(pos, 800);
    }
  }

  /* ---------- mobile text: 20px running text, no orphan last words ---------- */
  function initMobileText() {
    if (/magazine-/.test(location.pathname)) return;
    if (!document.getElementById('wixMobileViewport')) return;
    $$('[class*="backcolor_"]').forEach(function (h) { if ((h.textContent || '').trim().length <= 24) h.style.display = 'inline-block'; });
    $$('[data-testid="richTextElement"] p').forEach(function (p) {
      var t = (p.textContent || '').trim();
      var fz = parseFloat(getComputedStyle(p).fontSize) || 0;
      if ((t.length > 40 || (t.length > 12 && fz >= 17 && fz < 20 && p.closest('#SITE_PAGES') && !p.closest('#SITE_FOOTER'))) && !p.closest('button')) p.classList.add('rt20');
    });
    $$('p, h1, h2, h3, h4, h5, h6').forEach(function (el) {
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, last = null;
      while ((n = w.nextNode())) { if (n.nodeValue.trim()) last = n; }
      if (!last) return;
      var v = last.nodeValue.replace(/\s+$/, ''), tail = last.nodeValue.slice(v.length);
      if ((el.textContent.match(/\S+/g) || []).length < 3) return;
      var i = v.lastIndexOf(' ');
      if (i > 0) last.nodeValue = v.slice(0, i) + '\u00A0' + v.slice(i + 1) + tail;
    });
  }

  /* ---------- 9. Wix fluid-columns-repeater (re-flows project grids to the viewport) ---------- */
  function initRepeaters() {
    var reps = $$('fluid-columns-repeater');
    if (!reps.length) return;
    function lay(rep) {
      var items = Array.prototype.filter.call(rep.children, function (c) { return c.nodeType === 1 && c.offsetWidth; });
      if (!items.length) return;
      var wrap = document.getElementById(rep.getAttribute('container-id')) || rep.parentNode;
      var gap = Math.round(parseFloat(rep.getAttribute('horizontal-gap') || '19.5') * 2 - 1);
      var vgap = Math.round(parseFloat(rep.getAttribute('vertical-gap') || '19.5') * 2 - 1);
      var W = rep.getBoundingClientRect().width, iw = items[0].offsetWidth, ih = 0;
      items.forEach(function (it) { ih = Math.max(ih, it.offsetHeight); });
      var n = Math.max(1, Math.floor((W + gap) / (iw + gap)));
      var start = (W - (n * iw + (n - 1) * gap)) / 2, rows = Math.ceil(items.length / n);
      items.forEach(function (it, i) {
        var c = i % n, r = Math.floor(i / n);
        it.style.position = 'absolute'; it.style.margin = '0';
        it.style.top = (19 + r * (ih + vgap)) + 'px';
        it.style.insetInlineEnd = (start + c * (iw + gap)) + 'px';
      });
      var H = rows * ih + (rows - 1) * vgap;
      rep.style.display = 'block'; rep.style.height = H + 'px'; if (wrap) wrap.style.height = H + 'px';
    }
    function all() { reps.forEach(lay); }
    all(); addEventListener('resize', all); addEventListener('load', all);
    var ft = document.getElementById('SITE_FOOTER'); if (ft && reps.some(function (r) { return r.getAttribute('items') > 3; })) ft.style.marginTop = '70px';
  }


  /* ---------- mobile project pages: 50px between areas ---------- */
  function initProjectSpacing() {
    var isM = !!document.getElementById('wixMobileViewport');
    var btn = $$('a').filter(function (a) { return /חזרה לפרויקטים/.test(a.textContent || ''); })[0];
    if (!btn) return;
    var GAP = 50;
    if (isM) document.body.classList.add('proj-m');
    var bc = btn.closest('[id^="comp-"]');
    if (bc) {
      bc.style.marginTop = GAP + 'px';
      var sec = bc.closest('section');
      if (sec) { sec.style.boxSizing = 'border-box'; sec.style.height = (GAP + bc.offsetHeight + GAP) + 'px'; }
    }
    if (!isM) return;
    var h = $('#SITE_PAGES h1');
    var hc = h && h.closest('[id^="comp-"]');
    if (hc) {
      var mt = parseFloat(getComputedStyle(hc).marginTop) || 0;
      hc.style.marginTop = (mt + (GAP - 20)) + 'px';
    }
  }


  /* ---------- mobile category pages: equal gap between project cards ---------- */
  function initCardGaps() {
    if (!document.getElementById('wixMobileViewport')) return;
    var btns = $$('#SITE_PAGES a').filter(function (a) { return /לצפייה בפרויקט/.test(a.textContent || '') && a.getBoundingClientRect().height > 10 && a.getBoundingClientRect().height < 60; });
    if (btns.length < 3) return;
    function top(e) { return e.getBoundingClientRect().top + scrollY; }
    function bot(e) { return e.getBoundingClientRect().bottom + scrollY; }
    var imgs = $$('#SITE_PAGES wow-image').filter(function (w) { return w.getBoundingClientRect().height > 150 && w.closest('[id*="__item"]'); });
    var texts = $$('#SITE_PAGES p').filter(function (t) { return (t.textContent || '').trim().length > 1 && t.getBoundingClientRect().height > 15 && t.getBoundingClientRect().height < 70 && !t.closest('a'); });
    imgs.sort(function (a, b) { return top(a) - top(b); });
    btns.sort(function (a, b) { return top(a) - top(b); });
    var cards = [];
    imgs.forEach(function (im) {
      var bt = null, best = 1e9;
      btns.forEach(function (x) { var d = top(x) - bot(im); if (d > -10 && d < 150 && d < best) { best = d; bt = x; } });
      if (!bt) return;
      var t = null, bd = 1e9;
      texts.forEach(function (x) { var d = top(bt) - top(x); if (d >= -4 && d < bd && top(x) > bot(im) - 4) { bd = d; t = x; } });
      cards.push({ els: [im.closest('[id^="comp-"]') || im, t, bt].filter(Boolean), img: im, btn: bt });
    });
    if (cards.length < 3) return;
    var TARGET = 34;
    var off = 0;
    for (var i = 1; i < cards.length; i++) {
      var gap = top(cards[i].img) - bot(cards[i - 1].btn);
      off += TARGET - Math.round(gap);
      cards[i].off = off;
    }
    cards.forEach(function (c) {
      if (!c.off) return;
      c.els.forEach(function (e) { e.style.transform = 'translateY(' + c.off + 'px)'; });
    });
    var ex = document.querySelector('.pg-extra'), fc = ex && ex.querySelector('.pg-card');
    if (ex && fc) {
      var fcTop = fc.getBoundingClientRect().top + scrollY, lastB = 0;
      Array.prototype.forEach.call(document.querySelectorAll('a'), function (a) {
        if (a.closest('.pg-extra') || !/לצפייה בפרויקט/.test(a.textContent)) return;
        var r = a.getBoundingClientRect(); if (r.height < 10 || r.height > 60) return;
        var b = r.bottom + scrollY; if (b < fcTop + 400 && b > lastB) lastB = b;
      });
      if (lastB) ex.style.marginTop = (parseFloat(getComputedStyle(ex).marginTop) + lastB + TARGET - fcTop) + 'px';
    }
  }
  function initPageScale() {
    if (!document.getElementById('wixMobileViewport')) return;
    if (!/\/(sitepolicy|siteregulations|accessibility|designersconsultingtthanks)\//.test(location.pathname)) return;
    var els = $$('#SITE_PAGES h1,#SITE_PAGES h2,#SITE_PAGES h3,#SITE_PAGES p,#SITE_PAGES li,#SITE_PAGES span').filter(function (e) {
      if (!e.offsetHeight || e.closest('#SITE_FOOTER,#SITE_HEADER,button')) return false;
      return [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
    });
    var max = 0; els.forEach(function (e) { max = Math.max(max, parseFloat(getComputedStyle(e).fontSize)); });
    els.forEach(function (e) {
      var z = parseFloat(getComputedStyle(e).fontSize), t = null, lh = 1.5;
      if (z === max && z >= 22) { t = 32; lh = 1.25; }
      else if (z >= 22 && z < 28.5) { t = 24; lh = 1.35; }
      else if (z >= 28.5 && z < 36) { t = 32; lh = 1.25; }
      else if (z >= 15 && z < 22) { t = 20; lh = 1.5; }
      if (t) { e.style.setProperty('font-size', t + 'px', 'important'); e.style.setProperty('line-height', lh, 'important'); }
    });
  }
  /* ---------- mobile bottom navigation (replaces the hamburger menu) ---------- */
  function initBottomNav() {
    if (!document.getElementById('wixMobileViewport') || /magazine-/.test(location.pathname) && false) return;
    var logo = $('#SITE_HEADER a.apPOZK');
    var home = logo ? logo.getAttribute('href') : '../';
    var path = decodeURIComponent(location.pathname);
    function seg(re) { return re.test(path); }
    var isProj = seg(/\/(designforbrand|webdesign|landingpages|socialmediaprint|branding[^\/]*|banding[^\/]*|brandingf[^\/]*|design-beit-haam|haotefet)\//) || !!$$('a').filter(function (a) { return /חזרה לפרויקטים/.test(a.textContent || ''); })[0];
    var active = isProj ? 'p' : seg(/\/design-retainer\//) ? 'r' : seg(/\/(blog|post)\//) ? 'b' : '';
    var cats = [['מיתוג עסקים', 'designforbrand/'], ['אתרי תדמית', 'webdesign/'], ['דפי נחיתה', 'landingpages/'], ['עיצוב לדיגיטל ודפוס', 'socialmediaprint/']];
    var nav = document.createElement('nav');
    nav.className = 'm-nav'; nav.setAttribute('aria-label', 'ניווט ראשי');
    nav.innerHTML = '<button type="button" class="mn-p' + (active === 'p' ? ' on' : '') + '" aria-expanded="false" aria-haspopup="true">פרויקטים</button>' +
      '<a class="mn-r' + (active === 'r' ? ' on' : '') + '" href="' + home + 'design-retainer/">עיצוב שוטף</a>' +
      '<a class="mn-b' + (active === 'b' ? ' on' : '') + '" href="' + home + 'blog/">עולם התוכן</a>' +
      '<a class="mn-c" href="#contact">בואו נדבר</a>';
    var sub = document.createElement('div'); sub.className = 'm-sub'; sub.setAttribute('role', 'menu');
    sub.innerHTML = cats.map(function (c) { return '<a role="menuitem" href="' + home + c[1] + '">' + c[0] + '</a>'; }).join('');
    var dim = document.createElement('div'); dim.className = 'm-dim';
    var spacer = document.createElement('div'); spacer.className = 'm-nav-spacer';
    document.body.appendChild(spacer); document.body.appendChild(dim); document.body.appendChild(sub); document.body.appendChild(nav);
    var pb = nav.querySelector('.mn-p');
    function close() { sub.classList.remove('open'); dim.classList.remove('open'); pb.setAttribute('aria-expanded', 'false'); }
    pb.addEventListener('click', function () { var o = !sub.classList.contains('open'); sub.classList.toggle('open', o); dim.classList.toggle('open', o); pb.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    dim.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    nav.querySelector('.mn-c').addEventListener('click', function (e) {
      e.preventDefault(); close();
      var f = $('form'); var t = f && (f.closest('section') || f);
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); else location.href = home + '#contact';
    });
    /* hide on scroll down, show on scroll up */
    var last = 0;
    function onScroll(y) {
      if (y > last + 6 && y > 60) { close(); document.body.classList.add('m-nav-low'); }
      else if (y < last - 6) { document.body.classList.remove('m-nav-low'); }
      last = y;
    }
    var b = document.body, d = document.documentElement;
    b.addEventListener('scroll', function () { onScroll(b.scrollTop); }, { passive: true });
    window.addEventListener('scroll', function () { onScroll(window.pageYOffset); }, { passive: true });
  }
  /* cookie consent: minimal, equal-weight accept / decline. Choice kept in localStorage.
     Anything that sets non-essential cookies (analytics, pixels, the accessibility widget if it needs them)
     should wait for window.cookieConsent.get() === 'accepted' or the 'cookieconsent' event. */
  function initCookies() {
    var KEY = 'cookie-consent', st = null;
    try { st = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    function fire(v) { try { window.dispatchEvent(new CustomEvent('cookieconsent', { detail: v })); } catch (e) {} }
    window.cookieConsent = { get: function () { return st ? (st.a ? 'accepted' : 'declined') : 'unset'; }, open: function () { show(true); } };
    var logo = $('#SITE_HEADER a.apPOZK'), home = logo ? logo.getAttribute('href') : '/';
    if (!/\/$/.test(home)) home += '/';
    function show(force) {
      if (document.querySelector('.ck')) return;
      var b = document.createElement('div'); b.className = 'ck'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'עוגיות');
      b.innerHTML = '<p>אנחנו משתמשים בעוגיות כדי שהאתר יעבוד טוב ולהבין איך משתמשים בו. אפשר לאשר או לסרב, שניהם בסדר גמור. <a href="' + home + 'sitepolicy/">למדיניות הפרטיות</a></p>' +
        '<div class="ck-b"><button type="button" class="ck-y">מאשרת</button><button type="button" class="ck-n">לא, תודה</button></div>';
      function pick(a) {
        st = { a: a, t: Date.now() }; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
        b.classList.remove('on'); setTimeout(function () { b.remove(); }, 300); fire(window.cookieConsent.get());
      }
      b.querySelector('.ck-y').onclick = function () { pick(true); };
      b.querySelector('.ck-n').onclick = function () { pick(false); };
      document.body.appendChild(b);
      setTimeout(function () { b.classList.add('on'); }, 30);
    }
    if (st) fire(window.cookieConsent.get()); else setTimeout(show, 1200);
  }
  /* analytics / ad pixels: nothing is loaded until the visitor accepts cookies.
     IDs live in assets/config.js (tracking: { ga4, metaPixel, googleAds, adsLeadLabel }); empty = off. */
  function initTracking() {
    var T = (window.CLONE_CONFIG || {}).tracking || {}, loaded = false;
    function ev(name, params, metaName) {
      if (!loaded) return;
      try { if (T.ga4 || T.googleAds) window.gtag('event', name, params || {}); } catch (e) {}
      try { if (T.metaPixel && window.fbq) window.fbq('track', metaName || 'Contact', params || {}); } catch (e) {}
    }
    window.trackLead = function (form) {
      ev('generate_lead', { form_name: form || '' }, 'Lead');
      if (loaded && T.googleAds && T.adsLeadLabel) { try { window.gtag('event', 'conversion', { send_to: T.googleAds + '/' + T.adsLeadLabel }); } catch (e) {} }
    };
    function load() {
      if (loaded || !(T.ga4 || T.metaPixel || T.googleAds)) return; loaded = true;
      if (T.ga4 || T.googleAds) {
        var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + (T.ga4 || T.googleAds); document.head.appendChild(s);
        window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date()); if (T.ga4) window.gtag('config', T.ga4); if (T.googleAds) window.gtag('config', T.googleAds);
      }
      if (T.metaPixel) {
        (function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = true; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
        window.fbq('init', T.metaPixel); window.fbq('track', 'PageView');
      }
    }
    window.addEventListener('cookieconsent', function (e) { if (e.detail === 'accepted') load(); });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]'); if (!a) return; var h = a.getAttribute('href') || '';
      if (/wa\.me|api\.whatsapp\.com/.test(h)) ev('contact', { method: 'whatsapp' });
      else if (/^tel:/.test(h)) ev('contact', { method: 'phone' });
      else if (/^mailto:/.test(h)) ev('contact', { method: 'email' });
    }, true);
  }
  /* accessibility widget: settings in CLONE_CONFIG.a11y, script served by the vendor */
  function initAccessibilityWidget() {
    var a = (window.CLONE_CONFIG || {}).a11y; if (!a || !a.sitekey || window.args) return;
    window.args = a;
    var sc = document.createElement('script'); sc.src = a.access + '/js/'; sc.defer = true; sc.crossOrigin = 'anonymous';
    sc.setAttribute('data-cfasync', 'true'); document.body.appendChild(sc);
  }
  function initStatic() {
    document.querySelectorAll('[id^="comp-"]').forEach(function (el) {
      var n = getComputedStyle(el).animationName || '';
      if (/motion-(rubber|jello)/.test(n)) el.style.setProperty('animation', 'none', 'important');
    });
  }

  function initBlogHero() {
    var h = $('#blHero'); if (!h) return;
    var s = $$('.bl-slide', h), d = $$('#blDots i'), n = 0, t;
    function go(i) { s[n].classList.remove('on'); d[n].classList.remove('on'); n = (i + s.length) % s.length; s[n].classList.add('on'); d[n].classList.add('on'); }
    function run() { clearInterval(t); t = setInterval(function () { go(n + 1); }, 5000); }
    d.forEach(function (e, i) { e.onclick = function () { go(i); run(); }; });
    h.onmouseenter = function () { clearInterval(t); }; h.onmouseleave = run; run();
  }
  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () { initDropdown(); initMobileMenu(); initAnchors(); initMotion(); initScrollMotion(); initSlideshow(); initForms(); initFloaters(); initRepeaters(); initMobileText(); initPageScale(); initBottomNav(); initTracking(); initCookies(); initAccessibilityWidget(); initStatic(); initBlogHero(); initProjectSpacing(); setTimeout(initCardGaps, 600); });
})();
