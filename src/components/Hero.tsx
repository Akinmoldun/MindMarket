import { hero } from "../data/site";

/**
 * Green full screen hero with the big two line headline and tagline.
 * The desktop version is sticky so the next section slides over it
 * while the hero darkens and shrinks (driven by --progress).
 */
export function Hero() {
  return (
    <div className="c-hero-home" data-css-progress="self">
      <div className="c-hero-home_inner -sticky">
        <div className="c-hero-home_container container">
          <div className="c-hero-home_content">
            <div className="anim-first-hit -delay-2">
              <h1 className="c-hero-home_title">{hero.title}</h1>
            </div>
            <div className="anim-first-hit -delay-1">
              <h2 className="c-hero-home_tagline">{hero.tagline}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Second inner: the visible hero on small screens. */}
      <div className="c-hero-home_inner" aria-hidden="true">
        <div className="c-hero-home_container container">
          <div className="c-hero-home_content">
            <div className="sm:anim-first-hit -delay-2">
              <div className="c-hero-home_title">{hero.title}</div>
            </div>
            <div className="sm:anim-first-hit -delay-1">
              <div className="c-hero-home_tagline">{hero.tagline}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
