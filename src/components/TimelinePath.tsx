import { useEffect, useRef } from "react";

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** Draws one path to `fraction` (0 = not drawn, 1 = fully drawn). */
function setDraw(el: SVGPathElement | null, fraction: number): void {
  if (!el) return;
  const draw = clamp01(fraction);
  el.style.strokeDashoffset = String(1 - draw);
}

/**
 * The long green line that winds down the timeline section.
 * Two SVGs are stacked: one for desktop (wide) and one for mobile (narrow).
 * The line is drawn as the page scrolls (`pathProgress` events).
 */
export function TimelinePath() {
  const desktopMain = useRef<SVGPathElement>(null);
  const desktopSecondary = useRef<SVGPathElement>(null);
  const desktopShadow = useRef<SVGPathElement>(null);
  const mobileMain = useRef<SVGPathElement>(null);
  const mobileOverlap = useRef<SVGPathElement>(null);
  const mobileShadow = useRef<SVGPathElement>(null);

  useEffect(() => {
    const paths: Array<SVGPathElement | null> = [
      desktopMain.current,
      desktopSecondary.current,
      desktopShadow.current,
      mobileMain.current,
      mobileOverlap.current,
      mobileShadow.current,
    ];
    for (const path of paths) {
      if (!path) continue;
      path.setAttribute("pathLength", "1");
      path.style.strokeDasharray = "1";
    }
    if (mobileShadow.current) mobileShadow.current.style.opacity = "0";
    if (desktopShadow.current) desktopShadow.current.style.opacity = "0";

    const onProgress = (event: Event) => {
      const progress = (event as CustomEvent<{ progress: number }>).detail.progress;

      /* Desktop: main line 0 -> 47% of the scroll, second line 47% -> 100%. */
      const mainFraction = progress / 0.474;
      setDraw(
        desktopMain.current,
        0.05 + 0.95 * Math.pow(clamp01(mainFraction), 1.35),
      );
      setDraw(desktopSecondary.current, (progress - 0.474) / 0.526);
      if (desktopShadow.current) {
        desktopShadow.current.style.opacity = String(clamp01((progress - 0.5) / 0.079));
      }

      /* Mobile: main line 0 -> 50%, then the overlapping end part 50% -> 100%. */
      setDraw(mobileMain.current, Math.pow(clamp01(progress / 0.5), 1.6));
      setDraw(mobileOverlap.current, (progress - 0.5) / 0.5);
      if (mobileShadow.current) {
        mobileShadow.current.style.opacity = String(0.5 * clamp01((progress - 0.525) / 0.075));
      }
    };

    window.addEventListener("pathProgress", onProgress);
    return () => window.removeEventListener("pathProgress", onProgress);
  }, []);

  return (
    <div
      className="c-homepage-timeline_path md:aspect-[1944.2/6151.5]"
      data-path-progress
    >
      {/* Desktop path */}
      <svg
        aria-hidden="true"
        focusable="false"
        xmlns="http://www.w3.org/2000/svg"
        xmlSpace="preserve"
        viewBox="0 0 1944.2 6151.5"
        className="absolute inset-0 h-full w-full max-md:hidden"
        preserveAspectRatio="none"
      >
        <path
          ref={desktopMain}
          fill="none"
          stroke="#8ED462"
          strokeLinecap="round"
          strokeWidth="500"
          d="M1085 250c-868 126.5-961 907-29.5 1453S1397 3353 733 3318s-606-718-53.6-808"
        />
        <linearGradient
          id="path-gradient"
          x1="1020.4"
          x2="1550.5"
          y1="2766.3"
          y2="3624.5"
          gradientTransform="matrix(1 0 0 -1 -242 5807.4)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#8ED462" />
          <stop offset=".3" stopColor="#378e43" />
          <stop offset=".7" stopColor="#439745" />
          <stop offset="1" stopColor="#8ED462" />
        </linearGradient>
        <path
          ref={desktopShadow}
          fill="none"
          stroke="url(#path-gradient)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="500"
          d="M1055.5 1703C1987 2249 1397 3353 733 3318"
          opacity="1"
        />
        <path
          ref={desktopSecondary}
          fill="none"
          stroke="#8ED462"
          strokeLinecap="round"
          strokeWidth="500"
          d="M679.3 2510c552.3-90 1689.3 743.4 475.6 1689-985 767.5-234 1313-234 1702.5"
        />
      </svg>

      {/* Mobile path */}
      <svg
        aria-hidden="true"
        focusable="false"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        x="0px"
        y="0px"
        viewBox="0 0 847.9 4471"
        xmlSpace="preserve"
        preserveAspectRatio="none"
        className="mr-[-64%] ml-[-50%] max-md:block max-md:aspect-[847/4471] sm:mr-[-54%] sm:ml-[-45%] md:hidden"
      >
        <path
          ref={mobileMain}
          fill="none"
          stroke="#8ED462"
          strokeWidth="250"
          strokeLinecap="round"
          d="M508,131.1c-474,11.9-357.9,671.3-49,1079.1,308.8,407.8,263,1206.2-79.6,1206.2s-335.9-596.5-5.8-603.4"
        />
        <linearGradient
          id="mobile-path-gradient"
          gradientUnits="userSpaceOnUse"
          x1="208.1258"
          y1="2481.6191"
          x2="627.7878"
          y2="2783.1492"
          gradientTransform="matrix(1 0 0 -1 0 4470.0039)"
        >
          <stop offset="0" stopColor="#8ED462" />
          <stop offset="0.3317" stopColor="#368D32" />
          <stop offset="0.7356" stopColor="#439739" />
          <stop offset="1" stopColor="#8ED462" />
        </linearGradient>
        <path
          ref={mobileShadow}
          fill="none"
          stroke="url(#mobile-path-gradient)"
          strokeWidth="250"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M459,1210.2c308.8,407.8,265.5,1206.2-81.5,1206.2"
        />
        <path
          ref={mobileOverlap}
          fill="none"
          stroke="#8ED462"
          strokeWidth="250"
          strokeLinecap="round"
          d="M373.6,1813c1.9,0,3.9-0.1,5.8-0.1c335.8,0,514.9,555.2,112.5,1261.5c-326.6,573.2-77.6,980.7-77.6,1271.6"
        />
      </svg>
    </div>
  );
}
