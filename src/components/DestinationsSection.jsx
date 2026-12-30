import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Star, ArrowUpRight, ArrowRight } from 'lucide-react';
import { DESTINATIONS, formatINR } from '../data/travelData';
import SectionHeading from './ui/SectionHeading';

const REGIONS = ['All', 'Asia', 'Europe', 'Islands', 'India'];

export default function DestinationsSection() {
  const [activeRegion, setActiveRegion] = useState('All');

  const filtered =
    activeRegion === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.region === activeRegion);

  return (
    <section id="destinations" className="py-20 lg:py-28 bg-[#F8F9F5] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <SectionHeading
            eyebrow="Popular Destinations"
            title="Find Your Next Escape."
            subtitle="Six extraordinary places chosen for their striking scenery, rich culture, and unforgettable sense of calm."
          />

          <div className="flex flex-wrap items-center gap-2 bg-sand-warm/60 p-1.5 rounded-full border border-sand-border w-fit">
            {REGIONS.map((region) => {
              const isActive = activeRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setActiveRegion(region)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                    isActive ? 'text-limeaccent' : 'text-charcoal-muted hover:text-forest'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dest-region-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-forest rounded-full shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{region}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((dest, index) => (
              <motion.article
                layout
                key={dest.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group bg-white rounded-3xl overflow-hidden border border-forest/5 shadow-soft hover:shadow-elevated transition-all duration-500 flex flex-col"
              >
                {/* Image Container */}
                <Link
                  to={`/destinations/${dest.slug}`}
                  className="relative aspect-[4/3] overflow-hidden block"
                >
                  <img
                    src={dest.image}
                    alt={`${dest.name}, ${dest.country}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-black/15 opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

                  {/* Top badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-forest text-xs font-semibold shadow-sm">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {dest.rating.toFixed(1)}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-forest/85 backdrop-blur-md text-limeaccent text-xs font-semibold">
                      {dest.duration}
                    </span>
                  </div>

                  {/* Bottom Country Tag */}
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-white text-xs font-medium">
                    <MapPin className="w-3.5 h-3.5 text-limeaccent" />
                    <span>{dest.country}</span>
                  </div>
                </Link>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl text-forest font-medium group-hover:text-forest-600 transition-colors">
                      {dest.name}
                    </h3>
                    <div className="text-right shrink-0">
                      <span className="block text-[10px] uppercase tracking-[0.14em] text-charcoal-light font-semibold">
                        From
                      </span>
                      <span className="text-base font-bold text-forest">
                        {formatINR(dest.startingPrice)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
                    {dest.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-forest/10 flex items-center justify-between">
                    <span className="text-xs font-medium text-charcoal-light">
                      Best: {dest.bestTime}
                    </span>
                    <Link
                      to={`/destinations/${dest.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest group/btn"
                    >
                      <span>Explore Destination</span>
                      <span className="w-8 h-8 rounded-full bg-sand-warm group-hover/btn:bg-limeaccent flex items-center justify-center transition-colors duration-300">
                        <ArrowUpRight className="w-4 h-4 text-forest transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Link */}
        <div className="mt-12 text-center">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-forest/20 text-forest font-semibold text-sm hover:bg-forest hover:text-limeaccent hover:border-forest transition-all duration-300"
          >
            <span>View Full Destination Guide</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
