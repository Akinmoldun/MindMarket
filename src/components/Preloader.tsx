import { animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PreloaderMascot } from "./Icons";

/**
 * Opening curtain: the MindMarket mascot is drawn stroke by stroke on beige,
 * then the curtain lifts and reveals the green hero.
 * On small screens or touch devices it is skipped, as on the live site.
 */
export function Preloader() {
  const [hidden, setHidden] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const skip =
      window.innerWidth < 700 || window.matchMedia("(hover: none)").matches;

    if (skip) {
      html.classList.add("is-first-loaded");
      setHidden(true);
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const wrap = root.querySelector<HTMLElement>("[data-preloader-svg-wrap]");
    const svg = root.querySelector<SVGSVGElement>("[data-preloader-svg]");
    const mainPath = root.querySelector<SVGPathElement>("[data-main-path]");
    const shadow1 = root.querySelector<SVGPathElement>("[data-shadow-path-1]");
    const shadow2 = root.querySelector<SVGPathElement>("[data-shadow-path-2]");
    const circle = root.querySelector<SVGElement>("[data-path-circle]");
    if (!wrap || !svg || !mainPath) return;

    mainPath.setAttribute("pathLength", "1");
    mainPath.style.strokeDasharray = "1";
    mainPath.style.strokeDashoffset = "1";

    const timers: number[] = [];
    const later = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    wrap.style.opacity = "1";

    animate(
      svg,
      { y: ["15%", "0%"], opacity: [0, 1] },
      { duration: 1, ease: [0.45, 0, 0.55, 1] },
    );
    animate(mainPath, { strokeDashoffset: [1, 0] }, { duration: 1, ease: [0.42, 0, 0.58, 1] });

    if (shadow1) {
      later(390, () => animate(shadow1, { opacity: [0, 1] }, { duration: 0.25, ease: "linear" }));
    }
    if (shadow2) {
      later(580, () => animate(shadow2, { opacity: [0, 0.5] }, { duration: 0.25, ease: "linear" }));
    }
    if (circle) {
      circle.style.transformBox = "fill-box";
      circle.style.transformOrigin = "center";
      later(740, () =>
        animate(circle, { scaleY: [0, 1] }, { duration: 1, ease: [0.22, 1, 0.36, 1] }),
      );
    }
    later(1280, () =>
      animate(svg, { y: "0%", opacity: 1 }, { duration: 0.01 }),
    );
    later(1300, () =>
      animate(svg, { y: "-15%" }, { duration: 1, ease: [0.45, 0, 0.55, 1] }),
    );
    later(1250, () => html.classList.add("is-first-loaded"));
    later(2500, () => setHidden(true));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      html.classList.add("is-first-loaded");
    };
  }, []);

  if (hidden) return null;

  return (
    <div ref={rootRef} className="c-preloader" aria-hidden="true">
      <div style={{ opacity: 0 }} data-preloader-svg-wrap>
        <PreloaderMascot />
      </div>
    </div>
  );
}
