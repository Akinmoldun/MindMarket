import { ParallaxOverlay, ParallaxOverlayTop } from "./Icons";

/**
 * Full width image band between the callout and the numbers.
 * A crowd photo (front, transparent PNG) sits on a warm background photo,
 * both drift slightly while scrolling. Two yellow decorative SVGs sit on top.
 */
export function AudienceParallax() {
  return (
    <div className="relative aspect-[2268/1350] overflow-hidden rounded-lg">
      <c-inner-parallax className="absolute inset-0 block overflow-hidden">
        <picture className="c-image z-above absolute top-0 left-0 block h-full w-full will-change-[transform]">
          <img
            src="/assets/images/audience-front.png"
            alt="Real people from the markets MindMarket researches"
            title="Our clients"
            loading="lazy"
            className="c-image_img"
            style={{ aspectRatio: "2000 / 1190" }}
            data-parallax="0.04"
          />
        </picture>
      </c-inner-parallax>
      <c-inner-parallax className="absolute inset-0 block overflow-hidden">
        <picture className="c-image absolute top-0 left-0 block h-full w-full will-change-[transform]">
          <img
            src="/assets/images/audience-bg.jpg"
            alt="Decorative background for the MindMarket client showcase"
            title="Our clients"
            loading="lazy"
            className="c-image_img"
            style={{ aspectRatio: "2000 / 1190" }}
            data-parallax="0.02"
          />
        </picture>
      </c-inner-parallax>
      <ParallaxOverlay data-parallax="-0.05" />
      <ParallaxOverlayTop data-parallax="-0.05" />
    </div>
  );
}
