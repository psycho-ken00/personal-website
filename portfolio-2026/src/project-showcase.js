export const showcaseTiming = Object.freeze({
  autoplay: 3500,
  manualCooldown: 8000,
  slide: 460,
  mode: 500,
  filter: 280
});

const chevron = direction => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${direction === 'left' ? 'm14 5-7 7 7 7' : 'm10 5 7 7-7 7'}"/></svg>`;
export function mountProjectShowcase({ root, projects, card, state, t, moreIcon, observeReveals }) {
  const featured = projects.filter(project => project.featured);
  const track = root.querySelector('#project-grid');
  const viewport = root.querySelector('#project-viewport');
  const shell = root.querySelector('#carousel-shell');
  const controls = root.querySelector('#controls');
  const more = root.querySelector('#more');
  const title = root.querySelector('#portfolio-title span');
  const subtitle = root.querySelector('#portfolio-title em');
  const prev = root.querySelector('#carousel-prev');
  const next = root.querySelector('#carousel-next');
  const dots = root.querySelector('#carousel-dots');
  const search = root.querySelector('#search');
  const clearSearch = root.querySelector('#clear-search');
  const filterState = root.querySelector('#filter-state');
  const empty = root.querySelector('#empty');
  const reset = root.querySelector('#reset');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = new Map();
  let mode = state.expanded ? 'gallery' : 'carousel';
  let index = 0;
  let physical = featured.length;
  let animating = false;
  let switching = false;
  let hovered = false;
  let focused = false;
  let touching = false;
  let inView = false;
  let manualUntil = 0;
  let autoTimer = null;
  let slideFallback = null;
  let modeFallback = null;
  let collapseFallback = null;
  let scrollFinish = null;
  let pendingMove = null;
  let touchStart = null;
  let suppressClick = false;

  track.innerHTML = projects.map(card).join('');
  projects.forEach(project => {
    const element = track.querySelector(`[data-project-id="${project.slug}"]`);
    element.dataset.featured = String(!!project.featured);
    if (project.featured) element.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
    cards.set(project.slug, element);
  });

  dots.innerHTML = featured.map((project, i) => `<button type="button" class="carousel-dot" data-index="${i}" aria-label="${t(`第 ${i + 1} 个精选项目：${project.title}`,`Featured project ${i + 1}: ${project.en}`)}"><span></span></button>`).join('');
  prev.innerHTML = chevron('left');
  next.innerHTML = chevron('right');

  function visibleColumns() {
    return matchMedia('(max-width: 680px)').matches ? 1 : matchMedia('(max-width: 1000px)').matches ? 2 : 3;
  }

  function rememberState() {
    sessionStorage.setItem('category', state.category);
    sessionStorage.setItem('search', state.search);
    sessionStorage.setItem('expanded', String(state.expanded));
  }

  function clearAuto() {
    if (autoTimer) clearTimeout(autoTimer);
    autoTimer = null;
  }

  function canPlay() {
    return mode === 'carousel' && !reducedMotion && !hovered && !focused && !touching && inView && !document.hidden && !animating && !switching && featured.length > 1;
  }

  function scheduleAuto() {
    clearAuto();
    if (!canPlay()) return;
    const delay = showcaseTiming.autoplay + Math.max(0, manualUntil - Date.now());
    autoTimer = setTimeout(() => {
      autoTimer = null;
      if (canPlay()) move(1, false);
    }, delay);
  }

  function noteManual() {
    manualUntil = Date.now() + showcaseTiming.manualCooldown;
    clearAuto();
  }

  function updateCardFocus() {
    const columns = visibleColumns();
    projects.forEach(project => {
      const element = cards.get(project.slug);
      const featuredIndex = featured.indexOf(project);
      const active = mode === 'gallery' ? !element.hidden : featuredIndex >= index && featuredIndex < Math.min(featured.length, index + columns);
      element.tabIndex = active ? 0 : -1;
      if (active) element.removeAttribute('aria-hidden');
      else element.setAttribute('aria-hidden', 'true');
    });
  }

  function updateDots() {
    dots.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    updateCardFocus();
  }

  function updateHeading() {
    const gallery = mode === 'gallery';
    title.textContent = gallery ? t('全部项目', 'All Projects') : t('精选项目', 'Featured Work');
    subtitle.textContent = gallery ? `/ ${t('All Projects', '全部项目')}` : `/ ${t('Featured Work', '精选项目')}`;
    more.innerHTML = `${gallery ? t('收起全部项目', 'Show featured only') : t('查看全部项目', 'View all projects')}${moreIcon(gallery)}`;
    more.setAttribute('aria-expanded', String(gallery));
    controls.inert = !gallery;
    controls.setAttribute('aria-hidden', String(!gallery));
    root.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === state.category)));
    prev.inert = gallery;
    next.inert = gallery;
    dots.inert = gallery;
    shell.setAttribute('aria-roledescription', gallery ? t('项目网格', 'project gallery') : t('轮播', 'carousel'));
  }

  function makeClone(project) {
    const clone = cards.get(project.slug).cloneNode(true);
    clone.classList.add('carousel-clone');
    clone.classList.remove('scroll-reveal', 'is-visible');
    clone.removeAttribute('id');
    clone.removeAttribute('aria-hidden');
    clone.setAttribute('aria-hidden', 'true');
    clone.tabIndex = -1;
    clone.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
    return clone;
  }

  function addClones() {
    if (!featured.length) return;
    const before = document.createDocumentFragment();
    const after = document.createDocumentFragment();
    featured.forEach(project => {
      before.append(makeClone(project));
      after.append(makeClone(project));
    });
    track.prepend(before);
    track.append(after);
    physical = featured.length + index;
  }

  function removeClones() {
    track.querySelectorAll('.carousel-clone').forEach(element => element.remove());
  }

  function positionTrack(animated = false) {
    if (mode !== 'carousel' || !featured.length) return;
    const cardWidth = cards.get(featured[0].slug).getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    track.style.transition = animated && !reducedMotion ? '' : 'none';
    track.style.transform = `translate3d(${-physical * (cardWidth + gap)}px,0,0)`;
  }

  function finishSlide() {
    if (!animating) return;
    animating = false;
    clearTimeout(slideFallback);
    slideFallback = null;
    if (physical < featured.length || physical >= featured.length * 2) {
      physical = featured.length + index;
      positionTrack(false);
      void track.offsetWidth;
      track.style.transition = '';
    }
    updateCardFocus();
    if (pendingMove !== null) {
      const delta = pendingMove;
      pendingMove = null;
      move(delta, false);
      return;
    }
    scheduleAuto();
  }

  function move(delta, manual = true) {
    if (mode !== 'carousel' || !featured.length || !delta) return;
    if (manual) noteManual();
    if (switching) {
      pendingMove = delta;
      return;
    }
    if (animating) {
      pendingMove = delta;
      return;
    }
    clearAuto();
    animating = true;
    index = (index + delta % featured.length + featured.length) % featured.length;
    physical += delta;
    updateDots();
    positionTrack(true);
    slideFallback = setTimeout(finishSlide, reducedMotion ? 0 : showcaseTiming.slide + 90);
  }

  function moveTo(target) {
    if (target === index) { noteManual(); scheduleAuto(); return; }
    let delta = target - index;
    if (delta > featured.length / 2) delta -= featured.length;
    if (delta < -featured.length / 2) delta += featured.length;
    move(delta);
  }

  function matches(project) {
    const category = state.category === '全部' || project.tags.includes(state.category);
    const query = state.search.trim().toLocaleLowerCase();
    const words = [project.title, project.en, project.summary, project.summaryEn, ...project.tags, ...project.skills].join(' ').toLocaleLowerCase();
    return category && (!query || words.includes(query));
  }

  function animateFilter(oldRects) {
    if (reducedMotion) return;
    cards.forEach(element => {
      if (element.hidden) return;
      const old = oldRects.get(element.dataset.projectId);
      const now = element.getBoundingClientRect();
      if (old) {
        const dx = old.left - now.left;
        const dy = old.top - now.top;
        if (Math.abs(dx) + Math.abs(dy) > 2) element.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'translate(0,0)' }], { duration: showcaseTiming.filter, easing: 'ease-out' });
      } else {
        element.animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], { duration: showcaseTiming.filter, easing: 'ease-out' });
      }
    });
  }

  function applyFilters(animate = true) {
    if (mode !== 'gallery') return;
    const oldRects = new Map();
    if (animate && !reducedMotion) cards.forEach(element => {
      if (!element.hidden) oldRects.set(element.dataset.projectId, element.getBoundingClientRect());
    });
    let count = 0;
    projects.forEach(project => {
      const element = cards.get(project.slug);
      element.hidden = !matches(project);
      if (!element.hidden) count++;
    });
    empty.hidden = count > 0;
    filterState.textContent = state.category === '全部' && !state.search.trim() ? '' : `${t('当前筛选', 'Current filter')}: ${state.category}${state.search.trim() ? ` · ${state.search.trim()}` : ''} · ${count} ${t('个项目', 'projects')}`;
    root.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === state.category)));
    clearSearch.hidden = !state.search;
    search.value = state.search;
    updateCardFocus();
    if (animate) animateFilter(oldRects);
    observeReveals(track);
    rememberState();
  }

  function visibleRects() {
    const bounds = viewport.getBoundingClientRect();
    const result = new Map();
    track.querySelectorAll('.project-card:not([hidden])').forEach(element => {
      const rect = element.getBoundingClientRect();
      if (rect.right > bounds.left + 2 && rect.left < bounds.right - 2 && rect.bottom > bounds.top && rect.top < bounds.bottom && !result.has(element.dataset.projectId)) result.set(element.dataset.projectId, rect);
    });
    return result;
  }

  function animateMode(oldRects) {
    if (reducedMotion) return;
    cards.forEach(element => {
      if (element.hidden) return;
      const now = element.getBoundingClientRect();
      const old = oldRects.get(element.dataset.projectId);
      if (old && now.right > viewport.getBoundingClientRect().left && now.left < viewport.getBoundingClientRect().right) {
        const dx = old.left - now.left;
        const dy = old.top - now.top;
        if (Math.abs(dx) + Math.abs(dy) > 2) element.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'translate(0,0)' }], { duration: showcaseTiming.mode, easing: 'cubic-bezier(.2,.7,.2,1)' });
      } else if (mode === 'gallery') {
        element.animate([{ opacity: 0, translate: '0 15px' }, { opacity: 1, translate: '0 0' }], { duration: showcaseTiming.mode, easing: 'ease-out' });
      }
    });
  }

  function switchMode(gallery, filter = {}) {
    if (switching || (mode === 'gallery') === gallery) return;
    switching = true;
    clearAuto();
    pendingMove = null;
    finishSlide();
    const previousHeight = viewport.getBoundingClientRect().height;
    const oldRects = visibleRects();
    viewport.style.height = `${previousHeight}px`;
    mode = gallery ? 'gallery' : 'carousel';
    state.expanded = gallery;
    root.classList.toggle('showcase-mode-gallery', gallery);
    root.classList.toggle('showcase-mode-carousel', !gallery);
    if (gallery) {
      removeClones();
      track.style.transition = '';
      track.style.transform = '';
      state.category = filter.category || '全部';
      state.search = filter.search || '';
      applyFilters(false);
    } else {
      state.category = '全部';
      state.search = '';
      projects.forEach(project => { cards.get(project.slug).hidden = false; });
      addClones();
      positionTrack(false);
      empty.hidden = true;
      filterState.textContent = '';
      clearSearch.hidden = true;
      search.value = '';
    }
    updateHeading();
    updateDots();
    rememberState();
    const nextHeight = track.getBoundingClientRect().height;
    if (reducedMotion) {
      viewport.style.height = '';
      switching = false;
      scheduleAuto();
      return;
    }
    requestAnimationFrame(() => {
      animateMode(oldRects);
      viewport.style.height = `${nextHeight}px`;
    });
    clearTimeout(modeFallback);
    modeFallback = setTimeout(() => {
      viewport.style.height = '';
      switching = false;
      if (pendingMove !== null && mode === 'carousel') {
        const delta = pendingMove;
        pendingMove = null;
        move(delta, false);
      } else scheduleAuto();
    }, showcaseTiming.mode + 40);
  }

  function openGallery(filter = {}) {
    if (mode === 'gallery') {
      if (filter.category) state.category = filter.category;
      if (filter.search !== undefined) state.search = filter.search;
      applyFilters();
    } else switchMode(true, filter);
  }

  function closeGallery() {
    if (mode !== 'gallery' || switching) return;
    const collapse = () => switchMode(false);
    if (scrollY > root.offsetTop + 100) {
      root.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
      if (reducedMotion) collapse();
      else {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          removeEventListener('scrollend', finish);
          clearTimeout(collapseFallback);
          scrollFinish = null;
          collapseFallback = null;
          collapse();
        };
        scrollFinish = finish;
        addEventListener('scrollend', finish, { once: true });
        collapseFallback = setTimeout(finish, 650);
      }
    } else collapse();
  }

  function onVisibility() { scheduleAuto(); }
  function onResize() {
    if (mode === 'carousel' && !switching) {
      positionTrack(false);
      updateCardFocus();
    }
  }
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    scheduleAuto();
  }, { threshold: 0.2 });
  visibilityObserver.observe(shell);
  addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', onVisibility);
  track.addEventListener('transitionend', event => {
    if (event.target === track && event.propertyName === 'transform') finishSlide();
  });
  shell.addEventListener('mouseenter', () => { hovered = true; clearAuto(); });
  shell.addEventListener('mouseleave', () => { hovered = false; scheduleAuto(); });
  shell.addEventListener('focusin', () => { focused = true; clearAuto(); });
  shell.addEventListener('focusout', event => {
    if (shell.contains(event.relatedTarget)) return;
    focused = false;
    scheduleAuto();
  });
  viewport.addEventListener('touchstart', event => {
    touchStart = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY };
    touching = true;
    clearAuto();
  }, { passive: true });
  viewport.addEventListener('touchend', event => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    touching = false;
    noteManual();
    if (mode === 'carousel' && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      suppressClick = true;
      move(dx < 0 ? 1 : -1, false);
      setTimeout(() => { suppressClick = false; }, 400);
    }
    touchStart = null;
    scheduleAuto();
  }, { passive: true });
  viewport.addEventListener('touchcancel', () => { touching = false; touchStart = null; scheduleAuto(); });
  viewport.addEventListener('click', event => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, true);

  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  dots.addEventListener('click', event => {
    const dot = event.target.closest('.carousel-dot');
    if (dot) moveTo(Number(dot.dataset.index));
  });
  more.addEventListener('click', () => mode === 'gallery' ? closeGallery() : openGallery());
  root.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    state.category = button.dataset.filter;
    applyFilters();
  }));
  search.addEventListener('input', event => { state.search = event.target.value; applyFilters(); });
  clearSearch.addEventListener('click', () => { state.search = ''; applyFilters(); search.focus(); });
  reset.addEventListener('click', () => { state.category = '全部'; state.search = ''; applyFilters(); });

  root.style.setProperty('--showcase-mode-time', `${showcaseTiming.mode}ms`);
  root.style.setProperty('--showcase-slide-time', `${showcaseTiming.slide}ms`);
  root.classList.add(mode === 'gallery' ? 'showcase-mode-gallery' : 'showcase-mode-carousel');
  if (mode === 'gallery') applyFilters(false);
  else {
    state.category = '全部';
    state.search = '';
    addClones();
    requestAnimationFrame(() => positionTrack(false));
  }
  updateHeading();
  updateDots();
  rememberState();

  return {
    openGallery,
    getCurrentIndex: () => index,
    destroy() {
      clearAuto();
      clearTimeout(slideFallback);
      clearTimeout(modeFallback);
      clearTimeout(collapseFallback);
      if (scrollFinish) removeEventListener('scrollend', scrollFinish);
      visibilityObserver.disconnect();
      removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    }
  };
}
