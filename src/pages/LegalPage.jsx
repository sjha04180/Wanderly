import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <div className="pt-28 pb-24 bg-[#F8F9F5] min-h-screen">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-forest/10 shadow-soft space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-forest-500">
              Wanderly Legal
            </span>
            <h1 className="font-display text-3xl sm:text-4xl text-forest mt-1">
              {title}
            </h1>
            <p className="text-xs text-charcoal-light mt-2">
              Last updated: December 2026
            </p>
          </div>

          {isPrivacy ? (
            <>
              <section className="space-y-2">
                <h2 className="font-display text-xl text-forest">1. Information We Collect</h2>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  When you submit a travel inquiry, contact message, or newsletter subscription, we collect only the details needed to respond thoughtfully — such as your name, email address, preferred dates, and trip preferences.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-xl text-forest">2. How We Use Your Data</h2>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  Your contact details are used solely to prepare personalized itineraries, share exclusive travel updates when opted in, and support your confirmed journeys. We never sell or rent traveller data to third-party advertisers.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-xl text-forest">3. Your Choices &amp; Control</h2>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  You may unsubscribe from our Travel Dispatch or request deletion of your inquiry details anytime by writing to hello@wanderlytravel.com.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="font-display text-xl text-forest">1. Booking Inquiries &amp; Pricing</h2>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  All package prices listed on Wanderly are starting estimates per traveller based on double occupancy and seasonal availability. Final quotes are confirmed in writing prior to any payment.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-xl text-forest">2. Flexible Changes &amp; Cancellations</h2>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  Most boutique bookings qualify for flexible date rescheduling up to 14 days prior to departure, subject to partner airline and hotel policies outlined on your finalized itinerary.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-xl text-forest">3. Travel Documents &amp; Safety</h2>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  Travellers are responsible for holding valid passports (minimum 6 months validity), applicable visas, and comprehensive travel insurance covering medical and trip interruptions.
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
