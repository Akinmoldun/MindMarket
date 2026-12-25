import { useState, type FormEvent } from 'react';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [markets, setMarkets] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-md bg-green p-8 text-charcoal">
        <h3 className="heading-sm mb-3">Thanks, {name.trim()}!</h3>
        <p className="body-md mb-6 leading-relaxed">
          Your project inquiry has been captured in this preview. For live inquiries, email{' '}
          <a href="mailto:curious@mindmarket.com" className="underline font-medium">
            curious@mindmarket.com
          </a>
          .
        </p>
        <button
          type="button"
          className="c-button button-dark"
          onClick={() => {
            setName('');
            setEmail('');
            setCompany('');
            setMarkets('');
            setMessage('');
            setSubmitted(false);
          }}
        >
          <span className="c-button_label">Send another message</span>
        </button>
      </div>
    );
  }

  return (
    <form className="c-form flex flex-col gap-5" onSubmit={onSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="body-sm font-medium">
            Full name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-sm border border-charcoal/20 bg-white px-4 py-3 text-charcoal outline-none transition focus:border-charcoal"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className="body-sm font-medium">
            Work email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-sm border border-charcoal/20 bg-white px-4 py-3 text-charcoal outline-none transition focus:border-charcoal"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-company" className="body-sm font-medium">
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className="w-full rounded-sm border border-charcoal/20 bg-white px-4 py-3 text-charcoal outline-none transition focus:border-charcoal"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-markets" className="body-sm font-medium">
            Target markets
          </label>
          <input
            id="contact-markets"
            name="markets"
            type="text"
            value={markets}
            onChange={(e) => setMarkets(e.target.value)}
            placeholder="e.g. UK, Germany, Japan"
            className="w-full rounded-sm border border-charcoal/20 bg-white px-4 py-3 text-charcoal outline-none transition focus:border-charcoal"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="body-sm font-medium">
          Tell us about your project *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What are you researching, who do you want to speak with, and when do you need insights?"
          className="w-full resize-y rounded-sm border border-charcoal/20 bg-white px-4 py-3 text-charcoal outline-none transition focus:border-charcoal"
        />
      </div>

      <div className="pt-2">
        <button type="submit" className="c-button button-yellow button-secondary">
          <span className="c-button_label">Send inquiry</span>
        </button>
      </div>
    </form>
  );
}
