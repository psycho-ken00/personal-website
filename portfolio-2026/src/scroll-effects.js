let revealObserver = null;
let topButton = null;
let onScroll = null;

const revealSelector = [
  '.hero-copy', '.hero-visual', '.section-head', '.cap-card',
  '.project-card', '.timeline-panel', '.skills-panel',
  '.travel-heading', '.travel-panel', '.contact'
].join(',');

export function observeReveals(root = document) {
  if (!revealObserver) return;
  root.querySelectorAll(revealSelector).forEach((element) => {
    if (element.classList.contains('carousel-clone')) return;
    if (element.classList.contains('scroll-reveal')) return;
    element.classList.add('scroll-reveal');
    revealObserver.observe(element);
  });
}

export function clearScrollEffects() {
  revealObserver?.disconnect();
  revealObserver = null;
  if (onScroll) removeEventListener('scroll', onScroll);
  onScroll = null;
  topButton?.remove();
  topButton = null;
}

export function initScrollEffects(isEnglish) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(({ target, intersectionRatio }) => {
        target.classList.toggle('is-visible', intersectionRatio >= 0.04);
      });
    }, { rootMargin: '-60px 0px -60px 0px', threshold: 0.04 });
    observeReveals();
  }

  topButton = document.createElement('button');
  topButton.type = 'button';
  topButton.className = 'back-to-top';
  topButton.setAttribute('aria-label', isEnglish ? 'Back to top' : '回到顶部');
  topButton.title = isEnglish ? 'Back to top' : '回到顶部';
  topButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>';
  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
  });
  document.body.append(topButton);

  const hero = document.querySelector('#home');
  onScroll = () => {
    const visible = scrollY > Math.max(320, (hero?.offsetHeight || 0) * 0.7);
    topButton.classList.toggle('is-visible', visible);
    topButton.tabIndex = visible ? 0 : -1;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
