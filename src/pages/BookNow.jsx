import { useId, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import { properties } from '../data/properties';
import { site, telLink, waLink } from '../data/site';

const getToday = () => new Date().toISOString().split('T')[0];

export default function BookNow() {
  const { state } = useLocation();
  const baseId = useId();
  const today = getToday();

  const initialProperty = state?.property || properties[0].name;
  const initialPropObj = properties.find((p) => p.name === initialProperty) || properties[0];

  const [f, setF] = useState({
    property: initialProperty,
    room: state?.room || initialPropObj.rooms[0].name,
    checkIn: state?.checkIn || '',
    checkOut: state?.checkOut || '',
    guests: state?.guests || 2,
    name: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [submittedUrl, setSubmittedUrl] = useState('');

  const activeProp = properties.find((p) => p.name === f.property) || properties[0];

  const set = (k) => (e) => {
    const val = e.target.value;
    setF((prev) => {
      const next = { ...prev, [k]: val };
      if (k === 'property') {
        const nextProp = properties.find((p) => p.name === val) || properties[0];
        next.room = nextProp.rooms[0].name;
      }
      if (k === 'checkIn' && prev.checkOut && prev.checkOut < val) {
        next.checkOut = val;
      }
      return next;
    });
    if (submittedUrl) setSubmittedUrl('');
  };

  // TODO: Send booking request payload to Hotel Booking Engine API when credentials arrive.
  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = [
      'Booking Enquiry',
      `Property: ${f.property}`,
      `Room Category: ${f.room}`,
      `Check-in: ${f.checkIn}`,
      `Check-out: ${f.checkOut}`,
      `Guests: ${f.guests}`,
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      `Email: ${f.email || 'N/A'}`,
      `Special Requests: ${f.notes || 'None'}`,
    ].join('\n');
    const url = waLink(msg);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <SectionTitle
        as="h1"
        eyebrow="Direct Reservations"
        title="Book Your Stay"
        sub="Select your destination, dates, and guest details — our reservations desk confirms availability promptly."
      />

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          aria-labelledby={`${baseId}-booking-heading`}
          className="lg:col-span-2 royal-card p-6 sm:p-8 grid sm:grid-cols-2 gap-5"
        >
          <div className="sm:col-span-2">
            <h2 id={`${baseId}-booking-heading`} className="text-2xl font-semibold">
              Reservation Enquiry Form
            </h2>
            <p className="text-sm text-muted mt-1">
              No immediate payment required — receive direct confirmation and best available rates.
            </p>
          </div>

          <div>
            <label htmlFor={`${baseId}-property`} className="block text-sm font-medium text-ink mb-1">
              Select Property <span aria-hidden="true">*</span>
            </label>
            <select
              id={`${baseId}-property`}
              name="property"
              className="input"
              value={f.property}
              onChange={set('property')}
            >
              {properties.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name} — {p.place}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${baseId}-room`} className="block text-sm font-medium text-ink mb-1">
              Room Category
            </label>
            <select
              id={`${baseId}-room`}
              name="room"
              className="input"
              value={f.room}
              onChange={set('room')}
            >
              {activeProp.rooms.map((r) => (
                <option key={r.name} value={r.name}>
                  {r.name} ({r.price})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${baseId}-checkin`} className="block text-sm font-medium text-ink mb-1">
              Check-in Date <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${baseId}-checkin`}
              name="checkIn"
              type="date"
              min={today}
              className="input"
              value={f.checkIn}
              onChange={set('checkIn')}
              required
            />
            <p className="error-msg">
              <span aria-hidden="true">⚠</span>
              <span>Please select a check-in date.</span>
            </p>
          </div>

          <div>
            <label htmlFor={`${baseId}-checkout`} className="block text-sm font-medium text-ink mb-1">
              Check-out Date <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${baseId}-checkout`}
              name="checkOut"
              type="date"
              min={f.checkIn || today}
              className="input"
              value={f.checkOut}
              onChange={set('checkOut')}
              required
            />
            <p className="error-msg">
              <span aria-hidden="true">⚠</span>
              <span>Check-out must be on or after check-in.</span>
            </p>
          </div>

          <div>
            <label htmlFor={`${baseId}-guests`} className="block text-sm font-medium text-ink mb-1">
              Number of Guests <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${baseId}-guests`}
              name="guests"
              type="number"
              min="1"
              max="20"
              inputMode="numeric"
              className="input"
              value={f.guests}
              onChange={set('guests')}
              required
            />
            <p className="error-msg">
              <span aria-hidden="true">⚠</span>
              <span>Enter at least 1 guest.</span>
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
              Phone / WhatsApp <span aria-hidden="true">*</span>
            </label>
            <input
              id={`${baseId}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className="input"
              value={f.phone}
              onChange={set('phone')}
              required
            />
            <p className="error-msg">
              <span aria-hidden="true">⚠</span>
              <span>Please enter your phone number.</span>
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

          <div className="sm:col-span-2">
            <label htmlFor={`${baseId}-notes`} className="block text-sm font-medium text-ink mb-1">
              Special Requests or Package Preference
            </label>
            <textarea
              id={`${baseId}-notes`}
              name="notes"
              className="input min-h-28 resize-y"
              placeholder="Early check-in, extra bed, dietary preferences, or package name..."
              value={f.notes}
              onChange={set('notes')}
            />
          </div>

          <div className="sm:col-span-2">
            <button type="submit" className="btn w-full">
              Send Booking Enquiry
            </button>
          </div>

          <div className="sm:col-span-2" role="status" aria-live="polite">
            {submittedUrl && (
              <div className="bg-cream/60 border border-periwinkle/50 rounded p-4 text-sm text-ink">
                <p className="font-semibold text-brand">
                  Your booking enquiry for {f.property} is ready.
                </p>
                <p className="text-xs text-muted mt-1">
                  If WhatsApp did not launch automatically,{' '}
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-brand underline underline-offset-4"
                  >
                    click here to send your reservation request
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </form>

        <aside className="royal-card p-6 space-y-5 bg-cream/35">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-light">
              Selected Stay
            </p>
            <h3 className="text-2xl font-semibold mt-1">{activeProp.name}</h3>
            <p className="text-xs text-muted mt-0.5">
              {activeProp.place} · {activeProp.status}
            </p>
          </div>

          <dl className="space-y-2.5 text-sm border-y border-periwinkle/35 py-4">
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Room</dt>
              <dd className="font-medium text-brand text-right">{f.room}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Check-in</dt>
              <dd className="font-medium text-ink">{f.checkIn || 'Select date'}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Check-out</dt>
              <dd className="font-medium text-ink">{f.checkOut || 'Select date'}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-muted">Guests</dt>
              <dd className="font-medium text-ink">{f.guests}</dd>
            </div>
          </dl>

          <div className="text-xs text-muted space-y-2 leading-relaxed">
            <p className="font-semibold text-brand uppercase tracking-wider">
              Direct Concierge Assistance
            </p>
            <p>
              Call:{' '}
              <a href={telLink()} className="text-brand underline underline-offset-4">
                {site.phone}
              </a>
            </p>
            <p>
              Email:{' '}
              <a href={`mailto:${site.email}`} className="text-brand underline underline-offset-4">
                {site.email}
              </a>
            </p>
            <p>{site.hours}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
