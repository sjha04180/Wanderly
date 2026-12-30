import React from 'react';
import { motion } from 'framer-motion';
import { Compass, BadgeIndianRupee, Map, Sparkles, CheckCircle2 } from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../data/travelData';
import SectionHeading from './ui/SectionHeading';

const ICON_MAP = {
  handpicked: Compass,
  affordable: BadgeIndianRupee,
  guides: Map,
  personalized: Sparkles,
};

export default function WhyChooseSection() {
  return (
    <section className="py-20 lg:py-28 bg-sand-warm relative overflow-hidden">
      {/* Decorative soft radial shape */}
      <div className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full bg-forest/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Why Choose Wanderly"
              title="Travel Better. Experience More."
              subtitle="We obsess over pacing, authenticity, and small details so your only job is being completely present wherever you land."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-8 p-6 rounded-3xl bg-forest text-white shadow-soft"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-limeaccent text-forest flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-white">
                    Our Wanderly Promise
                  </h3>
                  <p className="mt-1.5 text-sm text-white/75 leading-relaxed">
                    Every itinerary includes transparent pricing, hand-vetted stays, and direct WhatsApp access to a real human concierge from takeoff to touchdown.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right 2x2 Feature Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_FEATURES.map((feature, index) => {
              const Icon = ICON_MAP[feature.id] || Compass;
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group p-7 rounded-3xl bg-[#F8F9F5] border border-forest/10 hover:border-forest/20 hover:-translate-y-1.5 shadow-soft hover:shadow-elevated transition-all duration-300 flex flex-col"
                >
                  <div className="w-12 h-12 rounded-2xl bg-forest text-limeaccent flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-md shadow-forest/15">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl text-forest font-medium leading-snug">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
                    {feature.description}
                  </p>
                  <div className="mt-6 pt-4 border-t border-sand-border flex items-center justify-between text-xs font-semibold text-forest">
                    <span>{feature.stat}</span>
                    <span className="w-2 h-2 rounded-full bg-limeaccent ring-4 ring-limeaccent/25" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
