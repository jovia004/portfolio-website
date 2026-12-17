/* Liquid-glass effect on the nav and buttons (vendor/liquid-glass-js + html2canvas). Kept in its own file for the CSP. */
(function () {
  if (window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return;
  if (!window.html2canvas || typeof Container === 'undefined') return;
  try { if (!document.createElement('canvas').getContext('webgl')) return; } catch (e) { return; }

  /* look of the glass; see vendor/liquid-glass-js/README parameters */
  window.glassControls = { blurRadius: 3.0, edgeIntensity: 0.015, rimIntensity: 0.07, baseIntensity: 0.012,
    edgeDistance: 0.15, rimDistance: 0.8, baseDistance: 0.1, cornerBoost: 0.02, rippleEffect: 0.1 };

  var built = [], lastWidth = window.innerWidth;

  /* The glass snapshots the whole page once. html2canvas shifts that picture by however far the
     page is scrolled at that moment, so a snapshot taken mid-scroll (reload with a restored scroll
     position, a resize, or scrolling during the first second) leaves the hero area empty and the
     orbs render black. Always snapshot as if the page were at the top. */
  var snap = window.html2canvas;
  window.html2canvas = function (el, opts) {
    return snap(el, Object.assign({}, opts, { scrollX: 0, scrollY: 0 }));
  };

  function build() {
    document.querySelectorAll('[data-glass]').forEach(function (host) {
      if (host.offsetParent === null) return;            /* hidden (e.g. orbs on phones) */
      var type = host.getAttribute('data-glass') === 'circle' ? 'circle' : 'pill';
      var c = new Container({ type: type, tintOpacity: type === 'circle' ? 0.08 : 0.10 });
      c.element.classList.add('glass-layer');
      c.element.setAttribute('aria-hidden', 'true');
      host.insertBefore(c.element, host.firstChild);
      built.push(c);
    });
  }
  function teardown() {
    built.forEach(function (c) { if (c.element.parentNode) c.element.parentNode.removeChild(c.element); });
    built = [];
    Container.instances = []; Container.pageSnapshot = null;
    Container.isCapturing = false; Container.waitingForSnapshot = [];
  }

  /* wait until the page is fully laid out, then snapshot it once */
  function start() { setTimeout(function () { (window.requestIdleCallback || function (f) { f(); })(build, { timeout: 1500 }); }, 1400); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);

  /* the snapshot is tied to the layout, so rebuild if the width changes */
  var t;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(function () {
      if (Math.abs(window.innerWidth - lastWidth) < 40) return;
      lastWidth = window.innerWidth; teardown(); build();
    }, 500);
  });
})();
