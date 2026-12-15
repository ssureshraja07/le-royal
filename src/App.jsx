import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import About from './pages/About';
import Destinations from './pages/Destinations';
import PropertyDetails from './pages/PropertyDetails';
import Offers from './pages/Offers';
import Contact from './pages/Contact';
import BookNow from './pages/BookNow';
import { properties } from './data/properties';

const titles = {
  '/': 'Le Royal Hospitality | Luxury Hill Resorts & Urban Stays in Tamil Nadu',
  '/about': 'About Us | Le Royal Hospitality',
  '/destinations': 'Our Destinations & Properties | Le Royal Hospitality',
  '/offers': 'Offers & Packages | Le Royal Hospitality',
  '/contact': 'Contact Us | Le Royal Hospitality',
  '/book-now': 'Book Your Stay | Le Royal Hospitality',
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (pathname.startsWith('/destinations/')) {
      const slug = pathname.replace('/destinations/', '');
      const prop = properties.find((p) => p.slug === slug);
      document.title = prop
        ? `${prop.name} (${prop.place}) | Le Royal Hospitality`
        : 'Property Details | Le Royal Hospitality';
    } else {
      document.title = titles[pathname] || 'Le Royal Hospitality';
    }
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-dvh flex flex-col bg-ivory text-ink">
      <RouteEffects />
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="pt-20 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:slug" element={<PropertyDetails />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-now" element={<BookNow />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
