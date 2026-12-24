import { STUDY_BUILDER_CONFIG as cfg } from "../data/studyBuilder";

interface BuilderState {
  method: string;
  markets: number;
  audience: string;
  speed: string;
}

const money = (value: number) => `$${value.toLocaleString("en-US")}`;
const roundTo = (value: number, step: number) => Math.round(value / step) * step;

/**
 * Wires the Study Cost Estimator on /pricing: option buttons, summary rows,
 * range outputs, the hint line, the mobile sticky bar and the prefilled contact URL.
 * The markup comes from the live page; this only adds the behaviour, matching
 * the live StudyBuilder script.
 */
export function setupStudyBuilder(): (() => void) | undefined {
  const root = document.querySelector<HTMLElement>("c-study-builder");
  if (!root) return undefined;

  const state: BuilderState = { ...cfg.defaults };
  const { maths, markets } = cfg;
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-builder-group] button[data-value]"));
  const speedStep = root.querySelector<HTMLElement>('[data-builder-step="speed"]');
  const hints = Array.from(root.querySelectorAll<HTMLElement>("[data-builder-hint]"));
  const ctas = Array.from(root.querySelectorAll<HTMLAnchorElement>("[data-builder-cta], [data-builder-bar-cta]"));
  const bar = root.querySelector<HTMLElement>("[data-builder-bar]");
  const card = root.querySelector<HTMLElement>("[data-builder-card]");
  const questions = root.querySelector<HTMLElement>("[data-builder-questions]");
  const ranges = Array.from(root.querySelectorAll<HTMLElement>("[data-builder-range]"));
  const units = Array.from(root.querySelectorAll<HTMLElement>("[data-builder-unit]"));
  const barRanges = Array.from(root.querySelectorAll<HTMLElement>("[data-builder-bar-range]"));
  const barUnits = Array.from(root.querySelectorAll<HTMLElement>("[data-builder-bar-unit]"));

  /* Ongoing listening is monthly: it always uses the Standard timeline. */
  const effective = (): BuilderState => (state.method === "ongoing" ? { ...state, speed: "std" } : { ...state });

  const compute = () => {
    const selection = effective();
    const method = maths.methods.find((item) => item.id === selection.method) ?? maths.methods[0];
    const audience = maths.audiences.find((item) => item.id === selection.audience) ?? maths.audiences[0];
    const speed = maths.speeds.find((item) => item.id === selection.speed) ?? maths.speeds[0];
    const extra = Math.max(0, selection.markets - 1);
    const monthly = Boolean(method.monthly);
    let lo: number;
    let hi: number;
    if (monthly) {
      lo = (method.lo + extra * maths.extraMarket.ongoingLo) * audience.mLo * speed.m;
      hi = (method.hi + extra * maths.extraMarket.ongoingHi) * audience.mHi * speed.m * maths.ongoingHighMultiplier;
    } else {
      lo = (method.lo + extra * maths.extraMarket.lo) * audience.mLo * speed.m;
      hi = (method.hi + extra * maths.extraMarket.hi) * audience.mHi * speed.m;
    }
    const floor = maths.floors[method.id] ?? 0;
    lo = Math.max(lo, floor);
    hi = Math.max(hi, lo);
    return { method, audience, speed, lo, hi, monthly };
  };

  const hintKey = (selection: BuilderState): string => {
    if (selection.method === "full" && selection.markets >= 4) return "fullMultiMarket";
    if (selection.markets > 1) return "multiMarket";
    if (selection.audience === "niche") return "niche";
    if (selection.method === "ongoing") return "ongoing";
    if (selection.speed === "fast") return "fast";
    if (selection.method === "recruit") return "recruit";
    if (selection.method === "mystery") return "mystery";
    return "default";
  };

  const render = () => {
    for (const button of buttons) {
      const group = button.closest<HTMLElement>("[data-builder-group]")?.getAttribute("data-builder-group") || "";
      const value = button.getAttribute("data-value") || "";
      const current = String(state[group as keyof BuilderState] ?? "");
      button.setAttribute("aria-pressed", value === current ? "true" : "false");
    }
    const { method, audience, speed, lo, hi, monthly } = compute();
    if (speedStep) speedStep.hidden = state.method === "ongoing";

    const shownLo = roundTo(lo, maths.rounding);
    const shownHi = roundTo(hi, maths.rounding);
    const rangeText = Math.abs(hi - lo) < 1 ? money(shownLo) : `${money(shownLo)} to ${money(shownHi)}`;
    const unitText = monthly ? " /month" : "";

    ranges.forEach((el) => (el.textContent = rangeText));
    units.forEach((el) => (el.textContent = unitText));
    barRanges.forEach((el) => (el.textContent = rangeText));
    barUnits.forEach((el) => (el.textContent = unitText));

    const marketLabel = markets.find((item) => item.id === state.markets)?.label ?? String(state.markets);
    const marketsText = `${marketLabel} ${state.markets > 1 ? "markets" : "market"}`;
    const summary: Record<string, string> = {
      method: method.label,
      markets: marketsText,
      audience: audience.label,
      speed: speed.label,
    };
    root.querySelectorAll<HTMLElement>("[data-builder-summary]").forEach((el) => {
      const key = el.getAttribute("data-builder-summary") || "";
      if (key in summary) el.textContent = summary[key];
    });

    const hint = hintKey(effective());
    hints.forEach((el) => {
      el.hidden = el.getAttribute("data-builder-hint") !== hint;
    });

    const brief = [
      cfg.brief.intro,
      "",
      `- Study type: ${method.label}`,
      `- Markets: ${marketsText}`,
      `- Audience: ${audience.label}`,
      `- Timeline: ${speed.label}`,
      `- Indicative range shown: ${rangeText}${monthly ? " per month" : ""}`,
      "",
      cfg.brief.outro,
      "",
    ];
    const href = `${cfg.contactUrl}?brief=${encodeURIComponent(brief.join("\n"))}`;
    ctas.forEach((anchor) => anchor.setAttribute("href", href));
  };

  const onClick = (event: Event) => {
    const button = (event.target as Element | null)?.closest?.("button[data-value]") as HTMLButtonElement | null;
    if (!button || !root.contains(button)) return;
    const group = button.closest<HTMLElement>("[data-builder-group]")?.getAttribute("data-builder-group");
    const value = button.getAttribute("data-value");
    if (!group || value === null) return;
    if (group === "markets") {
      state.markets = Number(value);
    } else if (group === "method" || group === "audience" || group === "speed") {
      state[group] = value;
    }
    render();
  };
  root.addEventListener("click", onClick);

  /* The sticky bar is phone-only: show it while the questions are on screen
     and the green range card is not fully visible. */
  const phone = typeof window.matchMedia === "function" ? window.matchMedia("(max-width: 767.98px)") : undefined;
  let observer: IntersectionObserver | undefined;
  let questionsOnScreen = false;
  let rangeOnScreen = false;

  const updateBar = () => {
    if (!bar || !card) return;
    const covered = rangeOnScreen && getComputedStyle(card).opacity === "1";
    bar.classList.toggle("is-visible", Boolean(phone?.matches && questionsOnScreen && !covered));
  };
  const resetBar = () => {
    observer?.disconnect();
    observer = undefined;
    questionsOnScreen = false;
    rangeOnScreen = false;
    bar?.classList.remove("is-visible");
  };
  const watchBar = () => {
    resetBar();
    if (!phone?.matches || !bar || !questions || !card || typeof IntersectionObserver === "undefined") return;
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === questions) questionsOnScreen = entry.isIntersecting;
          else rangeOnScreen = entry.intersectionRatio >= 0.99;
        }
        updateBar();
      },
      { threshold: [0, 0.99] },
    );
    observer.observe(questions);
    observer.observe(card);
  };
  phone?.addEventListener("change", watchBar);
  card?.addEventListener("transitionend", updateBar);
  watchBar();

  render();

  return () => {
    root.removeEventListener("click", onClick);
    phone?.removeEventListener("change", watchBar);
    card?.removeEventListener("transitionend", updateBar);
    resetBar();
  };
}
