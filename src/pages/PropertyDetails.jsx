import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Img from '../components/Img';
import SectionTitle from '../components/SectionTitle';
import BookingBar from '../components/BookingBar';
import { properties } from '../data/properties';
import { site, telLink, waLink } from '../data/site';

// Imported image (path / data URI) -> <img>. Plain file name like 'exp-stream.jpg' -> <Img>.
function Photo({ src, alt, className = '', priority = false }) {
  if (!src) return null;
  if (src.includes('/')) {
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        className={`object-cover ${className}`}
      />
    );
  }
  return <Img name={src} alt={alt} className={className} priority={priority} />;
}

function CheckList({ items }) {
  return (
    <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-3.5">
      {items.map((item) => (
        <li
          key={item}
          className="border-l-4 border-brand-light bg-white shadow-sm px-4 py-3.5 rounded-r text-sm text-ink"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function PropertyDetails() {
  const { slug } = useParams();
  const p = properties.find((x) => x.slug === slug);
  const dialogRef = useRef(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (selectedPhoto && !dlg.open) {
      dlg.showModal();
    }
  }, [selectedPhoto]);

  if (!p) return <Navigate to="/destinations" replace />;

  const closeModal = () => {
    dialogRef.current?.close();
    setSelectedPhoto(null);
  };

  return (
    <>
      <section className="relative h-[58vh] min-h-[380px] flex items-center justify-center">
        <Photo
          src={p.hero}
          alt={`${p.name} in ${p.place}`}
          className="absolute inset-0 w-full h-full"
          priority
        />
        <div className="relative z-10 text-center px-4 pb-8 max-w-2xl w-full">
          <div className="bg-white/92 backdrop-blur-md px-6 sm:px-8 py-6 rounded-md shadow-xl border border-cream">
            <Link
              to="/destinations"
              className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-brand-light hover:text-brand hover:underline mb-3"
            >
              ← All Destinations
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted mb-2">
              {p.status}
            </p>
            <h1 className="text-brand text-4xl sm:text-5xl md:text-6xl font-semibold">
              {p.name}
            </h1>
            <p className="mt-2 text-brand-light text-base sm:text-lg font-medium">
              {p.place} · {p.region}
            </p>
          </div>
        </div>
      </section>

      <BookingBar defaultProperty={p.name} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <SectionTitle eyebrow="Property Overview" title={`Experience ${p.name}`} />
        <p className="text-muted leading-relaxed text-base sm:text-lg mx-auto">{p.overview}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          {p.highlights.map((h) => (
            <span
              key={h}
              className="text-xs font-semibold uppercase tracking-wider bg-cream/60 text-brand px-4 py-1.5 rounded-full border border-periwinkle/45"
            >
              {h}
            </span>
          ))}
        </div>
      </section>

      <section className="bg-cream/45 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle
            eyebrow="Accommodations"
            title="Room Categories"
            sub="Select a suite tailored to your party size and comfort preferences."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {p.rooms.map((r) => (
              <article key={r.name} className="royal-card overflow-hidden flex flex-col">
                <Photo src={r.img} alt={`${r.name} at ${p.name}`} className="w-full h-56" />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-2xl font-semibold">{r.name}</h3>
                    <span className="text-xs font-semibold text-brand-light shrink-0">
                      {r.price}
                    </span>
                  </div>
                  <p className="text-xs text-muted mt-1">
                    {r.size} · {r.occupancy}
                  </p>
                  <p className="text-sm text-muted mt-3 flex-1 leading-relaxed">{r.desc}</p>
                  <Link
                    to="/book-now"
                    state={{ property: p.name, room: r.name }}
                    className="btn mt-5 w-full"
                  >
                    Book This Room
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <SectionTitle eyebrow="In-Room Comforts" title="Room Amenities" />
        <CheckList items={p.amenities} />
      </section>

      <section className="bg-cream/45 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionTitle eyebrow="On-Site" title="Facilities & Services" />
          <CheckList items={p.facilities} />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle
          eyebrow="Visual Tour"
          title="Photo Gallery"
          sub="Select any photograph to view it in detail."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {p.gallery.map((g, idx) => (
            <button
              key={`${g.img}-${idx}`}
              type="button"
              onClick={() => setSelectedPhoto(g)}
              aria-label={`View photo: ${g.caption}`}
              className="group rounded overflow-hidden shadow-md border border-periwinkle/30 bg-white text-left cursor-pointer flex flex-col"
            >
              <div className="overflow-hidden w-full">
                <Photo
                  src={g.img}
                  alt={g.caption}
                  className="w-full h-40 sm:h-44 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <span className="px-3 py-2 text-xs font-medium text-brand bg-white group-hover:bg-cream/50 transition-colors flex-1 w-full">
                {g.caption}
              </span>
            </button>
          ))}
        </div>
      </section>

      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-dialog-caption"
        onClose={() => setSelectedPhoto(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="m-auto max-w-4xl w-[92vw] rounded-md bg-brand-dark text-white p-0 border border-sky/40 shadow-2xl backdrop:bg-black/75"
      >
        {selectedPhoto && (
          <div>
            <Photo
              src={selectedPhoto.img}
              alt={selectedPhoto.caption}
              className="w-full max-h-[75vh] !object-contain bg-neutral-950"
            />
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <p id="gallery-dialog-caption" className="text-sm text-cream">
                {selectedPhoto.caption}
              </p>
              <button type="button" onClick={closeModal} className="btn-sky !py-2 !px-4 shrink-0">
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>

      <section className="bg-brand py-20 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionTitle
            eyebrow="Local Sightseeing"
            title="Experiences Nearby"
            sub={`Nature trails, landmarks, and regional discoveries around ${p.place}.`}
            light
          />
          <div className="grid sm:grid-cols-3 gap-6">
            {p.experiences.map((exp) => (
              <article
                key={exp.title}
                className="bg-brand-dark rounded-md overflow-hidden border border-sky/25 shadow-lg flex flex-col"
              >
                <Photo src={exp.img} alt={exp.title} className="w-full h-48" />
                <div className="p-5 flex-1">
                  <h3 className="!text-sky text-xl font-semibold">{exp.title}</h3>
                  <p className="text-sm text-cream/90 mt-2 leading-relaxed">{exp.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <SectionTitle eyebrow="Find Us" title="Location & Contact Details" />
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="royal-card p-6 sm:p-8 space-y-4">
            <h3 className="text-2xl font-semibold">{p.name}</h3>
            <p className="text-sm text-muted leading-relaxed">{p.address}</p>
            <div className="space-y-1.5 text-sm">
              <p>
                <span className="font-semibold text-brand">Direct Line:</span>{' '}
                <a
                  href={telLink(p.phone || site.phone)}
                  className="text-ink hover:text-brand-light underline underline-offset-4"
                >
                  {p.phone || site.phone}
                </a>
              </p>
              <p>
                <span className="font-semibold text-brand">Email:</span>{' '}
                <a
                  href={`mailto:${site.email}`}
                  className="text-ink hover:text-brand-light underline underline-offset-4"
                >
                  {site.email}
                </a>
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={waLink(`Hi, I would like to know more about ${p.name} in ${p.place}.`)}
                target="_blank"
                rel="noreferrer"
                className="btn"
              >
                WhatsApp Us
              </a>
              <Link to="/book-now" state={{ property: p.name }} className="btn-brand">
                Enquire / Book Now
              </Link>
            </div>
          </div>
          <iframe
            title={`Map showing location of ${p.name}`}
            className="w-full h-80 rounded-md border border-periwinkle/40 shadow-md"
            loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(p.address)}&output=embed`}
          />
        </div>
      </section>
    </>
  );
}
