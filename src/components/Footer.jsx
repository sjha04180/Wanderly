import React from 'react';
import { Link } from 'react-router-dom';
import {
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import BrandMark from './ui/BrandMark';
import { DESTINATIONS } from '../data/travelData';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Travel Packages', to: '/packages' },
  { label: 'About Us', to: '/about' },
  { label: 'Travel Journal', to: '/journal' },
  { label: 'Contact', to: '/contact' },
];

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Twitter, label: 'Twitter / X', href: 'https://x.com' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
];

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-white relative overflow-hidden">
      {/* Subtle lime glow accent */}
      <div className="pointer-events-none absolute -top-32 right-[-6rem] w-[28rem] h-[28rem] rounded-full bg-limeaccent/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="Wanderly home">
              <BrandMark light size="lg" showTagline />
            </Link>
            <p className="text-white/65 text-sm leading-relaxed max-w-sm">
              We craft calm, character-rich journeys across the globe — blending boutique stays, local insight, and seamless planning so you simply show up and wonder.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white/80 hover:bg-limeaccent hover:text-forest hover:border-limeaccent transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-limeaccent mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/70 hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-limeaccent" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-limeaccent mb-5">
              Popular Destinations
            </h3>
            <ul className="grid grid-cols-1 gap-3">
              {DESTINATIONS.map((dest) => (
                <li key={dest.slug}>
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="text-sm text-white/70 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-limeaccent/50 group-hover:bg-limeaccent transition-colors" />
                    <span>
                      {dest.name}, {dest.country}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-limeaccent mb-5">
              Get in Touch
            </h3>
            <a
              href="mailto:hello@wanderlytravel.com"
              className="flex items-start gap-3 text-sm text-white/70 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-limeaccent shrink-0 mt-0.5" />
              <span>hello@wanderlytravel.com</span>
            </a>
            <a
              href="tel:+919876543210"
              className="flex items-start gap-3 text-sm text-white/70 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-limeaccent shrink-0 mt-0.5" />
              <span>+91 98765 43210</span>
            </a>
            <div className="flex items-start gap-3 text-sm text-white/70">
              <MapPin className="w-4 h-4 text-limeaccent shrink-0 mt-0.5" />
              <span>
                Level 4, Horizon Courtyard, Indiranagar, Bengaluru 560038, India
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Wanderly Travel Co. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-limeaccent transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-limeaccent transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
