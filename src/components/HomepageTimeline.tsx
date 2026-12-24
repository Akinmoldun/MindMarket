import type { CSSProperties } from "react";
import { hero, timelineCards } from "../data/site";
import { CtaButton } from "./CtaButton";
import { RiveArt } from "./RiveArt";
import {
  timelineDecor,
  timelineEndClouds,
  timelineEndHills,
  timelineEndSprites,
  timelineSprites,
} from "./TimelineDecor";
import { TimelinePath } from "./TimelinePath";

/**
 * The long illustrated story under the hero.
 *
 * It starts with the sticky hero illustration (the people flying),
 * then a tall collage of four coloured cards, Rive characters and small
 * SVG props along a green line that is drawn while you scroll,
 * and ends in green hills with clouds.
 */
export function HomepageTimeline() {
  return (
    <div className="c-homepage-timeline">
      {/* ---------------- Intro: illustration + intro text ---------------- */}
      <div className="c-homepage-timeline_intro" data-css-progress="enter">
        <div className="c-homepage-timeline_intro_illustration_wrap">
          <div className="c-homepage-timeline_intro_illustration_sticky">
            <div className="c-homepage-timeline_intro_illustration transform-element">
              <div className="c-homepage-timeline_intro_illustration_inner">
                <RiveArt
                  src="/assets/rive/hero_animation.riv"
                  className="c-homepage-timeline_intro_illustration_canvas"
                  revealDelay={0.15}
                />
                <img
                  src="/assets/timeline/hero-background-illustration.svg"
                  alt=""
                  className="c-homepage-timeline_intro_illustration_background"
                  width={971}
                  height={540}
                  aria-hidden="true"
                  fetchPriority="high"
                />
                <img
                  src="/assets/timeline/intro-path-desktop.svg"
                  alt=""
                  aria-hidden="true"
                  className="c-homepage-timeline_intro_path max-md:hidden"
                />
                <img
                  src="/assets/timeline/intro-path-mobile.svg"
                  alt=""
                  aria-hidden="true"
                  className="c-homepage-timeline_intro_path md:hidden"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="container relative z-[1]">
          <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
            <div className="col-span-full md:col-start-2 md:col-span-14">
              <div className="grid md:grid-cols-14">
                <div className="flex flex-col gap-9 md:col-start-1 md:col-end-8 md:max-w-175">
                  <p className="md:heading-xs max-md:heading-sm text-balance">
                    {hero.intro}
                  </p>
                  <div>
                    <CtaButton
                      href="/contact-us"
                      label="Get a quote"
                      color="green"
                      variant="secondary"
                      className="button-green"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="c-homepage-timeline_intro_ghost" />
      </div>

      {/* ---------------- Collage: cards, characters, props, path ---------------- */}
      <div className="relative overflow-hidden">
        {timelineCards.map((card) => (
          <div
            key={card.title}
            className="c-homepage-timeline-cards"
            data-parallax="0.1"
          >
            <div className="c-tile-animated" data-inview>
              <div
                className="c-tile-animated_bg -colored"
                style={{ "--color-bg": `var(--color-${card.color})` } as CSSProperties}
              />
              <div className="c-tile-animated_bg -white" />
              <div className="c-tile-animated_inner">
                <h3 className="c-tile-animated_title">{card.title}</h3>
                <p className="c-tile-animated_description">{card.description}</p>
                <div className="c-tile-animated_cta">
                  <CtaButton
                    href={card.cta.href}
                    label={card.cta.label}
                    color={card.color}
                    variant="primary"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}

        {timelineSprites.map((sprite) => (
          <RiveArt
            key={sprite.src}
            src={sprite.src}
            className={sprite.className}
            reveal={sprite.reveal ?? true}
            revealTranslateX={sprite.revealTranslateX ?? "0%"}
            pointerEventsNone
          />
        ))}

        {timelineDecor.map((item) => (
          <img
            key={item.file}
            src={`/assets/timeline/${item.file}`}
            alt=""
            aria-hidden="true"
            width={item.width}
            height={item.height}
            className={item.className}
            style={item.style}
            data-parallax={item.parallax !== undefined ? String(item.parallax) : undefined}
            data-css-progress={item.progress ? "enter" : undefined}
          />
        ))}

        <TimelinePath />

        {/* ---------------- End scene: characters, clouds, hills ---------------- */}
        <div className="c-homepage-timeline_end" data-css-progress="enter">
          {timelineEndSprites.map((sprite) => (
            <RiveArt
              key={sprite.src}
              src={sprite.src}
              className={sprite.className}
              pointerEventsNone
            />
          ))}

          {timelineEndClouds.map((cloud) => (
            <img
              key={cloud.file}
              src={`/assets/timeline/${cloud.file}`}
              alt=""
              aria-hidden="true"
              width={cloud.width}
              height={cloud.height}
              className={cloud.className}
            />
          ))}

          {timelineEndHills.map((hill) => (
            <img
              key={hill.file}
              src={`/assets/timeline/${hill.file}`}
              alt=""
              aria-hidden="true"
              width={hill.width}
              height={hill.height}
              className={hill.className}
              data-parallax={hill.parallax !== undefined ? String(hill.parallax) : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
