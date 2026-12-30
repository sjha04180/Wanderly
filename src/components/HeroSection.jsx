import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Calendar,
  Users,
  Search,
  ArrowRight,
  Star,
  Compass,
  ShieldCheck,
} from 'lucide-react';
import { HERO_IMAGE, DESTINATIONS, TESTIMONIALS, formatINR } from '../data/travelData';

export default function HeroSection() {
  const navigate = useNavigate();
  const [selectedDest, setSelectedDest] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState('2');

  const handleSearch = (e) => {
    e.preventDefault();
    if (selectedDest && selectedDest !== 'all') {
      const exact = DESTINATIONS.find(
        (d) => d.slug === selectedDest || d.name.toLowerCase() === selectedDest.toLowerCase()
      );
      if (exact && !travelDate) {
        navigate(`/destinations/${exact.slug}`);
        return;
      }
    }
    const params = new URLSearchParams();
    if (selectedDest && selectedDest !== 'all') params.set('destination', selectedDest);
    if (travelDate) params.set('date', travelDate);
    if (travellers) params.set('travellers', travellers);
    navigate(`/destinations?${params.toString()}`);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-10 lg:pb-12 overflow-hidden bg-forest-950"
    >
      {/* Background Photo with subtle slow zoom */}
      <motion.div
        initial={{ scale: 1.09 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src={HERO_IMAGE}
          alt="Emerald alpine lake surrounded by towering mountain peaks at golden hour"
          className="w-full h-full object-cover object-center"
        />
        {/* Layered atmospheric gradients for rich readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/75 via-forest-950/45 to-forest-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/75 via-forest-950/25 to-transparent" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto pt-6 lg:pt-10 pb-8 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/95 text-xs font-semibold tracking-[0.16em] uppercase mb-6"
            >
              <Compass className="w-3.5 h-3.5 text-limeaccent" />
              <span>Curated Journeys Across 50+ Destinations</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl xl:text-[4.85rem] font-medium text-white leading-[1.03] tracking-tight max-w-3xl"
            >
              Explore{' '}
              <span className="italic font-normal text-limeaccent">Beyond</span>{' '}
              Boundaries.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="mt-6 text-base sm:text-lg text-white/85 max-w-xl leading-relaxed"
            >
              Discover extraordinary destinations, create unforgettable memories, and experience the world differently.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('destinations')}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-limeaccent text-forest font-semibold text-sm hover:bg-white transition-all duration-300 shadow-xl shadow-black/20 hover:scale-[1.02]"
              >
                <span>Explore Destinations</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('packages')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/25 font-semibold text-sm hover:bg-white/20 transition-all duration-300"
              >
                <span>Discover Our Packages</span>
              </button>
            </motion.div>

            {/* Subtle inline mobile-friendly trust indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/75"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-limeaccent" />
                Flexible Cancellation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 text-limeaccent fill-limeaccent" />
                4.9/5 Traveller Rating
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-limeaccent" />
                10K+ Happy Travellers
              </span>
            </motion.div>
          </div>

          {/* Right Floating Glass Travel Cards */}
          <div className="hidden lg:flex lg:col-span-5 xl:col-span-4 flex-col gap-4 items-end">
            {/* Floating Card 1: Rating & Avatars */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 12 }}
              animate={{ opacity: 1, x: 0, y: [0, -7, 0] }}
              transition={{
                opacity: { duration: 0.7, delay: 0.55 },
                x: { duration: 0.7, delay: 0.55 },
                y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 },
              }}
              className="glass-card-hero rounded-2xl p-4 w-72 text-white shadow-glass"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex -space-x-2.5">
                  {TESTIMONIALS.map((t) => (
                    <img
                      key={t.id}
                      src={t.avatar}
                      alt={t.name}
                      className="w-9 h-9 rounded-full object-cover ring-2 ring-forest-900"
                    />
                  ))}
                  <div className="w-9 h-9 rounded-full bg-limeaccent text-forest text-[11px] font-bold flex items-center justify-center ring-2 ring-forest-900">
                    10K+
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 text-limeaccent fill-limeaccent" />
                  4.9
                </span>
              </div>
              <p className="text-sm font-semibold leading-snug">
                Trusted by modern explorers worldwide
              </p>
              <p className="text-xs text-white/70 mt-1">
                98% would book their next journey with Wanderly.
              </p>
            </motion.div>

            {/* Floating Card 2: Featured Escape */}
            <motion.button
              type="button"
              onClick={() => navigate(`/destinations/${DESTINATIONS[0].slug}`)}
              initial={{ opacity: 0, x: 30, y: 20 }}
              animate={{ opacity: 1, x: 0, y: [0, 6, 0] }}
              transition={{
                opacity: { duration: 0.7, delay: 0.7 },
                x: { duration: 0.7, delay: 0.7 },
                y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.4 },
              }}
              className="text-left glass-card-hero rounded-2xl p-3.5 w-80 mr-6 text-white shadow-glass hover:bg-white/20 transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={DESTINATIONS[0].image}
                  alt={DESTINATIONS[0].name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-limeaccent">
                    Trending Escape
                  </span>
                  <h3 className="font-display text-lg text-white leading-tight mt-0.5 truncate">
                    Bali, Indonesia
                  </h3>
                  <p className="text-xs text-white/75 mt-1">
                    5 Days · From{' '}
                    <span className="font-semibold text-white">
                      {formatINR(DESTINATIONS[0].startingPrice)}
                    </span>
                  </p>
                </div>
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Modern Travel Search Interface */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8"
      >
        <form
          onSubmit={handleSearch}
          className="bg-[#F8F9F5]/95 backdrop-blur-xl rounded-3xl p-3 sm:p-4 shadow-elevated border border-white/60 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
        >
          {/* Destination */}
          <div className="md:col-span-4 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white border border-sand-border/80 focus-within:border-forest transition-colors">
            <MapPin className="w-5 h-5 text-forest shrink-0" />
            <div className="flex-1 min-w-0">
              <label
                htmlFor="hero-destination"
                className="block text-[10px] font-bold uppercase tracking-[0.16em] text-charcoal-light"
              >
                Destination
              </label>
              <select
                id="hero-destination"
                value={selectedDest}
                onChange={(e) => setSelectedDest(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-charcoal focus:outline-none truncate cursor-pointer"
              >
                <option value="">Where do you want to go?</option>
                {DESTINATIONS.map((dest) => (
                  <option key={dest.slug} value={dest.slug}>
                    {dest.name}, {dest.country}
                  </option>
                ))}
                <option value="all">Show All Destinations</option>
              </select>
            </div>
          </div>

          {/* Travel Date */}
          <div className="md:col-span-3 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white border border-sand-border/80 focus-within:border-forest transition-colors">
            <Calendar className="w-5 h-5 text-forest shrink-0" />
            <div className="flex-1 min-w-0">
              <label
                htmlFor="hero-date"
                className="block text-[10px] font-bold uppercase tracking-[0.16em] text-charcoal-light"
              >
                Travel Date
              </label>
              <input
                id="hero-date"
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-charcoal focus:outline-none"
              />
            </div>
          </div>

          {/* Travellers */}
          <div className="md:col-span-3 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white border border-sand-border/80 focus-within:border-forest transition-colors">
            <Users className="w-5 h-5 text-forest shrink-0" />
            <div className="flex-1 min-w-0">
              <label
                htmlFor="hero-travellers"
                className="block text-[10px] font-bold uppercase tracking-[0.16em] text-charcoal-light"
              >
                Travellers
              </label>
              <select
                id="hero-travellers"
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-charcoal focus:outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Traveller' : 'Travellers'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Search Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full h-full min-h-[54px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-forest text-limeaccent font-semibold text-sm hover:bg-forest-600 transition-all duration-300 shadow-md shadow-forest/20 hover:scale-[1.01]"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
