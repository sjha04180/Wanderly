import React, { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Clock,
  Star,
  Check,
  X,
  ChevronDown,
  Users,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { PACKAGES, formatINR } from '../data/travelData';
import BookingModal from '../components/BookingModal';

export default function PackageDetailPage() {
  const { slug } = useParams();
  const pkg = PACKAGES.find((p) => p.slug === slug);
  const [openDay, setOpenDay] = useState(0);
  const [travellers, setTravellers] = useState(2);
  const [tier, setTier] = useState('standard');
  const [bookingOpen, setBookingOpen] = useState(false);

  if (!pkg) return <Navigate to="/packages" replace />;

  const tierMultiplier = tier === 'luxury' ? 1.28 : 1;
  const perPersonPrice = Math.round(pkg.price * tierMultiplier);
  const totalPrice = perPersonPrice * travellers;

  return (
    <div className="pt-28 pb-20 bg-[#F8F9F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Link
          to="/packages"
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Packages</span>
        </Link>

        {/* Top Banner */}
        <div className="relative rounded-[2.25rem] overflow-hidden aspect-[16/9] sm:aspect-[21/9] shadow-elevated mb-12">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/35 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 text-white">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="px-3 py-1 rounded-full bg-limeaccent text-forest text-xs font-bold">
                {pkg.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
                <Clock className="w-3.5 h-3.5 text-limeaccent" />
                {pkg.duration}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
                <Star className="w-3.5 h-3.5 text-limeaccent fill-limeaccent" />
                {pkg.rating.toFixed(1)} ({pkg.reviews})
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-medium">
              {pkg.title}
            </h1>
            <p className="text-white/80 text-sm sm:text-base mt-2 max-w-2xl">
              {pkg.destination} — {pkg.summary}
            </p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Itinerary & Inclusions */}
          <div className="lg:col-span-8 space-y-8">
            {/* Day-by-day Accordion */}
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-forest/10 shadow-soft">
              <h2 className="font-display text-3xl text-forest mb-6">
                Day-by-Day Itinerary
              </h2>
              <div className="space-y-3">
                {pkg.itinerary.map((step, i) => {
                  const isOpen = openDay === i;
                  return (
                    <div
                      key={step.day}
                      className={`rounded-2xl border transition-colors ${
                        isOpen
                          ? 'bg-sand-warm/45 border-forest/20'
                          : 'bg-[#F8F9F5] border-sand-border hover:border-forest/15'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDay(isOpen ? -1 : i)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                      >
                        <div className="flex items-center gap-4">
                          <span className="px-3 py-1 rounded-full bg-forest text-limeaccent text-xs font-bold shrink-0">
                            {step.day}
                          </span>
                          <span className="font-display text-lg text-forest font-medium">
                            {step.title}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-forest shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-5 pl-[5.5rem] text-sm text-charcoal-muted leading-relaxed">
                              {step.detail}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions / Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-7 border border-forest/10 shadow-soft">
                <h3 className="font-display text-2xl text-forest mb-4">
                  What&rsquo;s Included
                </h3>
                <ul className="space-y-3">
                  {pkg.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2.5 text-sm text-charcoal"
                    >
                      <span className="w-5 h-5 rounded-full bg-limeaccent/40 text-forest flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-7 border border-forest/10 shadow-soft">
                <h3 className="font-display text-2xl text-forest mb-4">
                  Not Included
                </h3>
                <ul className="space-y-3">
                  {pkg.exclusions.map((exc) => (
                    <li
                      key={exc}
                      className="flex items-start gap-2.5 text-sm text-charcoal-muted"
                    >
                      <span className="w-5 h-5 rounded-full bg-sand-warm text-charcoal-light flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3" />
                      </span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Interactive Price Calculator */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-forest text-white p-7 shadow-elevated sticky top-28 space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-limeaccent">
                  Trip Estimator
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-semibold text-white">
                    {formatINR(perPersonPrice)}
                  </span>
                  <span className="text-xs text-white/65">/person</span>
                </div>
                <p className="text-xs text-white/55 line-through mt-0.5">
                  {formatINR(Math.round(pkg.originalPrice * tierMultiplier))} standard retail
                </p>
              </div>

              {/* Stay Tier */}
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-2">
                  Stay Collection
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-white/10">
                  <button
                    type="button"
                    onClick={() => setTier('standard')}
                    className={`py-2 rounded-xl text-xs font-semibold transition-colors ${
                      tier === 'standard'
                        ? 'bg-limeaccent text-forest'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Boutique 4★
                  </button>
                  <button
                    type="button"
                    onClick={() => setTier('luxury')}
                    className={`py-2 rounded-xl text-xs font-semibold transition-colors ${
                      tier === 'luxury'
                        ? 'bg-limeaccent text-forest'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Luxury 5★
                  </button>
                </div>
              </div>

              {/* Travellers */}
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-2">
                  Number of Travellers
                </label>
                <div className="flex items-center justify-between bg-white/10 rounded-2xl px-4 py-2.5">
                  <span className="inline-flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-limeaccent" />
                    {travellers} {travellers === 1 ? 'Guest' : 'Guests'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTravellers((t) => Math.max(1, t - 1))}
                      aria-label="Decrease travellers"
                      className="w-8 h-8 rounded-full bg-white/15 hover:bg-limeaccent hover:text-forest font-bold transition-colors"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      onClick={() => setTravellers((t) => Math.min(10, t + 1))}
                      aria-label="Increase travellers"
                      className="w-8 h-8 rounded-full bg-white/15 hover:bg-limeaccent hover:text-forest font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Total */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-sm text-white/75">Estimated Total</span>
                <span className="font-display text-2xl font-semibold text-limeaccent">
                  {formatINR(totalPrice)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-limeaccent text-forest text-sm font-semibold hover:bg-white transition-colors shadow-lg"
              >
                <span>Reserve This Package</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-white/65">
                <ShieldCheck className="w-3.5 h-3.5 text-limeaccent" />
                Flexible rescheduling up to 14 days prior
              </p>
            </div>
          </div>
        </div>
      </div>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        itemTitle={`${pkg.title} (${tier === 'luxury' ? 'Luxury 5★' : 'Boutique 4★'})`}
        basePrice={perPersonPrice}
        defaultTravellers={travellers}
      />
    </div>
  );
}
