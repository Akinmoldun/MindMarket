import { useEffect, useState } from 'react';
import { ContentRenderer, type ContentChild } from '../components/ContentRenderer';
import homeNodes from '../data/homeNodes.json';
import { handleAnchorClick } from '../lib/router';

interface PagePayload {
  path: string;
  template?: string;
  title?: string;
  description?: string;
  footer?: { ctaHref?: string; ctaLabel?: string };
  main: ContentChild[];
}

export default function ContentPage({ pathname, search }: { pathname: string; search: string }) {
  const [page, setPage] = useState<PagePayload | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  const footerNode = (homeNodes as unknown as { footer: ContentChild }).footer;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);

    const fetchPath = pathname.startsWith('/articles/page/') ? '/articles' : pathname;

    const load = async () => {
      try {
        let data: PagePayload | null = null;
        if (window.__pageContentPrefetch && window.__pageContentPrefetch.path === fetchPath) {
          const prefetched = (await window.__pageContentPrefetch.promise) as PagePayload | null;
          window.__pageContentPrefetch = undefined;
          if (prefetched) data = prefetched;
        }
        if (!data) {
          const res = await fetch(`/content${fetchPath}.json`);
          if (res.ok) {
            data = (await res.json()) as PagePayload;
          }
        }
        if (cancelled) return;
        if (!data) {
          setPage(null);
          setNotFound(true);
          document.title = 'Page not found | MindMarket';
          document.documentElement.dataset.template = '404';
        } else {
          setPage(data);
          if (data.title) document.title = data.title;
          if (data.template) document.documentElement.dataset.template = data.template;
          if (data.description) {
            let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
            if (!meta) {
              meta = document.createElement('meta');
              meta.name = 'description';
              document.head.appendChild(meta);
            }
            meta.content = data.description;
          }
        }
      } catch {
        if (!cancelled) {
          setPage(null);
          setNotFound(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [pathname, search]);

  if (loading && !page) {
    return (
      <div className="transition-slide">
        <div className="transition-inner min-h-screen bg-beige-400" />
      </div>
    );
  }

  if (notFound || !page) {
    return (
      <div className="transition-slide">
        <div className="transition-inner">
          <section className="flex min-h-[70vh] flex-col items-center justify-center bg-beige-400 px-6 py-24 text-center">
            <h1 className="heading-xl mb-4">404</h1>
            <p className="body-lg mb-8 max-w-md opacity-80">
              We couldn&apos;t find the page you were looking for.
            </p>
            <a
              href="/"
              className="c-button button-yellow button-secondary"
              onClick={(e) => handleAnchorClick(e, '/')}
            >
              <span className="c-button_label">Back to home</span>
            </a>
          </section>
          <ContentRenderer nodes={footerNode} />
        </div>
      </div>
    );
  }

  return (
    <div className="transition-slide">
      <div className="transition-inner">
        <ContentRenderer nodes={page.main} />
        <ContentRenderer nodes={footerNode} />
      </div>
    </div>
  );
}
