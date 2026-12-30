import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Check, Star, ArrowRight, Sparkles } from 'lucide-react';
import { PACKAGES, formatINR } from '../data/travelData';
import BookingModal from '../components/BookingModal';
import NewsletterSection from '../components/NewsletterSection';

export default function PackagesPage() {
  const [selectedPkg, setSelectedPkg] = useState(null);

  return (
    <div className="pt-28 bg-[#F8F9F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-10">
        <div className="rounded-[2.25rem] bg-forest text-white p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-elevated">
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-limeaccent/15 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-limeaccent text-xs font-semibold uppercase tracking-[0.16em] mb-4">
              Curated Travel Packages
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight leading-tight">
              Handcrafted Escapes With Everything Sorted.
            </h1>
            <p className="mt-4 text-white/80 text-base leading-relaxed">
              Transparent pricing, boutique stays, scenic transfers, and local hosts — choose a signature itinerary and personalize it effortlessly.
            </p>
          </div>
        </div>

        <div className="mt-12 space-y-8">
          {PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl overflow-hidden border border-forest/10 shadow-soft hover:shadow-elevated transition-shadow"
            >
              <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-limeaccent text-forest text-xs font-bold">
                  <Sparkles className="w-3 h-3" />
                  {pkg.badge}
                </span>
              </div>

              <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-forest-500">
                      {pkg.destination}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {pkg.rating.toFixed(1)} ({pkg.reviews} reviews)
                    </span>
                  </div>
                  <h2 className="font-display text-3xl text-forest font-medium">
                    {pkg.title}
                  </h2>
                  <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                    {pkg.summary}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-forest bg-sand-warm/70 px-3.5 py-1.5 rounded-full">
                    <Clock className="w-3.5 h-3.5" />
                    {pkg.duration}
                  </div>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {pkg.facilities.map((fac) => (
                      <div
                        key={fac}
                        className="flex items-center gap-2 text-sm text-charcoal"
                      >
                        <Check className="w-4 h-4 text-forest shrink-0" />
                        <span>{fac}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-6 border-t border-forest/10 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs text-charcoal-light line-through">
                      {formatINR(pkg.originalPrice)}
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-3xl text-forest font-semibold">
                        {formatINR(pkg.price)}
                      </span>
                      <span className="text-xs text-charcoal-light">per person</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedPkg(pkg)}
                      className="px-5 py-3 rounded-full border border-forest/20 text-forest text-sm font-semibold hover:bg-sand-warm/70 transition-colors"
                    >
                      Quick Book
                    </button>
                    <Link
                      to={`/packages/${pkg.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-limeaccent text-sm font-semibold hover:bg-forest-600 transition-colors"
                    >
                      <span>View Full Itinerary</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <NewsletterSection />

      <BookingModal
        isOpen={Boolean(selectedPkg)}
        onClose={() => setSelectedPkg(null)}
        itemTitle={selectedPkg?.title}
        basePrice={selectedPkg?.price}
      />
    </div>
  );
}
