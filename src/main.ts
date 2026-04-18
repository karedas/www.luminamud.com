import './styles/tokens.css';
import './styles/base.css';
import './styles/site.css';

const PLAY_URL = 'https://play.luminamud.com';
const EMBER_COUNT = 18;

function wirePlayLinks(): void {
  for (const anchor of document.querySelectorAll<HTMLAnchorElement>('[data-play]')) {
    anchor.href = PLAY_URL;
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

function wireHeroParallax(painting: HTMLElement): void {
  let ticking = false;
  const update = (): void => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      painting.style.transform = `translateY(${(y * 0.2).toString()}px)`;
    }
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
}

function init(): void {
  wirePlayLinks();

  const embersContainer = document.getElementById('embers');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (embersContainer && !prefersReducedMotion) {
    spawnEmbers(embersContainer);
  }

  const painting = document.querySelector<HTMLElement>('.hero-painting');
  if (painting && !prefersReducedMotion) {
    wireHeroParallax(painting);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
