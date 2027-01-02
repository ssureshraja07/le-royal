import { Link } from 'react-router-dom';
import Img from '../components/Img';
import SectionTitle from '../components/SectionTitle';
import BookingBar from '../components/BookingBar';
import { properties } from '../data/properties';
import { experiences, instagramFeed, offers, site, telLink, waLink } from '../data/site';

import welcome from '../images/chennai/IMG (6).jpg';
import home from '../images/home.png';
import foodImg from '../images/food.png';
import honeymoonImg from '../images/honeymoon.png';
import weekendImg from '../images/weekend.png';

const hotelAmenities = [
  {
    title: 'All-Day Dining',
    desc: 'Authentic South Indian breakfasts, Chettinad specials, and fresh hill-grown coffee served daily.',
  },
  {
    title: 'Bonfire & Lawn Evenings',
    desc: 'Warm starlit campfire setups, acoustic music requests, and private family dinner arrangements.',
  },
  {
    title: 'High-Speed Wi-Fi',
    desc: 'Reliable fiber connectivity across suites and lounges — ideal for workations and executive stays.',
  },
  {
    title: 'Travel & Trek Desk',
    desc: 'Airport transfers, local sightseeing cabs, guided waterfall treks, and coffee-estate walks.',
  },
];

const galleryHighlights = [
  {
    img: foodImg,
    eyebrow: 'Culinary Craft',
    title: 'Regional Flavours & Estate Coffee',
    alt: 'Curated South Indian dining and breakfast spread at Le Royal Hospitality',
  },
  {
    img: honeymoonImg,
    eyebrow: 'Romantic Escapes',
    title: 'Private Hilltop Moments',
    alt: 'Romantic suite setup for couples at Le Royal Hospitality',
  },
  {
    img: weekendImg,
    eyebrow: 'Weekend Retreats',
    title: 'Unwind Above the Clouds',
    alt: 'Relaxing weekend getaway at Le Royal Hospitality',
  },
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-[540px] h-[76vh] max-h-[760px] flex items-center">
        <img
          src={home}
          alt="Le Royal Hospitality hill-station palace resort overlooking misty hills"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
          decoding="sync"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pb-10">
          <div className="max-w-xl bg-white/92 backdrop-blur-md p-7 sm:p-10 rounded-3xl sm:rounded-[2.5rem] shadow-2xl border border-cream">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-brand-light mb-3">
              Le Royal Hospitality · Tamil Nadu
            </p>

            <h1 className="text-brand text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              Stay like royalty, in the hills and the city.
            </h1>

            <p className="mt-4 text-base sm:text-lg text-ink/90 leading-relaxed">
              Three distinctive sanctuaries across Yercaud, Kolli Hills, and Chennai — united by warm Tamil hospitality and timeless elegance.
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <Link to="/book-now" className="btn">
                Book Your Stay
              </Link>

              <Link to="/destinations" className="btn-outline-brand">
                Explore Properties
              </Link>
            </div>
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

          <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-periwinkle/35 py-5">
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

        <figure className="rounded-md overflow-hidden shadow-xl border border-periwinkle/35 bg-brand">
          <img
            src={welcome}
            alt="Welcoming lobby and colonnade interior at Le Royal Hospitality"
            className="w-full h-[340px] sm:h-[400px] object-cover"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="px-6 py-4 text-white flex flex-wrap items-center justify-between gap-2 border-t border-sky/25">
            <span className="text-xs uppercase tracking-[0.2em] text-sky font-semibold">
              Signature Standard
            </span>
            <span className="font-serif text-lg sm:text-xl">
              Curated Hills &amp; City Stays
            </span>
          </figcaption>
        </figure>
      </section>

      <section className="bg-cream/45 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle
            eyebrow="Destinations"
            title="Our Properties"
            sub="Select a destination to explore suites, amenities, photo galleries, and curated local experiences."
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
                  <h3 className="text-2xl font-semibold mt-2">{p.name}</h3>
                  <p className="text-sm text-muted mt-2 flex-1">{p.tagline}</p>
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
              <img
                src={o.img}
                alt={o.alt}
                className="w-full h-56 object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-light">
                  {o.badge}
                </p>
                <h3 className="text-2xl font-semibold mt-1">{o.title}</h3>
                <p className="text-sm text-muted mt-2 flex-1">{o.text}</p>
                <p className="text-xs font-medium text-brand bg-cream/60 px-3 py-2 rounded mt-4 border border-periwinkle/25">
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
                className="group rounded-md overflow-hidden border border-sky/25 bg-brand-dark shadow-lg flex flex-col"
              >
                <div className="overflow-hidden">
                  <Img
                    name={e.img}
                    alt={e.alt}
                    className="w-full h-52 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-sky font-semibold">
                    {e.place}
                  </p>
                  <h3 className="!text-white text-xl font-semibold mt-1">{e.title}</h3>
                  <p className="text-xs text-cream/90 mt-1.5 leading-relaxed">{e.desc}</p>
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
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramFeed.map((item, idx) => (
            <a
              key={idx}
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label={`View on Instagram: ${item.caption}`}
              className="group rounded overflow-hidden shadow-sm border border-periwinkle/30 bg-white flex flex-col"
            >
              <div className="aspect-square overflow-hidden">
                <Img
                  name={item.img}
                  alt={item.caption}
                  className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="px-2.5 py-2 text-[11px] font-medium text-brand bg-white group-hover:bg-cream/50 transition-colors flex-1">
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

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle
          eyebrow="Guest Comforts"
          title="Signature Amenities & Highlights"
          sub="Every stay includes thoughtful touches designed for unhurried rest, family joy, and effortless travel."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {hotelAmenities.map((item, i) => (
            <div
              key={item.title}
              className="royal-card p-6 flex flex-col justify-between border-t-2 border-t-sky"
            >
              <div>
                <span className="font-serif text-2xl font-semibold text-sky">
                  0{i + 1}
                </span>
                <h3 className="text-xl font-semibold mt-2 text-brand">
                  {item.title}
                </h3>
                <p className="text-sm text-muted mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {galleryHighlights.map((item) => (
            <figure
              key={item.title}
              className="royal-card overflow-hidden flex flex-col group"
            >
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="p-5 bg-white border-t border-sky/25">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-light">
                  {item.eyebrow}
                </p>
                <p className="font-serif text-xl font-semibold text-brand mt-1">
                  {item.title}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-cream/45 py-16 px-4 sm:px-6 border-t border-periwinkle/30">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-light">
            Concierge Reservations
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mt-2">
            Need help planning your stay?
          </h2>
          <p className="mt-3 text-muted">
            <a href={telLink(site.phone)} className="hover:text-brand underline underline-offset-4">
              {site.phone}
            </a>{' '}
            /{' '}
            <a href={telLink(site.phone2)} className="hover:text-brand underline underline-offset-4">
              {site.phone2}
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
