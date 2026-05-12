/*!
 * VitrinCar Marketplace — Mobile Responsive Pack
 * Tiny enhancer that adds a burger menu, filters drawer and a
 * sticky bottom action bar on phones. Works without changing the
 * existing marketplace markup.
 *
 * Drop in after the page body:
 *   <script src="/assets/marketplace-mobile.js" defer></script>
 */
(function () {
  'use strict';

  var MOBILE_BREAKPOINT = 980;
  var isMobile = function () { return window.innerWidth <= MOBILE_BREAKPOINT; };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts || false); }

  /* --------------------------------------------------------------
   * 1. Inject helper DOM: overlay + close button (single instance)
   * -------------------------------------------------------------- */
  function injectHelpers() {
    if ($('.m-overlay')) return;
    var overlay = document.createElement('div');
    overlay.className = 'm-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.appendChild(overlay);

    var closeBtn = document.createElement('button');
    closeBtn.className = 'm-drawer-close';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.type = 'button';
    closeBtn.innerHTML = '&times;';
    document.body.appendChild(closeBtn);

    function closeAll() {
      document.body.classList.remove('m-nav-open', 'm-filters-open');
    }
    on(overlay, 'click', closeAll);
    on(closeBtn, 'click', closeAll);
    on(document, 'keydown', function (e) { if (e.key === 'Escape') closeAll(); });
  }

  /* --------------------------------------------------------------
   * 2. Burger menu — toggles the existing .mpnav-links / .mpnav-actions
   *    The visual burger button is the ::after on .mpnav-inner (in CSS),
   *    we wire a click handler on the navbar container.
   * -------------------------------------------------------------- */
  function wireBurger() {
    var nav = $('header.mpnav .mpnav-inner');
    if (!nav) return;

    on(nav, 'click', function (e) {
      if (!isMobile()) return;
      var t = e.target;
      // Ignore clicks on real interactive elements inside the navbar
      if (t.closest('.mpnav-brand') || t.closest('.mpnav-link') ||
          t.closest('.mpnav-cta')  || t.closest('.mpnav-pill') ||
          t.closest('select') || t.closest('button')) {
        return;
      }
      // Only toggle when clicking near the burger area (right side)
      var rect = nav.getBoundingClientRect();
      if (e.clientX > rect.right - 60) {
        document.body.classList.toggle('m-nav-open');
        document.body.classList.remove('m-filters-open');
      }
    });

    // Close menu after tapping any nav link
    document.querySelectorAll('.mpnav-link, .mpnav-cta').forEach(function (a) {
      on(a, 'click', function () {
        document.body.classList.remove('m-nav-open');
      });
    });
  }

  /* --------------------------------------------------------------
   * 3. Filters drawer + sticky bottom bar
   * -------------------------------------------------------------- */
  function injectBottomBar() {
    if ($('.m-bottom-bar')) return;
    if (!$('.filters-card') && !$('.results-card')) return;

    var bar = document.createElement('div');
    bar.className = 'm-bottom-bar';
    bar.setAttribute('role', 'toolbar');
    bar.innerHTML =
      '<div class="m-bottom-bar-grid">' +
        '<button type="button" class="m-bb-btn" data-action="top">' +
          '<span class="m-bb-ic">&#8593;</span><span>Top</span>' +
        '</button>' +
        '<button type="button" class="m-bb-btn" data-action="filters">' +
          '<span class="m-bb-ic">&#9881;</span><span>Filters</span>' +
        '</button>' +
        '<button type="button" class="m-bb-btn m-bb-btn--primary" data-action="search">' +
          '<span class="m-bb-ic">&#128269;</span><span>Search</span>' +
        '</button>' +
      '</div>';
    document.body.appendChild(bar);

    on(bar, 'click', function (e) {
      var btn = e.target.closest('[data-action]');
      if (!btn) return;
      var action = btn.getAttribute('data-action');
      if (action === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (action === 'filters') {
        document.body.classList.toggle('m-filters-open');
        document.body.classList.remove('m-nav-open');
        if (document.body.classList.contains('m-filters-open')) {
          var fc = $('.filters-card');
          if (fc) fc.scrollTop = 0;
        }
      } else if (action === 'search') {
        // Try to submit the active top-search form, else scroll to results
        var activePanel = $('.top-search-panel.active') || $('.top-search-panel');
        var form = activePanel && activePanel.closest('form');
        if (!form) form = $('form.filters-grid') || $('.filters-card form');
        if (form) {
          if (typeof form.requestSubmit === 'function') form.requestSubmit();
          else form.submit();
          return;
        }
        var results = $('#results') || $('.results-card');
        if (results) results.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* --------------------------------------------------------------
   * 4. Translate the filters-card form: tap "Apply" closes drawer
   * -------------------------------------------------------------- */
  function wireFiltersForm() {
    var fc = $('.filters-card');
    if (!fc) return;
    var submit = fc.querySelector('button[type="submit"], input[type="submit"], .primary-btn');
    if (!submit) return;
    on(submit, 'click', function () {
      document.body.classList.remove('m-filters-open');
    });
  }

  /* --------------------------------------------------------------
   * 5. Improve carousels: enable horizontal swipe-to-snap and
   *    pause auto-rotation on touch.
   * -------------------------------------------------------------- */
  function wireSliders() {
    document.querySelectorAll('.slider-panel, .section-slider').forEach(function (panel) {
      var startX = 0, dx = 0, touching = false;
      on(panel, 'touchstart', function (e) {
        if (!isMobile()) return;
        touching = true;
        startX = e.touches[0].clientX;
        dx = 0;
      }, { passive: true });
      on(panel, 'touchmove', function (e) {
        if (!touching) return;
        dx = e.touches[0].clientX - startX;
      }, { passive: true });
      on(panel, 'touchend', function () {
        if (!touching) return;
        touching = false;
        if (Math.abs(dx) < 40) return;
        var dir = dx < 0 ? 'next' : 'prev';
        var btn = panel.querySelector('.slide-' + dir);
        if (btn) btn.click();
      });
    });
  }

  /* --------------------------------------------------------------
   * 6. Re-evaluate on resize/orientation change
   * -------------------------------------------------------------- */
  function onResize() {
    if (!isMobile()) {
      document.body.classList.remove('m-nav-open', 'm-filters-open');
    }
  }

  /* --------------------------------------------------------------
   * Init
   * -------------------------------------------------------------- */
  function init() {
    injectHelpers();
    wireBurger();
    injectBottomBar();
    wireFiltersForm();
    wireSliders();
    on(window, 'resize', onResize);
    on(window, 'orientationchange', onResize);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
