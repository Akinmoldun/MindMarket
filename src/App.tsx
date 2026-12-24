import { lazy, Suspense, useEffect } from "react";
import { Header } from "./components/Header";
import { MobileMenu } from "./components/MobileMenu";
import { Preloader } from "./components/Preloader";
import { useImageReveal } from "./hooks/useImageReveal";
import { useLenis } from "./hooks/useLenis";
import { useLinkInterceptor, useRoute } from "./router";

const HomePage = lazy(() => import("./pages/HomePage").then((module) => ({ default: module.HomePage })));
const ContentPage = lazy(() => import("./pages/ContentPage").then((module) => ({ default: module.ContentPage })));
const ArticlesIndexPage = lazy(() =>
  import("./pages/ArticlesIndexPage").then((module) => ({ default: module.ArticlesIndexPage })),
);

const HOME_TITLE = "Real human insights | MindMarket";

/**
 * MindMarket site shell: preloader, header, mobile menu and the routed page
 * (the home page or one of the inner pages loaded from /content).
 * Each page type is its own chunk, so a page only downloads its own code.
 */
export default function App() {
  useLenis();
  useImageReveal();
  const { path, search, hash } = useRoute();
  const articlesPage = path === "/articles" ? 1 : /^\/articles\/page\/(\d+)$/.test(path) ? Number(path.split("/").pop()) : null;
  useLinkInterceptor();

  useEffect(() => {
    /* The live layout marks the document ready right after its scripts start. */
    document.documentElement.classList.add("is-ready");
  }, []);

  useEffect(() => {
    if (path === "/") {
      document.title = HOME_TITLE;
      document.documentElement.dataset.template = "index";
    } else if (articlesPage !== null) {
      document.documentElement.dataset.template = "articles";
    }
    document.documentElement.classList.remove("has-menu-mobile-open");
  }, [path, articlesPage]);

  return (
    <>
      <Preloader />
      <Header />
      <MobileMenu />

      <main className="transition">
        <div className="transition-slide">
          <div className="transition-inner" key={path}>
            <Suspense fallback={<div className="min-h-screen bg-beige-400" aria-busy="true" />}>
              {path === "/" ? (
                <HomePage />
              ) : articlesPage !== null ? (
                <ArticlesIndexPage pageNumber={articlesPage} search={search} hash={hash} />
              ) : (
                <ContentPage key={path} path={path} hash={hash} />
              )}
            </Suspense>
          </div>
        </div>
      </main>
    </>
  );
}
