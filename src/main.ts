const EMBER_COUNT = 18;
const GATE_REVEAL_MS = 2600;

function wireGateButtons(): void {
  for (const anchor of document.querySelectorAll<HTMLAnchorElement>('[data-gate]')) {
    anchor.setAttribute('role', 'button');
    anchor.setAttribute('aria-disabled', 'true');
    anchor.addEventListener('click', (event) => {
      event.preventDefault();
      anchor.classList.add('is-sealed');
      window.setTimeout(() => {
        anchor.classList.remove('is-sealed');
      }, GATE_REVEAL_MS);
    });
  }
}

function spawnEmbers(container: HTMLElement): void {
  for (let i = 0; i < EMBER_COUNT; i++) {
    const ember = document.createElement('div');
    ember.className = 'ember';
    ember.style.left = `${(Math.random() * 100).toString()}%`;
    ember.style.animationDuration = `${(10 + Math.random() * 14).toString()}s`;
    ember.style.animationDelay = `${(Math.random() * 12).toString()}s`;
    const size = 1 + Math.random() * 2;
    ember.style.width = `${size.toString()}px`;
    ember.style.height = `${size.toString()}px`;
    container.appendChild(ember);
  }
}

/**
 * Adds `is-loaded` to `img.fade-in` once the underlying image is ready,
 * preventing the visible "pop" when a not-yet-decoded image is revealed.
 */
const SITE_MOBILE_MENU_MQ = '(max-width: 900px)';

function wireSiteMobileMenu(): void {
  const menus = document.querySelectorAll<HTMLElement>('[data-site-mobile-menu]');
  if (menus.length === 0) return;

  const mq = window.matchMedia(SITE_MOBILE_MENU_MQ);

  function closeAll(): void {
    for (const root of menus) {
      const menuButton = root.querySelector<HTMLButtonElement>('.site-mobile-menu__trigger');
      const sheet = root.querySelector<HTMLElement>('.site-mobile-menu__panel');
      if (!menuButton || !sheet) continue;
      root.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      sheet.setAttribute('inert', '');
    }
    document.body.style.overflow = '';
  }

  function syncAllForViewport(): void {
    if (!mq.matches) {
      closeAll();
      for (const root of menus) {
        const sheet = root.querySelector<HTMLElement>('.site-mobile-menu__panel');
        sheet?.removeAttribute('inert');
      }
      return;
    }
    for (const root of menus) {
      const sheet = root.querySelector<HTMLElement>('.site-mobile-menu__panel');
      const menuButton = root.querySelector<HTMLButtonElement>('.site-mobile-menu__trigger');
      if (!sheet || !menuButton) continue;
      if (!root.classList.contains('is-open')) {
        sheet.setAttribute('inert', '');
      }
    }
  }

  for (const root of menus) {
    const menuButton = root.querySelector<HTMLButtonElement>('.site-mobile-menu__trigger');
    const scrim = root.querySelector<HTMLElement>('[data-site-mobile-menu-backdrop]');
    const sheet = root.querySelector<HTMLElement>('.site-mobile-menu__panel');

    if (!menuButton || !scrim || !sheet) continue;

    const btn = menuButton;
    const panel = sheet;

    function setOpen(open: boolean): void {
      if (!mq.matches) {
        closeAll();
        return;
      }

      if (!open) {
        root.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        panel.setAttribute('inert', '');
        const anyOpen = Array.from(menus).some((m) => m.classList.contains('is-open'));
        if (!anyOpen) {
          document.body.style.overflow = '';
        }
        btn.focus();
        return;
      }

      for (const other of menus) {
        if (other === root) continue;
        const ob = other.querySelector<HTMLButtonElement>('.site-mobile-menu__trigger');
        const op = other.querySelector<HTMLElement>('.site-mobile-menu__panel');
        other.classList.remove('is-open');
        ob?.setAttribute('aria-expanded', 'false');
        op?.setAttribute('inert', '');
      }

      root.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      panel.removeAttribute('inert');
      window.requestAnimationFrame(() => {
        panel.querySelector<HTMLAnchorElement>('a')?.focus();
      });
    }

    btn.addEventListener('click', () => {
      if (!mq.matches) return;
      setOpen(!root.classList.contains('is-open'));
    });

    scrim.addEventListener('click', () => {
      setOpen(false);
    });

    panel.addEventListener('click', (event) => {
      const anchor = (event.target as HTMLElement).closest('a');
      if (anchor && mq.matches) {
        setOpen(false);
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !mq.matches) return;
    const openRoot = Array.from(menus).find((m) => m.classList.contains('is-open'));
    if (!openRoot) return;
    event.preventDefault();
    closeAll();
    openRoot.querySelector<HTMLButtonElement>('.site-mobile-menu__trigger')?.focus();
  });

  mq.addEventListener('change', syncAllForViewport);
  syncAllForViewport();
}

const NAV_AT_TOP_SCROLL_PX = 8;

const NAV_PAGE_LINKS: ReadonlyArray<{ href: string; isCurrent: (path: string) => boolean }> = [
  {
    href: '/reame.html',
    isCurrent: (path) => path.endsWith('reame.html') || path.endsWith('/reame'),
  },
  {
    href: '/classi.html',
    isCurrent: (path) => path.endsWith('classi.html') || path.endsWith('/classi'),
  },
];

function wireNavBackdropByScroll(): void {
  const navs = document.querySelectorAll<HTMLElement>('.nav');
  if (navs.length === 0) return;

  let ticking = false;

  function sync(): void {
    ticking = false;
    const atTop = window.scrollY <= NAV_AT_TOP_SCROLL_PX;
    for (const nav of navs) {
      nav.classList.toggle('nav--at-top', atTop);
    }
  }

  function onScroll(): void {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(sync);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pageshow', sync);
  sync();
}

function wireNavCurrent(): void {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  for (const entry of NAV_PAGE_LINKS) {
    const selector = `.nav a[href="${entry.href}"], .site-mobile-menu__panel a[href="${entry.href}"], .site-footer .links a[href="${entry.href}"]`;
    const isCurrent = entry.isCurrent(path);
    for (const anchor of document.querySelectorAll<HTMLAnchorElement>(selector)) {
      if (isCurrent) {
        anchor.setAttribute('aria-current', 'page');
      } else {
        anchor.removeAttribute('aria-current');
      }
    }
  }
}

function wireImageFadeIn(): void {
  const images = document.querySelectorAll<HTMLImageElement>('img.fade-in');
  for (const img of images) {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add('is-loaded');
      continue;
    }
    const markLoaded = (): void => {
      img.classList.add('is-loaded');
    };
    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', markLoaded, { once: true });
  }
}

function init(): void {
  wireGateButtons();
  wireNavBackdropByScroll();
  wireNavCurrent();
  wireSiteMobileMenu();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const embersContainer = document.getElementById('embers');
  if (embersContainer && !prefersReducedMotion) {
    spawnEmbers(embersContainer);
  }

  wireImageFadeIn();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
