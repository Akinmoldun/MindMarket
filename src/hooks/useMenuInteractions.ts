import { useEffect } from 'react';
import { loadRive } from '../lib/rive';

export function useMenuInteractions(pathname: string) {
  // Init quote button smiley Rive icon once
  useEffect(() => {
    const canvas = document.querySelector<HTMLCanvasElement>('.c-button-quote_icon_canvas');
    const button = document.querySelector<HTMLElement>('.c-button-quote');
    if (!canvas) return;

    let disposed = false;
    let riveInst: {
      cleanup?: () => void;
      resizeDrawingSurfaceToCanvas?: () => void;
      stateMachineInputs?: (name: string) => Array<{ name: string; value: unknown }> | undefined;
      viewModelInstance?: { number: (name: string) => { value: number } | null } | null;
    } | null = null;
    let rafId: number | null = null;

    const restX = -34;
    const restY = -15;
    let targetX = restX;
    let targetY = restY;

    loadRive()
      .then((mod) => {
        if (disposed) return;
        riveInst = new mod.Rive({
          src: '/assets/rive/mindmarket_cursor_crop.riv',
          canvas,
          stateMachines: 'State Machine 1',
          autoplay: true,
          autoBind: true,
          onLoad: () => {
            if (disposed || !riveInst) return;
            riveInst.resizeDrawingSurfaceToCanvas?.();
            const vm = riveInst.viewModelInstance;
            const posx = vm?.number('posx');
            const posy = vm?.number('posy');
            const smile = riveInst.stateMachineInputs?.('State Machine 1')?.find((i) => i.name === 'isSmiling');
            if (posx) posx.value = restX;
            if (posy) posy.value = restY;

            const step = () => {
              if (!posx || !posy || disposed) {
                rafId = null;
                return;
              }
              const dx = targetX - posx.value;
              const dy = targetY - posy.value;
              if (Math.abs(dx) < 0.4 && Math.abs(dy) < 0.4) {
                posx.value = targetX;
                posy.value = targetY;
                rafId = null;
                return;
              }
              posx.value += dx * 0.12;
              posy.value += dy * 0.12;
              rafId = requestAnimationFrame(step);
            };

            const kick = () => {
              if (rafId === null) rafId = requestAnimationFrame(step);
            };

            const onEnter = () => {
              if (smile && typeof smile.value === 'boolean') smile.value = true;
            };
            const onLeave = () => {
              if (smile && typeof smile.value === 'boolean') smile.value = false;
              targetX = restX;
              targetY = restY;
              kick();
            };
            const onMove = (e: MouseEvent) => {
              const r = canvas.getBoundingClientRect();
              const nx = Math.max(-1, Math.min(1, ((e.clientX - (r.left + r.width / 2)) / 240)));
              const ny = Math.max(-1, Math.min(1, ((e.clientY - (r.top + r.height / 2)) / 240)));
              targetX = restX + nx * 35;
              targetY = restY + ny * 35;
              kick();
            };

            button?.addEventListener('mouseenter', onEnter);
            button?.addEventListener('mouseleave', onLeave);
            window.addEventListener('mousemove', onMove, { passive: true });
          },
        });
      })
      .catch(() => {});

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      riveInst?.cleanup?.();
    };
  }, []);

  // Desktop dropdown open/close + mobile menu drawer + accordions
  useEffect(() => {
    const html = document.documentElement;
    const desktopRoot = document.querySelector<HTMLElement>('c-menu-desktop');
    const mobileRoot = document.querySelector<HTMLElement>('c-menu-mobile');

    const closeAll = () => {
      html.classList.remove('has-menu-open', 'has-dropdown-open');
      desktopRoot?.querySelectorAll('.is-open, .is-active').forEach((el) => {
        el.classList.remove('is-open', 'is-active');
      });
      desktopRoot?.querySelectorAll('[aria-expanded="true"]').forEach((el) => {
        el.setAttribute('aria-expanded', 'false');
      });
      mobileRoot?.classList.remove('is-open');
      mobileRoot?.querySelectorAll('[aria-expanded="true"]').forEach((el) => {
        el.setAttribute('aria-expanded', 'false');
      });
    };

    closeAll();

    const cleanups: Array<() => void> = [];

    // Desktop dropdown triggers (button or item hover)
    if (desktopRoot) {
      const items = Array.from(desktopRoot.querySelectorAll<HTMLElement>('.c-menu-desktop_item'));
      items.forEach((item) => {
        const dropdown = item.querySelector<HTMLElement>('.c-menu-desktop_dropdown, .c-menu-desktop_panel');
        if (!dropdown) return;

        const onEnter = () => {
          items.forEach((other) => {
            if (other !== item) other.classList.remove('is-open');
          });
          item.classList.add('is-open');
          html.classList.add('has-dropdown-open');
        };
        const onLeave = () => {
          item.classList.remove('is-open');
          if (!desktopRoot.querySelector('.c-menu-desktop_item.is-open')) {
            html.classList.remove('has-dropdown-open');
          }
        };

        const toggleBtn = item.querySelector<HTMLButtonElement>('button[aria-expanded]');
        const onToggleClick = (e: Event) => {
          e.preventDefault();
          const opening = !item.classList.contains('is-open');
          items.forEach((other) => other.classList.remove('is-open'));
          if (opening) {
            item.classList.add('is-open');
            toggleBtn?.setAttribute('aria-expanded', 'true');
            html.classList.add('has-dropdown-open');
          } else {
            toggleBtn?.setAttribute('aria-expanded', 'false');
            html.classList.remove('has-dropdown-open');
          }
        };

        item.addEventListener('mouseenter', onEnter);
        item.addEventListener('mouseleave', onLeave);
        toggleBtn?.addEventListener('click', onToggleClick);
        cleanups.push(() => {
          item.removeEventListener('mouseenter', onEnter);
          item.removeEventListener('mouseleave', onLeave);
          toggleBtn?.removeEventListener('click', onToggleClick);
        });
      });

      const onDocClick = (e: MouseEvent) => {
        if (!desktopRoot.contains(e.target as Node)) {
          desktopRoot.querySelectorAll('.c-menu-desktop_item.is-open').forEach((el) => el.classList.remove('is-open'));
          html.classList.remove('has-dropdown-open');
        }
      };
      document.addEventListener('click', onDocClick);
      cleanups.push(() => document.removeEventListener('click', onDocClick));
    }

    // Mobile burger & accordions
    if (mobileRoot) {
      const burger = mobileRoot.querySelector<HTMLButtonElement>('.c-menu-mobile_burger, .c-menu-mobile_toggle, button[aria-controls]');
      const onBurger = () => {
        const opening = !mobileRoot.classList.contains('is-open');
        mobileRoot.classList.toggle('is-open', opening);
        html.classList.toggle('has-menu-open', opening);
        burger?.setAttribute('aria-expanded', opening ? 'true' : 'false');
      };
      burger?.addEventListener('click', onBurger);
      if (burger) cleanups.push(() => burger.removeEventListener('click', onBurger));

      const accBtns = Array.from(mobileRoot.querySelectorAll<HTMLButtonElement>('.c-menu-mobile_accordion_toggle, details > summary'));
      accBtns.forEach((btn) => {
        if (btn.tagName === 'SUMMARY') return;
        const onAcc = () => {
          const parent = btn.closest('.c-menu-mobile_accordion, li');
          const expanded = btn.getAttribute('aria-expanded') === 'true';
          btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
          parent?.classList.toggle('is-open', !expanded);
        };
        btn.addEventListener('click', onAcc);
        cleanups.push(() => btn.removeEventListener('click', onAcc));
      });
    }

    // Escape closes menus
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll();
    };
    window.addEventListener('keydown', onEsc);
    cleanups.push(() => window.removeEventListener('keydown', onEsc));

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);
}
