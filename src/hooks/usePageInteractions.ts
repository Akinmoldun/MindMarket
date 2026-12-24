import { useEffect } from "react";
import { scrollToHash, setHash } from "../router";
import { setupStudyBuilder } from "./studyBuilder";
import { getLenis } from "./useLenis";

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

function scrollToTop(): void {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/**
 * Small page level behaviours that the live site runs with its own scripts:
 *  - scroll to the top (or to the #hash target) when a page opens
 *  - callout CTA hover: the Rive characters slide in (".is-active")
 *  - anchor navigation: highlight the section that is on screen
 *  - reading progress ring on articles and method pages
 */
export function usePageInteractions(hash: string | null): void {
  useEffect(() => {
    const timers: number[] = [];
    const cleanups: (() => void)[] = [];

    /* Starting scroll position after a route change. */
    timers.push(
      window.setTimeout(() => {
        if (hash) {
          if (!scrollToHash(hash)) scrollToTop();
        } else {
          scrollToTop();
        }
      }, 50),
    );

    /* Study Cost Estimator on /pricing. */
    const stopBuilder = setupStudyBuilder();
    if (stopBuilder) cleanups.push(stopBuilder);

    /* Callout: hovering or focusing the CTA sets .is-active on the block. */
    document.querySelectorAll<HTMLElement>("c-callout").forEach((callout) => {
      const button = callout.querySelector<HTMLElement>(".c-button");
      if (!button) return;
      const on = () => callout.classList.add("is-active");
      const off = () => callout.classList.remove("is-active");
      button.addEventListener("mouseenter", on);
      button.addEventListener("mouseleave", off);
      button.addEventListener("focusin", on);
      button.addEventListener("focusout", off);
      cleanups.push(() => {
        button.removeEventListener("mouseenter", on);
        button.removeEventListener("mouseleave", off);
        button.removeEventListener("focusin", on);
        button.removeEventListener("focusout", off);
      });
    });

    /* Anchor navigation scroll spy. */
    const nav = document.querySelector<HTMLElement>(".c-anchors-nav");
    const navLinks: { link: HTMLAnchorElement; target: HTMLElement }[] = [];
    if (nav) {
      nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
        const target = document.getElementById((link.getAttribute("href") || "").slice(1));
        if (target) navLinks.push({ link, target });
      });
    }

    /* Reading progress ring. */
    const stroke = document.querySelector<SVGPathElement>(".c-progress-indicator_stroke");
    const article = document.querySelector<HTMLElement>(".transition-inner .c-wysiwyg");
    const CIRCUMFERENCE = 2 * Math.PI * 20;
    if (stroke) {
      stroke.style.strokeDasharray = `${CIRCUMFERENCE}`;
      stroke.style.strokeDashoffset = `${CIRCUMFERENCE}`;
    }

    const update = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;

      if (navLinks.length) {
        let active: HTMLAnchorElement | null = null;
        for (const item of navLinks) {
          if (item.target.getBoundingClientRect().top + y <= y + vh * 0.35) active = item.link;
        }
        if (!active) active = navLinks[0].link;
        for (const item of navLinks) item.link.classList.toggle("is-active", item.link === active);
      }

      if (stroke && article) {
        const rect = article.getBoundingClientRect();
        const top = rect.top + y;
        const progress = clamp01((y - top + vh * 0.5) / Math.max(rect.height, 1));
        stroke.style.strokeDashoffset = `${CIRCUMFERENCE * (1 - progress)}`;
      }
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const lenis = getLenis();
    lenis?.on("scroll", onScroll);
    const late = window.setTimeout(onScroll, 500);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      lenis?.off("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(late);
    });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      cleanups.forEach((fn) => fn());
    };
  }, [hash]);
}

export { setHash };
