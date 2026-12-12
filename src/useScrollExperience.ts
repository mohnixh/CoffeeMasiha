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
    const imageSelector = '.experience-photo-stack, .tasting-photo, .selection-photo';
    const story = document.querySelector<HTMLElement>('.story-flow')!;
    const thread = story.querySelector<SVGSVGElement>('.story-thread')!;
    const threadTrack = thread.querySelector<SVGPathElement>('.story-thread-track')!;
    const threadInk = thread.querySelector<SVGPathElement>('.story-thread-ink')!;
    const threadBean = thread.querySelector<SVGGElement>('.story-thread-bean')!;
    let threadStart = 0;
    let threadEnd = 1;
    let threadLength = 1;
    let storyTop = 0;
    const table = document.querySelector<HTMLElement>('.table-dream')!;
    const tableRoom = window.matchMedia('(min-height:700px)');
    let tableEnhanced = false;
    const journey = document.querySelector<HTMLElement>('.coffee-journey')!;
    const journeyStage = journey.querySelector<HTMLElement>('.journey-stage')!;
    const chapters = [...journey.querySelectorAll<HTMLElement>('.journey-chapter')];
    const tracks = [...journey.querySelectorAll<HTMLButtonElement>('[data-journey-step]')];
    const roomy = window.matchMedia('(min-width:701px) and (min-height:650px), (max-width:700px) and (min-height:760px)');
    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    const smooth = (n: number) => { const p = clamp(n); return p * p * (3 - 2 * p); };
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

    const configureTable = () => {
      tableEnhanced = tableRoom.matches && !preference.matches;
      table.dataset.enhanced = String(tableEnhanced);
      if (!tableEnhanced) table.removeAttribute('style');
    };
    configureTable();
    const configureJourney = () => {
      enhanced = roomy.matches && !preference.matches;
      journey.dataset.enhanced = String(enhanced);
      journey.removeAttribute('style');
      chapters.forEach(chapter => {
        chapter.removeAttribute('style');
        chapter.inert = false;
        chapter.removeAttribute('aria-hidden');
        if (enhanced) delete chapter.dataset.scrollReveal;
      });
      tracks.forEach(track => { track.removeAttribute('aria-current'); track.removeAttribute('style'); });
    };
    configureJourney();
    // Measure only when layout changes. Drawing uses the same clock as Lenis.
    const measureThread = () => {
      thread.dataset.enhanced = String(!preference.matches);
      if (preference.matches) return;
      storyTop = story.getBoundingClientRect().top + window.scrollY;
      const top = (element: HTMLElement) => element.getBoundingClientRect().top + window.scrollY - storyTop;
      const footer = document.getElementById('connect')!;
      threadStart = top(journey) + journey.offsetHeight - 150;
      threadEnd = top(footer) + footer.offsetHeight * .65;
      const stops = [threadStart, top(document.getElementById('cups')!) + 180,
        top(document.getElementById('experiences')!) + 160, top(document.getElementById('reference')!) + 80,
        top(table) + table.offsetHeight * .35, top(footer), threadEnd];
      const small = window.innerWidth <= 700;
      const xs = small ? [7, 10, 6, 10, 7, 10, 7] : [22, 38, 20, 36, 20, 35, 25];
      let d = `M${xs[0]} ${stops[0]}`;
      for (let i = 1; i < stops.length; i++) {
        const mid = (stops[i - 1] + stops[i]) / 2;
        d += ` C${xs[i - 1]} ${mid} ${xs[i]} ${mid} ${xs[i]} ${stops[i]}`;
      }
      thread.setAttribute('height', String(story.offsetHeight));
      threadTrack.setAttribute('d', d);
      threadInk.setAttribute('d', d);
      threadLength = threadTrack.getTotalLength();
      threadInk.style.strokeDasharray = String(threadLength);
    };
    const update = () => {
      const height = window.innerHeight;
      const total = document.documentElement.scrollHeight - height;
      if (!preference.matches) {
        const position = clamp((window.scrollY + height * .6 - storyTop - threadStart) / (threadEnd - threadStart));
        const length = position * threadLength;
        const point = threadTrack.getPointAtLength(length);
        threadInk.style.strokeDashoffset = String(threadLength - length);
        threadBean.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${25 + position * 360}) scale(${window.innerWidth <= 700 ? .65 : 1})`);
        threadBean.style.opacity = String(smooth(position * 35));
      }
      if (enhanced) {
        const rect = journey.getBoundingClientRect();
        const travel = Math.max(1, rect.height - journeyStage.offsetHeight);
        const p = clamp((headerHeight - rect.top) / travel);
        const phase = Math.max(0, Math.min(2, p * 2.5 - .25));
        const active = Math.round(phase);
        chapters.forEach((chapter, index) => {
          const distance = index - phase;
          const weight = clamp(1 - Math.abs(distance));
          const copy = smooth((weight - .5) / .14);
          const art = index === 0 ? 1 - smooth((phase - .2) / .65) : index === 1 ? smooth((phase - .15) / .6) * (1 - smooth((phase - 1.15) / .45)) : smooth((phase - 1.25) / .4);
          chapter.style.setProperty('--copy-opacity', copy.toFixed(4));
          chapter.style.setProperty('--copy-y', `${(distance * 35).toFixed(2)}px`);
          chapter.style.setProperty('--art-opacity', art.toFixed(4));
          chapter.style.setProperty('--art-y', `${(index === 0 ? phase * 95 : index === 1 && phase > 1 ? -220 * smooth((phase - 1.05) / .65) : distance * 150).toFixed(2)}px`);
          chapter.style.setProperty('--art-x', `${(index === 1 ? -85 * smooth((phase - 1.05) / .6) : 0).toFixed(2)}px`);
          chapter.style.setProperty('--art-scale', (index === 0 ? 1 - clamp(phase) * .65 : .9 + weight * .1 - (index === 1 ? .25 * smooth((phase - 1.05) / .6) : 0)).toFixed(4));
          chapter.style.setProperty('--art-rotate', `${(index === 0 ? phase * 50 : distance * -7).toFixed(2)}deg`);
          chapter.style.setProperty('--orbit-turn', `${(phase * 30).toFixed(2)}deg`);
          chapter.style.setProperty('--assembly', `${(-70 * (1 - smooth((phase - .2) / .65))).toFixed(2)}px`);
          const stream = index === 1 ? smooth((phase - .65) / .25) * (1 - smooth((phase - 1.2) / .3)) : smooth((phase - 1.6) / .15) * (1 - smooth((phase - 1.9) / .1));
          chapter.style.setProperty('--stream-opacity', stream.toFixed(4));
          chapter.style.setProperty('--stream-clip', `${(100 * (1 - smooth((phase - (index === 1 ? .65 : 1.6)) / .2))).toFixed(2)}%`);
          chapter.style.setProperty('--steam-opacity', smooth((phase - 1.8) / .2).toFixed(4));
          chapter.style.setProperty('--steam-y', `${(-clamp(phase - 1.75) * 70).toFixed(2)}px`);
          chapter.inert = index !== active || copy < .1;
          chapter.setAttribute('aria-hidden', String(index !== active));
          tracks[index].style.setProperty('--chapter-fill', clamp(p * 3 - index).toFixed(4));
          if (index === active) tracks[index].setAttribute('aria-current', 'step');
          else tracks[index].removeAttribute('aria-current');
        });
        journey.style.setProperty('--particles-opacity', (smooth((phase - .18) / .2) * (1 - smooth((phase - .7) / .25))).toFixed(4));
        journey.style.setProperty('--scatter', (1 + Math.sin(clamp(phase) * Math.PI) * 2).toFixed(3));
        journey.style.setProperty('--fall', `${(clamp(phase) * 170).toFixed(2)}px`);
      }
      if (tableEnhanced) {
        const bounds = table.getBoundingClientRect();
        // Pull back continuously as the room arrives, holds, and leaves. Reverse
        // scrolling retraces the same movement; there is no mid-scene zoom reversal.
        const arrival = clamp((height - bounds.top) / Math.max(1, height - headerHeight));
        const passage = clamp((height - bounds.top) / Math.max(1, bounds.height + height - headerHeight));
        table.style.setProperty('--table-frame', (3.2 * (1 - smooth(arrival))).toFixed(4));
        table.style.setProperty('--table-zoom', (1.14 - .12 * smooth(passage)).toFixed(4));
        table.style.setProperty('--table-copy-y', `${((1 - smooth(arrival)) * 24).toFixed(2)}px`);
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
      configureJourney();
      configureTable();
      measureThread();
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
      '.coffee-selection', '.coffee-selection-tabs',
      '.study-section-head', '.experience-heading > *', '.experience-menu', '.experience-photo-stack',
      '.lab-heading > *', '.lab-bench', '.resource-heading', '.reference-drawer',
      '.footer-inquiry > *', '.study-endmark', '.coffee-journey:not([data-enhanced=true]) .journey-chapter',
    ].join(',');
    const revealTargets = new Set<HTMLElement>();
    const runningReveals = new Map<HTMLElement, Animation>();
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        if (enhanced && (entry.target as HTMLElement).classList.contains('journey-chapter')) {
          reveal.unobserve(entry.target);
          return;
        }
        const element = entry.target as HTMLElement;
        reveal.unobserve(element);
        element.dataset.revealed = 'true';
        delete element.dataset.scrollReveal;
        if (preference.matches || element.contains(document.activeElement)) return;
        const photograph = element.matches('.experience-photo-stack');
        const card = element.matches('.cup-card, .tasting-cups > article');
        const siblings = [...element.parentElement!.children];
        // Stagger within a visual row, rather than delaying an entire long collection.
        const row = siblings.filter(item => Math.abs((item as HTMLElement).offsetTop - element.offsetTop) < 80);
        const delay = card ? Math.max(0, row.indexOf(element)) * 110 : 0;
        const distance = touch.matches ? 30 : card ? 60 : 48;
        const animation = element.animate([
          { opacity: 0, transform: `translateY(${distance}px)`, ...(photograph ? { clipPath: 'inset(12% 0 0 0)' } : {}) },
          { opacity: 1, transform: 'translateY(0)', ...(photograph ? { clipPath: 'inset(0 0 0 0)' } : {}) },
        ], { duration: 1100, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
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
      if (tableEnhanced !== (tableRoom.matches && !preference.matches)) configureTable();
      const nextEnhanced = roomy.matches && !preference.matches;
      if (enhanced !== nextEnhanced) {
        chapters.forEach(chapter => runningReveals.get(chapter)?.cancel());
        configureJourney();
      }
      const nextHeight = header?.offsetHeight ?? 0;
      if (nextHeight !== headerHeight) {
        headerHeight = nextHeight;
        document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
      }
      measureThread();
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
    const handleJourneyStep = (event: MouseEvent) => {
      const button = (event.target as Element).closest<HTMLElement>('[data-journey-step]');
      if (!button || !enhanced) return;
      const index = Number(button.dataset.journeyStep);
      const travel = journey.offsetHeight - journeyStage.offsetHeight;
      const top = Math.max(0, journey.getBoundingClientRect().top + window.scrollY - headerHeight + travel * index / 2);
      if (lenis) lenis.scrollTo(top, { duration: 1.3, easing: easeOut });
      else window.scrollTo({ top, behavior: 'instant' });
      schedule();
    };
    journey.addEventListener('click', handleJourneyStep);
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
      delete thread.dataset.enhanced;
      thread.removeAttribute('height');
      threadInk.removeAttribute('style');
      threadBean.removeAttribute('style');
      threadBean.removeAttribute('transform');
      delete table.dataset.enhanced;
      table.removeAttribute('style');
      delete journey.dataset.enhanced;
      journey.removeAttribute('style');
      chapters.forEach(chapter => { chapter.inert = false; chapter.removeAttribute('aria-hidden'); chapter.removeAttribute('style'); });
      tracks.forEach(track => { track.removeAttribute('style'); track.removeAttribute('aria-current'); });
      journey.removeEventListener('click', handleJourneyStep);
      window.removeEventListener('hashchange', handleHash);
      preference.removeEventListener('change', configure);
      touch.removeEventListener('change', schedule);
    };
  }, []);
}
