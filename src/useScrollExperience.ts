import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/** One scroll controller; native scrolling when reduced motion is preferred. */
export function useScrollExperience() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const progress = document.querySelector<HTMLElement>('.reading-progress');
    let lenis: Lenis | undefined;
    let frame = 0;
    let modalOpen = false;
    let cancelled = false;
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      progress?.style.setProperty('--progress', String(total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0));
    };
    const tick = (time: number) => {
      frame = 0;
      lenis?.raf(time);
      update();
      if (lenis && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const schedule = () => { if (!frame && !document.hidden) frame = requestAnimationFrame(tick); };
    const configure = () => {
      lenis?.destroy();
      lenis = preference.matches ? undefined : new Lenis({ autoRaf: false, lerp: .12, smoothWheel: true, stopInertiaOnNavigate: true });
      if (modalOpen) lenis?.stop();
      schedule();
    };
    const openContainer = (target: HTMLElement) => {
      const drawer = target.closest('details');
      if (drawer) drawer.open = true;
      lenis?.resize();
    };
    const goTo = (id: string, immediate = false, focus = false) => {
      const target = document.getElementById(id);
      if (!target) return;
      openContainer(target);
      if (focus) {
        if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      if (lenis) lenis.scrollTo(target, { duration: .9, immediate, offset: -20 });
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
    const handleHash = () => { if (location.hash) goTo(location.hash.slice(1), true); };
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
      else { lenis?.resize(); schedule(); }
    };
    const resize = new ResizeObserver(() => { lenis?.resize(); schedule(); });
    resize.observe(document.body);
    document.addEventListener('click', handleAnchor);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('coffee:modal', handleModal);
    window.addEventListener('coffee:scroll-to', scrollToSection);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('hashchange', handleHash);
    preference.addEventListener('change', configure);
    configure();
    void document.fonts.ready.then(() => { if (!cancelled) handleHash(); });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      lenis?.destroy();
      resize.disconnect();
      document.removeEventListener('click', handleAnchor);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('coffee:modal', handleModal);
      window.removeEventListener('coffee:scroll-to', scrollToSection);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('hashchange', handleHash);
      preference.removeEventListener('change', configure);
    };
  }, []);
}
