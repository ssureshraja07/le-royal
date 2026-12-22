import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import { offers, site, telLink, waLink } from '../data/site';

export default function Offers() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <SectionTitle
        as="h1"
        eyebrow="Seasonal Privileges"
        title="Offers & Packages"
        sub={`Seasonal retreats and special stay packages across our properties. Call ${site.phone} or message us on WhatsApp to customize your stay.`}
      />

      <div className="grid md:grid-cols-3 gap-8">
        {offers.map((o, idx) => (
          <article key={o.title} className="royal-card overflow-hidden flex flex-col">
            <img
              src={o.img}
              alt={o.alt}
              className="w-full h-60 object-cover"
              fetchPriority={idx === 0 ? 'high' : undefined}
              decoding={idx === 0 ? 'sync' : 'async'}
            />
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-light">
                {o.badge}
              </p>
              <h2 className="text-2xl font-semibold mt-1">{o.title}</h2>
              <p className="text-sm text-muted mt-2 flex-1 leading-relaxed">{o.text}</p>
              <p className="text-xs font-medium text-brand bg-cream/60 px-3 py-2.5 rounded mt-4 border border-periwinkle/25">
                Package Highlight: {o.highlight}
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href={telLink()} className="btn-outline-brand flex-1">
                  Call Desk
                </a>
                <a
                  href={waLink(`Hi, I am interested in the ${o.title} offer.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn flex-1"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 bg-brand text-white rounded-md p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-sky font-semibold">
            Custom Group &amp; Event Rates
          </p>
          <h2 className="!text-white text-2xl sm:text-3xl font-semibold mt-1">
            Planning a family reunion or corporate offsite?
          </h2>
          <p className="text-sm text-cream/90 mt-2 max-w-xl">
            Our reservations team can arrange multi-room blocks, private courtyard dinners, and guided local itineraries across Yercaud and Kolli Hills.
          </p>
        </div>
        <Link to="/book-now" className="btn-sky shrink-0">
          Request Group Quote
        </Link>
      </div>
    </section>
  );
}
