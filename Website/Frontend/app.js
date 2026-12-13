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

  // Healexia branded wellness loader: waist-measure motif + gentle progress orbit.
  const loaderStyle = document.createElement('style');
  loaderStyle.textContent = `
    .hx-loader{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 50% 42%,#fff 0%,#fffdfa 48%,#f8e6dc 100%);opacity:1;visibility:visible;transition:opacity .55s ease,visibility .55s ease}
    .hx-loader.is-leaving{opacity:0;visibility:hidden;pointer-events:none}
    .hx-loader__inner{width:min(330px,82vw);display:grid;justify-items:center;gap:18px;text-align:center}
    .hx-loader__emblem{width:220px;height:220px;position:relative;display:grid;place-items:center}
    .hx-loader__orbit{position:absolute;inset:7px;border:2px solid #f1d9d0;border-top-color:#c8796c;border-right-color:#d9a99b;border-radius:50%;animation:hx-orbit 2.8s linear infinite}
    .hx-loader__orbit:after{content:"";position:absolute;width:10px;height:10px;right:25px;top:19px;border-radius:50%;background:#c8796c;box-shadow:0 0 0 6px #c8796c22,0 0 18px #c8796c88}
    .hx-loader__logo{position:relative;z-index:2;width:142px;height:auto;object-fit:contain}
    .hx-loader__waist{position:absolute;z-index:1;width:160px;height:78px;left:30px;top:105px;overflow:visible;opacity:.95}
    .hx-loader__waist path{fill:none;stroke:#c8796c;stroke-width:3;stroke-linecap:round;stroke-dasharray:230;stroke-dashoffset:230;animation:hx-measure 2.4s ease-in-out infinite}
    .hx-loader__waist .ticks{stroke:#d9a99b;stroke-width:1.7;stroke-dasharray:none;opacity:.9}
    .hx-loader__caption{font:600 10px/1.4 'DM Sans',Arial,sans-serif;letter-spacing:3px;color:#796a63;text-transform:uppercase}
    .hx-loader__dots{display:flex;gap:7px}
    .hx-loader__dots i{width:6px;height:6px;border-radius:50%;background:#c8796c;animation:hx-pulse 1s ease-in-out infinite}
    .hx-loader__dots i:nth-child(2){animation-delay:.16s}.hx-loader__dots i:nth-child(3){animation-delay:.32s}
    @keyframes hx-orbit{to{transform:rotate(360deg)}}
    @keyframes hx-measure{0%,100%{stroke-dashoffset:230;opacity:.45}50%{stroke-dashoffset:0;opacity:1}}
    @keyframes hx-pulse{0%,80%,100%{transform:scale(.65);opacity:.45}40%{transform:scale(1.25);opacity:1}}
    @media(prefers-reduced-motion:reduce){.hx-loader__orbit,.hx-loader__waist path,.hx-loader__dots i{animation:none}.hx-loader__waist path{stroke-dashoffset:0}.hx-loader{transition:none}}
  `;
  document.head.appendChild(loaderStyle);
  const loader = document.createElement('div');
  loader.className = 'hx-loader';
  loader.setAttribute('role', 'status');
  loader.setAttribute('aria-live', 'polite');
  loader.setAttribute('aria-label', 'Healexia is getting things ready');
  loader.innerHTML = `
    <div class="hx-loader__inner">
      <div class="hx-loader__emblem" aria-hidden="true">
        <span class="hx-loader__orbit"></span>
        <img class="hx-loader__logo" src="assets/healexia-wordmark.png" alt="">
        <svg class="hx-loader__waist" viewBox="0 0 160 78" aria-hidden="true">
          <path d="M5 39 C27 9 53 17 80 29 C108 42 132 49 155 20"/>
          <path class="ticks" d="M24 26v9 M37 22v10 M50 22v10 M63 26v10 M76 31v10 M89 35v10 M102 39v10 M115 41v10 M128 39v10 M141 32v10"/>
        </svg>
      </div>
      <span class="hx-loader__caption">A healthier journey starts here</span>
      <span class="hx-loader__dots" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>`;
  document.body.prepend(loader);
  const dismissLoader = () => {
    if (!loader || loader.classList.contains('is-leaving')) return;
    loader.classList.add('is-leaving');
    window.setTimeout(() => loader.remove(), 650);
  };
  if (document.readyState === 'complete') {
    window.setTimeout(dismissLoader, 420);
  } else {
    window.addEventListener('load', () => window.setTimeout(dismissLoader, 420), { once: true });
  }

})();
