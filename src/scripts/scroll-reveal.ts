const REVEAL_ATTR = 'data-scroll-reveal';

const INTRO_MS = 420;

let cleanup: (() => void) | null = null;
let introFrame = 0;
let cancelled = false;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Opacity 0 until the block enters from below the viewport, then ramps to 1 over a short band.
 * Scrolling up moves the block back through the band (fades out).
 */
function revealProgress(rect: DOMRect, viewportHeight: number): number {
  const top = rect.top;
  const bottom = rect.bottom;

  if (top >= viewportHeight || bottom <= 0) return 0;

  const enterTop = viewportHeight * 0.98;
  const fullTop = viewportHeight * 0.72;

  if (top >= enterTop) return 0;
  if (top <= fullTop) return 1;

  return clamp((enterTop - top) / (enterTop - fullTop), 0, 1);
}

function isInsideMarkedTree(el: HTMLElement, marked: Set<HTMLElement>): boolean {
  let node: HTMLElement | null = el.parentElement;
  while (node) {
    if (marked.has(node)) return true;
    node = node.parentElement;
  }
  return false;
}

function collectRevealTargets(main: HTMLElement): HTMLElement[] {
  const set = new Set<HTMLElement>();

  const add = (el: HTMLElement | null) => {
    if (!el || set.has(el)) return;
    if (el.closest('header') || el.closest('footer')) return;
    if (el.hasAttribute('data-scroll-reveal-skip')) return;
    set.add(el);
  };

  const roots: HTMLElement[] = [main];
  const direct = [...main.children].filter((n): n is HTMLElement => n instanceof HTMLElement);
  if (direct.length === 1 && direct[0]!.tagName !== 'SECTION' && direct[0]!.tagName !== 'ARTICLE') {
    roots.push(direct[0]!);
  }

  roots.forEach((root) => {
    root.querySelectorAll<HTMLElement>('section').forEach((section) => {
      if (section.closest('header') || section.closest('footer')) return;
      if (section.parentElement?.closest('section')) return;
      add(section);
    });

    root.querySelectorAll<HTMLElement>('article').forEach((article) => {
      if (article.closest('header') || article.closest('footer')) return;
      if (article.parentElement?.closest('section')) return;
      add(article);
    });
  });

  const blockSelector = [
    '.content-markdown-page',
    '.forum-detail-card',
    '.forum-detail-card--article',
    '.catalog-card',
    '.blog-card',
    '.support-page-cards__item',
    '.faq-accordion__item',
    '.forum-post-card',
    '.features-bento [data-slot="card"]',
    '.section-header',
    '.home-hero__gallery',
    '.deployment-section',
    '.workflow-section',
    '.support-section',
    '.product-detail-header',
    '[data-faq-section]',
  ].join(', ');

  main.querySelectorAll<HTMLElement>(blockSelector).forEach((node) => {
    if (isInsideMarkedTree(node, set)) return;
    add(node);
  });

  if (set.size === 0) {
    direct.forEach((child) => add(child));
  }

  return [...set];
}

function clearRevealTargets(main: HTMLElement): void {
  main.querySelectorAll<HTMLElement>(`[${REVEAL_ATTR}]`).forEach((el) => {
    el.removeAttribute(REVEAL_ATTR);
    el.style.removeProperty('--reveal-p');
  });
}

function setProgress(targets: HTMLElement[], mapper: (target: number) => number): void {
  const vh = window.innerHeight;
  targets.forEach((el) => {
    const target = revealProgress(el.getBoundingClientRect(), vh);
    const p = clamp(mapper(target), 0, 1);
    el.style.setProperty('--reveal-p', p.toFixed(3));
  });
}

export function initScrollReveal(): void {
  cleanup?.();
  cleanup = null;
  if (introFrame) cancelAnimationFrame(introFrame);
  cancelled = false;

  const main = document.getElementById('main-content');
  if (!main) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.remove('scroll-reveal-ready');
    clearRevealTargets(main);
    return;
  }

  clearRevealTargets(main);

  const targets = collectRevealTargets(main);
  if (targets.length === 0) return;

  targets.forEach((el) => {
    el.setAttribute(REVEAL_ATTR, '');
    el.style.setProperty('--reveal-p', '0');
  });

  let ticking = false;

  const applyScroll = () => {
    ticking = false;
    if (cancelled) return;
    setProgress(targets, (target) => target);
  };

  const requestApply = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(applyScroll);
  };

  const runIntro = (start: number) => {
    const step = (now: number) => {
      if (cancelled) return;
      const introT = clamp((now - start) / INTRO_MS, 0, 1);
      setProgress(targets, (target) => target * introT);

      if (introT < 1) {
        introFrame = requestAnimationFrame(step);
      } else {
        applyScroll();
      }
    };
    introFrame = requestAnimationFrame(step);
  };

  document.documentElement.classList.add('scroll-reveal-ready');
  runIntro(performance.now());

  window.addEventListener('scroll', requestApply, { passive: true });
  window.addEventListener('resize', requestApply, { passive: true });

  cleanup = () => {
    cancelled = true;
    if (introFrame) cancelAnimationFrame(introFrame);
    window.removeEventListener('scroll', requestApply);
    window.removeEventListener('resize', requestApply);
  };
}