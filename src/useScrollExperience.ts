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
    const images = [...document.querySelectorAll<HTMLElement>('.study-hero-image, .space-image-window')];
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

    const update = () => {
      const height = window.innerHeight;
      const total = document.documentElement.scrollHeight - height;
      const sectionBounds = sections.map(section => section.getBoundingClientRect());
      const imageBounds = images.map(image => image.getBoundingClientRect());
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
      images.forEach((image, index) => {
        const rect = imageBounds[index];
        if (preference.matches || touch.matches) { image.style.removeProperty('--image-drift'); return; }
        if (rect.bottom < 0 || rect.top > height) return;
        const position = Math.max(-1, Math.min(1, (height / 2 - rect.top - rect.height / 2) / (height / 2 + rect.height / 2)));
        image.style.setProperty('--image-drift', `${(position * 18).toFixed(2)}px`);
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
      animations.forEach(animation => animation.cancel());
      animations.clear();
      lenis = preference.matches ? undefined : new Lenis({ autoRaf: false, lerp: .085, smoothWheel: true, syncTouch: false, stopInertiaOnNavigate: true });
      lenis?.on('scroll', schedule);
      if (modalOpen) lenis?.stop();
      schedule();
    };
    const revealTargets = [...document.querySelectorAll<HTMLElement>(
      '.coffee-introduction > *, .coffee-spotlight, .coffee-browse-heading, .coffee-filter-bar, .tasting-heading > *, .tasting-tabs, .tasting-panel, .title-mask > *, .study-hero-intro, .study-hero-body, .hero-specification, .study-hero-image, .study-section-head, .philosophy-lead > *, .study-pillars article, .experience-heading > *, .experience-choices, .lab-heading > *, .lab-bench, .space-heading, .space-images figure, .reference-heading, .reference-drawer, .reading-list, .footer-inquiry > *, .study-endmark'
    )];
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        reveal.unobserve(element);
        element.dataset.revealed = 'true';
        if (preference.matches || element.contains(document.activeElement)) return;
        const title = element.parentElement?.classList.contains('title-mask');
        const delay = element.closest('.study-pillars') ? [...element.parentElement!.children].indexOf(element) * 80 : 0;
        const animation = element.animate([
          { opacity: 0, transform: title ? 'translateY(105%)' : 'translateY(22px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ], { duration: title ? 1100 : 850, delay, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
        animations.add(animation);
        void animation.finished.catch(() => {}).finally(() => animations.delete(animation));
      });
    }, { threshold: .06, rootMargin: '0px 0px -20px 0px' });
    revealTargets.forEach(element => reveal.observe(element));

    const measure = () => {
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
      const drawer = target.closest('details');
      if (drawer) drawer.open = true;
      lenis?.resize();
      if (focus) {
        if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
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
      resize.disconnect();
      images.forEach(image => image.style.removeProperty('--image-drift'));
      revealTargets.forEach(element => delete element.dataset.revealed);
      links.forEach(link => link.removeAttribute('aria-current'));
      document.documentElement.style.removeProperty('--header-height');
      document.removeEventListener('click', handleAnchor);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('coffee:modal', handleModal);
      window.removeEventListener('coffee:scroll-to', scrollToSection);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      window.removeEventListener('hashchange', handleHash);
      preference.removeEventListener('change', configure);
      touch.removeEventListener('change', schedule);
    };
  }, []);
}
