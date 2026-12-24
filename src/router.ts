import { useCallback, useEffect, useState } from "react";

export interface Route {
  /** Path without trailing slash, for example "/services". */
  path: string;
  /** Query string including "?", or "". */
  search: string;
  /** Hash without the "#", or null. */
  hash: string | null;
}

export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

function currentRoute(): Route {
  const hash = window.location.hash.replace(/^#/, "");
  return {
    path: normalizePath(window.location.pathname),
    search: window.location.search || "",
    hash: hash || null,
  };
}

/** Tiny history router: pathname, query string and optional hash. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(currentRoute);

  useEffect(() => {
    const onPop = () => setRoute(currentRoute());
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, []);

  return route;
}

/** Pushes a new URL (path, query and hash) and tells the router about it. */
export function navigateTo(to: string): void {
  const url = new URL(to, window.location.origin);
  const next = `${normalizePath(url.pathname)}${url.search}${url.hash}`;
  const now = `${normalizePath(window.location.pathname)}${window.location.search}${window.location.hash}`;
  if (next !== now) {
    window.history.pushState({}, "", next);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
}

/** Updates the hash without a page reload (used by the anchor navigation). */
export function setHash(hash: string): void {
  const url = `${normalizePath(window.location.pathname)}${window.location.search}${hash ? `#${hash}` : ""}`;
  window.history.replaceState({}, "", url);
}

/**
 * One click listener for the whole app:
 *  - internal links ("/services", "/articles?types=...") move through the router
 *  - in-page links ("#faq") scroll smoothly
 *  - external, mail and tel links keep the browser default
 */
export function useLinkInterceptor(): void {
  const onClick = useCallback((event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target as Element | null;
    const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
    if (!anchor) return;
    if (anchor.target && anchor.target !== "_self") return;
    if (anchor.hasAttribute("download")) return;
    const href = anchor.getAttribute("href");
    if (!href) return;

    if (href.startsWith("#")) {
      event.preventDefault();
      scrollToHash(href.slice(1));
      return;
    }
    if (!href.startsWith("/") && !href.startsWith(window.location.origin + "/")) return;
    const url = new URL(href, window.location.origin);
    if (url.origin !== window.location.origin) return;
    event.preventDefault();
    const next = `${normalizePath(url.pathname)}${url.search}${url.hash}`;
    const now = `${normalizePath(window.location.pathname)}${window.location.search}${window.location.hash}`;
    if (next === now) {
      if (url.hash) scrollToHash(url.hash.slice(1));
      return;
    }
    window.history.pushState({}, "", next);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, []);

  useEffect(() => {
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [onClick]);
}

/** Smooth scroll to an element by id (accounting for the fixed header). */
export function scrollToHash(id: string): boolean {
  if (!id) return false;
  const el = document.getElementById(decodeURIComponent(id));
  if (!el) return false;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: Record<string, unknown>) => void } }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -96 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
  setHash(id);
  return true;
}
