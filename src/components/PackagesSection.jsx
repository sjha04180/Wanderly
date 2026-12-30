import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Check, ArrowRight, Star, Sparkles } from 'lucide-react';
import { PACKAGES, formatINR } from '../data/travelData';
import SectionHeading from './ui/SectionHeading';
import BookingModal from './BookingModal';

export default function PackagesSection() {
  const [selectedPkg, setSelectedPkg] = useState(null);

  return (
    <section
      id="packages"
      className="py-20 lg:py-28 bg-forest text-white relative overflow-hidden"
    >
      {/* Ambient architectural glows */}
      <div className="pointer-events-none absolute top-0 left-1/4 w-[32rem] h-[32rem] rounded-full bg-limeaccent/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-[-5rem] w-[28rem] h-[28rem] rounded-full bg-forest-400/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeading
            light
            eyebrow="Featured Packages"
            title="Signature Journeys, Effortlessly Planned."
            subtitle="All-inclusive boutique escapes designed around comfort, authentic local experiences, and unforgettable moments."
          />
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-sm font-semibold text-limeaccent hover:text-white transition-colors w-fit"
          >
            <span>Compare All Packages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {PACKAGES.map((pkg, index) => (
            <motion.article
              key={pkg.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-3xl bg-forest-900/75 border border-white/10 overflow-hidden flex flex-col hover:border-limeaccent/45 transition-all duration-500 shadow-glass"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/15 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-limeaccent text-forest text-xs font-bold shadow-md">
                    <Sparkles className="w-3 h-3" />
                    {pkg.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest-950/75 backdrop-blur-md text-white text-xs font-semibold border border-white/15">
                    <Star className="w-3.5 h-3.5 text-limeaccent fill-limeaccent" />
                    {pkg.rating.toFixed(1)}
                  </span>
                </div>

                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 backdrop-blur-md px-3 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-limeaccent" />
                    {pkg.duration}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-limeaccent/90">
                  {pkg.destination}
                </p>
                <h3 className="font-display text-2xl sm:text-[1.7rem] text-white font-medium mt-1.5 leading-tight">
                  {pkg.title}
                </h3>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">
                  {pkg.summary}
                </p>

                {/* Facilities */}
                <ul className="mt-5 space-y-2.5 pt-5 border-t border-white/10 flex-1">
                  {pkg.facilities.map((fac) => (
                    <li
                      key={fac}
                      className="flex items-center gap-2.5 text-sm text-white/85"
                    >
                      <span className="w-5 h-5 rounded-full bg-limeaccent/15 text-limeaccent flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{fac}</span>
                    </li>
                  ))}
                </ul>

                {/* Price + Actions */}
                <div className="mt-7 pt-5 border-t border-white/10 flex items-end justify-between gap-4">
                  <div>
                    <span className="block text-[11px] text-white/55 line-through">
                      {formatINR(pkg.originalPrice)}
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-2xl sm:text-[1.75rem] font-semibold text-white">
                        {formatINR(pkg.price)}
                      </span>
                      <span className="text-xs text-white/60">/person</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/packages/${pkg.slug}`}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-limeaccent text-forest text-sm font-semibold hover:bg-white transition-all duration-300"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPkg(pkg)}
                  className="mt-3 w-full py-2 rounded-full text-xs font-semibold text-white/75 hover:text-limeaccent border border-white/10 hover:border-limeaccent/40 transition-colors"
                >
                  Quick Reserve Without Deposit
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <BookingModal
        isOpen={Boolean(selectedPkg)}
        onClose={() => setSelectedPkg(null)}
        itemTitle={selectedPkg?.title}
        basePrice={selectedPkg?.price}
      />
    </section>
  );
}
