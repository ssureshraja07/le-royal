import { useId, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { properties } from '../data/properties';
import { site, telLink, waLink } from '../data/site';

export default function Contact() {
  const baseId = useId();
  const [f, setF] = useState({ name: '', phone: '', email: '', message: '' });
  const [submittedUrl, setSubmittedUrl] = useState('');

  const set = (k) => (e) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    if (submittedUrl) setSubmittedUrl('');
  };

  // TODO: Connect to backend / email service API when available.
  const handleSubmit = (e) => {
    e.preventDefault();
    const url = waLink(
      `Contact Enquiry\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email || 'N/A'}\nMessage: ${f.message}`,
    );
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <SectionTitle
        as="h1"
        eyebrow="Get in Touch"
        title="Contact Us"
        sub="Reach our central reservations desk or connect directly with our properties."
      />

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div className="space-y-6">
          <div className="royal-card p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-semibold">{site.name}</h2>
            <p className="text-sm text-muted leading-relaxed">{site.address}</p>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-semibold text-brand">Phone:</span>{' '}
                <a href={telLink(site.phone)} className="hover:text-brand-light underline underline-offset-4">
                  {site.phone}
                </a>
                {' / '}
                <a href={telLink(site.phone2)} className="hover:text-brand-light underline underline-offset-4">
                  {site.phone2}
                </a>
              </p>
              <p>
                <span className="font-semibold text-brand">Email:</span>{' '}
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-brand-light underline underline-offset-4"
                >
                  {site.email}
                </a>
              </p>
              <p className="text-xs text-muted pt-1">{site.hours}</p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noreferrer" className="btn">
                Chat on WhatsApp
              </a>
              <a href={telLink()} className="btn-brand">
                Call Now
              </a>
            </div>
          </div>

          <div className="royal-card p-6 space-y-3">
            <h3 className="text-xl font-semibold">Property Desks</h3>
            <ul className="divide-y divide-periwinkle/25 text-sm">
              {properties.map((p) => (
                <li key={p.slug} className="py-2.5 flex flex-wrap justify-between gap-2">
                  <span className="font-medium text-brand">
                    {p.name} ({p.place})
                  </span>
                  <a href={telLink(p.phone)} className="text-muted hover:text-brand">
                    {p.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <iframe
            title="Le Royal Hospitality Head Office Google Map"
            className="w-full h-72 rounded-md border border-periwinkle/40 shadow-md"
            loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
          />
        </div>

        <form
          onSubmit={handleSubmit}
          aria-labelledby={`${baseId}-form-title`}
          className="royal-card p-6 sm:p-8 space-y-5"
        >
          <div>
            <h2 id={`${baseId}-form-title`} className="text-2xl font-semibold">
              Send a Message
            </h2>
            <p className="text-sm text-muted mt-1">
              Share your questions or stay dates and our concierge team will respond promptly.
            </p>
          </div>

          <div>
            <label htmlFor={`${baseId}-name`} className="block text-sm font-medium text-ink mb-1">
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${baseId}-name`}
              name="name"
              type="text"
              autoComplete="name"
              className="input"
              value={f.name}
              onChange={set('name')}
              required
            />
            <p className="error-msg">
              <span aria-hidden="true">⚠</span>
              <span>Please enter your full name.</span>
            </p>
          </div>

          <div>
            <label htmlFor={`${baseId}-phone`} className="block text-sm font-medium text-ink mb-1">
              Phone / WhatsApp Number <span aria-hidden="true">*</span>
            </label>
            <span id={`${baseId}-phone-hint`} className="block text-xs text-muted mb-1.5">
              Include country code if outside India (e.g., +91 98400 72190).
            </span>
            <input
              id={`${baseId}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              aria-describedby={`${baseId}-phone-hint`}
              className="input"
              value={f.phone}
              onChange={set('phone')}
              required
            />
            <p className="error-msg">
              <span aria-hidden="true">⚠</span>
              <span>Please enter a valid contact number.</span>
            </p>
          </div>

          <div>
            <label htmlFor={`${baseId}-email`} className="block text-sm font-medium text-ink mb-1">
              Email Address
            </label>
            <input
              id={`${baseId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              className="input"
              value={f.email}
              onChange={set('email')}
            />
            <p className="error-msg">
              <span aria-hidden="true">⚠</span>
              <span>Please enter a valid email address.</span>
            </p>
          </div>

          <div>
            <label htmlFor={`${baseId}-msg`} className="block text-sm font-medium text-ink mb-1">
              Your Message <span aria-hidden="true">*</span>
            </label>
            <textarea
              id={`${baseId}-msg`}
              name="message"
              className="input min-h-36 resize-y"
              value={f.message}
              onChange={set('message')}
              required
            />
            <p className="error-msg">
              <span aria-hidden="true">⚠</span>
              <span>Please include a brief message.</span>
            </p>
          </div>

          <button type="submit" className="btn w-full">
            Send Message via WhatsApp
          </button>

          <div role="status" aria-live="polite">
            {submittedUrl && (
              <div className="bg-cream/60 border border-periwinkle/50 rounded p-4 text-sm text-ink">
                <p className="font-semibold text-brand">Enquiry prepared for WhatsApp.</p>
                <p className="text-xs text-muted mt-1">
                  If WhatsApp did not open automatically,{' '}
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-brand underline underline-offset-4"
                  >
                    click here to send your message
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
