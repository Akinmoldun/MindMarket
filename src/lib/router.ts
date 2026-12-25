export function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function isInternalHref(href: string | undefined | null): boolean {
  if (!href) return false;
  if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) {
    return false;
  }
  if (/^https?:\/\//i.test(href)) {
    try {
      const u = new URL(href);
      return u.origin === window.location.origin;
    } catch {
      return false;
    }
  }
  return href.startsWith('/');
}

export function navigate(to: string, replace = false): void {
  const current = window.location.pathname + window.location.search + window.location.hash;
  if (to === current) {
    if (window.__lenis) window.__lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (replace) {
    window.history.replaceState({}, '', to);
  } else {
    window.history.pushState({}, '', to);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function handleAnchorClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  href?: string,
  target?: string
): void {
  if (
    !href ||
    target === '_blank' ||
    e.defaultPrevented ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey ||
    e.button !== 0
  ) {
    return;
  }
  if (href.startsWith('#')) {
    const id = href.slice(1);
    const el = id ? document.getElementById(id) : null;
    if (el) {
      e.preventDefault();
      if (window.__lenis) window.__lenis.scrollTo(el);
      else el.scrollIntoView({ behavior: 'smooth' });
    }
    return;
  }
  if (!isInternalHref(href)) return;
  if (/\.(pdf|png|jpe?g|webp|svg|mp4|zip)$/i.test(href.split('?')[0])) return;

  e.preventDefault();
  navigate(href);
}
