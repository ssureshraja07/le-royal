import { useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { properties } from '../data/properties';

const getToday = () => new Date().toISOString().split('T')[0];

/**
 * Quick booking search bar.
 * TODO: Connect checkAvailability() to the live Hotel Booking Engine API endpoint
 * when credentials and room-inventory endpoints are provided.
 */
export default function BookingBar({ defaultProperty }) {
  const nav = useNavigate();
  const baseId = useId();
  const today = getToday();

  const [f, setF] = useState({
    property: defaultProperty || properties[0].name,
    checkIn: '',
    checkOut: '',
    guests: 2,
  });

  const set = (k) => (e) => {
    const val = e.target.value;
    setF((prev) => {
      const next = { ...prev, [k]: val };
      if (k === 'checkIn' && prev.checkOut && prev.checkOut < val) {
        next.checkOut = val;
      }
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    nav('/book-now', { state: f });
  };

  return (
    <section
      aria-label="Quick availability search"
      className="max-w-6xl mx-auto px-4 -mt-12 relative z-20"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-2xl border border-periwinkle/40 rounded-md p-5 sm:p-6 grid gap-4 md:grid-cols-5 items-end"
      >
        <div>
          <label
            htmlFor={`${baseId}-property`}
            className="block text-xs font-semibold uppercase tracking-wider text-brand mb-1.5"
          >
            Destination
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
                {p.name} ({p.place})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${baseId}-checkin`}
            className="block text-xs font-semibold uppercase tracking-wider text-brand mb-1.5"
          >
            Check-in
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
        </div>

        <div>
          <label
            htmlFor={`${baseId}-checkout`}
            className="block text-xs font-semibold uppercase tracking-wider text-brand mb-1.5"
          >
            Check-out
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
        </div>

        <div>
          <label
            htmlFor={`${baseId}-guests`}
            className="block text-xs font-semibold uppercase tracking-wider text-brand mb-1.5"
          >
            Guests
          </label>
          <input
            id={`${baseId}-guests`}
            name="guests"
            type="number"
            min="1"
            max="12"
            inputMode="numeric"
            className="input"
            value={f.guests}
            onChange={set('guests')}
            required
          />
        </div>

        <button type="submit" className="btn w-full min-h-12">
          Check Availability
        </button>
      </form>
    </section>
  );
}
