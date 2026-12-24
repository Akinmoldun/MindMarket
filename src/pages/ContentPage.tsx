import { useEffect } from "react";
import { ContentRenderer } from "../components/ContentRenderer";
import { Footer } from "../components/Footer";
import { usePageContent } from "../content/usePageContent";
import type { PageContent } from "../content/types";
import { usePageInteractions } from "../hooks/usePageInteractions";
import { useScrollEffects } from "../hooks/useScrollEffects";
import { useSiteComponents } from "../hooks/useSiteComponents";

function LoadedPage({ page, hash }: { page: PageContent; hash: string | null }) {
  useScrollEffects();
  usePageInteractions(hash);
  useSiteComponents();

  useEffect(() => {
    document.title = page.title;
    document.documentElement.dataset.template = page.template;
  }, [page.title, page.template]);

  return (
    <>
      <ContentRenderer nodes={page.main} />
      <Footer cta={page.footer ?? undefined} />
    </>
  );
}

function MissingPage({ path }: { path: string }) {
  useEffect(() => {
    document.title = "Page not found | MindMarket";
  }, []);
  return (
    <div className="bg-beige-400 pt-safe-header">
      <div className="container py-fluid-4xl">
        <h1 className="heading-md">Page not found</h1>
        <p className="body-lg mt-4">
          There is no page at {path}. <a className="underline" href="/">Go back home</a>.
        </p>
      </div>
    </div>
  );
}

/** Loads and shows one inner page (everything except the home page). */
export function ContentPage({ path, hash }: { path: string; hash: string | null }) {
  const state = usePageContent(path);

  if (state.status === "ready") return <LoadedPage page={state.page} hash={hash} />;
  if (state.status === "missing") return <MissingPage path={path} />;
  return <div className="min-h-screen bg-beige-400" aria-busy="true" />;
}
