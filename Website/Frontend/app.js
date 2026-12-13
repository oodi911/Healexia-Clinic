(() => {
  const menu = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');
  const languageToggle = document.getElementById('languageToggle');
  const year = document.getElementById('year');
  year.textContent = new Date().getFullYear();

  const closeMenu = () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
  };

  menu.addEventListener('click', () => {
    const isOpen = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!isOpen));
    menu.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !isOpen);
  });

  nav.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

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
    languageToggle.setAttribute('aria-label', isArabic ? 'Switch language to English' : 'تغيير اللغة إلى العربية');
    closeMenu();
    try { localStorage.setItem('healexia-language', language); } catch (_) { /* storage may be unavailable */ }
  };

  languageToggle.addEventListener('click', () => {
    setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
  });

  let initialLanguage = 'en';
  try { initialLanguage = localStorage.getItem('healexia-language') || 'en'; } catch (_) { /* use default */ }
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
