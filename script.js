/* ============================================================
   GESMEDI SOLUCIONES MÉDICAS — script.js
   - Mobile menu (full-screen panel, overlay, burger toggle)
   - Navbar scroll class
   - Scroll-triggered fade-up animations
   - Smooth scroll for anchor links
============================================================ */

(function () {
  'use strict';

  /* ── Element references ──────────────────────────────── */
  const navbar    = document.getElementById('navbar');
  const burger    = document.getElementById('burger');
  const navPanel  = document.getElementById('nav-panel');
  const overlay   = document.getElementById('nav-overlay');
  const mobileLinks = document.querySelectorAll('.nav-link-mobile');

  /* ── Navbar: add .scrolled class on scroll ───────────── */
  function handleScroll () {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load

  /* ── Mobile menu helpers ─────────────────────────────── */
  function openMenu () {
    navPanel.classList.add('open');
    overlay.classList.add('visible');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu () {
    navPanel.classList.remove('open');
    overlay.classList.remove('visible');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleMenu () {
    if (navPanel.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  /* ── Event listeners ─────────────────────────────────── */
  burger.addEventListener('click', toggleMenu);

  // Close when overlay is clicked
  overlay.addEventListener('click', closeMenu);

  // Close on ESC key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navPanel.classList.contains('open')) {
      closeMenu();
    }
  });

  // Close when any mobile nav link is clicked
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu();
    });
  });

  /* ── Smooth scroll for ALL anchor links ──────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navH = navbar.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ── Intersection Observer: fade-up animation ────────── */
  const fadeEls = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all immediately
    fadeEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ── Dynamic "Abierto / Cerrado" badge in hero ───────── */
  (function updateOpenStatus () {
    const badge = document.querySelector('.hero-card-badge');
    if (!badge) return;

    const now = new Date();
    const day = now.getDay(); // 0=Sun, 1=Mon … 6=Sat
    const hour = now.getHours();

    // Open Mon–Fri (1–5), 10:00–20:00
    const isOpen = day >= 1 && day <= 5 && hour >= 10 && hour < 20;

    if (isOpen) {
      badge.textContent = 'Abierto';
      badge.style.background = '#52B788';
    } else {
      badge.textContent = 'Cerrado';
      badge.style.background = '#e53e3e';
    }
  })();

})();
