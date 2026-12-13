(() => {
  const menu = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');
  const languageToggle = document.getElementById('languageToggle');
  const year = document.getElementById('year');

  if (year) year.textContent = String(new Date().getFullYear());
  if (!menu || !nav || !languageToggle) return;

  const isMobileNavigation = () => window.matchMedia('(max-width: 680px)').matches;

  const closeMenu = ({ returnFocus = false } = {}) => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    if (returnFocus && isMobileNavigation()) menu.focus();
  };

  menu.addEventListener('click', () => {
    const isOpen = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!isOpen));
    menu.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !isOpen);
  });

  nav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu({ returnFocus: true });
    }
  });

  document.addEventListener('click', (event) => {
    if (menu.getAttribute('aria-expanded') !== 'true') return;
    if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });

  const desktopQuery = window.matchMedia('(min-width: 681px)');
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', () => closeMenu());
  } else {
    desktopQuery.addListener(() => closeMenu());
  }

  const setLanguage = (language) => {
    const isArabic = language === 'ar';
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.body.dir = isArabic ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-en][data-ar]').forEach((element) => {
      const value = element.dataset[isArabic ? 'ar' : 'en'];
      if (value !== undefined) element.innerHTML = value;
    });

    languageToggle.textContent = isArabic ? 'EN' : 'عربي';
    languageToggle.setAttribute(
      'aria-label',
      isArabic ? 'Switch language to English' : 'تغيير اللغة إلى العربية'
    );
    closeMenu();

    try {
      localStorage.setItem('healexia-language', language);
    } catch (_) {
      // Language switching remains available when browser storage is disabled.
    }
  };

  languageToggle.addEventListener('click', () => {
    setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
  });

  let initialLanguage = 'en';
  try {
    initialLanguage = localStorage.getItem('healexia-language') || 'en';
  } catch (_) {
    // Use English as the default when browser storage is unavailable.
  }
  setLanguage(initialLanguage);

  const revealItems = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();
