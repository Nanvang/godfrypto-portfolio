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

  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('click', event => {
    if (
      nav.classList.contains('open') &&
      !nav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      menuButton.focus();
    }
  });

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

// ── Certificate viewer modal ────────────────────────────────
const certModal      = document.getElementById('cert-modal');
const certModalImg   = document.getElementById('cert-modal-img');
const certModalTitle = document.getElementById('cert-modal-title');
const certModalMeta  = document.getElementById('cert-modal-meta');
const certCloseBtn   = document.getElementById('cert-modal-close');
let lastCertTrigger  = null;

function openCertModal(trigger) {
  if (!certModal || !certModalImg) return;
  lastCertTrigger = trigger;
  certModalImg.src = trigger.dataset.certSrc || '';
  certModalImg.alt = trigger.dataset.certTitle || 'Certificate preview';
  certModalTitle.textContent = trigger.dataset.certTitle || 'Certificate';
  certModalMeta.textContent  = trigger.dataset.certMeta || '';

  certModal.hidden = false;
  document.body.style.overflow = 'hidden';
  certCloseBtn.focus();
}

function closeCertModal() {
  if (!certModal || certModal.hidden) return;
  certModal.hidden = true;
  certModalImg.src = '';
  document.body.style.overflow = '';
  if (lastCertTrigger) {
    lastCertTrigger.focus();
    lastCertTrigger = null;
  }
}

if (certModal) {
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-cert-src]');
    if (trigger) {
      openCertModal(trigger);
      return;
    }
    if (event.target.closest('[data-cert-close]') || event.target === certCloseBtn) {
      closeCertModal();
    }
  });

  document.addEventListener('keydown', event => {
    if (certModal.hidden) return;
    if (event.key === 'Escape') {
      closeCertModal();
    } else if (event.key === 'Tab') {
      // Only interactive element in modal is the close button
      event.preventDefault();
      certCloseBtn.focus();
    }
  });
}
