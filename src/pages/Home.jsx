import { Link } from 'react-router-dom';
import Img from '../components/Img';
import SectionTitle from '../components/SectionTitle';
import BookingBar from '../components/BookingBar';
import { properties } from '../data/properties';
import { experiences, instagramFeed, offers, site, telLink, waLink } from '../data/site';

import welcome from "../images/chennai/IMG (6).jpg";
import home from "../images/home.png"

export default function Home() {
  return (
    <>
      <section className="relative min-h-[540px] h-[76vh] max-h-[760px] flex items-center">
        <img
          src={home}
          alt="Le Royal Hospitality hill-station palace resort at golden hour"
          className="absolute inset-0 w-full h-full"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand/65 to-brand/30" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 text-white pb-10">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-gold mb-3">
            Le Royal Hospitality · Tamil Nadu
          </p>
          <h1 className="!text-white text-4xl sm:text-5xl md:text-6xl font-bold max-w-2xl leading-tight">
            Stay like royalty, in the hills and the city.
          </h1>
          <p className="mt-4 max-w-xl text-base sm:text-lg text-white/90 leading-relaxed">
            Three distinctive sanctuaries across Yercaud, Kolli Hills, and Chennai — united by warm Tamil hospitality and timeless elegance.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/book-now" className="btn">
              Book Your Stay
            </Link>
            <Link to="/destinations" className="btn-outline">
              Explore Properties
            </Link>
          </div>
        </div>
      </section>

      <BookingBar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionTitle
            center={false}
            eyebrow="Our Heritage"
            title="Welcome to Le Royal Hospitality"
          />
          <p className="text-muted leading-relaxed">
            From mist-wrapped coffee plantations in the Shevaroy Hills to tranquil stone cottages in the Kolli Hills and a refined urban sanctuary in Chennai, Le Royal Hospitality crafts unhurried stays rooted in place.
          </p>
          <p className="text-muted leading-relaxed mt-4">
            Every property brings together architectural character, regional South Indian dining, and attentive personal service designed for family retreats, romantic escapes, and executive stays alike.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-brand/15 py-5">
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted">Destinations</dt>
              <dd className="font-serif text-3xl font-semibold text-brand mt-1">3</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted">Hill Retreats</dt>
              <dd className="font-serif text-3xl font-semibold text-brand mt-1">2</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted">Guest Care</dt>
              <dd className="font-serif text-3xl font-semibold text-brand mt-1">24/7</dd>
            </div>
          </dl>

          <Link to="/about" className="btn mt-8">
            Know More About Us
          </Link>
        </div>
        <div className="relative">
          <img
            src={welcome}
            alt="Teakwood colonnade veranda lounge at Le Royal Hospitality"
            className="w-full h-[380px] sm:h-[440px] rounded-md shadow-xl"
          />
          <div className="hidden sm:block absolute -bottom-5 -left-5 bg-brand text-white px-6 py-4 rounded shadow-xl border border-gold/40">
            <p className="text-xs uppercase tracking-[0.2em] text-gold">Signature Standard</p>
            <p className="font-serif text-xl mt-1">Curated Hills &amp; City Stays</p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle
            eyebrow="Destinations"
            title="Our Properties"
            sub="Select a destination to explore suites, amenities, photo galleries, and curated local experiences."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {properties.map((p) => (
              <article key={p.slug} className="royal-card overflow-hidden flex flex-col">
                <Link to={`/destinations/${p.slug}`} className="group block relative overflow-hidden">
                  <img
                    src={p.card}
                    alt={`${p.name} in ${p.place}`}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-brand/90 text-gold text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-gold/30">
                    {p.place}
                  </span>
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                    {p.status}
                  </p>
                  <h3 className="text-2xl font-semibold mt-1">{p.name}</h3>
                  <p className="text-sm text-muted mt-2 flex-1">{p.tagline}</p>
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
                  <Link to={`/destinations/${p.slug}`} className="btn mt-6 w-full">
                    View Property
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle
          eyebrow="Seasonal Privileges"
          title="Featured Offers & Packages"
          sub="Thoughtfully bundled stays with breakfast, dining, and guided regional experiences."
        />
        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((o) => (
            <article key={o.title} className="royal-card overflow-hidden flex flex-col">
              <img src={o.img} alt={o.alt} className="w-full h-56" />
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                  {o.badge}
                </p>
                <h3 className="text-2xl font-semibold mt-1">{o.title}</h3>
                <p className="text-sm text-muted mt-2 flex-1">{o.text}</p>
                <p className="text-xs font-medium text-brand bg-cream px-3 py-2 rounded mt-4">
                  Includes: {o.highlight}
                </p>
                <div className="mt-5 flex gap-3">
                  <a
                    href={waLink(`Hi, I am interested in the ${o.title} package.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn flex-1"
                  >
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/offers" className="btn-brand">
            View All Offers &amp; Packages
          </Link>
        </div>
      </section>

      <section className="bg-brand py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle
            eyebrow="Curated Journeys"
            title="Experiences to Remember"
            sub="Guided hill treks, hidden waterfalls, estate trails, and starlit evenings curated by our concierges."
            light
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {experiences.map((e) => (
              <article
                key={e.title}
                className="group relative rounded-md overflow-hidden border border-gold/25 bg-brand-dark shadow-lg"
              >
                <Img
                  name={e.img}
                  alt={e.alt}
                  className="w-full h-72 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/45 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold">
                    {e.place}
                  </p>
                  <h3 className="!text-white text-xl font-semibold mt-1">{e.title}</h3>
                  <p className="text-xs text-white/80 mt-1.5 leading-relaxed">{e.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle
          eyebrow={site.instagramHandle}
          title="Moments from Le Royal"
          sub="Follow our latest seasonal highlights, misty sunrises, and culinary stories on Instagram."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {instagramFeed.map((item, idx) => (
            <a
              key={idx}
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label={`View on Instagram: ${item.caption}`}
              className="group relative aspect-square rounded overflow-hidden shadow-sm border border-brand/10"
            >
              <Img
                name={item.img}
                alt={item.caption}
                className="w-full h-full transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-brand-dark/80 text-white text-[11px] px-2.5 py-1.5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                {item.caption}
              </span>
            </a>
          ))}
        </div>
        <div className="text-center mt-8">
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="btn-brand"
          >
            Follow {site.instagramHandle}
          </a>
        </div>
      </section>

      <section className="bg-cream py-16 px-4 sm:px-6 border-t border-brand/10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
            Concierge Reservations
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mt-2">
            Need help planning your stay?
          </h2>
          <p className="mt-3 text-muted">
            <a href={telLink()} className="hover:text-brand underline underline-offset-4">
              {site.phone}
            </a>{' '}
            ·{' '}
            <a href={`mailto:${site.email}`} className="hover:text-brand underline underline-offset-4">
              {site.email}
            </a>
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a href={waLink()} target="_blank" rel="noreferrer" className="btn">
              Chat on WhatsApp
            </a>
            <Link to="/contact" className="btn-brand">
              Send an Enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
