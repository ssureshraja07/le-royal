import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { site } from '../data/site';
import logo from '../images/logo.png';

const links = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Destinations', '/destinations'],
  ['Offers', '/offers'],
  ['Contact Us', '/contact'],
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const cls = ({ isActive }) =>
    `nav-link relative py-1.5 text-sm font-medium tracking-wide transition-colors hover:text-sky ${
      isActive
        ? 'text-sky after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-sky'
        : 'text-white/95'
    }`;

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-brand/95 backdrop-blur-md border-b border-sky/25 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <span className="bg-white/95 px-2.5 py-1 rounded shadow-sm ring-1 ring-sky/40 inline-flex items-center">
            <img
              src={logo}
              alt="Le Royal Hospitality"
              className="h-8 sm:h-9 w-auto object-contain"
              fetchPriority="high"
              decoding="sync"
            />
          </span>
          <div className="hidden lg:block">
            <span className="font-serif text-white text-lg font-semibold tracking-wide block leading-none">
              {site.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-sky block mt-1">
              Tamil Nadu
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === '/'} className={cls}>
              {label}
            </NavLink>
          ))}
          <Link to="/book-now" className="btn-sky !py-2.5 !px-5">
            Book Now
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center min-h-11 min-w-11 px-3 rounded text-white border border-sky/45 hover:bg-brand-dark transition-colors"
          onClick={() => setOpenPath((p) => (p === pathname ? null : pathname))}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className="text-sm font-medium mr-2">Menu</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-5 h-5 stroke-current"
            fill="none"
            strokeWidth="2"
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
          className="md:hidden bg-brand-dark border-t border-sky/25 px-4 pb-6 pt-4 flex flex-col gap-3 shadow-2xl"
        >
          {links.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `py-2.5 px-3 rounded text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-brand text-sky border-l-2 border-sky'
                    : 'text-white hover:bg-brand/60'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link to="/book-now" className="btn-sky mt-2 w-full">
            Book Now
          </Link>
        </nav>
      )}
    </header>
  );
}
