import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import {
  burgerCtas,
  burgerImages,
  navAccordions,
  primaryNavLinks,
  quoteCta,
  type NavAccordion,
} from "../data/site";
import { ArrowRight, ChevronDown, LogoMark, LogoWordmark, MenuBurger, MenuChevron } from "./Icons";
import { QuoteButton } from "./QuoteButton";

/** Wordmark + mascot, linked to the home page. */
export function BrandLogo({ className }: { className: string }) {
  return (
    <a className={className} href="/">
      <span className="sr-only">Home</span>
      <span className="c-icon">
        <LogoMark />
      </span>
      <span className="c-icon">
        <LogoWordmark />
      </span>
    </a>
  );
}

interface DropdownCardProps {
  href: string;
  label: string;
  image: string;
  imageAlt: string;
}

/** Image tile used inside the desktop dropdowns. */
function DropdownCard({ href, label, image, imageAlt }: DropdownCardProps) {
  return (
    <a href={href} className="c-menu-desktop_dropdown_cta">
      <div className="c-menu-desktop_dropdown_visual">
        <img
          src={image}
          alt={imageAlt}
          width={500}
          height={650}
          loading="lazy"
          className="c-menu-desktop_dropdown_image"
        />
      </div>
      <div className="c-menu-desktop_dropdown_cta_content">
        <span className="c-menu-desktop_dropdown_cta_label">{label}</span>
        <div className="c-menu-desktop_dropdown_cta_icon">
          <span className="c-icon">
            <ArrowRight />
          </span>
        </div>
      </div>
    </a>
  );
}

/** Dropdown panel for one primary navigation group. */
function NavDropdown({ group }: { group: NavAccordion }) {
  const isStacked = group.columns === 1;
  const links = [...group.links];
  if (group.seeAllLabel) links.push({ label: group.seeAllLabel, href: group.href });

  return (
    <div className="c-menu-desktop_dropdown">
      <div className="c-menu-desktop_dropdown_inner">
        <DropdownCard
          href={group.href}
          label={group.label}
          image={group.image}
          imageAlt={group.imageAlt}
        />
        <div className="c-menu-desktop_dropdown_wrap">
          <ul className={"c-menu-desktop_dropdown_list" + (isStacked ? " -stacked" : "")}>
            {links.map((link, index) => (
              <li
                key={link.href + link.label}
                className="c-menu-desktop_dropdown_item"
                style={{ "--index": index } as CSSProperties}
              >
                <a href={link.href} className="c-menu-desktop_dropdown_link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/**
 * Fixed desktop navigation: a white pill bar with the logo, links with
 * dropdowns, a green round menu button with a second dropdown,
 * and the "Get a quote" button beside it.
 */
export function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [burgerOpen, setBurgerOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setBurgerOpen(false);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        setBurgerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <nav ref={navRef} className="c-menu-desktop" aria-label="Main">
      <div className="c-menu-desktop_bar" onMouseLeave={() => setOpenDropdown(null)}>
        <BrandLogo className="c-menu-desktop_logo" />

        <div className="c-menu-desktop_inner">
          <ul className="c-menu-desktop_list">
            {navAccordions.map((group) => (
              <li
                key={group.label}
                className={
                  "c-menu-desktop_item" + (openDropdown === group.label ? " active" : "")
                }
                data-has-children="true"
                onMouseEnter={() => {
                  setBurgerOpen(false);
                  setOpenDropdown(group.label);
                }}
              >
                <a
                  href={group.href}
                  className="c-menu-desktop_link"
                  data-dropdown-trigger
                  aria-expanded={openDropdown === group.label}
                  onFocus={() => setOpenDropdown(group.label)}
                >
                  <span className="c-menu-desktop_link_label">{group.label}</span>
                  <span className="c-menu-desktop_chevron" aria-hidden="true">
                    <span className="c-icon">
                      <ChevronDown />
                    </span>
                  </span>
                </a>
                <NavDropdown group={group} />
              </li>
            ))}

            <li className="c-menu-desktop_item" onMouseEnter={() => setOpenDropdown(null)}>
              <a href={primaryNavLinks[primaryNavLinks.length - 1].href} className="c-menu-desktop_link">
                <span className="c-menu-desktop_link_label">
                  {primaryNavLinks[primaryNavLinks.length - 1].label}
                </span>
              </a>
            </li>

            <li
              className={
                "c-menu-desktop_item -buger-menu" + (burgerOpen ? " active" : "")
              }
              data-has-children="true"
            >
              <div className="relative">
                <button
                  type="button"
                  className="c-menu-desktop_button"
                  data-dropdown-trigger
                  aria-label={burgerOpen ? "Close menu" : "Open menu"}
                  aria-expanded={burgerOpen}
                  onClick={() => setBurgerOpen((open) => !open)}
                >
                  <span className="sr-only">Open menu</span>
                  <span className="c-icon c-menu-desktop_button_icon -open">
                    <MenuBurger />
                  </span>
                  <span className="c-icon c-menu-desktop_button_icon -close">
                    <MenuChevron />
                  </span>
                </button>
              </div>

              <div className="c-menu-desktop_dropdown">
                <div className="c-menu-desktop_dropdown_inner">
                  {burgerCtas.map((cta) => (
                    <DropdownCard
                      key={cta.label}
                      href={cta.href}
                      label={cta.label}
                      image={burgerImages[cta.label].src}
                      imageAlt={burgerImages[cta.label].alt}
                    />
                  ))}
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div>
        <QuoteButton
          href={quoteCta.href}
          label={quoteCta.label}
          className="c-menu-desktop_contact"
        />
      </div>
    </nav>
  );
}
