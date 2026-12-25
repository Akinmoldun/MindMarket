import { useEffect } from 'react';
import { navigate } from '../lib/router';

interface BuilderConfig {
  maths: {
    methods: Array<{ id: string; label: string; small?: string; lo: number; hi: number; monthly?: boolean }>;
    audiences: Array<{ id: string; label: string; small?: string; mLo: number; mHi: number }>;
    speeds: Array<{ id: string; label: string; small?: string; m: number }>;
    extraMarket: { lo: number; hi: number; ongoingLo: number; ongoingHi: number };
    ongoingHighMultiplier: number;
    floors: Record<string, number>;
    rounding: number;
  };
  markets: Array<{ id: number; label: string }>;
  defaults: { method: string; markets: number; audience: string; speed: string };
  brief: { intro: string; outro: string };
  contactUrl: string;
}

function formatUsd(n: number): string {
  return '$' + n.toLocaleString('en-US');
}

function roundTo(val: number, step: number): number {
  return Math.round(val / step) * step;
}

export function useSiteComponents(routeKey: string) {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    // 1. Infinite horizontal marquee rails (c-rail)
    const rails = Array.from(document.querySelectorAll<HTMLElement>('c-rail, .c-rail'));
    rails.forEach((rail) => {
      const inner = rail.querySelector<HTMLElement>('.c-rail_inner, [data-container]');
      if (!inner || rail.dataset.railInit === '1') return;
      rail.dataset.railInit = '1';

      const speed = parseFloat(rail.getAttribute('data-velocity') || rail.getAttribute('data-speed') || '35');
      const dir = rail.getAttribute('data-direction') === 'right' ? 1 : -1;

      const children = Array.from(inner.children);
      if (children.length && !inner.querySelector('[data-rail-clone]')) {
        children.forEach((ch) => {
          const clone = ch.cloneNode(true) as HTMLElement;
          clone.setAttribute('data-rail-clone', '1');
          clone.setAttribute('aria-hidden', 'true');
          inner.appendChild(clone);
        });
      }

      let x = 0;
      let last = performance.now();
      let raf = 0;
      let paused = false;

      const onEnter = () => { paused = true; };
      const onLeave = () => { paused = false; };
      rail.addEventListener('mouseenter', onEnter);
      rail.addEventListener('mouseleave', onLeave);

      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!paused) {
          const half = inner.scrollWidth / 2;
          if (half > 0) {
            x += dir * speed * dt;
            if (x <= -half) x += half;
            if (x > 0) x -= half;
            inner.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
          }
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      cleanups.push(() => {
        cancelAnimationFrame(raf);
        rail.removeEventListener('mouseenter', onEnter);
        rail.removeEventListener('mouseleave', onLeave);
      });
    });

    // 2. Manifesto word-split scroll opacity reveal (c-manifesto, c-cls-manifesto)
    const manifestos = Array.from(document.querySelectorAll<HTMLElement>('c-manifesto, c-cls-manifesto'));
    manifestos.forEach((m) => {
      if (m.dataset.manifestoInit === '1') return;
      const target = m.querySelector<HTMLElement>('[data-text], p, h2') || m;
      if (!target || target.children.length > 0 && target.querySelector('.c-cls-manifesto_word')) return;
      m.dataset.manifestoInit = '1';

      const text = target.textContent || '';
      const words = text.split(/(\s+)/);
      target.textContent = '';
      const spans: HTMLSpanElement[] = [];
      words.forEach((w) => {
        if (/^\s+$/.test(w)) {
          target.appendChild(document.createTextNode(w));
        } else if (w) {
          const s = document.createElement('span');
          s.textContent = w;
          s.style.opacity = '0.3';
          s.style.transition = 'opacity 0.25s ease';
          spans.push(s);
          target.appendChild(s);
        }
      });

      const onScroll = () => {
        const r = m.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / Math.max(1, r.height + vh * 0.25)));
        const activeCount = Math.round(p * spans.length);
        spans.forEach((s, idx) => {
          s.style.opacity = idx < activeCount ? '1' : '0.3';
        });
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
    });

    // 3. Cards carousel (c-cards-carousel)
    const carousels = Array.from(document.querySelectorAll<HTMLElement>('c-cards-carousel'));
    carousels.forEach((c) => {
      const track = c.querySelector<HTMLElement>('.c-cards-carousel_swiper-wrapper, .swiper-wrapper');
      if (!track) return;
      track.style.display = 'flex';
      track.style.overflowX = 'auto';
      track.style.scrollSnapType = 'x mandatory';
      track.style.scrollBehavior = 'smooth';
      track.style.gap = '1.25rem';

      const prev = c.querySelector<HTMLButtonElement>('[data-swiper-action="prev"]');
      const next = c.querySelector<HTMLButtonElement>('[data-swiper-action="next"]');
      const scrollStep = () => Math.max(300, track.clientWidth * 0.75);

      const onPrev = () => track.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
      const onNext = () => track.scrollBy({ left: scrollStep(), behavior: 'smooth' });
      prev?.addEventListener('click', onPrev);
      next?.addEventListener('click', onNext);
      cleanups.push(() => {
        prev?.removeEventListener('click', onPrev);
        next?.removeEventListener('click', onNext);
      });
    });

    // 4. Anchors nav scroll spy (c-anchors-nav)
    const anchorsNav = document.querySelector<HTMLElement>('c-anchors-nav');
    if (anchorsNav) {
      const links = Array.from(anchorsNav.querySelectorAll<HTMLAnchorElement>('[data-anchors-link], a[href^="#"]'));
      const targets = links
        .map((a) => ({ a, el: document.getElementById((a.getAttribute('href') || '').slice(1)) }))
        .filter((x): x is { a: HTMLAnchorElement; el: HTMLElement } => Boolean(x.el));

      const onScroll = () => {
        const y = window.innerHeight * 0.35;
        let current = targets[0];
        for (const t of targets) {
          if (t.el.getBoundingClientRect().top <= y) current = t;
        }
        links.forEach((a) => a.classList.toggle('is-active', current?.a === a));
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
    }

    // 5. Articles filters (c-articles-filters)
    const filterRoot = document.querySelector<HTMLElement>('c-articles-filters');
    if (filterRoot) {
      const toggle = filterRoot.querySelector<HTMLButtonElement>('#filter-toggle, .c-articles-filters_toggle');
      const panel = filterRoot.querySelector<HTMLElement>('#filter-panel, .c-articles-filters_container');
      const form = filterRoot.querySelector<HTMLFormElement>('form');

      const setOpen = (open: boolean) => {
        filterRoot.classList.toggle('is-open', open);
        toggle?.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (panel) panel.style.display = open ? 'block' : '';
      };

      const onToggle = (e: Event) => {
        e.preventDefault();
        setOpen(!filterRoot.classList.contains('is-open'));
      };
      const onDocClick = (e: MouseEvent) => {
        if (!filterRoot.contains(e.target as Node)) setOpen(false);
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false);
      };
      const onSubmit = (e: Event) => {
        e.preventDefault();
        if (!form) return;
        const fd = new FormData(form);
        const types = fd.getAll('types').map(String).filter(Boolean);
        setOpen(false);
        const url = types.length ? `/articles?types=${encodeURIComponent(types.join(','))}` : '/articles';
        navigate(url);
      };

      toggle?.addEventListener('click', onToggle);
      document.addEventListener('click', onDocClick);
      window.addEventListener('keydown', onKey);
      form?.addEventListener('submit', onSubmit);

      cleanups.push(() => {
        toggle?.removeEventListener('click', onToggle);
        document.removeEventListener('click', onDocClick);
        window.removeEventListener('keydown', onKey);
        form?.removeEventListener('submit', onSubmit);
      });
    }

    // 6. Pricing Study Cost Estimator (c-study-builder)
    const builder = document.querySelector<HTMLElement>('c-study-builder');
    if (builder) {
      const rawCfg = builder.getAttribute('data-config');
      if (rawCfg) {
        try {
          const cfg = JSON.parse(rawCfg) as BuilderConfig;
          const state = { ...cfg.defaults };

          const recalc = () => {
            const method = cfg.maths.methods.find((m) => m.id === state.method) || cfg.maths.methods[0];
            const audience = cfg.maths.audiences.find((a) => a.id === state.audience) || cfg.maths.audiences[0];
            const speed = cfg.maths.speeds.find((s) => s.id === state.speed) || cfg.maths.speeds[0];
            const extra = Math.max(0, state.markets - 1);

            let rawLo: number;
            let rawHi: number;
            if (method.monthly) {
              rawLo = (method.lo + extra * cfg.maths.extraMarket.ongoingLo) * audience.mLo;
              rawHi = (method.hi * cfg.maths.ongoingHighMultiplier + extra * cfg.maths.extraMarket.ongoingHi) * audience.mHi;
            } else {
              rawLo = (method.lo + extra * cfg.maths.extraMarket.lo) * audience.mLo * speed.m;
              rawHi = (method.hi + extra * cfg.maths.extraMarket.hi) * audience.mHi * speed.m;
            }

            const floor = cfg.maths.floors[method.id] ?? 0;
            const rounding = cfg.maths.rounding || 500;
            const lo = Math.max(floor, roundTo(rawLo, rounding));
            const hi = Math.max(lo, roundTo(rawHi, rounding));
            const rangeText = `${formatUsd(lo)} to ${formatUsd(hi)}`;
            const unitText = method.monthly ? 'per month' : 'per study';

            builder.querySelectorAll<HTMLElement>('[data-builder-range], [data-builder-bar-range]').forEach((el) => {
              el.textContent = rangeText;
            });
            builder.querySelectorAll<HTMLElement>('[data-builder-unit], [data-builder-bar-unit]').forEach((el) => {
              el.textContent = unitText;
            });

            // Hide only the speed fieldset for ongoing listening
            const speedStep = builder.querySelector<HTMLElement>('[data-builder-step="speed"]');
            if (speedStep) {
              speedStep.style.display = method.monthly ? 'none' : '';
            }

            // Update selected visual state on option buttons
            builder.querySelectorAll<HTMLElement>('[data-builder-group]').forEach((group) => {
              const g = group.getAttribute('data-builder-group') as keyof typeof state;
              const val = String(state[g]);
              group.querySelectorAll<HTMLElement>('[data-value]').forEach((btn) => {
                const isSel = btn.getAttribute('data-value') === val;
                btn.classList.toggle('is-selected', isSel);
                btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
              });
            });
          };

          const onBuilderClick = (e: Event) => {
            const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-value]');
            if (!btn) return;
            const group = btn.closest<HTMLElement>('[data-builder-group]')?.getAttribute('data-builder-group');
            const val = btn.getAttribute('data-value');
            if (!group || !val) return;
            if (group === 'method') state.method = val;
            else if (group === 'audience') state.audience = val;
            else if (group === 'speed') state.speed = val;
            else if (group === 'markets') state.markets = Number(val) || 1;
            recalc();
          };

          recalc();
          builder.addEventListener('click', onBuilderClick);
          cleanups.push(() => builder.removeEventListener('click', onBuilderClick));
        } catch {
          // Leave static markup intact if config fails to parse
        }
      }
    }

    // 7. Customer-Led Strategy dialogs & decision-case step tracker
    const clsOpenBtns = Array.from(document.querySelectorAll<HTMLElement>('[data-cls-open]'));
    clsOpenBtns.forEach((btn) => {
      const id = btn.getAttribute('data-cls-open');
      const onOpen = () => {
        const dlg = document.querySelector<HTMLDialogElement>(`dialog[data-cls-dialog="${id}"], #${id}`);
        if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
      };
      btn.addEventListener('click', onOpen);
      cleanups.push(() => btn.removeEventListener('click', onOpen));
    });

    const clsCloseBtns = Array.from(document.querySelectorAll<HTMLElement>('[data-cls-close]'));
    clsCloseBtns.forEach((btn) => {
      const onClose = () => {
        btn.closest('dialog')?.close();
      };
      btn.addEventListener('click', onClose);
      cleanups.push(() => btn.removeEventListener('click', onClose));
    });

    const cases = Array.from(document.querySelectorAll<HTMLElement>('c-cls-decision-case'));
    cases.forEach((c) => {
      const steps = Array.from(c.querySelectorAll<HTMLElement>('[data-cls-step]'));
      if (!steps.length) return;
      const onScroll = () => {
        const vh = window.innerHeight || 900;
        let active = 0;
        steps.forEach((s, idx) => {
          if (s.getBoundingClientRect().top <= vh * 0.55) active = idx;
        });
        c.setAttribute('data-active-step', String(active));
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [routeKey]);
}
