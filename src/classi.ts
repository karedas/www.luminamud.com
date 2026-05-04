import { type ClassEntry, type CultureEntry, LUMINA_CLASSI } from './classi-data.ts';

const FADE_OUT_CLASS_MS = 240;
const FADE_OUT_CULTURE_MS = 200;

interface ClassiDom {
  heroBg: HTMLElement;
  heroLayers: [HTMLImageElement, HTMLImageElement];
  heroEyebrow: HTMLElement;
  heroTitle: HTMLElement;
  heroDeck: HTMLElement;
  tabs: HTMLElement;
  tabsPrev: HTMLButtonElement | null;
  tabsNext: HTMLButtonElement | null;
  intro: HTMLElement;
  cultureHeaderTitle: HTMLElement;
  cultureHeaderSub: HTMLElement;
  selector: HTMLButtonElement;
  selectorCurrent: HTMLElement;
  selectorCurrentSub: HTMLElement;
  selectorMenu: HTMLElement;
  cultureText: HTMLElement;
  cultureArt: HTMLElement;
  cultureArtImg: HTMLElement;
}

function getDom(): ClassiDom | null {
  const heroBg = document.getElementById('heroBg');
  const heroLayerNodes = heroBg
    ? Array.from(heroBg.querySelectorAll<HTMLImageElement>('[data-hero-layer]'))
    : [];
  const heroLayer0 = heroLayerNodes[0];
  const heroLayer1 = heroLayerNodes[1];
  const heroEyebrow = document.getElementById('heroEyebrow');
  const heroTitle = document.getElementById('heroTitle');
  const heroDeck = document.getElementById('heroDeck');
  const tabs = document.getElementById('classi-tabs');
  const tabsPrevEl = document.getElementById('classi-tabs-prev');
  const tabsNextEl = document.getElementById('classi-tabs-next');
  const tabsPrev = tabsPrevEl instanceof HTMLButtonElement ? tabsPrevEl : null;
  const tabsNext = tabsNextEl instanceof HTMLButtonElement ? tabsNextEl : null;
  const intro = document.getElementById('classi-intro');
  const cultureHeaderTitle = document.getElementById('classi-culture-title');
  const cultureHeaderSub = document.getElementById('classi-culture-sub');
  const selector = document.getElementById('classi-selector');
  const selectorCurrent = document.getElementById('classi-selector-current');
  const selectorCurrentSub = document.getElementById('classi-selector-current-sub');
  const selectorMenu = document.getElementById('classi-selector-menu');
  const cultureText = document.getElementById('classi-culture-text');
  const cultureArt = document.querySelector<HTMLElement>('.classi-culture-art');
  const cultureArtImg = document.getElementById('classi-culture-art-img');

  if (
    !heroBg ||
    !heroLayer0 ||
    !heroLayer1 ||
    !heroEyebrow ||
    !heroTitle ||
    !heroDeck ||
    !tabs ||
    !intro ||
    !cultureHeaderTitle ||
    !cultureHeaderSub ||
    !(selector instanceof HTMLButtonElement) ||
    !selectorCurrent ||
    !selectorCurrentSub ||
    !selectorMenu ||
    !cultureText ||
    !cultureArt ||
    !cultureArtImg
  ) {
    return null;
  }

  return {
    heroBg,
    heroLayers: [heroLayer0, heroLayer1],
    heroEyebrow,
    heroTitle,
    heroDeck,
    tabs,
    tabsPrev,
    tabsNext,
    intro,
    cultureHeaderTitle,
    cultureHeaderSub,
    selector,
    selectorCurrent,
    selectorCurrentSub,
    selectorMenu,
    cultureText,
    cultureArt,
    cultureArtImg,
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildTabs(dom: ClassiDom, onSelect: (id: string) => void): void {
  for (const cls of LUMINA_CLASSI) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'classi-tab';
    btn.setAttribute('role', 'tab');
    btn.dataset.id = cls.id;
    const subLabel = cls.disabled ? 'In arrivo' : cls.sub;
    btn.innerHTML = [
      `<span class="classi-tab__glyph" aria-hidden="true">${escapeHtml(cls.glyph)}</span>`,
      `<span class="classi-tab__name">${escapeHtml(cls.nome)}</span>`,
      `<span class="classi-tab__sub">${escapeHtml(subLabel)}</span>`,
    ].join('');
    if (cls.disabled) {
      btn.classList.add('is-disabled');
      btn.setAttribute('aria-disabled', 'true');
      btn.disabled = true;
      btn.tabIndex = -1;
    } else {
      btn.addEventListener('click', () => {
        onSelect(cls.id);
      });
    }
    dom.tabs.appendChild(btn);
  }
}

function updateTabsArrowState(dom: ClassiDom): void {
  if (!dom.tabsPrev || !dom.tabsNext) return;
  const max = dom.tabs.scrollWidth - dom.tabs.clientWidth;
  const x = dom.tabs.scrollLeft;
  const atStart = x <= 1;
  const atEnd = x >= max - 1;
  dom.tabsPrev.setAttribute('aria-disabled', atStart ? 'true' : 'false');
  dom.tabsNext.setAttribute('aria-disabled', atEnd ? 'true' : 'false');
}

function wireCompactTabs(dom: ClassiDom): void {
  const wrap = dom.tabs.parentElement;
  if (!wrap) return;

  const updateOffset = (): void => {
    const h = wrap.getBoundingClientRect().height;
    document.documentElement.style.setProperty(
      '--classi-tabs-bottom',
      `${Math.round(80 + h + 12)}px`
    );
  };

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return;
      wrap.classList.toggle('is-compact', entry.intersectionRatio < 1);
      window.requestAnimationFrame(updateOffset);
    },
    { threshold: [1], rootMargin: '-81px 0px 0px 0px' }
  );
  observer.observe(wrap);

  const ro = new ResizeObserver(updateOffset);
  ro.observe(wrap);

  updateOffset();
}

function wireTabsArrows(dom: ClassiDom): void {
  const step = (direction: 1 | -1): void => {
    const tabEl = dom.tabs.querySelector<HTMLElement>('.classi-tab');
    const stepWidth = tabEl ? tabEl.getBoundingClientRect().width : dom.tabs.clientWidth;
    dom.tabs.scrollBy({ left: direction * stepWidth, behavior: 'smooth' });
  };
  dom.tabsPrev?.addEventListener('click', () => {
    step(-1);
  });
  dom.tabsNext?.addEventListener('click', () => {
    step(1);
  });
  dom.tabs.addEventListener(
    'scroll',
    () => {
      updateTabsArrowState(dom);
    },
    { passive: true }
  );
  window.addEventListener('resize', () => {
    updateTabsArrowState(dom);
  });
  updateTabsArrowState(dom);
}

function setActiveTab(dom: ClassiDom, classId: string): void {
  for (const tab of dom.tabs.querySelectorAll<HTMLButtonElement>('.classi-tab')) {
    const isActive = tab.dataset.id === classId;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  }
}

function renderIntro(dom: ClassiDom, cls: ClassEntry): void {
  const intro = cls.intro;
  const paragraphs = intro.paragrafi.map((p) => `<p>${p}</p>`).join('');

  const artInner = cls.introImg
    ? `<div class="classi-intro__img" style="background-image:url('${cls.introImg}')"></div>`
    : `<div class="classi-art-placeholder"><div class="classi-art-placeholder__glyph" aria-hidden="true">${escapeHtml(cls.glyph)}</div><div class="classi-art-placeholder__label">${escapeHtml(cls.nome)}</div></div>`;

  dom.intro.innerHTML = `
    <div class="classi-intro__art">
      ${artInner}
      <div class="classi-corner classi-corner--tl"></div>
      <div class="classi-corner classi-corner--tr"></div>
      <div class="classi-corner classi-corner--bl"></div>
      <div class="classi-corner classi-corner--br"></div>
    </div>
    <div class="classi-intro__text">
      <div class="eyebrow-block">${escapeHtml(intro.eyebrow)}</div>
      <h2 class="section-title">${escapeHtml(intro.titolo)}</h2>
      <div class="classi-intro__epithet">${escapeHtml(intro.epithet)}</div>
      <hr class="rune" />
      ${paragraphs}
    </div>
  `;
}

function activeLayerIndex(dom: ClassiDom): 0 | 1 {
  return dom.heroBg.dataset.activeLayer === '1' ? 1 : 0;
}

function setActiveLayer(dom: ClassiDom, next: 0 | 1): void {
  const other: 0 | 1 = next === 0 ? 1 : 0;
  dom.heroBg.dataset.activeLayer = String(next);
  dom.heroLayers[next].classList.add('is-active');
  dom.heroLayers[other].classList.remove('is-active');
}

function renderHero(dom: ClassiDom, cls: ClassEntry): void {
  dom.heroEyebrow.textContent = cls.hero.eyebrow;
  dom.heroTitle.textContent = cls.hero.titolo;
  dom.heroDeck.textContent = cls.hero.deck;

  if (!cls.heroImg) return;

  const current = activeLayerIndex(dom);
  const activeLayer = dom.heroLayers[current];
  if (
    activeLayer.getAttribute('src') === cls.heroImg &&
    activeLayer.classList.contains('is-active')
  ) {
    return;
  }

  const nextIndex: 0 | 1 = current === 0 ? 1 : 0;
  const nextLayer = dom.heroLayers[nextIndex];

  const swap = (): void => {
    setActiveLayer(dom, nextIndex);
  };

  if (
    nextLayer.getAttribute('src') === cls.heroImg &&
    nextLayer.complete &&
    nextLayer.naturalWidth > 0
  ) {
    swap();
    return;
  }

  nextLayer.addEventListener('load', swap, { once: true });
  nextLayer.addEventListener('error', swap, { once: true });
  nextLayer.src = cls.heroImg;
}

function renderSelectorMenu(
  dom: ClassiDom,
  cls: ClassEntry,
  activeCultureId: string,
  onSelect: (id: string) => void
): void {
  dom.selectorMenu.innerHTML = '';
  for (const cu of cls.culture) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'classi-selector__option';
    btn.setAttribute('role', 'option');
    btn.dataset.id = cu.id;
    btn.innerHTML = `<span class="classi-selector__opt-name">${escapeHtml(cu.nome)}</span><span class="classi-selector__opt-tag">${escapeHtml(cu.tag)}</span>`;
    btn.addEventListener('click', () => {
      onSelect(cu.id);
    });
    dom.selectorMenu.appendChild(btn);
  }
  highlightSelectedOption(dom, activeCultureId);
}

function highlightSelectedOption(dom: ClassiDom, cultureId: string): void {
  for (const opt of dom.selectorMenu.querySelectorAll<HTMLElement>('.classi-selector__option')) {
    const isSelected = opt.dataset.id === cultureId;
    opt.classList.toggle('is-selected', isSelected);
    opt.setAttribute('aria-selected', isSelected ? 'true' : 'false');
  }
}

function renderCulture(dom: ClassiDom, cls: ClassEntry, cu: CultureEntry): void {
  const paragraphs = cu.paragrafi.map((p) => `<p>${p}</p>`).join('');

  const risveglioRow = (label: string, value: string | undefined): string =>
    value
      ? `<div class="classi-risveglio__row"><span class="classi-risveglio__key">${escapeHtml(label)}</span><span class="classi-risveglio__val">${escapeHtml(value)}</span></div>`
      : '';

  const disciplinaBlock = cu.disciplinaIniziale
    ? `
      <div class="classi-risveglio__discipline">
        <div class="classi-risveglio__discipline-label">Disciplina iniziale</div>
        <div class="classi-risveglio__discipline-name">${escapeHtml(cu.disciplinaIniziale.nome)}</div>
        <div class="classi-risveglio__discipline-desc">${escapeHtml(cu.disciplinaIniziale.descrizione)}</div>
      </div>`
    : `
      <div class="classi-risveglio__discipline classi-risveglio__discipline--pending">
        <div class="classi-risveglio__discipline-label">Disciplina iniziale</div>
        <div class="classi-risveglio__discipline-pending">In definizione · sarà rivelata prima della Prima Luce</div>
      </div>`;

  dom.cultureText.innerHTML = `
    <div class="classi-culture__head">
      <div class="classi-culture__eyebrow">${escapeHtml(cls.nome)} · ${escapeHtml(cu.tag)}</div>
      <h3 class="classi-culture__title">${escapeHtml(cu.titolo)}</h3>
      <div class="classi-culture__sub">${escapeHtml(cu.sub)}</div>
    </div>
    <div class="classi-culture__body">
      <hr class="rune" />
      ${paragraphs}
      <div class="classi-risveglio">
        <div class="classi-risveglio__label">Al risveglio</div>
        <div class="classi-risveglio__grid">
          ${risveglioRow('Punto di partenza', cu.spawn)}
          ${risveglioRow('Modificatori', cu.modificatori)}
          ${risveglioRow('Skill', cu.skills)}
          ${risveglioRow('Lingue', cu.lingue)}
          ${risveglioRow('Reputazioni', cu.reputazioni)}
          ${risveglioRow('Equipaggiamento', cu.equip)}
        </div>
        ${disciplinaBlock}
      </div>
    </div>
  `;

  if (cu.img) {
    dom.cultureArtImg.style.backgroundImage = `url('${cu.img}')`;
    dom.cultureArtImg.innerHTML = '';
  } else {
    dom.cultureArtImg.style.backgroundImage = '';
    dom.cultureArtImg.innerHTML = `<div class="classi-art-placeholder"><div class="classi-art-placeholder__glyph" aria-hidden="true">${escapeHtml(cls.glyph)}</div><div class="classi-art-placeholder__label">${escapeHtml(cu.nome)}</div></div>`;
  }

  dom.selectorCurrent.textContent = cu.nome;
  dom.selectorCurrentSub.textContent = cu.tag;
}

function withFade(elements: readonly HTMLElement[], delayMs: number, mutate: () => void): void {
  for (const el of elements) {
    el.classList.add('is-fading');
  }
  window.setTimeout(() => {
    mutate();
    window.requestAnimationFrame(() => {
      for (const el of elements) {
        el.classList.remove('is-fading');
      }
    });
  }, delayMs);
}

function classById(id: string): ClassEntry | undefined {
  return LUMINA_CLASSI.find((c) => c.id === id);
}

function readClassFromUrl(): ClassEntry | null {
  const pathMatch = window.location.pathname.match(/^\/vocazioni\/([^/.]+)(?:\.html)?\/?$/i);
  if (pathMatch?.[1]) {
    const cls = classById(pathMatch[1].toLowerCase());
    if (cls && !cls.disabled) return cls;
  }
  const hash = window.location.hash.replace(/^#/, '').trim().toLowerCase();
  if (hash) {
    const cls = classById(hash);
    if (cls && !cls.disabled) return cls;
  }
  return null;
}

function syncUrl(classId: string): void {
  const next = `/vocazioni/${classId}.html`;
  if (window.location.pathname === next && !window.location.hash) return;
  history.replaceState(null, '', next);
}

function bootstrap(dom: ClassiDom, classes: readonly ClassEntry[]): void {
  const fallback = classes.find((c) => !c.disabled);
  if (!fallback) return;
  const initial = readClassFromUrl() ?? fallback;
  const firstCulture = initial.culture[0];
  if (!firstCulture) return;

  let activeClassId = initial.id;
  let activeCultureId = firstCulture.id;

  const openMenu = (): void => {
    dom.selector.setAttribute('aria-expanded', 'true');
    dom.selectorMenu.classList.add('is-open');
  };

  const closeMenu = (): void => {
    dom.selector.setAttribute('aria-expanded', 'false');
    dom.selectorMenu.classList.remove('is-open');
  };

  const toggleMenu = (): void => {
    if (dom.selector.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    } else {
      openMenu();
    }
  };

  const selectCulture = (id: string): void => {
    if (id === activeCultureId) return;
    const cls = classById(activeClassId);
    if (!cls) return;
    const cu = cls.culture.find((c) => c.id === id);
    if (!cu) return;
    activeCultureId = id;
    withFade([dom.cultureText, dom.cultureArt], FADE_OUT_CULTURE_MS, () => {
      renderCulture(dom, cls, cu);
      highlightSelectedOption(dom, id);
    });
  };

  const applyClass = (cls: ClassEntry): void => {
    const initialCulture = cls.culture[0];
    if (!initialCulture) return;
    activeCultureId = initialCulture.id;
    dom.cultureHeaderTitle.textContent = cls.cultureLabel;
    dom.cultureHeaderSub.textContent = cls.cultureSub;
    renderHero(dom, cls);
    renderIntro(dom, cls);
    renderSelectorMenu(dom, cls, activeCultureId, (cultureId) => {
      selectCulture(cultureId);
      closeMenu();
    });
    renderCulture(dom, cls, initialCulture);
  };

  const selectClass = (id: string): void => {
    if (id === activeClassId) return;
    const cls = classById(id);
    if (!cls || cls.disabled) return;
    activeClassId = id;
    setActiveTab(dom, id);
    syncUrl(id);
    withFade([dom.intro, dom.cultureText, dom.cultureArt], FADE_OUT_CLASS_MS, () => {
      applyClass(cls);
    });
  };

  buildTabs(dom, selectClass);
  setActiveTab(dom, activeClassId);
  applyClass(initial);
  syncUrl(activeClassId);
  wireTabsArrows(dom);
  wireCompactTabs(dom);

  window.addEventListener('popstate', () => {
    const target = readClassFromUrl();
    if (!target) {
      syncUrl(activeClassId);
      return;
    }
    selectClass(target.id);
  });

  dom.selector.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  document.addEventListener('click', (event) => {
    const target = event.target as Node;
    if (!dom.selectorMenu.contains(target) && target !== dom.selector) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dom.selector.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      dom.selector.focus();
    }
  });
}

function init(): void {
  const dom = getDom();
  if (!dom) return;

  dom.heroBg.classList.add('is-entering');
  const onFirstFadeEnd = (event: TransitionEvent): void => {
    if (event.propertyName !== 'opacity') return;
    const target = event.target as HTMLElement | null;
    if (!target) return;
    if (!target.classList.contains('hero-bg__layer')) return;
    if (!target.classList.contains('is-active')) return;
    dom.heroBg.classList.remove('is-entering');
    dom.heroBg.removeEventListener('transitionend', onFirstFadeEnd);
  };
  dom.heroBg.addEventListener('transitionend', onFirstFadeEnd);

  bootstrap(dom, LUMINA_CLASSI);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
