import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';

import about from '../images/about.png';
import welcomeImg from '../images/chennai/IMG (6).jpg';
import foodImg from '../images/food.png';
import weekendImg from '../images/weekend.png';
import honeymoonImg from '../images/honeymoon.png';

const verticals = [
  {
    title: 'Hotels & Accommodation',
    text: 'Providing comfortable, well-maintained and professionally managed accommodation for business and leisure travellers.',
    img: welcomeImg,
    alt: 'Hotels and accommodation at Le Royal Hospitality',
  },
  {
    title: 'Restaurants & Food and Beverage',
    text: 'Offering diverse culinary experiences with quality ingredients, excellent food presentation and attentive service.',
    img: foodImg,
    alt: 'Dining and culinary experiences at Le Royal Hospitality',
  },
  {
    title: 'Bar & Lounge Operations',
    text: 'Creating welcoming social spaces with professional service, quality beverages and a premium ambience.',
    img: honeymoonImg,
    alt: 'Lounge ambience at Le Royal Hospitality',
  },
  {
    title: 'Banquets & Events',
    text: 'Delivering memorable experiences for weddings, corporate gatherings, celebrations, conferences and special occasions.',
    img: weekendImg,
    alt: 'Banquets and events at Le Royal Hospitality',
  },
  {
    title: 'Wellness & Lifestyle',
    text: 'Supporting relaxation and wellbeing through thoughtfully designed wellness and lifestyle experiences.',
    img: about,
    alt: 'Wellness and relaxation at Le Royal Hospitality',
  },
];

const missionPoints = [
  'To deliver outstanding hospitality with personalised guest care.',
  'To maintain the highest standards of cleanliness, comfort and service.',
  'To develop and manage hospitality properties with professional expertise.',
  'To create memorable dining, accommodation and event experiences.',
  'To build long-term relationships with guests, employees, business partners and stakeholders.',
  'To continuously improve through technology, innovation and employee development.',
];

const coreValues = [
  {
    title: 'Guest First',
    text: 'Every guest matters. Every experience counts.',
  },
  {
    title: 'Excellence',
    text: 'Delivering quality without compromise.',
  },
  {
    title: 'Integrity',
    text: 'Building trust through honesty and transparency.',
  },
  {
    title: 'Innovation',
    text: 'Embracing new ideas and modern solutions.',
  },
  {
    title: 'Teamwork',
    text: 'Growing together through collaboration.',
  },
  {
    title: 'Responsibility',
    text: 'Growing responsibly and sustainably.',
  },
];

const presence = [
  {
    place: 'Chennai',
    desc: 'Urban hospitality, accommodation, dining and events.',
    slug: '/destinations/chennai',
  },
  {
    place: 'Yercaud',
    desc: 'Leisure and destination hospitality.',
    slug: '/destinations/yercaud',
  },
  {
    place: 'Kolli Hills',
    desc: 'Nature-oriented hospitality and guest experiences.',
    slug: '/destinations/kolli-hills',
  },
];

export default function About() {
  return (
    <>
      <section className="relative h-80 sm:h-96 flex items-center justify-center">
        <img
          src={about}
          alt="Le Royal Hospitality"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
          decoding="sync"
        />
        <div className="relative z-10 text-center px-4">
          <div className="bg-white/92 backdrop-blur-md px-8 py-6 rounded-3xl shadow-xl border border-cream max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-light mb-2">
              Le Royal Hospitality
            </p>
            <h1 className="text-brand text-4xl sm:text-5xl font-semibold">About Us</h1>
            <p className="text-sm sm:text-base text-muted mt-2">
              Redefining Hospitality Through Excellence, Comfort &amp; Care
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <SectionTitle
            center={false}
            eyebrow="Who We Are"
            title="Le Royal Hospitality"
          />
          <p className="text-muted leading-relaxed">
            Le Royal Hospitality is a growing hospitality management and hotel operations company committed to delivering exceptional guest experiences through quality accommodation, personalised service, culinary excellence and professional hospitality management.
          </p>
          <p className="text-muted leading-relaxed mt-4">
            With a vision to redefine the hospitality experience, we focus on creating welcoming environments where every guest feels valued, comfortable and cared for. Our approach combines modern hospitality standards, operational efficiency and a strong commitment to customer satisfaction.
          </p>
          <p className="text-muted leading-relaxed mt-4">
            We believe hospitality is not just about providing accommodation; it is about creating memorable experiences through genuine care, attention to detail and consistent service excellence.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-xl border border-periwinkle/35">
          <img
            src={welcomeImg}
            alt="Welcoming interior at Le Royal Hospitality"
            className="w-full h-80 sm:h-96 object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      <section className="bg-cream/45 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <SectionTitle
            eyebrow="Our Journey"
            title="Our Story"
          />
          <div className="space-y-4 text-muted leading-relaxed max-w-3xl mx-auto text-base sm:text-lg">
            <p>
              Le Royal Hospitality was established with a clear vision of building a trusted hospitality brand that brings together quality, comfort, innovation and service excellence.
            </p>
            <p>
              Our journey is driven by a passion for hospitality and a commitment to developing professionally managed properties that meet the evolving expectations of today&apos;s travellers, business guests and leisure customers.
            </p>
            <p>
              Through strategic management, dedicated teams and continuous improvement, we aim to establish a strong presence in the hospitality industry while maintaining our core values of integrity, quality and guest satisfaction.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle
          eyebrow="What We Do"
          title="Our Business Verticals"
          sub="Comprehensive hospitality operations designed to deliver comfort, flavour, and memorable moments."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {verticals.map((v) => (
            <article
              key={v.title}
              className="royal-card overflow-hidden flex flex-col group"
            >
              <div className="overflow-hidden">
                <img
                  src={v.img}
                  alt={v.alt}
                  className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-semibold text-brand">{v.title}</h3>
                <p className="text-sm text-muted mt-2 leading-relaxed flex-1">
                  {v.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-cream/45 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8">
          <article className="bg-white p-8 rounded-2xl shadow-md border-t-4 border-sky">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-light">
              Looking Forward
            </p>
            <h2 className="text-3xl font-semibold mt-1 mb-4">Our Vision</h2>
            <p className="text-muted leading-relaxed text-base">
              To become a recognised and trusted hospitality brand known for exceptional guest experiences, operational excellence, innovation and sustainable business growth.
            </p>
          </article>

          <article className="bg-white p-8 rounded-2xl shadow-md border-t-4 border-brand">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-light">
              Daily Promise
            </p>
            <h2 className="text-3xl font-semibold mt-1 mb-4">Our Mission</h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-muted">
              {missionPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="text-sky font-bold mt-0.5">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle
          eyebrow="What Guides Us"
          title="Our Core Values"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((val, idx) => (
            <article
              key={val.title}
              className="royal-card p-6 border-t-2 border-t-sky"
            >
              <span className="font-serif text-2xl font-semibold text-sky">
                0{idx + 1}
              </span>
              <h3 className="text-2xl font-semibold text-brand mt-1">
                {val.title}
              </h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                {val.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-brand text-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <SectionTitle
            eyebrow="People &amp; Culture"
            title="Our Commitment to Excellence"
            light
          />
          <p className="text-cream/90 leading-relaxed max-w-3xl mx-auto text-base sm:text-lg">
            At Le Royal Hospitality, we understand that our people are our greatest strength. We invest in developing skilled professionals, strengthening operational processes and creating a culture that encourages accountability, teamwork and service excellence.
          </p>
          <p className="text-cream/90 leading-relaxed max-w-3xl mx-auto mt-4 text-base sm:text-lg">
            From the first guest interaction to the final farewell, our focus remains on delivering a seamless and satisfying experience.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle
          eyebrow="Across Tamil Nadu"
          title="Our Presence"
          sub="Our hospitality operations and business presence extend across:"
        />
        <div className="grid md:grid-cols-3 gap-6">
          {presence.map((item) => (
            <article
              key={item.place}
              className="royal-card p-7 flex flex-col justify-between border-l-4 border-l-sky"
            >
              <div>
                <h3 className="text-2xl font-semibold text-brand">
                  {item.place}
                </h3>
                <p className="text-sm text-muted mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <Link
                to={item.slug}
                className="text-xs font-semibold uppercase tracking-widest text-brand-light hover:text-brand mt-5 inline-flex items-center gap-1"
              >
                Explore {item.place} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-cream/45 py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto bg-white p-8 sm:p-12 rounded-3xl shadow-lg border border-sky/30 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-light">
            Leadership Note
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-brand mt-2 mb-6">
            A Message from Our Leadership
          </h2>
          <blockquote className="text-muted text-base sm:text-lg italic leading-relaxed space-y-4">
            <p>
              &ldquo;At Le Royal Hospitality, we believe that true hospitality goes beyond infrastructure and facilities. It is defined by the people, the service and the experiences we create.&rdquo;
            </p>
            <p>
              &ldquo;Our commitment is to build a hospitality organisation where quality, professionalism and genuine guest care are at the heart of everything we do. With the dedication of our team and the trust of our guests and partners, we look forward to achieving greater milestones together.&rdquo;
            </p>
          </blockquote>
          <div className="mt-8 pt-6 border-t border-cream">
            <p className="font-serif text-2xl font-semibold text-brand">
              Saravanan Rajasekar
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-brand-light font-semibold mt-1">
              Corporate General Manager
            </p>
            <p className="text-sm text-muted mt-0.5">Le Royal Hospitality</p>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link to="/destinations" className="btn">
            Explore Our Destinations
          </Link>
        </div>
      </section>
    </>
  );
}
