import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Img from './Img';
import { site } from '../data/site';

import logo from "../images/logo.png";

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
    `nav-link relative py-1.5 text-sm font-medium tracking-wide transition-colors hover:text-gold ${isActive
      ? 'text-gold after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-gold'
      : 'text-white/95'
    }`;

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-brand/95 backdrop-blur-md border-b border-gold/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img
            src={logo}
            alt="Le Royal Hospitality crest"
            className="h-11 w-11 rounded-full ring-1 ring-gold/60 bg-brand-dark"
            priority
          />
          <div className="hidden sm:block">
            <span className="font-serif text-white text-xl font-semibold tracking-wide block leading-none">
              {site.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-gold block mt-1">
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
          <Link to="/book-now" className="btn !py-2.5 !px-5">
            Book Now
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center min-h-11 min-w-11 px-3 rounded text-white border border-gold/40 hover:bg-brand-light transition-colors"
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
          className="md:hidden bg-brand-light border-t border-gold/20 px-4 pb-6 pt-4 flex flex-col gap-3 shadow-2xl"
        >
          {links.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `py-2.5 px-3 rounded text-base font-medium transition-colors ${isActive
                  ? 'bg-brand text-gold border-l-2 border-gold'
                  : 'text-white hover:bg-brand/60'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link to="/book-now" className="btn mt-2 w-full">
            Book Now
          </Link>
        </nav>
      )}
    </header>
  );
}
