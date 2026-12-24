import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Footer } from "../components/Footer";
import {
  ARTICLES_PER_PAGE,
  articleCards,
  articleRegions,
  articleTypes,
  type ArticleCardData,
  type ArticleTag,
} from "../data/articlesIndex";
import { usePageInteractions } from "../hooks/usePageInteractions";
import { useScrollEffects } from "../hooks/useScrollEffects";
import { navigateTo } from "../router";

const TYPE_LABELS = new Set(articleTypes.filter((t) => t.value).map((t) => t.label));
const REGION_LABELS = new Set(articleRegions.filter((t) => t.value).map((t) => t.label));

function cardRegions(card: ArticleCardData): string[] {
  return card.tags.filter((tag) => REGION_LABELS.has(tag));
}
function cardTypes(card: ArticleCardData): string[] {
  return card.tags.filter((tag) => TYPE_LABELS.has(tag));
}

interface Filters {
  types: string[];
  regions: string[];
}

function readFilters(search: string): Filters {
  const params = new URLSearchParams(search);
  return {
    types: params.getAll("types").filter(Boolean),
    regions: params.getAll("regions").filter(Boolean),
  };
}

function buildUrl(page: number, filters: Filters): string {
  const params = new URLSearchParams();
  for (const type of filters.types) params.append("types", type);
  for (const region of filters.regions) params.append("regions", region);
  const query = params.toString();
  const base = page <= 1 ? "/articles" : `/articles/page/${page}`;
  return query ? `${base}?${query}` : base;
}

function labelOf(list: ArticleTag[], value: string): string {
  return list.find((item) => item.value === value)?.label ?? value;
}

function CheckboxGroup({
  name,
  legend,
  options,
  allLabel,
  selected,
  allCount,
  onChange,
}: {
  name: "types" | "regions";
  legend: string;
  options: ArticleTag[];
  allLabel: string;
  selected: string[];
  allCount: number;
  onChange: (next: string[]) => void;
}) {
  const specifics = options.filter((option) => option.value);
  const allChecked = selected.length === 0;

  const toggle = (value: string, checked: boolean) => {
    if (value === "") {
      onChange([]);
      return;
    }
    const next = checked ? [...selected, value] : selected.filter((item) => item !== value);
    onChange(next);
  };

  return (
    <fieldset className="c-articles-filters_form_fieldset">
      <legend className="sr-only">{legend}</legend>
      <div className="c-form_checkbox_wrap c-articles-filters_form_item" style={{ "--index": 0 } as React.CSSProperties}>
        <div className="c-form_checkbox">
          <input
            className="c-form_checkbox_input"
            type="checkbox"
            name={name}
            value=""
            id={`all-${name}`}
            checked={allChecked}
            onChange={(event) => toggle("", event.target.checked)}
          />
          <label htmlFor={`all-${name}`} className="c-form_checkbox_label">
            <div className="c-form_checkbox_icon">
              <span className="c-icon">
                <CheckboxIcon />
              </span>
            </div>
            <span>
              {allLabel} <sup>{allCount}</sup>
            </span>
          </label>
        </div>
      </div>
      {specifics.map((option, index) => {
        const id = `${name}-${option.value}`;
        return (
          <div
            key={option.value}
            className="c-form_checkbox_wrap c-articles-filters_form_item"
            style={{ "--index": index + 1 } as React.CSSProperties}
          >
            <div className="c-form_checkbox">
              <input
                className="c-form_checkbox_input"
                type="checkbox"
                name={name}
                value={option.value}
                id={id}
                checked={selected.includes(option.value)}
                onChange={(event) => toggle(option.value, event.target.checked)}
              />
              <label htmlFor={id} className="c-form_checkbox_label">
                <div className="c-form_checkbox_icon">
                  <span className="c-icon">
                    <CheckboxIcon />
                  </span>
                </div>
                <span>
                  {option.label} <sup>{option.count}</sup>
                </span>
              </label>
            </div>
          </div>
        );
      })}
    </fieldset>
  );
}

function ToggleChevron() {
  return (
    <span className="c-articles-filters_toggle_select_icon">
      <span className="c-icon">
        <svg width="1.67em" height="1em" viewBox="0 0 10 6" className="svg-chevron-down" aria-hidden="true" focusable="false" data-icon="chevron-down">
          <path fill="none" d="m1 1 4 4 4-4" />
        </svg>
      </span>
    </span>
  );
}

function CheckboxIcon() {
  return (
    <svg width="0.93em" height="1em" viewBox="0 0 13 14" className="svg-checkbox" aria-hidden="true" focusable="false" data-icon="checkbox">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
        <path stroke="#2C2E2A" d="M3 7.658 5.704 10.5 11 4.5" />
        <path stroke="#000" strokeOpacity=".2" d="M3 7.658 5.704 10.5 11 4.5" />
      </g>
    </svg>
  );
}

function ArticleCard({ card }: { card: ArticleCardData }) {
  return (
    <div className="c-article-card -animated-inview">
      <div className="c-article-card_image-container">
        <div className="c-article-card_tags-container">
          {card.tags.map((tag) => (
            <div key={tag} className="body-sm rounded-3xl bg-white px-2.5 py-1.5 text-charcoal">
              {tag}
            </div>
          ))}
        </div>
        <c-dato-image>
          <picture className="c-article-card_picture block w-full h-full c-image block">
            <img
              src={card.image}
              alt={card.alt}
              loading="lazy"
              decoding="async"
              className="object-cover w-full h-full c-image_img"
              style={{
                aspectRatio: card.aspectRatio || undefined,
                objectPosition: card.objectPosition || undefined,
              }}
            />
          </picture>
        </c-dato-image>
      </div>
      <div className="c-article-card_content">
        <h3 className="c-article-card_title">{card.title}</h3>
      </div>
      <a href={card.href} className="c-article-card_link">
        <span className="sr-only">Read more about {card.title}</span>
      </a>
    </div>
  );
}

function PagerButton({
  direction,
  href,
}: {
  direction: "previous" | "next";
  href: string | null;
}) {
  const icon = (
    <span className="c-icon">
      {direction === "previous" ? <ArrowLeft /> : <ArrowRightIcon />}
    </span>
  );
  if (!href) {
    return (
      <button
        type="button"
        className="c-button c-pagination_button button-disabled button-yellow button-secondary button-rounded"
        disabled
      >
        <span className="c-button_icon -hover">{icon}</span>
        <span className="c-button_label">{direction === "previous" ? "Previous Page" : "Next Page"}</span>
        <span className="c-button_icon -default">{icon}</span>
      </button>
    );
  }
  return (
    <a href={href} className="c-button c-pagination_button button-yellow button-secondary button-rounded">
      <span className="c-button_icon -hover">{icon}</span>
      <span className="c-button_label">{direction === "previous" ? "Previous Page" : "Next Page"}</span>
      <span className="c-button_icon -default">{icon}</span>
    </a>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 20 20" className="svg-arrow-right" aria-hidden="true" focusable="false" data-icon="arrow-right">
      <path fill="none" d="m8 14 4-4-4-4" />
    </svg>
  );
}

function ArrowLeft() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 20 20" className="svg-arrow-left" aria-hidden="true" focusable="false" data-icon="arrow-left">
      <path fill="none" d="m12 6-4 4 4 4" />
    </svg>
  );
}

interface ArticlesIndexPageProps {
  pageNumber: number;
  search: string;
  hash: string | null;
}

/** /articles and /articles/page/N: filterable, paginated article listing. */
export function ArticlesIndexPage({ pageNumber, search, hash }: ArticlesIndexPageProps) {
  useScrollEffects();
  usePageInteractions(hash);

  useEffect(() => {
    document.title = "Market Research Insights & Case Studies | MindMarket";
  }, []);

  const urlFilters = useMemo(() => readFilters(search), [search]);
  const [draft, setDraft] = useState<Filters>(urlFilters);
  const [open, setOpen] = useState(false);

  /* The URL is the source of truth: keep the checkboxes in sync. */
  useEffect(() => {
    setDraft(urlFilters);
  }, [urlFilters]);

  const results = useMemo(() => {
    const typeLabels = urlFilters.types.map((value) => labelOf(articleTypes, value));
    const regionLabels = urlFilters.regions.map((value) => labelOf(articleRegions, value));
    return articleCards.filter((card) => {
      const byType = typeLabels.length === 0 || cardTypes(card).some((tag) => typeLabels.includes(tag));
      const byRegion = regionLabels.length === 0 || cardRegions(card).some((tag) => regionLabels.includes(tag));
      return byType && byRegion;
    });
  }, [urlFilters]);

  const pageCount = Math.max(1, Math.ceil(results.length / ARTICLES_PER_PAGE));
  const current = Math.min(Math.max(1, pageNumber), pageCount);
  const pageCards = results.slice((current - 1) * ARTICLES_PER_PAGE, current * ARTICLES_PER_PAGE);

  // Scroll to the top when the page number or the filters change (client side).
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: Record<string, unknown>) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pageNumber, search]);

  const typesLabel =
    urlFilters.types.length === 0 ? (
      <>
        All Articles <sup>{results.length}</sup>
      </>
    ) : (
      urlFilters.types.map((value) => labelOf(articleTypes, value)).join(", ")
    );
  const regionsLabel =
    urlFilters.regions.length === 0 ? (
      <>
        All Regions <sup>{articleRegions[0].count}</sup>
      </>
    ) : (
      urlFilters.regions.map((value) => labelOf(articleRegions, value)).join(", ")
    );

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Apply the filter: close the panel and show the matching articles.
    setOpen(false);
    navigateTo(buildUrl(1, draft));
  };

  /* Escape and a click outside close the open filter panel, as on the live site. */
  useEffect(() => {
    if (!open) return;
    const root = document.querySelector<HTMLElement>("c-articles-filters");
    const toggle = document.getElementById("filter-toggle");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (root && event.target instanceof Node && !root.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer, true);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer, true);
    };
  }, [open]);

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);
  const prevHref = current > 1 ? buildUrl(current - 1, urlFilters) : null;
  const nextHref = current < pageCount ? buildUrl(current + 1, urlFilters) : null;

  return (
    <>
      <div className="rounded-b-lg bg-beige-400">
        <div className="container pt-safe-header">
          <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
            <div className="col-span-full md:col-span-8 md:col-start-5">
              <div className="flex flex-col items-center justify-center gap-gutter text-center max-md:pt-fluid-4xl max-md:pb-fluid-3xl md:min-h-[60vh]">
                <h1 className="sr-only">Articles</h1>
                <h2 className="heading-sm anim-first-hit -delay-1 max-w-3xl text-balance">
                  Explore case studies and articles that show how we think, work, and deliver insight across markets
                </h2>
              </div>
            </div>
          </div>
        </div>

        <div className="container transition-fade relative" id="listing">
          <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
            <div className="col-span-full md:col-span-14 md:col-start-2">
              <div className="pb-fluid-sm">
                <c-articles-filters className={"c-articles-filters" + (open ? " is-open" : "")}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-controls="filter-panel"
                    aria-expanded={open}
                    id="filter-toggle"
                    className="c-articles-filters_toggle"
                    onClick={() => setOpen((value) => !value)}
                  >
                    <span className="c-articles-filters_toggle_select max-md:hidden">
                      <span className="c-articles-filters_toggle_label">{typesLabel}</span>
                      <ToggleChevron />
                    </span>
                    <span className="c-articles-filters_toggle_select max-md:hidden">
                      <span className="c-articles-filters_toggle_label">{regionsLabel}</span>
                      <ToggleChevron />
                    </span>
                    <span className="c-articles-filters_toggle_select md:hidden">
                      <span className="c-articles-filters_toggle_label">Filter Articles</span>
                      <ToggleChevron />
                    </span>
                  </button>

                  <div
                    id="filter-panel"
                    className="c-articles-filters_container"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="filter-title"
                    aria-describedby="filter-desc"
                    data-open={open ? "true" : "false"}
                  >
                    <form method="GET" action="/articles" className="c-articles-filters_form" onSubmit={onSubmit}>
                      <CheckboxGroup
                        name="types"
                        legend="Types"
                        options={articleTypes}
                        allLabel="All Articles"
                        selected={draft.types}
                        allCount={results.length}
                        onChange={(types) => setDraft((value) => ({ ...value, types }))}
                      />
                      <CheckboxGroup
                        name="regions"
                        legend="Regions"
                        options={articleRegions}
                        allLabel="All Regions"
                        selected={draft.regions}
                        allCount={articleRegions[0].count}
                        onChange={(regions) => setDraft((value) => ({ ...value, regions }))}
                      />
                      <button type="submit" className="c-articles-filters_form_button">
                        <span className="c-articles-filters_form_button_label">Apply filter</span>
                      </button>
                    </form>
                  </div>
                </c-articles-filters>

                <div className="grid gap-x-gutter gap-y-fluid-2xl sm:grid-cols-2 lg:grid-cols-3">
                  {pageCards.map((card) => (
                    <ArticleCard key={card.href} card={card} />
                  ))}
                </div>

                {results.length === 0 && (
                  <p className="body-lg py-fluid-3xl text-center">
                    No articles match these filters yet. Choose fewer filters to see more.
                  </p>
                )}

                <div className="mt-fluid-3xl flex justify-center pb-fluid-4xl">
                  {pageCount > 1 && (
                    <div className="c-pagination">
                      <PagerButton direction="previous" href={prevHref} />
                      <ul className="c-pagination_list">
                        {pages.map((page) => (
                          <li key={page} className="c-pagination_item">
                            <a
                              href={buildUrl(page, urlFilters)}
                              className={"c-pagination_link" + (page === current ? " underline" : "")}
                            >
                              {page}
                            </a>
                          </li>
                        ))}
                      </ul>
                      <PagerButton direction="next" href={nextHref} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
