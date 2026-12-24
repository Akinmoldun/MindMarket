import { useEffect, useState } from "react";
import type { PageContent } from "./types";

type PageState =
  | { status: "loading" }
  | { status: "ready"; page: PageContent }
  | { status: "missing" };

const cache = new Map<string, PageContent>();

interface PagePrefetch {
  path: string;
  promise: Promise<PageContent | null>;
}

/* The inline script in index.html starts the download for the first page
   while the HTML is still parsing; keep that promise here so the first
   render uses it without a second request. */
const pending = new Map<string, Promise<PageContent | null>>();
const early = (window as unknown as { __pageContentPrefetch?: PagePrefetch }).__pageContentPrefetch;
if (early) {
  pending.set(early.path, early.promise);
  delete (window as unknown as { __pageContentPrefetch?: PagePrefetch }).__pageContentPrefetch;
}

function requestPage(path: string): Promise<PageContent | null> {
  const existing = pending.get(path);
  if (existing) return existing;
  const request = fetch(`/content${path}.json`)
    .then((response) => (response.ok ? (response.json() as Promise<PageContent>) : null))
    .catch(() => null);
  pending.set(path, request);
  return request;
}

/** Loads the saved content for a route from /content/<path>.json. */
export function usePageContent(path: string): PageState {
  const [state, setState] = useState<PageState>(() => {
    const cached = cache.get(path);
    return cached ? { status: "ready", page: cached } : { status: "loading" };
  });

  useEffect(() => {
    const cached = cache.get(path);
    if (cached) {
      setState({ status: "ready", page: cached });
      return;
    }
    let alive = true;
    setState({ status: "loading" });
    requestPage(path).then((page) => {
      if (!alive) return;
      if (page && Array.isArray(page.main)) {
        cache.set(path, page);
        pending.delete(path);
        setState({ status: "ready", page });
      } else {
        pending.delete(path);
        setState({ status: "missing" });
      }
    });
    return () => {
      alive = false;
    };
  }, [path]);

  return state;
}
