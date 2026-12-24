import { articles } from "../data/site";
import { BrandsSection } from "./BrandsSection";

/**
 * Four featured articles on a light beige panel, followed by the
 * brands section in the same panel.
 */
export function FeaturedArticles() {
  return (
    <div className="rounded-lg bg-beige-500">
      <div className="c-featured-articles">
        <h2 className="sr-only">Featured Articles</h2>
        <ul className="c-featured-articles_list">
          {articles.map((article) => (
            <li className="c-featured-articles_item" key={article.href}>
              <div className="c-article-card">
                <div className="c-article-card_image-container">
                  <div className="c-article-card_tags-container">
                    {article.tags.map((tag) => (
                      <div
                        key={tag}
                        className="body-sm rounded-3xl bg-white px-2.5 py-1.5 text-charcoal"
                      >
                        {tag}
                      </div>
                    ))}
                  </div>
                  <picture className="c-article-card_picture c-image block h-full w-full">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      loading="lazy"
                      className="c-image_img h-full w-full object-cover"
                      style={{
                        aspectRatio: article.aspectRatio,
                        objectPosition: article.objectPosition,
                      }}
                    />
                  </picture>
                </div>
                <div className="c-article-card_content">
                  <h3 className="c-article-card_title">{article.title}</h3>
                </div>
                <a href={article.href} className="c-article-card_link">
                  <span className="sr-only">Read more about {article.title}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <BrandsSection />
    </div>
  );
}
