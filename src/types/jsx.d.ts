import type { DetailedHTMLProps, HTMLAttributes } from 'react';

type CustomEl = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  [key: string]: unknown;
};

declare global {
  interface Window {
    __pageContentPrefetch?: {
      path: string;
      promise: Promise<unknown>;
    };
    __lenis?: {
      scrollTo: (target: number | string | HTMLElement, options?: Record<string, unknown>) => void;
      start: () => void;
      stop: () => void;
    };
    CookieBanner?: {
      openCookiePreferences: () => void;
    };
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'c-menu-desktop': CustomEl;
      'c-menu-mobile': CustomEl;
      'c-deluxe-callout': CustomEl;
      'c-rail': CustomEl;
      'c-button-quote': CustomEl;
      'c-anchors-nav': CustomEl;
      'c-articles-filters': CustomEl;
      'c-callout': CustomEl;
      'c-cards-carousel': CustomEl;
      'c-cls-decision-case': CustomEl;
      'c-cls-decisions': CustomEl;
      'c-cls-hero': CustomEl;
      'c-cls-manifesto': CustomEl;
      'c-divider': CustomEl;
      'c-hero-illustration': CustomEl;
      'c-hero-masonry': CustomEl;
      'c-inner-parallax': CustomEl;
      'c-loop-video': CustomEl;
      'c-manifesto': CustomEl;
      'c-pricing-hero': CustomEl;
      'c-process-callout': CustomEl;
      'c-progress-indicator': CustomEl;
      'c-study-builder': CustomEl;
      'c-dato-image': CustomEl;
    }
  }
}

export {};
