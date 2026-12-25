import { useEffect, useState } from 'react';
import icons from '../data/icons.json';

export function Preloader() {
  const [hidden, setHidden] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 1000;
    return reduced || small || sessionStorage.getItem('mm_preloader_seen') === '1';
  });
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (hidden) {
      document.documentElement.classList.add('is-first-loaded');
      return;
    }
    sessionStorage.setItem('mm_preloader_seen', '1');
    const t1 = window.setTimeout(() => setLeaving(true), 850);
    const t2 = window.setTimeout(() => {
      setHidden(true);
      document.documentElement.classList.add('is-first-loaded');
    }, 1350);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [hidden]);

  if (hidden) return null;

  return (
    <div
      className="c-preloader"
      aria-hidden="true"
      style={{
        opacity: leaving ? 0 : 1,
        transition: 'opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: 'none',
      }}
    >
      <div
        className="c-preloader_svg_wrap"
        data-preloader-svg-wrap=""
        style={{ opacity: 1 }}
        dangerouslySetInnerHTML={{ __html: icons.preloader }}
      />
    </div>
  );
}
