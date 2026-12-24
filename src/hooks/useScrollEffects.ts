import { useEffect } from "react";
import { getLenis } from "./useLenis";

type ProgressMode = "self" | "enter" | "stack";

interface ProgressEntry {
  el: HTMLElement;
  mode: ProgressMode;
}

interface ParallaxEntry {
  el: HTMLElement;
  speed: number;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/**
 * The small scroll engine behind the page animations.
 *
 * It reads a few data attributes that are set by the components:
 *  - data-css-progress="self"  : 0 at the top of the page -> 1 after one element height
 *  - data-css-progress="enter" : 0 when the element enters -> 1 when it leaves
 *  - data-css-progress="stack" : 0 at the bottom edge -> 1 when its top reaches 40% of the viewport
 *  - data-path-progress        : scroll progress of the long timeline path
 *  - data-parallax="0.05"      : small vertical parallax factor
 *  - data-inview               : adds .is-inview while the element is in view
 *  - data-active-inview        : adds .is-active while the element is in view
 *  - data-once-inview          : like data-inview, but the class stays
 */
export function useScrollEffects(): void {
  useEffect(() => {
    const progressEls: ProgressEntry[] = Array.from(
      document.querySelectorAll<HTMLElement>("[data-css-progress]"),
    ).map((el) => ({ el, mode: (el.dataset.cssProgress as ProgressMode) || "enter" }));

    const pathEl = document.querySelector<HTMLElement>("[data-path-progress]");

    const parallaxEls: ParallaxEntry[] = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]"),
    ).map((el) => ({ el, speed: parseFloat(el.dataset.parallax || "0") }));

    /* Elements that get a state class when they enter the viewport. */
    const inViewTargets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-inview], [data-once-inview], [data-active-inview]"),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (el.hasAttribute("data-once-inview")) {
            if (entry.isIntersecting) el.classList.add("is-inview");
            continue;
          }
          if (el.hasAttribute("data-active-inview")) {
            el.classList.toggle("is-active", entry.isIntersecting);
            continue;
          }
          el.classList.toggle("is-inview", entry.isIntersecting);
        }
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0 },
    );
    inViewTargets.forEach((el) => observer.observe(el));

    let lastPath = -1;

    const update = () => {
      const vh = window.innerHeight;

      for (const { el, mode } of progressEls) {
        const rect = el.getBoundingClientRect();
        let progress = 0;
        if (mode === "self") {
          progress = clamp01(-rect.top / Math.max(rect.height, 1));
        } else if (mode === "stack") {
          progress = clamp01((vh - rect.top) / (vh * 0.6));
        } else {
          /*
           * Elements below the fold keep their natural style until they start
           * to enter (the live site only writes --progress from that moment).
           */
          if (el.hasAttribute("data-hold-progress") && rect.top > vh) {
            if (el.style.getPropertyValue("--progress")) el.style.removeProperty("--progress");
            continue;
          }
          progress = clamp01((vh - rect.top) / Math.max(vh + rect.height, 1));
        }
        el.style.setProperty("--progress", progress.toFixed(4));
      }

      if (pathEl) {
        const rect = pathEl.getBoundingClientRect();
        const lead = vh * 0.73;
        const progress = clamp01((lead - rect.top) / Math.max(rect.height - vh * 0.27, 1));
        const rounded = Math.round(progress * 1000) / 1000;
        if (rounded !== lastPath) {
          lastPath = rounded;
          window.dispatchEvent(
            new CustomEvent("pathProgress", { detail: { progress: rounded } }),
          );
        }
      }

      for (const { el, speed } of parallaxEls) {
        /*
         * offsetTop ignores transforms, so the position stays stable
         * even though we write a new transform on every frame.
         */
        const parent = el.offsetParent as HTMLElement | null;
        const parentTop = parent ? parent.getBoundingClientRect().top : 0;
        const center = parentTop + el.offsetTop + el.offsetHeight / 2;
        const translate = -(center - vh / 2) * speed;
        el.style.transform = `translate3d(0, ${translate.toFixed(2)}px, 0)`;
      }
    };

    let frame = 0;
    const requestUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    const lenis = getLenis();
    lenis?.on("scroll", requestUpdate);

    /* Fonts and images change layout after mount. */
    const resizeObserver = new ResizeObserver(requestUpdate);
    resizeObserver.observe(document.body);
    const lateTimer = window.setTimeout(requestUpdate, 600);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      lenis?.off("scroll", requestUpdate);
      resizeObserver.disconnect();
      observer.disconnect();
      window.clearTimeout(lateTimer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}
