type Cleanup = () => void;

declare global {
  interface Window {
    Swiper?: new (selector: string, options: Record<string, unknown>) => unknown;
    bootstrap?: {
      Offcanvas?: new (element: Element) => { show: () => void };
    };
    init_iconsax?: () => void;
  }
}

const addListener = <K extends keyof HTMLElementEventMap>(
  element: Element,
  type: K,
  handler: (event: HTMLElementEventMap[K]) => void,
  cleanups: Cleanup[],
) => {
  element.addEventListener(type, handler as EventListener);
  cleanups.push(() => element.removeEventListener(type, handler as EventListener));
};

const initBackgroundImages = () => {
  document.querySelectorAll<HTMLImageElement>('.bg-img').forEach((bgImgEl) => {
    const parent = bgImgEl.parentElement;
    if (!parent) return;

    if (bgImgEl.classList.contains('bg-top')) parent.classList.add('b-top');
    if (bgImgEl.classList.contains('bg-bottom')) parent.classList.add('b-bottom');
    if (bgImgEl.classList.contains('bg-center')) parent.classList.add('b-center');
    if (bgImgEl.classList.contains('bg-left')) parent.classList.add('b-left');
    if (bgImgEl.classList.contains('bg-right')) parent.classList.add('b-right');
    if (bgImgEl.classList.contains('blur-up')) parent.classList.add('blur-up', 'lazyload');
    if (bgImgEl.classList.contains('bg_size_content')) parent.classList.add('b_size_content');

    parent.classList.add('bg-size');
    parent.setAttribute(
      'style',
      `background-image: url(${bgImgEl.src}); background-size: cover; background-position: center; background-repeat: no-repeat; display: block;`,
    );
    bgImgEl.style.display = 'none';
  });
};

const initSwipers = () => {
  if (!window.Swiper) return;

  try {
    new window.Swiper('.categories', {
      slidesPerView: 4,
      spaceBetween: 10,
      loop: true,
      breakpoints: { 0: { slidesPerView: 3 }, 375: { slidesPerView: 4 }, 767: { slidesPerView: 5 } },
    });
    new window.Swiper('.offer', {
      slidesPerView: 1.5,
      spaceBetween: 20,
      loop: true,
      breakpoints: { 0: { slidesPerView: 1 }, 375: { slidesPerView: 1.2 }, 425: { slidesPerView: 1.5 }, 768: { slidesPerView: 2 } },
    });
    new window.Swiper('.similer-product', { slidesPerView: 2, spaceBetween: 15, loop: true });
    new window.Swiper('.slider-1', {
      slidesPerView: 1,
      loop: true,
      autoplay: { delay: 2000, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
    });
    new window.Swiper('.product-1', { slidesPerView: 1.6, loop: true, pagination: { el: '.swiper-pagination', type: 'progressbar' } });
    new window.Swiper('.product-2', {
      slidesPerView: 3,
      spaceBetween: 30,
      centeredSlides: true,
      loop: true,
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    });
  } catch (error) {
    console.warn('Swiper init skipped:', error);
  }
};

const iconFallbacks: Record<string, string> = {
  'basket-2': '<svg viewBox="0 0 24 24" fill="none"><path d="M7.5 8.5V7.2A4.5 4.5 0 0 1 12 2.8a4.5 4.5 0 0 1 4.5 4.4v1.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.3 8.5h11.4c1.8 0 2.8 1 2.6 2.8l-.7 6.1c-.2 2-1 3.1-3.7 3.1H8.1c-2.7 0-3.5-1.1-3.7-3.1l-.7-6.1c-.2-1.8.8-2.8 2.6-2.8Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 12.5h.01M15 12.5h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  'menu-hamburger': '<svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  'bell-2': '<svg viewBox="0 0 24 24" fill="none"><path d="M12 21a2.6 2.6 0 0 0 2.4-1.6H9.6A2.6 2.6 0 0 0 12 21Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.2 9.7a6.2 6.2 0 1 0-12.4 0c0 6-2 6.2-2 7.4 0 .7.6 1.2 1.4 1.2h13.6c.8 0 1.4-.5 1.4-1.2 0-1.2-2-1.4-2-7.4Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none"><path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  'search-normal-2': '<svg viewBox="0 0 24 24" fill="none"><path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  'media-sliders-3': '<svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M5 17h14M8 4v6M16 14v6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M8 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM16 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" stroke="currentColor" stroke-width="1.7"/></svg>',
  'arrow-right': '<svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  'arrow-left': '<svg viewBox="0 0 24 24" fill="none"><path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  'user-1': '<svg viewBox="0 0 24 24" fill="none"><path d="M12 12a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4ZM4.5 20.5c.8-3.6 3.6-5.5 7.5-5.5s6.7 1.9 7.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 6.5h16v11H4v-11Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m5 7 7 6 7-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  key: '<svg viewBox="0 0 24 24" fill="none"><path d="M14.5 9.5a5 5 0 1 1-1.8 3.8L21 5v4h-3V6h-3.5Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 14.5h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none"><path d="M8.3 4.5 10 8.4 8.5 10a11 11 0 0 0 5.5 5.5l1.6-1.5 3.9 1.7c.5.2.8.8.6 1.3-.5 1.8-1.8 3.2-3.8 3.2C9.4 20.2 3.8 14.6 3.8 7.7c0-2 1.4-3.3 3.2-3.8.5-.2 1.1.1 1.3.6Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

const applyIconFallbacks = () => {
  document.querySelectorAll<HTMLElement>('.iconsax').forEach((icon) => {
    if (icon.querySelector('svg')) return;

    const iconName = icon.dataset.icon?.toLowerCase().trim();
    const fallback = iconName ? iconFallbacks[iconName] : undefined;
    if (fallback) icon.innerHTML = fallback;
  });
};

export const initializeFuzzyPage = (): Cleanup => {
  const cleanups: Cleanup[] = [];

  document.querySelectorAll<HTMLFormElement>('form').forEach((form) => {
    addListener(form, 'submit', (event) => event.preventDefault(), cleanups);
  });

  document.querySelectorAll<HTMLElement>('.like-btn').forEach((button) => {
    addListener(button, 'click', () => {
      button.classList.toggle('animate');
      button.classList.toggle('active');
      button.classList.toggle('inactive');
    }, cleanups);
  });

  document.querySelectorAll<HTMLElement>('.plus-minus').forEach((container) => {
    const input = container.querySelector<HTMLInputElement>('input[type="number"]');
    const addButton = container.querySelector<HTMLElement>('.add');
    const subButton = container.querySelector<HTMLElement>('.sub');

    if (input && addButton) {
      addListener(addButton, 'click', () => {
        const max = Number(input.max || 10);
        input.value = String(Math.min(Number(input.value || 0) + 1, max));
      }, cleanups);
    }

    if (input && subButton) {
      addListener(subButton, 'click', () => {
        const min = Number(input.min || 0);
        input.value = String(Math.max(Number(input.value || 0) - 1, min));
      }, cleanups);
    }
  });

  document.querySelectorAll<HTMLElement>('.cart-product-box .trash').forEach((button) => {
    addListener(button, 'click', () => {
      const box = button.closest<HTMLElement>('.cart-product-box');
      if (box) box.style.display = 'none';
    }, cleanups);
  });

  document.querySelectorAll<HTMLInputElement>('input[type="range"]').forEach((input) => {
    const updateRange = () => {
      const min = Number(input.min || 0);
      const max = Number(input.max || 100);
      const value = Number(input.value || 0);
      input.style.backgroundSize = `${((value - min) * 100) / (max - min)}% 100%`;
    };
    updateRange();
    addListener(input, 'input', updateRange, cleanups);
  });

  const htmlDom = document.documentElement;
  const rtlLink = document.querySelector<HTMLLinkElement>('#rtl-link');
  const dirSwitch = document.querySelector<HTMLInputElement>('#dir-switch');
  const savedDir = localStorage.getItem('dir') || 'ltr';
  htmlDom.setAttribute('dir', savedDir);
  if (rtlLink) rtlLink.href = localStorage.getItem('rtlcss') || 'assets/css/vendors/bootstrap.min.css';
  if (dirSwitch) {
    dirSwitch.checked = savedDir === 'rtl';
    addListener(dirSwitch, 'change', () => {
      const isRtl = dirSwitch.checked;
      htmlDom.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
      const href = isRtl ? 'assets/css/vendors/bootstrap.rtl.min.css' : 'assets/css/vendors/bootstrap.min.css';
      if (rtlLink) rtlLink.href = href;
      localStorage.setItem('rtlcss', href);
      localStorage.setItem('dir', isRtl ? 'rtl' : 'ltr');
    }, cleanups);
  }

  const darkSwitch = document.querySelector<HTMLInputElement>('#dark-switch');
  if (localStorage.getItem('layout_version') === 'dark') document.body.classList.add('dark');
  if (darkSwitch) {
    darkSwitch.checked = document.body.classList.contains('dark');
    addListener(darkSwitch, 'change', () => {
      document.body.classList.toggle('dark', darkSwitch.checked);
      if (darkSwitch.checked) localStorage.setItem('layout_version', 'dark');
      else localStorage.removeItem('layout_version');
    }, cleanups);
  }

  initBackgroundImages();
  initSwipers();
  applyIconFallbacks();
  window.init_iconsax?.();
  window.setTimeout(applyIconFallbacks, 800);

  const offcanvas = document.getElementById('offcanvas');
  if (offcanvas && window.bootstrap?.Offcanvas && !sessionStorage.getItem('fuzzy-home-popup-shown')) {
    try {
      new window.bootstrap.Offcanvas(offcanvas).show();
      sessionStorage.setItem('fuzzy-home-popup-shown', 'true');
    } catch (error) {
      console.warn('Offcanvas init skipped:', error);
    }
  }

  return () => cleanups.forEach((cleanup) => cleanup());
};
