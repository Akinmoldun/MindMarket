import type { CSSProperties } from "react";
import { numbersStack } from "../data/site";
import { CheckIcon, GlobeIcon, HeartIcon } from "./Icons";

const iconByName = {
  globe: GlobeIcon,
  check: CheckIcon,
  heart: HeartIcon,
} as const;

/**
 * "A few numbers behind the insights we deliver".
 * The title stays sticky on the left. On the right, three coloured cards
 * tilt in one by one and stack on top of each other when you scroll.
 */
export function NumbersStack() {
  return (
    <div className="c-numbers-stack">
      <div className="container">
        <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
          <div className="col-span-full md:col-start-2 md:col-span-14">
            <div className="c-numbers-stack_grid">
              <div className="c-numbers-stack_content">
                <div className="c-numbers-stack_content_sticky">
                  <h2
                    className="c-numbers-stack_title"
                    data-once-inview
                    style={{ "--accent-color": "var(--color-pink-500)" } as CSSProperties}
                  >
                    <span>
                      {numbersStack.title.before}
                      <strong>{numbersStack.title.highlight}</strong>
                      {numbersStack.title.after}
                    </span>
                  </h2>
                  <div>
                    <p className="c-numbers-stack_text body-md">{numbersStack.text}</p>
                  </div>
                </div>
              </div>

              <div className="c-numbers-stack_list">
                {numbersStack.cards.map((card, index) => {
                  const Icon = iconByName[card.icon];
                  return (
                    <div
                      key={card.stat}
                      className="c-numbers-stack_list_item"
                      style={{ "--index": index + 1 } as CSSProperties}
                      data-css-progress="stack"
                    >
                      <div className={`c-numbers-stack_card -${card.color}`}>
                        <div className="c-numbers-stack_card_icon_wrap">
                          <span className="c-numbers-stack_card_icon">
                            <span className="c-icon">
                              <Icon />
                            </span>
                          </span>
                        </div>
                        <p className="c-numbers-stack_card_stat">{card.stat}</p>
                        <p className="c-numbers-stack_card_description">{card.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
