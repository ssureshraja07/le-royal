import { Link } from 'react-router-dom';
import Img from '../components/Img';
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
            <Link to={`/destinations/${p.slug}`} className="group block relative overflow-hidden">
              <Img
                name={p.card}
                alt={`${p.name} in ${p.place}`}
                className="w-full h-64 transition-transform duration-500 group-hover:scale-105"
                priority
              />
              <span className="absolute top-3 left-3 bg-brand/90 text-gold text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-gold/30">
                {p.place}
              </span>
            </Link>
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                {p.status}
              </p>
              <h2 className="text-2xl font-semibold mt-1">{p.name}</h2>
              <p className="text-xs text-muted mt-0.5">{p.region}</p>
              <p className="text-sm text-muted mt-3 flex-1 leading-relaxed">{p.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.highlights.map((h) => (
                  <span
                    key={h}
                    className="text-xs bg-cream text-brand px-2.5 py-1 rounded border border-brand/10"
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
