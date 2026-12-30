import React, { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  CloudSun,
  Star,
  CheckCircle2,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { DESTINATIONS, PACKAGES, formatINR } from '../data/travelData';
import BookingModal from '../components/BookingModal';

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const dest = DESTINATIONS.find((d) => d.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);

  if (!dest) return <Navigate to="/destinations" replace />;

  const relatedPkg = PACKAGES.find((p) => p.slug === dest.relatedPackageSlug);

  return (
    <div className="pt-28 pb-20 bg-[#F8F9F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Link
          to="/destinations"
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Destinations</span>
        </Link>

        {/* Hero Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8">
            <motion.div
              key={dest.gallery[activeImage]}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="aspect-[16/10] rounded-3xl overflow-hidden shadow-elevated relative"
            >
              <img
                src={dest.gallery[activeImage]}
                alt={dest.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-limeaccent">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{dest.country}</span>
                </div>
                <h1 className="font-display text-4xl sm:text-5xl mt-1">
                  {dest.name}
                </h1>
              </div>
            </motion.div>
            <div className="mt-4 grid grid-cols-3 gap-3.5">
              {dest.gallery.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`aspect-[16/10] rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImage === i
                      ? 'border-forest ring-2 ring-limeaccent/60'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${dest.name} view ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Sticky Booking Summary */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-forest text-white p-7 sm:p-8 shadow-elevated sticky top-28">
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-white/60 font-semibold">
                    Starting From
                  </span>
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-white mt-0.5">
                    {formatINR(dest.startingPrice)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-limeaccent">
                  <Star className="w-3.5 h-3.5 fill-limeaccent" />
                  {dest.rating.toFixed(1)} ({dest.reviews})
                </span>
              </div>

              <div className="py-5 space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-white/70">
                    <Clock className="w-4 h-4 text-limeaccent" />
                    Suggested Duration
                  </span>
                  <span className="font-semibold">{dest.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-white/70">
                    <Calendar className="w-4 h-4 text-limeaccent" />
                    Best Time
                  </span>
                  <span className="font-semibold">{dest.bestTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-white/70">
                    <CloudSun className="w-4 h-4 text-limeaccent" />
                    Climate
                  </span>
                  <span className="font-semibold">{dest.climate}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-limeaccent text-forest font-semibold text-sm hover:bg-white transition-colors shadow-lg"
              >
                <span>Plan My {dest.name} Trip</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="mt-4 text-center text-xs text-white/60">
                Free customized itinerary &amp; zero deposit to inquire.
              </p>
            </div>
          </div>
        </div>

        {/* Overview & Highlights */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-3xl p-7 sm:p-9 border border-forest/10 shadow-soft">
              <h2 className="font-display text-3xl text-forest">
                About {dest.name}
              </h2>
              <p className="mt-3 text-base font-medium text-forest-500">
                {dest.tagline}
              </p>
              <p className="mt-4 text-charcoal-muted leading-relaxed">
                {dest.longDescription}
              </p>

              <h3 className="font-display text-2xl text-forest mt-8 mb-4">
                Signature Highlights
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {dest.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8F9F5] border border-sand-border"
                  >
                    <CheckCircle2 className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                    <span className="text-sm text-charcoal font-medium leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {relatedPkg && (
            <div className="lg:col-span-4">
              <div className="bg-sand-warm/70 rounded-3xl p-6 border border-sand-border">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                  Featured Pairing
                </p>
                <div className="mt-3 aspect-[16/10] rounded-2xl overflow-hidden">
                  <img
                    src={relatedPkg.image}
                    alt={relatedPkg.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-2xl text-forest mt-4">
                  {relatedPkg.title}
                </h3>
                <p className="text-xs text-charcoal-muted mt-1">
                  {relatedPkg.duration} · From {formatINR(relatedPkg.price)}
                </p>
                <Link
                  to={`/packages/${relatedPkg.slug}`}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-forest text-limeaccent text-sm font-semibold hover:bg-forest-600 transition-colors"
                >
                  <span>View Package Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        itemTitle={`${dest.name}, ${dest.country}`}
        basePrice={dest.startingPrice}
      />
    </div>
  );
}
