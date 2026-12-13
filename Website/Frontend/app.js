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

  // Healexia branded wellness loader: original wordmark with floating nutrition motifs.
  const loaderStyle = document.createElement('style');
  loaderStyle.textContent = `
    .hx-loader{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 50% 42%,#fff 0%,#fffdfa 48%,#f8e6dc 100%);opacity:1;visibility:visible;transition:opacity .55s ease,visibility .55s ease}
    .hx-loader.is-leaving{opacity:0;visibility:hidden;pointer-events:none}
    .hx-loader__inner{width:min(360px,88vw);display:grid;justify-items:center;gap:18px;text-align:center}
    .hx-loader__emblem{width:min(280px,72vw);aspect-ratio:1;position:relative;display:grid;place-items:center;isolation:isolate}
    .hx-loader__orbit{position:absolute;inset:5px;z-index:0;border:2px solid #f1d9d0;border-top-color:#c8796c;border-right-color:#d9a99b;border-radius:50%;animation:hx-orbit 3.2s linear infinite}
    .hx-loader__orbit:after{content:"";position:absolute;width:12px;height:12px;left:50%;top:-7px;transform:translateX(-50%);border-radius:50%;background:#fff;border:3px solid #c8796c;box-shadow:0 0 0 5px #c8796c22,0 0 17px #c8796c77}
    .hx-loader__motifs{position:absolute;inset:8px;z-index:1;border-radius:50%;pointer-events:none}
    .hx-loader__motif{position:absolute;display:grid;place-items:center;font:400 23px/1 Georgia,serif;color:#c8796c;opacity:.82;filter:drop-shadow(0 3px 5px #9b665022);animation:hx-motif-float 4.2s ease-in-out infinite}
    .hx-loader__motif:nth-child(1){top:12%;left:17%;font-size:25px;animation-delay:-.6s}
    .hx-loader__motif:nth-child(2){top:17%;right:15%;font-size:28px;color:#8c9b79;animation-delay:-1.7s}
    .hx-loader__motif:nth-child(3){right:12%;top:47%;font-size:25px;animation-delay:-2.4s}
    .hx-loader__motif:nth-child(4){left:13%;top:49%;width:27px;height:27px;border:2px solid #d9a99b;border-radius:50%;animation-delay:-.9s}
    .hx-loader__motif:nth-child(5){bottom:15%;right:24%;font-size:22px;animation-delay:-2.1s}
    .hx-loader__motif:nth-child(6){bottom:14%;left:24%;font-size:23px;color:#b68b7c;animation-delay:-1.2s}
    .hx-loader__motif:nth-child(7){top:31%;left:8%;font-size:21px;color:#d99a70;animation-delay:-2.8s}
    .hx-loader__motif:nth-child(8){top:30%;right:8%;font-size:21px;color:#b68b7c;animation-delay:-1.4s}
    .hx-loader__motif:nth-child(9){bottom:30%;left:19%;font-size:19px;color:#9aa47f;animation-delay:-3.1s}
    .hx-loader__motif:nth-child(10){bottom:28%;right:17%;font-size:20px;color:#c58d80;animation-delay:-.3s}
    .hx-loader__motif:nth-child(11){top:7%;left:48%;font-size:16px;color:#d8ad75;animation-delay:-2.2s}
    .hx-loader__motif:nth-child(12){bottom:8%;left:48%;font-size:18px;color:#b87982;animation-delay:-1.8s}
    .hx-loader__logo{position:relative;z-index:3;display:block;width:84%;max-height:70%;height:auto;object-fit:contain;filter:drop-shadow(0 5px 8px #5b393018);animation:hx-logo-float 4.6s ease-in-out infinite}
    .hx-loader__caption{font:600 10px/1.4 'DM Sans',Arial,sans-serif;letter-spacing:3px;color:#796a63;text-transform:uppercase}
    @keyframes hx-orbit{to{transform:rotate(360deg)}}
    @keyframes hx-logo-float{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(0,-7px,0) scale(1.012)}}
    @keyframes hx-motif-float{0%,100%{transform:translate3d(0,0,0) rotate(-5deg) scale(.96);opacity:.72}50%{transform:translate3d(3px,-8px,0) rotate(7deg) scale(1.08);opacity:1}}
    @media(prefers-reduced-motion:reduce){.hx-loader__orbit,.hx-loader__motif,.hx-loader__logo{animation:none}.hx-loader{transition:none}}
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
        <div class="hx-loader__motifs">
          <span class="hx-loader__motif">✿</span>
          <span class="hx-loader__motif">❧</span>
          <span class="hx-loader__motif">♡</span>
          <span class="hx-loader__motif">◉</span>
          <span class="hx-loader__motif">✳</span>
          <span class="hx-loader__motif">◒</span>
          <span class="hx-loader__motif">⌁</span>
          <span class="hx-loader__motif">◉</span>
          <span class="hx-loader__motif">❋</span>
          <span class="hx-loader__motif">⌁</span>
          <span class="hx-loader__motif">✧</span>
          <span class="hx-loader__motif">✿</span>
        </div>
        <img class="hx-loader__logo" src="assets/healexia-wordmark.png" alt="">
      </div>
      <span class="hx-loader__caption">A healthier journey starts here</span>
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
