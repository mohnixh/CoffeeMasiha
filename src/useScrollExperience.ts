import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const easeOut = (value: number) => 1 - Math.pow(1 - value, 4);

/** One Lenis clock drives image depth, reading progress, and section navigation. */
export function useScrollExperience() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touch = window.matchMedia('(pointer: coarse)');
    const progress = document.querySelector<HTMLElement>('.reading-progress');
    const header = document.querySelector<HTMLElement>('.study-header');
    const imageSelector = '.experience-photo-stack, .tasting-photo';
    const opening = document.querySelector<HTMLElement>('.opening-scroll')!;
    const openingStage = opening.querySelector<HTMLElement>('.opening-stage')!;
    const openingCopy = opening.querySelector<HTMLElement>('.opening-copy')!;
    const openingRoom = window.matchMedia('(min-height:700px)');
    let openingEnhanced = false;
    const story = document.querySelector<HTMLElement>('.coffee-story')!;
    const storyStage = story.querySelector<HTMLElement>('.story-stage')!;
    const chapters = [...story.querySelectorAll<HTMLElement>('.story-chapter')];
    const tracks = [...story.querySelectorAll<HTMLElement>('.story-progress > span')];
    const roomy = window.matchMedia('(min-width:900px) and (min-height:720px)');
    let enhanced = false;
    const images = new Set<HTMLElement>();
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.study-header nav a')];
    const sections = links.map(link => document.getElementById(link.hash.slice(1))!);
    const animations = new Set<Animation>();
    let lenis: Lenis | undefined;
    let frame = 0;
    let needsUpdate = true;
    let modalOpen = false;
    let cancelled = false;
    let headerHeight = 0;
    let activeSection = -1;

    const configureOpening = () => {
      openingEnhanced = openingRoom.matches && !preference.matches;
      opening.dataset.enhanced = String(openingEnhanced);
      if (!openingEnhanced) {
        opening.removeAttribute('style');
        openingCopy.inert = false;
        openingCopy.removeAttribute('aria-hidden');
      }
    };
    configureOpening();
    const configureStory = () => {
      enhanced = roomy.matches && !preference.matches;
      story.dataset.enhanced = String(enhanced);
      chapters.forEach(chapter => {
        if (enhanced) delete chapter.dataset.scrollReveal;
        if (!enhanced) {
          chapter.removeAttribute('aria-hidden');
          chapter.style.removeProperty('--chapter-opacity');
          chapter.style.removeProperty('--copy-opacity');
          chapter.style.removeProperty('--chapter-shift');
          chapter.style.removeProperty('--photo-shift');
          chapter.style.removeProperty('--photo-zoom');
        }
      });
    };
    configureStory();
    const update = () => {
      const height = window.innerHeight;
      const total = document.documentElement.scrollHeight - height;
      const openingBounds = opening.getBoundingClientRect();
      header?.classList.toggle('is-past-opening', openingBounds.bottom <= headerHeight + 1);
      if (openingEnhanced) {
        const p = Math.max(0, Math.min(1, -openingBounds.top / Math.max(1, openingBounds.height - openingStage.offsetHeight)));
        const recede = p * p * (3 - 2 * p);
        const copy = Math.max(0, 1 - p * 2.2);
        opening.style.setProperty('--opening-progress', p.toFixed(4));
        opening.style.setProperty('--opening-recede', recede.toFixed(4));
        opening.style.setProperty('--opening-copy', copy.toFixed(4));
        opening.style.setProperty('--opening-echo', String(Math.max(0, Math.min(1, (p - .6) * 3))));
        openingCopy.inert = copy < .05;
        if (copy < .05) openingCopy.setAttribute('aria-hidden', 'true');
        else openingCopy.removeAttribute('aria-hidden');
      }
      if (enhanced) {
        const rect = story.getBoundingClientRect();
        const travel = Math.max(1, rect.height - storyStage.offsetHeight);
        const p = Math.max(0, Math.min(1, (headerHeight - rect.top) / travel));
        const phase = Math.max(0, Math.min(2, p * 2.4 - .2));
        const active = Math.round(phase);
        chapters.forEach((chapter, index) => {
          const weight = Math.max(0, 1 - Math.abs(phase - index));
          const opacity = weight * weight * (3 - 2 * weight);
          chapter.style.setProperty('--chapter-opacity', opacity.toFixed(4));
          // Photographs blend; copy fades out before the next heading appears.
          chapter.style.setProperty('--copy-opacity', String(Math.max(0, Math.min(1, (weight - .5) * 6))));
          chapter.style.setProperty('--chapter-shift', `${((index - phase) * 32).toFixed(2)}px`);
          chapter.style.setProperty('--photo-shift', `${((index - phase) * 24).toFixed(2)}px`);
          chapter.style.setProperty('--photo-zoom', (1.02 + (1 - weight) * .08).toFixed(4));
          chapter.setAttribute('aria-hidden', String(index !== active));
          tracks[index].style.setProperty('--chapter-fill', String(Math.max(0, Math.min(1, p * 3 - index))));
        });
      }
      const sectionBounds = sections.map(section => section.getBoundingClientRect());
      const imageList = [...images];
      const imageBounds = imageList.map(image => image.getBoundingClientRect());
      progress?.style.setProperty('--progress', String(total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0));
      header?.classList.toggle('is-scrolled', window.scrollY > 24);
      let current = -1;
      let closestTop = -Infinity;
      sectionBounds.forEach((rect, index) => {
        if (rect.top <= headerHeight + height * .28 && rect.top > closestTop) {
          current = index;
          closestTop = rect.top;
        }
      });
      if (current !== activeSection) {
        links.forEach((link, index) => {
          if (index === current) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
        activeSection = current;
      }
      imageList.forEach((image, index) => {
        const rect = imageBounds[index];
        if (preference.matches || touch.matches) {
          image.style.removeProperty('--image-drift');
          image.style.removeProperty('--image-scale');
          return;
        }
        if (rect.bottom < 0 || rect.top > height) return;
        const position = Math.max(-1, Math.min(1, (height / 2 - rect.top - rect.height / 2) / (height / 2 + rect.height / 2)));
        image.style.setProperty('--image-drift', `${(position * Math.min(32, rect.height * .04)).toFixed(2)}px`);
        image.style.setProperty('--image-scale', (1.06 + Math.abs(position) * .035).toFixed(3));
      });
    };
    const tick = (time: number) => {
      frame = 0;
      lenis?.raf(time);
      if (needsUpdate) { needsUpdate = false; update(); }
      if (lenis && !frame && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const schedule = () => {
      needsUpdate = true;
      if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const configure = () => {
      lenis?.destroy();
      configureStory();
      configureOpening();
      animations.forEach(animation => animation.cancel());
      animations.clear();
      if (preference.matches) revealTargets.forEach(element => delete element.dataset.scrollReveal);
      lenis = preference.matches ? undefined : new Lenis({ autoRaf: false, lerp: .085, smoothWheel: true, syncTouch: false, stopInertiaOnNavigate: true });
      lenis?.on('scroll', schedule);
      if (modalOpen) lenis?.stop();
      schedule();
    };
    const revealSelector = [
      '.coffee-introduction > *', '.coffee-filter-bar', '.cups-grid > .cup-card', '.coffee-finder',
      '.tasting-heading > *', '.tasting-tabs', '.tasting-cups > article', '.tasting-instructions',
      '.title-mask > *', '.opening-copy > .study-label', '.opening-bottom',
      '.study-section-head', '.experience-heading > *', '.experience-menu', '.experience-photo-stack',
      '.lab-heading > *', '.lab-bench', '.resource-heading', '.reference-drawer',
      '.footer-inquiry > *', '.study-endmark', '.coffee-story:not([data-enhanced=true]) .story-chapter',
    ].join(',');
    const revealTargets = new Set<HTMLElement>();
    const runningReveals = new Map<HTMLElement, Animation>();
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        if (enhanced && (entry.target as HTMLElement).classList.contains('story-chapter')) {
          reveal.unobserve(entry.target);
          return;
        }
        const element = entry.target as HTMLElement;
        reveal.unobserve(element);
        element.dataset.revealed = 'true';
        delete element.dataset.scrollReveal;
        if (preference.matches || element.contains(document.activeElement)) return;
        const title = element.parentElement?.classList.contains('title-mask');
        const photograph = element.matches('.experience-photo-stack');
        const card = element.matches('.cup-card, .tasting-cups > article');
        const siblings = [...element.parentElement!.children];
        // Stagger within a visual row, rather than delaying an entire long collection.
        const row = siblings.filter(item => Math.abs((item as HTMLElement).offsetTop - element.offsetTop) < 80);
        const delay = card ? Math.max(0, row.indexOf(element)) * 110 : 0;
        const distance = touch.matches ? 30 : card ? 60 : 48;
        const animation = element.animate([
          { opacity: 0, transform: title ? 'translateY(105%)' : `translateY(${distance}px)`, ...(photograph ? { clipPath: 'inset(12% 0 0 0)' } : {}) },
          { opacity: 1, transform: 'translateY(0)', ...(photograph ? { clipPath: 'inset(0 0 0 0)' } : {}) },
        ], { duration: title ? 1300 : 1100, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
        animations.add(animation);
        runningReveals.set(element, animation);
        void animation.finished.catch(() => {}).finally(() => {
          animations.delete(animation);
          if (runningReveals.get(element) === animation) runningReveals.delete(element);
        });
      });
    }, { threshold: 0, rootMargin: '0px 0px -64px 0px' });
    const register = (root: HTMLElement) => {
      const targets = [...root.querySelectorAll<HTMLElement>(revealSelector)];
      if (root.matches(revealSelector)) targets.unshift(root);
      targets.forEach(element => {
        if (revealTargets.has(element)) return;
        revealTargets.add(element);
        if (!preference.matches) element.dataset.scrollReveal = 'pending';
        reveal.observe(element);
      });
      if (root.matches(imageSelector)) images.add(root);
      root.querySelectorAll<HTMLElement>(imageSelector).forEach(image => images.add(image));
    };
    register(document.body);
    // Filters and tasting choices mount fresh cards: wait for those cards to enter view too.
    const contentChanges = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node instanceof HTMLElement) register(node);
      }));
      revealTargets.forEach(element => {
        if (element.isConnected) return;
        reveal.unobserve(element);
        runningReveals.get(element)?.cancel();
        runningReveals.delete(element);
        revealTargets.delete(element);
      });
      images.forEach(image => { if (!image.isConnected) images.delete(image); });
      schedule();
    });
    contentChanges.observe(document.querySelector('main')!, { childList: true, subtree: true });
    const showFocused = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      let element: HTMLElement | null = event.target;
      while (element) {
        if (revealTargets.has(element)) {
          delete element.dataset.scrollReveal;
          element.dataset.revealed = 'true';
          reveal.unobserve(element);
          runningReveals.get(element)?.cancel();
        }
        element = element.parentElement;
      }
    };
    document.addEventListener('focusin', showFocused);

    const measure = () => {
      if (openingEnhanced !== (openingRoom.matches && !preference.matches)) configureOpening();
      const nextEnhanced = roomy.matches && !preference.matches;
      if (enhanced !== nextEnhanced) {
        chapters.forEach(chapter => runningReveals.get(chapter)?.cancel());
        configureStory();
      }
      const nextHeight = header?.offsetHeight ?? 0;
      if (nextHeight !== headerHeight) {
        headerHeight = nextHeight;
        document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
      }
      lenis?.resize();
      schedule();
    };
    const goTo = (id: string, immediate = false, focus = false) => {
      const target = document.getElementById(id);
      if (!target) return;
      let drawer = target.closest('details');
      while (drawer) { drawer.open = true; drawer = drawer.parentElement?.closest('details') ?? null; }
      lenis?.resize();
      if (focus) {
        if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      measure();
      if (lenis) lenis.scrollTo(id === 'top' ? 0 : target, { duration: 1.15, easing: easeOut, immediate, offset: 0 });
      else if (id === 'top') window.scrollTo({ top: 0, behavior: 'instant' });
      else target.scrollIntoView({ behavior: 'instant', block: 'start' });
      schedule();
    };
    const handleAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || link.hash.length < 2 || !document.getElementById(link.hash.slice(1))) return;
      event.preventDefault();
      history.pushState(null, '', link.hash);
      goTo(link.hash.slice(1), false, true);
    };
    const handleHash = () => { goTo(location.hash.slice(1) || 'top', true); };
    const handleModal = (event: Event) => {
      modalOpen = Boolean((event as CustomEvent<boolean>).detail);
      if (modalOpen) lenis?.stop();
      else { lenis?.start(); schedule(); }
    };
    const scrollToSection = (event: Event) => {
      if ((event as CustomEvent<string>).detail === '#shelf-browser') goTo('shelf-browser', false, true);
    };
    const handleVisibility = () => {
      if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
      else measure();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    if (header) resize.observe(header);
    document.addEventListener('click', handleAnchor);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('coffee:modal', handleModal);
    window.addEventListener('coffee:scroll-to', scrollToSection);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    document.addEventListener('toggle', measure, true);
    window.addEventListener('hashchange', handleHash);
    preference.addEventListener('change', configure);
    touch.addEventListener('change', schedule);
    configure();
    measure();
    void document.fonts.ready.then(() => { if (!cancelled) { measure(); if (location.hash) handleHash(); } });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      lenis?.destroy();
      animations.forEach(animation => animation.cancel());
      reveal.disconnect();
      contentChanges.disconnect();
      document.removeEventListener('focusin', showFocused);
      resize.disconnect();
      images.forEach(image => { image.style.removeProperty('--image-drift'); image.style.removeProperty('--image-scale'); });
      revealTargets.forEach(element => { delete element.dataset.revealed; delete element.dataset.scrollReveal; });
      links.forEach(link => link.removeAttribute('aria-current'));
      document.documentElement.style.removeProperty('--header-height');
      document.removeEventListener('click', handleAnchor);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('coffee:modal', handleModal);
      window.removeEventListener('coffee:scroll-to', scrollToSection);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      document.removeEventListener('toggle', measure, true);
      delete opening.dataset.enhanced;
      opening.removeAttribute('style');
      openingCopy.inert = false;
      openingCopy.removeAttribute('aria-hidden');
      header?.classList.remove('is-past-opening');
      delete story.dataset.enhanced;
      chapters.forEach(chapter => { chapter.removeAttribute('aria-hidden'); chapter.removeAttribute('style'); });
      tracks.forEach(track => track.style.removeProperty('--chapter-fill'));
      window.removeEventListener('hashchange', handleHash);
      preference.removeEventListener('change', configure);
      touch.removeEventListener('change', schedule);
    };
  }, []);
}
