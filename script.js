/* ============================================================
   GODFRYPTO PORTFOLIO — script.js
   ============================================================ */

'use strict';

// ── Mobile navigation ───────────────────────────────────────
const menuButton = document.getElementById('menu-button');
const nav        = document.getElementById('navigation');

function openMenu() {
  nav.classList.add('open');
  menuButton.setAttribute('aria-expanded', 'true');
  menuButton.setAttribute('aria-label', 'Close navigation menu');
}

function closeMenu() {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation menu');
}

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    nav.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Close when a nav link is clicked
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });

  // Close when clicking outside nav and menu button
  document.addEventListener('click', event => {
    if (
      nav.classList.contains('open') &&
      !nav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      closeMenu();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      menuButton.focus();
    }
  });

  // Close menu if viewport grows past mobile breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth > 850) closeMenu();
  });
}

// ── Active nav link highlighting ────────────────────────────
const sections = document.querySelectorAll('main [id]');
const navLinks = document.querySelectorAll('#navigation a[href^="#"]');

if ('IntersectionObserver' in window && sections.length && navLinks.length) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active-link', active);
          if (active) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

  sections.forEach(section => sectionObserver.observe(section));
}

// ── Scroll-reveal animations ────────────────────────────────
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems   = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px 60px 0px' });

  revealItems.forEach(el => revealObserver.observe(el));
} else {
  revealItems.forEach(el => el.classList.add('visible'));
}

// ── Header shadow on scroll ─────────────────────────────────
const header = document.querySelector('.site-header');
if ('IntersectionObserver' in window && header) {
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;top:0;height:1px;width:1px;pointer-events:none;';
  document.body.prepend(sentinel);

  const scrollWatcher = new IntersectionObserver(
    ([entry]) => header.classList.toggle('header-scrolled', !entry.isIntersecting),
    { rootMargin: '0px 0px -100% 0px' }
  );
  scrollWatcher.observe(sentinel);
}
