import { useEffect } from 'react';

export function useScrollEffects(routeKey?: string) {
  useEffect(() => {
    const inviewEls = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll], [data-inview], [data-once-inview]'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const repeat = el.hasAttribute('data-scroll-repeat');
          if (entry.isIntersecting) {
            el.classList.add('is-inview');
          } else if (repeat) {
            el.classList.remove('is-inview');
          }
        }
      },
      { rootMargin: '0px 0px -15% 0px', threshold: 0.01 }
    );
    inviewEls.forEach((el) => io.observe(el));

    // Also mark above-the-fold elements immediately
    const vh = window.innerHeight || 900;
    inviewEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.95 && r.bottom > 0) {
        el.classList.add('is-inview');
      }
    });

    const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax], [data-scroll-speed]'));
    const progressEls = Array.from(document.querySelectorAll<HTMLElement>('[data-css-progress]'));
    const pathEls = Array.from(document.querySelectorAll<SVGGeometryElement>('.c-homepage-timeline svg path[data-path], .c-homepage-timeline_path path'));

    // Prepare timeline SVG stroke dash lengths
    const pathLengths = pathEls.map((p) => {
      try {
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len}`;
        return len;
      } catch {
        return 0;
      }
    });

    let rafPending = false;
    const isDesktop = () => window.innerWidth >= 1000;

    const update = () => {
      rafPending = false;
      const winH = window.innerHeight || 900;

      // Update CSS --progress vars
      for (const el of progressEls) {
        const r = el.getBoundingClientRect();
        const mode = el.getAttribute('data-css-progress');
        let p = 0;
        if (mode === 'enter') {
          p = 1 - r.top / winH;
        } else {
          const total = winH + r.height;
          p = total > 0 ? (winH - r.top) / total : 0;
        }
        p = Math.max(0, Math.min(1, p));
        el.style.setProperty('--progress', p.toFixed(4));
      }

      // Parallax transforms (desktop only to match original max-md:transform-none!)
      if (isDesktop()) {
        for (const el of parallaxEls) {
          const factor = parseFloat(el.getAttribute('data-parallax') || el.getAttribute('data-scroll-speed') || '0');
          if (!factor) continue;
          const r = el.getBoundingClientRect();
          const centerDelta = r.top + r.height / 2 - winH / 2;
          const offset = Math.max(-140, Math.min(140, centerDelta * factor));
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      } else {
        for (const el of parallaxEls) {
          if (el.style.transform) el.style.transform = '';
        }
      }

      // Timeline path draw
      if (pathEls.length) {
        const timeline = document.querySelector<HTMLElement>('.c-homepage-timeline');
        if (timeline) {
          const r = timeline.getBoundingClientRect();
          const progress = Math.max(0, Math.min(1, (winH * 0.7 - r.top) / Math.max(1, r.height * 0.9)));
          pathEls.forEach((p, idx) => {
            const len = pathLengths[idx];
            if (!len) return;
            p.style.strokeDashoffset = `${len * (1 - progress)}`;
          });
        }
      }

      // Scrolled header state
      if (window.scrollY > 80) {
        document.documentElement.classList.add('has-scrolled');
      } else {
        document.documentElement.classList.remove('has-scrolled');
      }
    };

    const schedule = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [routeKey]);
}
