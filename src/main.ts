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
