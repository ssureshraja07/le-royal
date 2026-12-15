import { Link } from 'react-router-dom';
import { site, telLink, waLink } from '../data/site';
import { properties } from '../data/properties';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white/85 border-t border-gold/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid gap-10 md:grid-cols-4">
        <div>
          <h2 className="!text-gold text-2xl font-semibold mb-3">{site.name}</h2>
          <p className="text-sm text-white/75 leading-relaxed">
            Warm heritage hospitality across Tamil Nadu’s misty hills and cultural capital.
          </p>
          <p className="text-xs text-gold/90 mt-4 tracking-wide uppercase">{site.hours}</p>
        </div>

        <div>
          <h3 className="!text-gold text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link className="hover:text-gold transition-colors" to="/">Home</Link></li>
            <li><Link className="hover:text-gold transition-colors" to="/about">About Us</Link></li>
            <li><Link className="hover:text-gold transition-colors" to="/destinations">Destinations</Link></li>
            <li><Link className="hover:text-gold transition-colors" to="/offers">Offers &amp; Packages</Link></li>
            <li><Link className="hover:text-gold transition-colors" to="/contact">Contact Us</Link></li>
            <li><Link className="hover:text-gold transition-colors" to="/book-now">Book Now</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="!text-gold text-lg font-semibold mb-3">Our Properties</h3>
          <ul className="space-y-2.5 text-sm">
            {properties.map((p) => (
              <li key={p.slug}>
                <Link className="hover:text-gold transition-colors" to={`/destinations/${p.slug}`}>
                  <span className="font-medium text-white">{p.name}</span>
                  <span className="text-white/65"> · {p.place}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="!text-gold text-lg font-semibold mb-3">Reservations &amp; Desk</h3>
          <p className="text-sm text-white/75 leading-relaxed">{site.address}</p>
          <p className="text-sm mt-3">
            <a className="hover:text-gold transition-colors" href={telLink()}>
              {site.phone}
            </a>
          </p>
          <p className="text-sm mt-1">
            <a className="hover:text-gold transition-colors break-all" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              className="btn !py-2 !px-4 !text-xs"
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

      <div className="border-t border-white/10 text-center text-xs text-white/60 py-5 px-4">
        © {currentYear} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
