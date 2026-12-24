import { useEffect } from "react";
import { getLenis } from "./useLenis";

type Cleanup = () => void;

function listen(target: EventTarget, type: string, handler: EventListener, options?: AddEventListenerOptions | boolean): Cleanup {
  target.addEventListener(type, handler, options);
  return () => target.removeEventListener(type, handler, options);
}

function smoothScroll(top: number, duration: number): void {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(top, { duration });
  else window.scrollTo({ top, behavior: "smooth" });
}

/** Hero of /customer-led-strategy: sticky height fit, anchor scroll and --hero-out. */
function setupClsHero(): Cleanup[] {
  const hero = document.querySelector<HTMLElement>("c-cls-hero");
  if (!hero) return [];
  const cleanups: Cleanup[] = [];
  const page = hero.closest<HTMLElement>(".p-cls");

  const update = () => {
    const rect = hero.getBoundingClientRect();
    page?.classList.toggle("is-hero-visible", rect.bottom > window.innerHeight * 0.15);
    const out = Math.min(Math.max(-rect.top / (rect.height * 0.7), 0), 1);
    hero.style.setProperty("--hero-out", out.toFixed(3));
  };
  cleanups.push(listen(window, "scroll", update, { passive: true }));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) page?.classList.toggle("is-hero-visible", entry.isIntersecting);
      },
      { threshold: 0.15 },
    );
    observer.observe(hero);
    cleanups.push(() => observer.disconnect());
  }

  cleanups.push(
    listen(hero, "click", (event) => {
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const target = document.querySelector<HTMLElement>(link.getAttribute("href") || "");
      if (!target) return;
      event.preventDefault();
      const spacing = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--spacing-safe-header"));
      const offset = Number.isFinite(spacing) ? spacing : 80;
      smoothScroll(target.getBoundingClientRect().top + window.scrollY - offset, 1.2);
    }),
  );

  /* Sticky fit: on desktop the hero header gets the height of the viewport plus
     the sticky block, so the sticky title stays in view for the whole hero. */
  const inner = hero.querySelector<HTMLElement>(".c-hero-illustration_inner");
  const header = hero.querySelector<HTMLElement>(".c-hero-illustration_header");
  const sticky = hero.querySelector<HTMLElement>(".c-hero-illustration_sticky");
  if (inner && header && sticky) {
    const GAP = 16;
    const breakpoint = getComputedStyle(document.documentElement).getPropertyValue("--breakpoint-md").trim() || "1000px";
    const desktop = window.matchMedia(`(min-width: ${breakpoint})`);
    const reset = () => {
      inner.style.removeProperty("min-height");
      sticky.style.removeProperty("top");
      header.style.removeProperty("height");
    };
    const fit = () => {
      if (!desktop.matches) {
        reset();
        return;
      }
      const vh = window.innerHeight;
      const height = sticky.offsetHeight;
      const pad = parseFloat(getComputedStyle(inner).paddingBottom) || 0;
      const total = height + GAP + pad;
      if (!height || total <= vh) {
        reset();
        return;
      }
      inner.style.setProperty("min-height", `${total}px`);
      sticky.style.setProperty("top", `${vh - total}px`);
      header.style.setProperty("height", `${total + vh}px`);
    };
    cleanups.push(listen(window, "resize", fit));
    cleanups.push(listen(desktop, "change", fit));
    if ("ResizeObserver" in window) {
      const resizeObserver = new ResizeObserver(fit);
      resizeObserver.observe(sticky);
      cleanups.push(() => resizeObserver.disconnect());
    }
    document.fonts?.ready.then(fit).catch(() => undefined);
    fit();
  }

  update();
  return cleanups;
}

/** Manifesto on the Customer-Led Strategy hub: words turn dark as the block scrolls in. */
function setupClsManifesto(): Cleanup[] {
  const cleanups: Cleanup[] = [];
  document.querySelectorAll<HTMLElement>("c-cls-manifesto").forEach((manifesto) => {
    const words = Array.from(manifesto.querySelectorAll<HTMLElement>(".c-cls-manifesto_word"));
    let shown = -1;
    const update = () => {
      const rect = manifesto.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const count = Math.min(Math.ceil(progress * words.length), words.length);
      if (count === shown) return;
      shown = count;
      words.forEach((word, index) => word.classList.toggle("is-on", index < count));
    };
    cleanups.push(listen(window, "scroll", update, { passive: true }));
    cleanups.push(listen(window, "resize", update, { passive: true }));
    update();
  });
  return cleanups;
}

/** Decision case: active step, clip and marker follow the section on screen. */
function setupClsDecisionCase(): Cleanup[] {
  const cleanups: Cleanup[] = [];
  document.querySelectorAll<HTMLElement>("c-cls-decision-case").forEach((block) => {
    const steps = Array.from(block.querySelectorAll<HTMLElement>("[data-cls-step]"));
    const clips = Array.from(block.querySelectorAll<HTMLElement>("[data-cls-clip]"));
    const marks = Array.from(block.querySelectorAll<HTMLElement>("[data-cls-mark]"));
    const ratios = steps.map(() => 0);

    const setActive = (active: number) => {
      block.dataset.activeStep = String(active);
      clips.forEach((el, index) => el.classList.toggle("is-active", index === active));
      steps.forEach((el, index) => el.classList.toggle("is-active", index === active));
      marks.forEach((el, index) => {
        el.classList.toggle("is-active", index === active);
        el.setAttribute("aria-current", index === active ? "step" : "false");
      });
    };

    marks.forEach((mark) =>
      cleanups.push(
        listen(mark, "click", (event) => {
          const index = Number(mark.dataset.clsMark);
          const step = steps[index];
          if (!step) return;
          event.preventDefault();
          const margin = parseFloat(getComputedStyle(step).scrollMarginTop) || 0;
          smoothScroll(step.getBoundingClientRect().top + window.scrollY - margin, 1);
          setActive(index);
        }),
      ),
    );

    setActive(0);
    if ("IntersectionObserver" in window && steps.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const index = Number((entry.target as HTMLElement).dataset.clsStep);
            ratios[index] = entry.isIntersecting ? entry.intersectionRatio : 0;
          }
          let best = -1;
          let max = 0;
          ratios.forEach((ratio, index) => {
            if (ratio > max) {
              max = ratio;
              best = index;
            }
          });
          if (best >= 0) setActive(best);
        },
        { rootMargin: "-20% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
      );
      steps.forEach((step) => observer.observe(step));
      cleanups.push(() => observer.disconnect());
    }
  });
  return cleanups;
}

/** Hub cards + dialogs: a card opens its dialog with the detail page content. */
function setupClsDecisions(): Cleanup[] {
  const cleanups: Cleanup[] = [];
  const HUB = "/customer-led-strategy";
  const saveHubScroll = () => {
    try {
      sessionStorage.setItem("cls-hub-scroll", String(Math.round(window.scrollY)));
    } catch {
      /* Storage can be off; the hub still works. */
    }
  };

  document.querySelectorAll<HTMLElement>("c-cls-decisions").forEach((root) => {
    let openDialog: HTMLDialogElement | null = null;
    let opener: HTMLElement | null = null;

    const failBody = (body: HTMLElement) => {
      body.innerHTML = '<p class="body-sm opacity-70">The full page has the rest.</p>';
      delete body.dataset.loaded;
      body.removeAttribute("aria-busy");
    };

    const loadBody = (dialog: HTMLDialogElement, slug: string) => {
      const body = dialog.querySelector<HTMLElement>("[data-cls-body]");
      if (!body || body.dataset.loaded) return;
      body.dataset.loaded = "pending";
      body.setAttribute("aria-busy", "true");
      body.innerHTML =
        '<div class="c-cls-dialog_skeleton" aria-hidden="true"><span></span><span></span><span></span></div>';
      /* The dialog bodies are only needed when a visitor opens a card. */
      import("../data/clsDialogs")
        .then(({ CLS_DIALOGS }) => {
          const parts = CLS_DIALOGS[slug];
          if (!parts?.length) {
            failBody(body);
            return;
          }
          const fragment = document.createDocumentFragment();
          for (const part of parts) {
            const heading = document.createElement("h4");
            heading.textContent = part.heading;
            const holder = document.createElement("div");
            holder.innerHTML = part.html;
            fragment.append(heading, ...Array.from(holder.childNodes));
          }
          body.replaceChildren(fragment);
          body.classList.add("c-wysiwyg");
          body.dataset.loaded = "true";
          body.removeAttribute("aria-busy");
        })
        .catch(() => {
          if (body.isConnected) failBody(body);
        });
    };

    const close = () => {
      const dialog = openDialog ?? root.querySelector<HTMLDialogElement>("dialog[data-cls-dialog][open]");
      if (dialog?.open) dialog.close();
      openDialog = null;
      getLenis()?.start();
    };

    const open = (slug: string) => {
      const dialog = root.querySelector<HTMLDialogElement>(`dialog[data-cls-dialog="${slug}"]`);
      if (!dialog || typeof dialog.showModal !== "function") {
        location.assign(`${HUB}/${slug}`);
        return;
      }
      if (openDialog && openDialog !== dialog) openDialog.close();
      getLenis()?.stop();
      openDialog = dialog;
      const scroller = dialog.querySelector<HTMLElement>("[data-cls-scroll]") ?? dialog;
      scroller.scrollTop = 0;
      dialog.showModal();
      loadBody(dialog, slug);
    };

    root.querySelectorAll<HTMLDialogElement>("dialog[data-cls-dialog]").forEach((dialog) => {
      cleanups.push(
        listen(dialog, "close", () => {
          if (openDialog === dialog) {
            openDialog = null;
            getLenis()?.start();
            opener?.focus({ preventScroll: true });
            opener = null;
          }
        }),
      );
      cleanups.push(
        listen(dialog, "click", (event) => {
          const panel = dialog.querySelector(".c-cls-dialog_panel");
          if (panel && !panel.contains(event.target as Node)) close();
        }),
      );
    });

    cleanups.push(
      listen(root, "click", (event) => {
        const target = event.target as Element | null;
        if (!target) return;
        const openLink = target.closest<HTMLElement>("[data-cls-open]");
        if (openLink && root.contains(openLink)) {
          const mouse = event as MouseEvent;
          const plain = !(mouse.metaKey || mouse.ctrlKey || mouse.shiftKey || mouse.altKey || mouse.button !== 0);
          if (plain) {
            event.preventDefault();
            opener = openLink;
            open(openLink.dataset.clsOpen || "");
          } else {
            saveHubScroll();
          }
          return;
        }
        if (target.closest("[data-cls-close]")) {
          event.preventDefault();
          close();
          return;
        }
        if (target.closest("[data-cls-read]")) saveHubScroll();
      }),
    );
  });
  return cleanups;
}

/** Manifesto (about-us, network): words turn from dim to full as the block scrolls in. */
function setupManifestos(): Cleanup[] {
  const cleanups: Cleanup[] = [];
  document.querySelectorAll<HTMLElement>("c-manifesto").forEach((manifesto) => {
    const text = (manifesto.textContent ?? "").replace(/\s+/g, " ").trim();
    if (!text) return;
    manifesto.setAttribute("aria-label", text);

    /* Wrap every word in its own span, leaving single spaces between them. */
    const words: HTMLSpanElement[] = [];
    const walker = document.createTreeWalker(manifesto, NodeFilter.SHOW_TEXT);
    const textNodes: Text[] = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) textNodes.push(node as Text);
    for (const node of textNodes) {
      const fragment = document.createDocumentFragment();
      for (const part of (node.data ?? "").split(/(\s+)/)) {
        if (!part) continue;
        if (!part.trim()) {
          fragment.appendChild(document.createTextNode(" "));
          continue;
        }
        const span = document.createElement("span");
        span.textContent = part;
        span.setAttribute("aria-hidden", "true");
        span.style.display = "inline-block";
        span.style.position = "relative";
        span.style.opacity = "0.3";
        span.style.transition = "opacity 0.2s";
        words.push(span);
        fragment.appendChild(span);
      }
      node.replaceWith(fragment);
    }
    if (!words.length) return;

    let progress = 0;
    const update = () => {
      const rect = manifesto.getBoundingClientRect();
      const vh = window.innerHeight;
      const [startRatio, endRatio] = (manifesto.dataset.scrollOffset?.split(",") || ["0%", "0%"]).map(
        (value) => parseFloat(value) / 100 || 0,
      );
      const start = vh * startRatio;
      const end = vh * (1 - endRatio);
      const next = Math.min(1, Math.max(0, 1 - (rect.top - start) / (manifesto.offsetHeight + vh - end)));
      if (Math.abs(next - progress) <= 0.002) return;
      progress = next;
      const shown = Math.min(Math.ceil(next * words.length), words.length);
      words.forEach((word, index) => {
        word.style.opacity = index < shown ? "1" : "0.3";
      });
    };
    cleanups.push(listen(window, "scroll", update, { passive: true }));
    cleanups.push(listen(window, "resize", update, { passive: true }));
    update();
  });
  return cleanups;
}

/** Brand rails: clones the pattern to fill the width and slides it slowly. */
function setupRails(): Cleanup[] {
  const cleanups: Cleanup[] = [];
  document.querySelectorAll<HTMLElement>("c-rail").forEach((rail) => {
    const container = rail.querySelector<HTMLElement>("[data-container]");
    const pattern = rail.querySelector<HTMLElement>("[data-pattern]");
    if (!container || !pattern) return;
    const idle = Number(rail.dataset.velocity) || 0.35;
    const direction = Number(rail.dataset.direction) || 1;
    let translate = 0;
    let repeats: number | null = null;
    let playing = false;
    let frame = 0;

    const repeatPattern = () => {
      const width = pattern.offsetWidth;
      if (!width) return;
      const count = Math.ceil(window.innerWidth / width) + 1;
      if (count === repeats) return;
      repeats = count;
      container.querySelectorAll("[data-clone]").forEach((node) => node.remove());
      for (let i = 0; i < count - 1; i += 1) {
        const clone = pattern.cloneNode(true) as HTMLElement;
        clone.setAttribute("data-clone", "");
        clone.setAttribute("aria-hidden", "true");
        container.appendChild(clone);
      }
      translate = direction === 1 ? -width : 0;
    };

    const update = () => {
      const width = pattern.offsetWidth;
      if (!width) return;
      const lenis = getLenis();
      const boost = Math.abs(lenis?.velocity ?? 0) * 0.5;
      const scrollDirection = (lenis?.direction ?? 0) === 0 ? 1 : (lenis?.direction ?? 1);
      const speed = idle + boost * idle * 0.6;
      translate += speed * direction * scrollDirection;
      if (translate <= -width) translate += width;
      else if (translate >= 0) translate -= width;
      container.style.transform = `translate3d(${translate}px, 0, 0)`;
    };

    const tick = () => {
      if (!playing) return;
      update();
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (playing) return;
      playing = true;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      playing = false;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) start();
          else stop();
        }
      });
      observer.observe(rail);
      cleanups.push(() => {
        observer.disconnect();
        stop();
      });
    } else {
      repeatPattern();
      start();
      cleanups.push(stop);
    }

    cleanups.push(listen(window, "resize", repeatPattern));
    repeatPattern();
  });
  return cleanups;
}

/** Card carousels: the live site uses Swiper; this keeps the same layout and controls. */
function setupCarousels(): Cleanup[] {
  const cleanups: Cleanup[] = [];
  document.querySelectorAll<HTMLElement>("c-cards-carousel").forEach((carousel) => {
    const viewport = carousel.querySelector<HTMLElement>(".swiper");
    const wrapper = carousel.querySelector<HTMLElement>(".swiper-wrapper");
    if (!viewport || !wrapper) return;
    const slides = Array.from(wrapper.querySelectorAll<HTMLElement>(".swiper-slide"));
    const GAP = 16;
    let positions: number[] = [0];
    let current = 0;

    const perView = () => {
      const width = window.innerWidth;
      if (width >= 1200) return 3;
      if (width >= 1000) return 2;
      if (width >= 700) return 1.5;
      return 1.05;
    };

    const apply = (instant = false) => {
      wrapper.style.transitionDuration = instant ? "0ms" : "600ms";
      wrapper.style.transform = `translate3d(${-current}px, 0, 0)`;
    };

    const layout = () => {
      const per = perView();
      const vw = viewport.clientWidth;
      const slideWidth = (vw - GAP * (per - 1)) / per;
      slides.forEach((slide) => {
        slide.style.width = `${slideWidth}px`;
        slide.style.marginRight = `${GAP}px`;
      });
      const maxShift = Math.max(0, slides.length * (slideWidth + GAP) - GAP - vw);
      positions = slides.map((_, index) => Math.min(index * (slideWidth + GAP), maxShift));
      current = Math.min(current, maxShift);
      apply(true);
    };

    const step = (direction: 1 | -1) => {
      if (direction === 1) {
        const next = positions.find((position) => position > current + 0.5);
        if (next !== undefined) {
          current = next;
          apply();
        }
      } else {
        const previous = positions.filter((position) => position < current - 0.5).pop();
        if (previous !== undefined) {
          current = previous;
          apply();
        }
      }
    };

    const prev = carousel.querySelector<HTMLElement>('[data-swiper-action="prev"]');
    const next = carousel.querySelector<HTMLElement>('[data-swiper-action="next"]');
    if (prev) cleanups.push(listen(prev, "click", () => step(-1)));
    if (next) cleanups.push(listen(next, "click", () => step(1)));

    /* Drag: follow the pointer, then settle on the nearest slide. */
    let pointerId: number | null = null;
    let startX = 0;
    let startAt = 0;
    let dragging = false;
    cleanups.push(
      listen(viewport, "pointerdown", (event) => {
        const pointer = event as PointerEvent;
        if (pointer.pointerType === "mouse" && pointer.button !== 0) return;
        pointerId = pointer.pointerId;
        startX = pointer.clientX;
        startAt = current;
        dragging = false;
      }),
    );
    cleanups.push(
      listen(window, "pointermove", (event) => {
        const pointer = event as PointerEvent;
        if (pointerId === null || pointer.pointerId !== pointerId) return;
        const dx = pointer.clientX - startX;
        if (!dragging && Math.abs(dx) < 8) return;
        dragging = true;
        const max = positions[positions.length - 1] ?? 0;
        current = Math.min(Math.max(startAt - dx, 0), max);
        apply(true);
      }),
    );
    const endDrag = () => {
      if (pointerId === null) return;
      pointerId = null;
      if (!dragging) return;
      dragging = false;
      let nearest = 0;
      positions.forEach((position, index) => {
        if (Math.abs(position - current) < Math.abs(positions[nearest] - current)) nearest = index;
      });
      current = positions[nearest];
      apply();
    };
    cleanups.push(listen(window, "pointerup", endDrag));
    cleanups.push(listen(window, "pointercancel", endDrag));

    cleanups.push(listen(window, "resize", layout));
    layout();
  });
  return cleanups;
}

/**
 * Behaviours for the custom elements in the inner pages: Customer-Led Strategy
 * hero, manifesto, decision case and dialogs, brand rails and card carousels.
 */
export function useSiteComponents(): void {
  useEffect(() => {
    const cleanups = [
      ...setupClsHero(),
      ...setupClsManifesto(),
      ...setupClsDecisionCase(),
      ...setupClsDecisions(),
      ...setupManifestos(),
      ...setupRails(),
      ...setupCarousels(),
    ];
    return () => cleanups.forEach((fn) => fn());
  }, []);
}
