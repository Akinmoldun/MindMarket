import homeNodes from '../data/homeNodes.json';
import { ContentRenderer, type ContentChild } from '../components/ContentRenderer';

export default function HomePage() {
  const sections = homeNodes as unknown as {
    hero: ContentChild;
    timeline: ContentChild;
    deluxeCallout: ContentChild;
    audience: ContentChild;
    numbers: ContentChild;
    articlesAndBrands: ContentChild;
    footer: ContentChild;
  };

  return (
    <div className="transition-slide">
      <div className="transition-inner">
        <ContentRenderer nodes={sections.hero} />
        <ContentRenderer nodes={sections.timeline} />
        <ContentRenderer nodes={sections.deluxeCallout} />
        <ContentRenderer nodes={sections.audience} />
        <ContentRenderer nodes={sections.numbers} />
        <ContentRenderer nodes={sections.articlesAndBrands} />
        <ContentRenderer nodes={sections.footer} />
      </div>
    </div>
  );
}
