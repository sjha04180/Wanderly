import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/travelData';
import SectionHeading from './ui/SectionHeading';

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-sand-soft border-y border-forest/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Traveller Reviews"
            title="Stories From Our Travellers."
            subtitle="Honest reflections from real explorers who stepped beyond their routines with Wanderly."
          />
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-forest/10 shadow-soft w-fit">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 text-amber-500 fill-amber-500"
                />
              ))}
            </div>
            <div className="text-xs leading-tight">
              <p className="font-bold text-forest">4.9 / 5 Average</p>
              <p className="text-charcoal-light">From 1,800+ verified trips</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-white rounded-3xl p-7 sm:p-8 border border-forest/10 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col relative"
            >
              <Quote className="w-10 h-10 text-sand-warm fill-sand-warm absolute top-6 right-7 pointer-events-none" />

              {/* Stars */}
              <div className="flex items-center gap-1 mb-5">
                {[...Array(item.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-amber-500 fill-amber-500"
                  />
                ))}
              </div>

              <blockquote className="text-charcoal text-[15px] leading-relaxed flex-1 relative z-10">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="mt-7 pt-5 border-t border-forest/10 flex items-center gap-3.5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-limeaccent/70"
                />
                <div className="min-w-0">
                  <h3 className="font-sans text-sm font-bold text-forest truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs text-charcoal-light truncate">
                    {item.destination}
                  </p>
                  <p className="text-[11px] text-charcoal-light/80 mt-0.5">
                    {item.location} · {item.date}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
