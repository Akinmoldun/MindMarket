import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type CSSProperties } from "react";
import { mobileNavLinks, navAccordions, quoteCta } from "../data/site";
import { ChevronDown, ContactIcon } from "./Icons";
import { BrandLogo } from "./Header";

/**
 * Mobile navigation: a white bar with the logo, a "Get a quote" link and
 * a burger. The menu slides down with accordions for each service group.
 * Opening it adds `has-menu-mobile-open` to <html>, as the styles expect.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("has-menu-mobile-open", open);
    return () => document.documentElement.classList.remove("has-menu-mobile-open");
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="c-menu-mobile" data-lenis-prevent="true">
      <div className="c-menu-mobile_bar">
        <BrandLogo className="c-menu-mobile_logo" />
        <div className="c-menu-mobile_cta">
          <div>
            <a className="c-menu-mobile_contact max-[360px]:hidden" href={quoteCta.href}>
              {quoteCta.label}
            </a>
          </div>
          <div className="relative">
            <button
              type="button"
              className="c-menu-mobile_burger"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">Toggle menu</span>
              <span className="c-menu-mobile_burger_icon -default">
                <span className="c-menu-mobile_burger_icon_line" />
                <span className="c-menu-mobile_burger_icon_line" />
              </span>
              <span className="c-menu-mobile_burger_icon -close">
                <span className="c-menu-mobile_burger_icon_line" />
                <span className="c-menu-mobile_burger_icon_line" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <nav className="c-menu-mobile_nav" aria-label="Mobile">
        <div className="c-menu-mobile_nav_inner">
          <ul className="c-menu-mobile_list">
            {navAccordions.map((group, index) => {
              const isOpen = openAccordion === group.label;
              const links = [...group.links];
              if (group.seeAllLabel) links.push({ label: group.seeAllLabel, href: group.href });
              return (
                <li
                  key={group.label}
                  className="c-menu-mobile_list_item"
                  style={{ "--index": index } as CSSProperties}
                >
                  <div className={"c-menu-mobile_accordion" + (isOpen ? " is-open" : "")}>
                    <button
                      type="button"
                      className="c-menu-mobile_accordion_button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenAccordion(isOpen ? null : group.label)}
                    >
                      <span className="c-menu-mobile_nav_label">{group.label}</span>
                      <span>
                        <span className="c-icon c-menu-mobile_accordion_button_icon">
                          <ChevronDown />
                        </span>
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          className="c-menu-mobile_accordion_content"
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.35, ease: [0.5, 0, 0, 1] }}
                        >
                          <ul className="c-menu-mobile_accordion_list">
                            {links.map((link, linkIndex) => (
                              <li key={link.href + link.label}>
                                <a
                                  href={link.href}
                                  className={
                                    "c-menu-mobile_accordion_link" +
                                    (group.seeAllLabel && linkIndex === links.length - 1
                                      ? " -all"
                                      : "")
                                  }
                                  onClick={close}
                                >
                                  {link.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </li>
              );
            })}

            {mobileNavLinks.map((link, index) => (
              <li
                key={link.label}
                className="c-menu-mobile_list_item"
                style={{ "--index": index + navAccordions.length } as CSSProperties}
              >
                <a href={link.href} className="c-menu-mobile_nav_link" onClick={close}>
                  <span className="c-menu-mobile_nav_label">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <a href={quoteCta.href} className="c-menu-mobile_nav_contact" onClick={close}>
            <span className="c-menu-mobile_nav_label c-menu-mobile_nav_contact_label">
              Contact
            </span>
            <span className="c-menu-mobile_nav_contact_icon">
              <span className="c-icon">
                <ContactIcon />
              </span>
            </span>
          </a>
        </div>
      </nav>
    </div>
  );
}
