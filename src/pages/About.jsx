import { Link } from 'react-router-dom';
import Img from '../components/Img';
import SectionTitle from '../components/SectionTitle';

import about from '../images/about.png';

const team = [
  {
    name: 'Raghavendra Natarajan',
    role: 'Managing Director',
    bio: 'Leads group vision and heritage property stewardship across Tamil Nadu.',
    img: 'team-1.jpg',
  },
  {
    name: 'Meenakshi Sundaram',
    role: 'General Manager',
    bio: 'Oversees guest experience standards, culinary excellence, and concierge curation.',
    img: 'team-2.svg',
  },
  {
    name: 'Karthikeyan Velu',
    role: 'Operations Head',
    bio: 'Directs resort operations, sustainability practices, and seamless guest stays.',
    img: 'team-3.svg',
  },
];

const history = [
  {
    year: '2016',
    title: 'La Feliz Palacio Opens in Yercaud',
    text: 'Founded our flagship hill retreat amidst fragrant coffee plantations in the Shevaroy Hills.',
  },
  {
    year: '2020',
    title: 'NTR Heritage Resort in Kolli Hills',
    text: 'Expanded into the Eastern Ghats with handcrafted stone-and-timber mountain cottages.',
  },
  {
    year: '2026',
    title: 'Expanding to Chennai',
    text: 'Launching Le Royal Chennai to bring tranquil courtyard hospitality to Tamil Nadu’s capital.',
  },
];

const expertise = [
  {
    title: 'Authentic Regional Culinary Craft',
    text: 'Locally sourced estate produce, traditional Tamil recipes, and refined multi-cuisine dining.',
  },
  {
    title: 'Curated Nature & Heritage Trails',
    text: 'Private estate walks, waterfall excursions, and temple heritage tours led by local guides.',
  },
  {
    title: 'Sustainable Hill Stewardship',
    text: 'Low-impact architecture, rainwater harvesting, and shade-tree conservation across our hills.',
  },
  {
    title: 'Intimate Retreats & Gatherings',
    text: 'Tailored arrangements for family milestones, boutique weddings, and executive offsites.',
  },
];

const why = [
  'Warm, personal service rooted in South Indian hospitality traditions',
  'Handpicked scenic locations across Yercaud, Kolli Hills, and Chennai',
  'Spacious, thoughtfully appointed suites crafted for quiet rest',
  'Guided local sightseeing, estate walks, and cultural experiences',
  'Direct reservations assistance with rapid phone & WhatsApp support',
  'Over a decade of dedicated regional hospitality leadership',
];

export default function About() {
  return (
    <>
      <section className="relative h-80 sm:h-96 flex items-center justify-center">
        <img
          src={about}
          alt="Misty mountain balcony view at Le Royal Hospitality"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
          decoding="sync"
        />
        <div className="relative z-10 text-center px-4">
          <div className="bg-white/92 backdrop-blur-md px-8 py-6 rounded-md shadow-xl border border-cream">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-light mb-2">
              Our Story &amp; Philosophy
            </p>
            <h1 className="text-brand text-4xl sm:text-5xl font-semibold">About Us</h1>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <SectionTitle center={false} eyebrow="Who We Are" title="Stewards of Refined Stays" />
          <p className="text-muted leading-relaxed">
            Le Royal Hospitality was created with a singular purpose: to offer unhurried sanctuaries in Tamil Nadu’s most memorable landscapes. Whether nestled in misty coffee estates or situated in a peaceful urban courtyard, every stay is shaped around warmth, comfort, and authentic local character.
          </p>
          <p className="text-muted leading-relaxed mt-4">
            We believe true luxury is felt in unscripted attentiveness — fresh filter coffee on a quiet veranda, spotless handcrafted rooms, and journeys guided by people who deeply know their region.
          </p>
        </div>
        <Img
          name="veranda-lounge.jpg"
          alt="Heritage veranda lounge and guest reception at Le Royal Hospitality"
          className="w-full h-80 rounded-md shadow-xl"
        />
      </section>

      <section className="bg-cream/45 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8">
          <article className="bg-white p-8 rounded-md shadow-md border-t-4 border-brand-light">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-light">
              Looking Forward
            </p>
            <h2 className="text-3xl font-semibold mt-1 mb-3">Our Vision</h2>
            <p className="text-muted leading-relaxed">
              To be Tamil Nadu’s most trusted boutique hospitality collection — celebrated for preserving local architectural heritage, nurturing mountain ecosystems, and delivering unforgettable personal warmth.
            </p>
          </article>
          <article className="bg-white p-8 rounded-md shadow-md border-t-4 border-brand">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-light">
              Daily Promise
            </p>
            <h2 className="text-3xl font-semibold mt-1 mb-3">Our Mission</h2>
            <p className="text-muted leading-relaxed">
              To welcome every guest like family through spotless sanctuaries, thoughtful culinary experiences, transparent service, and curated connections to the hills, heritage, and culture surrounding each property.
            </p>
          </article>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle eyebrow="Milestones" title="Our History" />
        <div className="space-y-8">
          {history.map((item) => (
            <div
              key={item.year}
              className="flex flex-col sm:flex-row gap-4 sm:gap-8 border-l-2 border-periwinkle pl-6"
            >
              <span className="font-serif text-brand-light text-3xl font-semibold shrink-0 sm:w-20">
                {item.year}
              </span>
              <div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted mt-1 leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream/45 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionTitle
            eyebrow="Leadership"
            title="Management Team"
            sub="Experienced hospitality professionals dedicated to making every visit effortless."
          />
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            {team.map((member) => (
              <article key={member.name} className="royal-card p-6">
                <Img
                  name={member.img}
                  alt={`${member.name}, ${member.role}`}
                  className="w-44 h-44 rounded-full mx-auto ring-2 ring-periwinkle/50"
                />
                <h3 className="text-2xl font-semibold mt-5">{member.name}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-light mt-1">
                  {member.role}
                </p>
                <p className="text-sm text-muted mt-3 leading-relaxed">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle
          eyebrow="Craft &amp; Care"
          title="Hospitality Expertise"
          sub="Decades of combined experience across estate resorts, culinary arts, and bespoke concierge service."
        />
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {expertise.map((item) => (
            <article
              key={item.title}
              className="bg-white p-6 rounded-md shadow-sm border border-periwinkle/30"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">{item.text}</p>
            </article>
          ))}
        </div>

        <SectionTitle
          eyebrow="Guest Promise"
          title="Why Choose Le Royal Hospitality"
          sub="Our attention to detail shows in every stay."
        />
        <ul className="grid sm:grid-cols-2 gap-4">
          {why.map((w) => (
            <li
              key={w}
              className="border-l-4 border-brand-light bg-white shadow-sm px-5 py-4 rounded-r text-sm text-ink"
            >
              {w}
            </li>
          ))}
        </ul>

        <div className="text-center mt-12">
          <Link to="/destinations" className="btn">
            Explore Our Destinations
          </Link>
        </div>
      </section>
    </>
  );
}
