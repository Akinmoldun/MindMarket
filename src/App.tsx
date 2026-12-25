import { lazy, Suspense, useEffect, useState } from 'react';
import homeNodes from './data/homeNodes.json';
import { ContentRenderer, type ContentChild } from './components/ContentRenderer';
import { Preloader } from './components/Preloader';
import { useLenis } from './hooks/useLenis';
import { useScrollEffects } from './hooks/useScrollEffects';
import { useMenuInteractions } from './hooks/useMenuInteractions';
import { useSiteComponents } from './hooks/useSiteComponents';
import { normalizePath } from './lib/router';

const HomePage = lazy(() => import('./pages/HomePage'));
const ContentPage = lazy(() => import('./pages/ContentPage'));

const HOME_TITLE = 'Real human insights | MindMarket';

export default function App() {
  const [loc, setLoc] = useState(() => ({
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
  }));

  useLenis();

  useEffect(() => {
    const onPop = () => {
      setLoc({
        pathname: normalizePath(window.location.pathname),
        search: window.location.search,
      });
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (loc.pathname === '/') {
      document.title = HOME_TITLE;
      document.documentElement.dataset.template = 'index';
    }
  }, [loc.pathname]);

  const routeKey = `${loc.pathname}${loc.search}`;
  useScrollEffects(routeKey);
  useMenuInteractions(loc.pathname);
  useSiteComponents(routeKey);

  const shell = homeNodes as unknown as {
    menuDesktop: ContentChild;
    menuMobile: ContentChild;
  };

  return (
    <>
      <Preloader />
      <ContentRenderer nodes={shell.menuDesktop} />
      <ContentRenderer nodes={shell.menuMobile} />
      <main className="transition">
        <Suspense
          fallback={
            <div className="transition-slide">
              <div className="transition-inner min-h-screen bg-beige-400" />
            </div>
          }
        >
          {loc.pathname === '/' ? (
            <HomePage />
          ) : (
            <ContentPage pathname={loc.pathname} search={loc.search} />
          )}
        </Suspense>
      </main>
    </>
  );
}
