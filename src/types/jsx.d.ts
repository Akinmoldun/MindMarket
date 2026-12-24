import type { DetailedHTMLProps, HTMLAttributes } from "react";

/**
 * Custom elements of the site used directly in JSX.
 * The live stylesheets style these tag names, so the clone keeps them.
 */
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "c-inner-parallax": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        "data-speed"?: string;
      };
      "c-articles-filters": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;
      "c-dato-image": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;
      "c-rail": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        "data-direction"?: string;
        "data-velocity"?: string;
      };
    }
  }
}
