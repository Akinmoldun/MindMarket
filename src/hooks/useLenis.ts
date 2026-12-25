import { useEffect } from 'react';
import Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return activeLenis;
}

export function useLenis() {
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    activeLenis = lenis;
    window.__lenis = {
      scrollTo: (target, options) => lenis.scrollTo(target as number | string | HTMLElement, options),
      start: () => lenis.start(),
      stop: () => lenis.stop(),
    };
    document.documentElement.classList.add('lenis', 'lenis-smooth');

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
      delete window.__lenis;
      activeLenis = null;
      lenis.destroy();
    };
  }, []);
}
