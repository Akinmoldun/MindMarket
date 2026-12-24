import { useState, type FormEvent } from "react";
import {
  contactBrandRails,
  contactHeardOptions,
  contactNextSteps,
  contactStripRails,
} from "../data/contact";
import { ArrowRight, ChevronDown, PhoneIcon } from "./Icons";

/**
 * Contact block on /contact-us: heading, "Book a call" button, the form
 * and the "What happens next" card. Same markup, labels and classes as the
 * live page; the form validates in the browser and shows a thank-you note.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div>
      <div
        className="heading-lg underline-wave mb-fluid-xl max-w-[600px]"
        data-once-inview
      >
        <p>
          Let&apos;s Start A <strong>Conversation</strong>
        </p>
      </div>

      <div className="mb-fluid-md">
        <a
          className="c-button button-green button-primary"
          href="https://calendly.com/sina-mindmarket/15min"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="c-button_icon -hover">
            <span className="c-icon">
              <PhoneIcon />
            </span>
          </span>
          <span className="c-button_label">Book a call</span>
          <span className="c-button_icon -default">
            <span className="c-icon">
              <PhoneIcon />
            </span>
          </span>
        </a>
      </div>

      <div className="c-wysiwyg [&_p]:body-md!">
        <p>
          We read every message and reply within 12 business hours with a
          15-minute call slot. Prefer email? Write to{" "}
          <a href="mailto:curious@mindmarket.com">curious@mindmarket.com</a>.
        </p>
      </div>

      <div className="mt-6 rounded-md bg-white pt-3 pb-3.5 lg:hidden">
        <p className="mb-2 px-3 text-[11px] font-semibold tracking-[0.08em] text-charcoal/60 uppercase">
          Trusted by
        </p>
        <div className="c-brands-rails -strip">
          {contactStripRails.map((rail) => (
            <c-rail
              key={rail.id}
              id={rail.id}
              className="c-rail c-brands-rails_rail"
              data-direction={rail.direction}
              data-velocity={rail.velocity}
            >
              <div className="c-rail_container" data-container="">
                <div className="c-rail_pattern" data-pattern="">
                  <BrandList brands={rail.brands} repeat={1} />
                </div>
              </div>
            </c-rail>
          ))}
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-[40px]">
        {sent ? (
          <div className="c-form c-contact-form @container mt-fluid-xl" role="status">
            <div className="rounded-md bg-white p-6">
              <h2 className="heading-xxs mb-2">Thank you. Your message is on its way.</h2>
              <p className="body-md">
                We reply within 12 business hours with a 15-minute call slot.
              </p>
            </div>
          </div>
        ) : (
          <form
            className="c-form c-contact-form @container mt-fluid-xl"
            name="contact"
            method="POST"
            onSubmit={onSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="g-recaptcha-response" value="" />
            <fieldset className="grid gap-x-gutter gap-y-8 lg:grid-cols-2 @xl:grid-cols-2">
              <div className="c-form_item col-span-full lg:col-span-1">
                <label className="c-form_label" htmlFor="contact-name">
                  Full Name <sup className="text-red-500">*</sup>
                </label>
                <input
                  className="c-form_input"
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Jane Doe"
                  required
                />
              </div>

              <div className="c-form_item col-span-full lg:col-span-1">
                <label className="c-form_label" htmlFor="contact-email">
                  Work Email <sup className="text-red-500">*</sup>
                </label>
                <input
                  className="c-form_input"
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="e.g. jane@example.com"
                  required
                />
              </div>

              <div className="c-form_item">
                <label className="c-form_label" htmlFor="contact-company">
                  Company <sup className="text-red-500">*</sup>
                </label>
                <input
                  className="c-form_input"
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="e.g. Acme Corp"
                  required
                />
              </div>

              <div className="c-form_item max-lg:col-span-full">
                <label className="c-form_label" htmlFor="contact-heard_about">
                  How did you hear about us? <sup className="text-red-500">*</sup>
                </label>
                <div className="c-form_select_wrap">
                  <select
                    className="c-form_select"
                    id="contact-heard_about"
                    name="heard_about"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    {contactHeardOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <div className="c-form_select_icon">
                    <span className="c-icon">
                      <ChevronDown />
                    </span>
                  </div>
                </div>
              </div>

              <div className="c-form_item col-span-full">
                <label className="c-form_label" htmlFor="contact-message">
                  What&apos;s the main challenge you&apos;re trying to solve?{" "}
                  <sup className="text-red-500">*</sup>
                </label>
                <textarea
                  className="c-form_textarea"
                  id="contact-message"
                  name="message"
                  autoComplete="off"
                  placeholder="e.g., We need to understand why our product/service isn't resonating in the German market..."
                  required
                />
              </div>
            </fieldset>

            <div className="mt-8 mb-fluid-xl flex justify-between gap-gutter max-sm:flex-col">
              <div>
                <p className="max-w-60 max-sm:max-w-none">
                  60+ countries · 400+ projects delivered · 50+ global clients.
                  Itemised quote within 48 hours of our call.
                </p>
              </div>
              <div className="shrink-0 max-sm:w-full">
                <button
                  type="submit"
                  className="c-button button-green button-primary max-sm:justify-center max-sm:[--button-width:100%]"
                >
                  <span className="c-button_icon -hover">
                    <span className="c-icon">
                      <ArrowRight />
                    </span>
                  </span>
                  <span className="c-button_label">Start the conversation</span>
                  <span className="c-button_icon -default">
                    <span className="c-icon">
                      <ArrowRight />
                    </span>
                  </span>
                </button>
              </div>
            </div>

            <div>
              <p className="body-sm text-charcoal/50 [&_a]:underline">
                This site is protected by reCAPTCHA and the Google{" "}
                <a href="https://policies.google.com/privacy">Privacy Policy</a> and{" "}
                <a href="https://policies.google.com/terms">Terms of Service</a>{" "}
                apply.
              </p>
            </div>
          </form>
        )}

        <aside className="mt-fluid-xl rounded-md bg-white p-6 max-lg:hidden lg:sticky lg:top-[calc(var(--spacing-safe-header)+20px)]">
          <h2 className="heading-xxs mb-4">What happens next</h2>
          <ol className="mb-6 flex flex-col gap-3">
            {contactNextSteps.map((step, index) => (
              <li key={step} className="body-sm flex items-start gap-3">
                <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-green-500 text-xs font-bold">
                  {index + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mb-2.5 text-[11px] font-semibold tracking-[0.08em] uppercase text-charcoal/60">
            Trusted by
          </p>

          <div className="c-brands-rails -card">
            {contactBrandRails.map((rail) => (
              <c-rail
                key={rail.id}
                id={rail.id}
                className="c-rail c-brands-rails_rail"
                data-direction={rail.direction}
                data-velocity={rail.velocity}
              >
                <div className="c-rail_container" data-container="">
                  <div className="c-rail_pattern" data-pattern="">
                    <BrandList brands={rail.brands} repeat={1} />
                  </div>
                </div>
              </c-rail>
            ))}
          </div>

          <p className="mt-4 border-t border-beige-500 pt-3 text-sm font-semibold">
            60+ countries · 400+ projects delivered · 50+ global clients.
          </p>
        </aside>
      </div>
    </div>
  );
}

function BrandList({
  brands,
  repeat,
}: {
  brands: { name: string; logo: string }[];
  repeat: number;
}) {
  return (
    <>
      {Array.from({ length: repeat }).flatMap((_, copy) =>
        brands.map((brand) => (
          <div className="c-brands-rails_item" key={`${copy}-${brand.name}`}>
            <span className="c-brands-rails_logo">
              <img src={brand.logo} alt={copy === 0 ? brand.name : ""} decoding="async" />
            </span>
            <span className="c-brands-rails_name">{brand.name}</span>
          </div>
        )),
      )}
    </>
  );
}
