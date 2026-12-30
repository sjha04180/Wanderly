import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import BrandMark from './ui/BrandMark';

const NAV_LINKS = [
  { label: 'Home', to: '/', sectionId: 'home' },
  { label: 'Destinations', to: '/destinations', sectionId: 'destinations' },
  { label: 'Packages', to: '/packages', sectionId: 'packages' },
  { label: 'About Us', to: '/about', sectionId: 'about' },
  { label: 'Travel Journal', to: '/journal', sectionId: 'journal' },
  { label: 'Contact', to: '/contact', sectionId: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (e, link) => {
    setMobileOpen(false);
    if (isHome) {
      e.preventDefault();
      if (link.sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(link.sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } else {
      navigate(link.to);
    }
  };

  const transparentHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        transparentHero
          ? 'bg-transparent py-5'
          : 'bg-[#F8F9F5]/90 backdrop-blur-xl border-b border-forest/10 py-3 shadow-soft'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <Link to="/" onClick={(e) => handleNavClick(e, NAV_LINKS[0])} aria-label="Wanderly Home">
          <BrandMark light={transparentHero} size="md" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active =
              (!isHome && location.pathname.startsWith(link.to) && link.to !== '/') ||
              (isHome && link.to === '/');
            return (
              <a
                key={link.label}
                href={isHome ? `#${link.sectionId}` : link.to}
                onClick={(e) => handleNavClick(e, link)}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  transparentHero
                    ? active
                      ? 'text-limeaccent bg-white/10'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                    : active
                    ? 'text-forest bg-forest/10'
                    : 'text-charcoal/80 hover:text-forest hover:bg-forest/5'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/destinations"
            className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              transparentHero
                ? 'bg-limeaccent text-forest hover:bg-white hover:scale-[1.02] shadow-lg shadow-black/15'
                : 'bg-forest text-white hover:bg-forest-600 hover:scale-[1.02] shadow-md shadow-forest/15'
            }`}
          >
            <span>Explore Now</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className={`lg:hidden p-2.5 rounded-xl transition-colors ${
            transparentHero
              ? 'text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15'
              : 'text-forest bg-forest/5 hover:bg-forest/10'
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#F8F9F5] border-t border-forest/10 shadow-elevated"
          >
            <nav className="px-5 py-5 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={isHome ? `#${link.sectionId}` : link.to}
                  onClick={(e) => handleNavClick(e, link)}
                  className="px-4 py-3 rounded-2xl text-[15px] font-medium text-charcoal hover:bg-sand-warm/70 hover:text-forest transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-forest/45" />
                </a>
              ))}
              <Link
                to="/destinations"
                onClick={() => setMobileOpen(false)}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-forest text-limeaccent font-semibold text-sm shadow-md"
              >
                <span>Explore Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
