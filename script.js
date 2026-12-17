(() => {
  'use strict';

  // Footer current year fallback
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    const currentYear = new Date().getFullYear();
    if (currentYear >= 2026) {
      yearEl.textContent = String(currentYear);
    }
  }

  // Mobile navigation drawer
  const navToggle = document.getElementById('mobile-nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (navToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        closeDrawer();
        navToggle.focus();
      }
    });
  }

  // Active nav link tracking on scroll
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const observedSections = Array.from(document.querySelectorAll('main section[id]'));

  if ('IntersectionObserver' in window && observedSections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: 0 }
    );

    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  // Subtle reveal-on-scroll
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // Experience timeline category filter
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const timelineEntries = Array.from(document.querySelectorAll('.timeline-entry'));
  const countLabel = document.getElementById('timeline-count');

  const spanMeta = {
    all: '2003 — Present · 6 chapters',
    sre: '2013 — Present · 3 chapters',
    eng: '2006 — 2015 · 3 chapters',
    early: '2003 — 2009 · 2 chapters',
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      timelineEntries.forEach((entry) => {
        const cats = (entry.dataset.category || '').split(/\s+/);
        const visible = filter === 'all' || cats.includes(filter);
        entry.classList.toggle('is-hidden', !visible);
      });

      if (countLabel && spanMeta[filter]) {
        countLabel.textContent = spanMeta[filter];
      }
    });
  });

  // Copy email with accessible confirmation
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  if (copyBtn && copyLabel) {
    let resetTimer = null;

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'ido@idodiamant.com';
      let copied = false;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          copied = true;
        }
      } catch (_) {
        copied = false;
      }

      if (!copied) {
        const tempInput = document.createElement('textarea');
        tempInput.value = email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand('copy');
        } catch (_) {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      copyBtn.classList.add('is-copied');
      copyLabel.textContent = copied ? 'Copied' : email;
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyLabel.textContent = 'Copy address';
      }, 2200);
    });
  }
})();
