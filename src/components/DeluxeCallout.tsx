import { useState } from "react";
import { deluxeCallout, quoteCta } from "../data/site";
import { CtaButton } from "./CtaButton";
import { RiveArt } from "./RiveArt";

/**
 * Green callout under the timeline: "Ready when you are!".
 * Hovering the quote button makes the Rive girl pop up from the bottom left.
 */
export function DeluxeCallout() {
  const [active, setActive] = useState(false);

  return (
    <div
      className={
        "c-deluxe-callout group relative block rounded-b-lg bg-green py-fluid-4xl" +
        (active ? " is-active" : "")
      }
    >
      <div className="container">
        <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
          <div className="col-span-full md:col-start-2 md:col-span-14">
            <p className="heading-2xl text-center">
              {deluxeCallout.titleTop} <br />
              {deluxeCallout.titleBottom}
            </p>
            <div className="mt-fluid-2xl flex flex-col items-center gap-6">
              <p className="heading-xs max-w-100 text-center text-balance md:max-w-140">
                {deluxeCallout.text}
              </p>
              <span
                onMouseEnter={() => setActive(true)}
                onMouseLeave={() => setActive(false)}
                onFocus={() => setActive(true)}
                onBlur={() => setActive(false)}
                className="inline-flex"
              >
                <CtaButton
                  href={quoteCta.href}
                  label={quoteCta.label}
                  color="green"
                  variant="secondary"
                />
              </span>
            </div>
            <div className="body-md mt-60 grid gap-gutter max-md:hidden md:grid-cols-3">
              {deluxeCallout.points.map((point) => (
                <div key={point} className="text-center">
                  {point}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute top-[-100vh] bottom-0 left-0 w-[56%] max-md:hidden">
        <div className="sticky top-0 flex h-screen w-full items-end">
          <RiveArt
            src="/assets/rive/pop_up_girl.riv"
            reveal={false}
            className="aspect-[1979/1570] translate-y-[100%] transform transition-transform duration-[300ms] ease-[var(--ease-smooth)] group-[.is-active]:translate-y-[12%] md:w-[56vw]"
          />
        </div>
      </div>
    </div>
  );
}
