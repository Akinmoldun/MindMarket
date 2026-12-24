import { useEffect, useRef } from "react";
import { brandLogoAlt, brandRails, brandsTitle, type Brand } from "../data/site";

interface BrandRailProps {
  brands: Brand[];
  /** 1 = moves left, -1 = moves right. */
  direction: 1 | -1;
  /** Relative speed of the rail. */
  velocity: number;
}

const BASE_SPEED = 100; // pixels per second at velocity 1

/**
 * One endless row of brand pills.
 * The list is rendered twice; the track moves by one full copy and then
 * starts again, so the loop has no visible jump.
 */
function BrandRail({ brands, direction, velocity }: BrandRailProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const pattern = track.firstElementChild as HTMLElement | null;
    if (!pattern) return;

    let period = 0;
    const measure = () => {
      const items = pattern.children;
      const first = items[0] as HTMLElement | undefined;
      const second = items[brands.length] as HTMLElement | undefined;
      period = second && first ? second.offsetLeft - first.offsetLeft : pattern.offsetWidth / 2;
    };
    measure();
    window.addEventListener("resize", measure);

    let offset = 0;
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      if (period > 0) {
        offset += direction * -1 * BASE_SPEED * velocity * dt;
        if (offset <= -period) offset += period;
        if (offset > 0) offset -= period;
        track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [brands.length, direction, velocity]);

  return (
    <div className="c-rail c-brands-section_rail">
      <div className="c-rail_container" ref={trackRef}>
        <div className="c-rail_pattern">
          {[...brands, ...brands].map((brand, index) => (
            <div className="c-brands-section_item" key={`${brand.name}-${index}`}>
              <div className="c-brands-section_item_visual">
                <img
                  src={brand.logo}
                  alt={brandLogoAlt[brand.name] ?? brand.name}
                  title={brand.name}
                  loading="lazy"
                  className="c-image_img h-full w-full object-contain"
                />
              </div>
              <p className="c-brands-section_item_title">{brand.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * "Brands that choose MindMarket" with three moving rows of logo pills.
 */
export function BrandsSection() {
  const settings: Array<{ direction: 1 | -1; velocity: number }> = [
    { direction: 1, velocity: 0.35 },
    { direction: -1, velocity: 0.35 },
    { direction: 1, velocity: 0.6 },
  ];

  return (
    <div className="c-brands-section">
      <div className="container">
        <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
          <div className="col-span-full md:col-start-2 md:col-span-14">
            <h2 className="c-brands-section_title">{brandsTitle}</h2>
          </div>
        </div>
      </div>
      <div className="c-brands-section_rails">
        {brandRails.map((brands, index) => (
          <BrandRail
            key={index}
            brands={brands}
            direction={settings[index].direction}
            velocity={settings[index].velocity}
          />
        ))}
      </div>
    </div>
  );
}
