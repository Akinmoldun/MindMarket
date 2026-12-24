import { Fragment } from "react";
import { footer, quoteCta } from "../data/site";
import { CtaButton } from "./CtaButton";

interface FooterProps {
  /** Some pages (contact) show a different call to action. */
  cta?: { ctaHref: string; ctaLabel: string };
}

/**
 * Yellow footer: intro with a quote button, site links, the big
 * "Let's Connect" title with a hand drawn wave, the two offices,
 * and the legal strip with the ESOMAR logo and LinkedIn.
 */
export function Footer({ cta }: FooterProps = {}) {
  const ctaHref = cta?.ctaHref ?? quoteCta.href;
  const ctaLabel = cta?.ctaLabel ?? quoteCta.label;
  return (
    <footer className="c-footer">
      <div className="container">
        <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
          <div className="col-span-full md:col-start-2 md:col-span-14">
            <div className="grid gap-x-gutter gap-y-fluid-2xl md:grid-cols-14">
              <div className="col-span-full md:col-span-6 xl:col-span-4">
                <p className="max-md:heading-xs md:body-lg max-w-[450px] font-medium">
                  {footer.intro}
                </p>
                <CtaButton
                  href={ctaHref}
                  label={ctaLabel}
                  color="yellow"
                  variant="secondary"
                  className="mt-fluid-sm"
                />
              </div>

              <div className="col-span-full md:col-span-5 md:col-start-9 xl:col-span-4 xl:col-start-10">
                <nav className="grid grid-cols-2 gap-x-gutter gap-y-2.5">
                  {footer.navColumns.map((column, columnIndex) => (
                    <ul key={columnIndex} className="flex flex-col gap-y-1.5">
                      {column.map((link) => (
                        <li key={link.href}>
                          <a href={link.href} target="_self" className="hover:underline">
                            {link.label}
                          </a>
                        </li>
                      ))}
                      {columnIndex === 1 && (
                        <li>
                          <button
                            type="button"
                            className="cursor-pointer text-left hover:underline"
                          >
                            Cookie Preferences
                          </button>
                        </li>
                      )}
                    </ul>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="grid grid-cols-6 gap-gutter md:grid-cols-16">
          <div className="col-span-full md:col-start-2 md:col-span-14">
            <div className="grid gap-x-gutter gap-y-fluid-xl pt-8 max-lg:border-t max-lg:border-charcoal/20 lg:grid-cols-14">
              <div className="col-span-full block lg:col-span-7">
                <p
                  className="heading-2xl underline-wave -wave-large -ml-[0.07em]"
                  data-once-inview
                >
                  {footer.connectTitle.first} <br />
                  <u>{footer.connectTitle.second}</u>
                </p>
              </div>

              <div className="col-span-full max-lg:row-start-1 lg:col-span-4 lg:col-start-10">
                <div className="c-footer_contact">
                  {footer.offices.map((office) => (
                    <p key={office.city}>
                      <strong>{office.city}</strong> <br />
                      {office.lines.map((line) => (
                        <Fragment key={line.label}>
                          <a href={line.href} target="_blank" rel="noopener">
                            {line.label}
                          </a>{" "}
                          <br />
                        </Fragment>
                      ))}
                      {office.hours}
                    </p>
                  ))}
                  <p>
                    <a href={`mailto:${footer.email}`}>
                      <strong>{footer.email}</strong>
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-fluid-xl grid grid-cols-14 lg:gap-gutter">
              <div className="col-span-full max-lg:mb-fluid-sm max-lg:border-b max-lg:border-charcoal/20 max-lg:pb-fluid-sm lg:col-span-7">
                <span>{footer.copyright}</span>
              </div>
              <div className="col-span-7 lg:col-span-3 lg:col-start-10">
                <div>
                  <a
                    href="https://www.esomar.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={footer.esomarLogo}
                      alt="ESOMAR"
                      loading="lazy"
                      decoding="async"
                      width={400}
                      height={47}
                      className="h-auto max-w-[200px]"
                    />
                  </a>
                </div>
              </div>
              <div className="col-span-7 flex flex-wrap items-center justify-end gap-x-8 text-right max-xs:flex-col max-xs:items-end lg:col-span-2 lg:col-start-13">
                <ul className="max-lg:underline">
                  <li>
                    <a href={footer.linkedin} target="_self" className="hover:underline">
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
