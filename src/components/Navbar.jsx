import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { site, telLink } from '../data/site';
import logo from '../images/logo.png';

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Destinations', '/destinations'],
  ['Offers', '/offers'],
  ['Contact', '/contact'],
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const cls = ({ isActive }) =>
    `nav-link relative px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-200 ${
      isActive
        ? 'bg-white/18 text-white shadow-inner ring-1 ring-white/20'
        : 'text-white/85 hover:text-white hover:bg-white/10'
    }`;

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4 rounded-2xl border transition-all duration-300 ${
          scrolled
            ? 'bg-brand-dark/92 backdrop-blur-xl border-white/15 shadow-[0_16px_40px_-12px_rgba(37,32,59,0.55)]'
            : 'bg-brand/85 backdrop-blur-lg border-white/15 shadow-[0_12px_32px_-12px_rgba(59,47,110,0.45)]'
        }`}
      >
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <span className="bg-white/95 px-2.5 py-1 rounded-xl shadow-sm ring-1 ring-sky/40 inline-flex items-center transition-transform duration-200 group-hover:scale-[1.03]">
            <img
              src={logo}
              alt="Le Royal Hospitality"
              className="h-7 sm:h-8 w-auto object-contain"
              fetchPriority="high"
              decoding="sync"
            />
          </span>
          <div className="hidden lg:block">
            <span className="font-serif text-white text-xl font-semibold tracking-wide block leading-none">
              {site.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-sky block mt-1">
              Luxury Stays · Tamil Nadu
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-white/8 border border-white/10"
        >
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === '/'} className={cls}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={telLink()}
            aria-label={`Call ${site.phone}`}
            title={site.phone}
            className="inline-flex items-center justify-center h-10 w-10 rounded-full text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-colors"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="w-4 h-4 stroke-current"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>
          <Link
            to="/book-now"
            className="btn-sky !rounded-full !min-h-10 !py-2 !px-5 !text-xs sm:!text-sm shadow-md"
          >
            Book Stay
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="w-4 h-4 stroke-current"
              fill="none"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center min-h-10 min-w-10 px-3 rounded-full text-white bg-white/10 border border-white/20 hover:bg-white/20 transition-colors"
          onClick={() => setOpenPath((p) => (p === pathname ? null : pathname))}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className="text-xs font-semibold uppercase tracking-wider mr-1.5">Menu</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-4 h-4 stroke-current"
            fill="none"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="pointer-events-auto md:hidden max-w-7xl mx-auto mt-2 bg-brand-dark/95 backdrop-blur-xl border border-white/15 rounded-2xl px-4 pb-5 pt-4 flex flex-col gap-2 shadow-2xl"
        >
          {links.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `py-2.5 px-4 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-white/15 text-white ring-1 ring-white/20'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <div className="mt-2 pt-3 border-t border-white/15 flex gap-2.5">
            <a
              href={telLink()}
              className="btn-outline !rounded-full !py-2.5 !px-4 !text-xs flex-1"
            >
              Call Desk
            </a>
            <Link to="/book-now" className="btn-sky !rounded-full !py-2.5 !px-4 !text-xs flex-1">
              Book Stay
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
