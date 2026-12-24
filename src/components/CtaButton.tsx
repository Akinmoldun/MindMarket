import { ArrowRight } from "./Icons";

export type ButtonColor = "green" | "yellow" | "pink" | "red" | "blue";

interface CtaButtonProps {
  href: string;
  label: string;
  color: ButtonColor;
  /** primary = coloured pill, secondary = white pill with a coloured icon. */
  variant: "primary" | "secondary";
  className?: string;
}

/**
 * The pill shaped call to action used on the hero, timeline cards,
 * callout and footer. On hover the arrow slides to the left and the
 * label moves over it.
 */
export function CtaButton({ href, label, color, variant, className }: CtaButtonProps) {
  const classes = ["c-button", `button-${color}`, `button-${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <a href={href} className={classes}>
      <span className="c-button_icon -hover">
        <span className="c-icon">
          <ArrowRight />
        </span>
      </span>
      <span className="c-button_label">{label}</span>
      <span className="c-button_icon -default">
        <span className="c-icon">
          <ArrowRight />
        </span>
      </span>
    </a>
  );
}
