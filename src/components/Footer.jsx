import { Link } from 'react-router-dom';
import { site, telLink, waLink } from '../data/site';
import { properties } from '../data/properties';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white/90 border-t border-sky/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid gap-10 md:grid-cols-4">
        <div>
          <h2 className="!text-sky text-2xl font-semibold mb-3">{site.name}</h2>
          <p className="text-sm text-cream/85 leading-relaxed">
            Warm heritage hospitality across Tamil Nadu’s misty hills and cultural capital.
          </p>
          <p className="text-xs text-sky/95 mt-4 tracking-wide uppercase">{site.hours}</p>
        </div>

        <div>
          <h3 className="!text-sky text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link className="hover:text-sky transition-colors" to="/">Home</Link></li>
            <li><Link className="hover:text-sky transition-colors" to="/about">About Us</Link></li>
            <li><Link className="hover:text-sky transition-colors" to="/destinations">Destinations</Link></li>
            <li><Link className="hover:text-sky transition-colors" to="/offers">Offers &amp; Packages</Link></li>
            <li><Link className="hover:text-sky transition-colors" to="/contact">Contact Us</Link></li>
            <li><Link className="hover:text-sky transition-colors" to="/book-now">Book Now</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="!text-sky text-lg font-semibold mb-3">Our Properties</h3>
          <ul className="space-y-2.5 text-sm">
            {properties.map((p) => (
              <li key={p.slug}>
                <Link className="hover:text-sky transition-colors" to={`/destinations/${p.slug}`}>
                  <span className="font-medium text-white">{p.name}</span>
                  <span className="text-cream/75"> · {p.place}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="!text-sky text-lg font-semibold mb-3">Central Reservation /&amp; CRS</h3>
          <p className="text-sm text-cream/85 leading-relaxed">{site.address}</p>
          <p className="text-sm mt-3">
            <a className="hover:text-sky transition-colors" href={telLink(site.phone)}>
              {site.phone}
            </a>
            {' · '}
            <a className="hover:text-sky transition-colors" href={telLink(site.phone2)}>
              {site.phone2}
            </a>
          </p>
          <p className="text-sm mt-1">
            <a className="hover:text-sky transition-colors break-all" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              className="btn-sky !py-2 !px-4 !text-xs"
            >
              WhatsApp Desk
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn-outline !py-2 !px-4 !text-xs"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/15 text-center text-xs text-cream/70 py-5 px-4">
        © {currentYear} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
