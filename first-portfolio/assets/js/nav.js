/* NAV.JS — Global Navigation */
(function () {
  'use strict';

  function init() {
    var nav = document.querySelector('.site-nav');
    if (!nav) return;

    // Scroll reactive
    var threshold = 50;
    function onScroll() {
      var sy = window.scrollY || window.pageYOffset;
      nav.classList.toggle('is-scrolled', sy > threshold);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Index label swap on mouse side
    var label = document.getElementById('navIndexLabel');
    if (label) {
      var current = 'YOUR NAME';
      document.addEventListener('mousemove', function (e) {
        var half = window.innerWidth / 2;
        var next = e.clientX < half ? 'YOUR NAME' : 'PORTFOLIO';
        if (next !== current) {
          current = next;
          label.textContent = next;
        }
      }, { passive: true });
    }
  }

  // Touch → fluid splat
  var prevTouchX = 0, prevTouchY = 0;
  document.addEventListener('touchstart', function(e) {
    if (!window.FluidSim) return;
    var t = e.changedTouches[0];
    prevTouchX = t.clientX; prevTouchY = t.clientY;
    window.FluidSim.splat(t.clientX, t.clientY, 0.08, 0.08);
  }, { passive: true });
  document.addEventListener('touchmove', function(e) {
    if (!window.FluidSim) return;
    var t = e.changedTouches[0];
    var dx = (t.clientX - prevTouchX) / window.innerWidth;
    var dy = (t.clientY - prevTouchY) / window.innerHeight;
    window.FluidSim.splat(t.clientX, t.clientY, dx, dy);
    prevTouchX = t.clientX; prevTouchY = t.clientY;
  }, { passive: true });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
