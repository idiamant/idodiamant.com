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
  let activeFilter = 'all';

  const translations = window.SITE_TRANSLATIONS || {};
  let currentLang = document.documentElement.lang === 'he' ? 'he' : 'en';

  const getDict = (lang) => translations[lang] || translations.en || {};

  const updateTimelineCount = () => {
    const dict = getDict(currentLang);
    if (countLabel && dict.spanMeta && dict.spanMeta[activeFilter]) {
      countLabel.textContent = dict.spanMeta[activeFilter];
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      timelineEntries.forEach((entry) => {
        const cats = (entry.dataset.category || '').split(/\s+/);
        const visible = activeFilter === 'all' || cats.includes(activeFilter);
        entry.classList.toggle('is-hidden', !visible);
      });

      updateTimelineCount();
    });
  });

  // Copy email with accessible confirmation
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  let copyResetTimer = null;

  if (copyBtn && copyLabel) {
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

      const dict = getDict(currentLang);
      copyBtn.classList.add('is-copied');
      copyLabel.textContent = copied ? (dict.text && dict.text.channelCopied) || 'Copied' : email;
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        const latestDict = getDict(currentLang);
        copyBtn.classList.remove('is-copied');
        copyLabel.textContent =
          (latestDict.text && latestDict.text.channelCopyEmail) || 'Copy address';
      }, 2200);
    });
  }

  // Language switcher (EN / HE with RTL layout)
  const langButtons = Array.from(document.querySelectorAll('.lang-btn'));
  const descMeta = document.querySelector('meta[name="description"]');

  const applyLanguage = (lang, persist) => {
    const normalized = lang === 'he' ? 'he' : 'en';
    const dict = getDict(normalized);
    if (!dict.text) return;

    currentLang = normalized;
    document.documentElement.lang = normalized;
    document.documentElement.dir = normalized === 'he' ? 'rtl' : 'ltr';

    if (dict.meta) {
      if (dict.meta.title) document.title = dict.meta.title;
      if (descMeta && dict.meta.description) {
        descMeta.setAttribute('content', dict.meta.description);
      }
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict.text, key)) {
        el.textContent = dict.text[key];
      }
    });

    if (dict.html) {
      document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = el.getAttribute('data-i18n-html');
        if (key && Object.prototype.hasOwnProperty.call(dict.html, key)) {
          el.innerHTML = dict.html[key];
        }
      });
    }

    if (dict.aria) {
      document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        const key = el.getAttribute('data-i18n-aria');
        if (key && Object.prototype.hasOwnProperty.call(dict.aria, key)) {
          el.setAttribute('aria-label', dict.aria[key]);
        }
      });
    }

    if (dict.alt) {
      document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        const key = el.getAttribute('data-i18n-alt');
        if (key && Object.prototype.hasOwnProperty.call(dict.alt, key)) {
          el.setAttribute('alt', dict.alt[key]);
        }
      });
    }

    if (copyBtn && copyBtn.classList.contains('is-copied') && copyLabel) {
      copyLabel.textContent = dict.text.channelCopied || 'Copied';
    }

    updateTimelineCount();

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === normalized;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (persist) {
      try {
        localStorage.setItem('idodiamant-lang', normalized);
      } catch (_) {}

      try {
        const url = new URL(window.location.href);
        url.searchParams.delete('lang');
        url.pathname = normalized === 'he' ? '/he/' : '/';
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (_) {}
    }
  };

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang || 'en';
      if (nextLang !== currentLang) {
        applyLanguage(nextLang, true);
      }
    });
  });

  // Initialize language: /he/ path wins, then ?lang= query param, then saved preference
  const detectInitialLang = () => {
    try {
      const path = window.location.pathname || '/';
      if (/^\/he(\/|$)/.test(path)) return { lang: 'he', syncUrl: false };
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang');
      if (urlLang === 'he' || urlLang === 'en') return { lang: urlLang, syncUrl: true };
      const saved = localStorage.getItem('idodiamant-lang');
      if (saved === 'he') return { lang: 'he', syncUrl: true };
      if (saved === 'en') return { lang: 'en', syncUrl: false };
    } catch (_) {}
    return { lang: 'en', syncUrl: false };
  };

  const initial = detectInitialLang();
  applyLanguage(initial.lang, initial.syncUrl);
})();
