import { useEffect } from "react";
import Lenis from "lenis";

let lenisInstance: Lenis | null = null;

/** The active Lenis instance, or null when smooth scrolling is off. */
export function getLenis(): Lenis | null {
  return lenisInstance;
}

/**
 * Turns on Lenis smooth scrolling for the page.
 * Lenis drives the native scroll position, so sticky elements and
 * scroll driven animations keep working without extra setup.
 */
export function useLenis(): void {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    lenisInstance = lenis;
    /* Handy for debugging and visual checks from the browser console. */
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    let frame = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      if (lenisInstance === lenis) lenisInstance = null;
    };
  }, []);
}

/** Scrolls to a selector or pixel offset with Lenis when it is available. */
export function scrollToTarget(target: number | string): void {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target);
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  }
}
