/* =====================================================
   JUREA LLP — HAMBURGER NAV TOGGLE (shared)
   Works on: index, about-us, lawyer, HR, Digital,
             Legal, LegalCS, Website, Blog, Contact-us
   ===================================================== */

(function () {
  'use strict';

  /* --------------------------------------------------
     Helper: create overlay element once
  -------------------------------------------------- */
  function createOverlay() {
    var existing = document.querySelector('.nav-overlay');
    if (existing) return existing;
    var el = document.createElement('div');
    el.className = 'nav-overlay';
    document.body.appendChild(el);
    return el;
  }

  /* --------------------------------------------------
     Helper: find the highest-level nav link container
     (handles different page HTML structures)
  -------------------------------------------------- */
  function findNavMenu() {
    return (
      document.querySelector('nav .nav-links') ||
      document.querySelector('nav .navlinks') ||   /* lawyer */
      document.querySelector('header .menu') ||    /* sub nav */
      document.querySelector('nav .menu') ||
      document.querySelector('.navLinks') ||
      null
    );
  }

  /* --------------------------------------------------
     Main init
  -------------------------------------------------- */
  function init() {
    var hamburger = document.querySelector('.hamburger');
    if (!hamburger) return; /* no hamburger on page */

    var navMenu = findNavMenu();
    var overlay = createOverlay();

    function openNav() {
      hamburger.classList.add('active');
      if (navMenu) navMenu.classList.add('open');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden'; /* prevent bg scroll */
    }

    function closeNav() {
      hamburger.classList.remove('active');
      if (navMenu) navMenu.classList.remove('open');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      hamburger.classList.contains('active') ? closeNav() : openNav();
    });

    overlay.addEventListener('click', closeNav);

    /* Close on nav link click */
    if (navMenu) {
      navMenu.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') closeNav();
      });
    }

    /* Close on resize back to desktop */
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) closeNav();
    });
  }

  /* Run after DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


/* =====================================================
   Step-card hover images (from original code)
   ===================================================== */
document.querySelectorAll('.step-card').forEach(function (card) {
  var imgBox = card.querySelector('.hover-img');
  var src = card.dataset.img;
  if (src && imgBox) imgBox.style.backgroundImage = 'url(' + src + ')';
});

/* =====================================================
   Service card page navigation (from original code)
   ===================================================== */
document.querySelectorAll('.service-card').forEach(function (card) {
  card.addEventListener('click', function () {
    var page = card.getAttribute('data-page');
    if (page) window.location.href = page;
  });
});
