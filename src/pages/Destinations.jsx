import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import { properties } from '../data/properties';

export default function Destinations() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <SectionTitle
        as="h1"
        eyebrow="Tamil Nadu Collection"
        title="Our Properties"
        sub="Choose a destination to explore suites, amenities, photo galleries, and curated local experiences."
      />
      <div className="grid md:grid-cols-3 gap-8">
        {properties.map((p) => (
          <article key={p.slug} className="royal-card overflow-hidden flex flex-col">
            <Link to={`/destinations/${p.slug}`} className="group block overflow-hidden">
              <img
                src={p.card}
                alt={`${p.name} in ${p.place}`}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
            </Link>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-light">
                  {p.status}
                </p>
                <span className="bg-cream text-brand text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-periwinkle/40">
                  {p.place}
                </span>
              </div>
              <h2 className="text-2xl font-semibold mt-2">{p.name}</h2>
              <p className="text-xs text-muted mt-0.5">{p.region}</p>
              <p className="text-sm text-muted mt-3 flex-1 leading-relaxed">{p.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.highlights.map((h) => (
                  <span
                    key={h}
                    className="text-xs bg-cream/60 text-brand px-2.5 py-1 rounded border border-periwinkle/35"
                  >
                    {h}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <Link to={`/destinations/${p.slug}`} className="btn flex-1">
                  View Property
                </Link>
                <Link
                  to="/book-now"
                  state={{ property: p.name }}
                  className="btn-brand"
                >
                  Book
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
