import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, Eye, Award } from 'lucide-react';
import { ABOUT_IMAGES, ABOUT_STATS } from '../data/travelData';
import SectionHeading from './ui/SectionHeading';

function AnimatedStat({ value, suffix, label, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = value / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay }}
      className="text-center sm:text-left p-5 sm:p-6 rounded-2xl bg-white border border-forest/10 shadow-soft"
    >
      <div className="font-display text-4xl sm:text-5xl font-semibold text-forest tracking-tight">
        {count}
        <span className="text-forest-400">{suffix}</span>
      </div>
      <p className="mt-2 text-xs sm:text-sm font-medium text-charcoal-muted">
        {label}
      </p>
    </motion.div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F8F9F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Photo Collage */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7">
                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-elevated border-4 border-white">
                  <img
                    src={ABOUT_IMAGES.primary}
                    alt="Scenic mountain lake framed by alpine wildflowers"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="col-span-5 space-y-4">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-soft border-4 border-white">
                  <img
                    src={ABOUT_IMAGES.secondary}
                    alt="Open road stretching through dramatic scenic canyon"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-soft border-4 border-white">
                  <img
                    src={ABOUT_IMAGES.tertiary}
                    alt="Travellers admiring golden sunset from mountain ridge"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>

            {/* Floating Heritage Badge */}
            <div className="absolute -bottom-5 left-6 sm:left-10 bg-forest text-white px-5 py-4 rounded-2xl shadow-elevated flex items-center gap-3.5 border border-white/10">
              <div className="w-11 h-11 rounded-xl bg-limeaccent text-forest flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-limeaccent font-semibold">
                  Crafted Since 2019
                </p>
                <p className="text-sm font-semibold">Boutique Travel Specialists</p>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative + Mission/Vision */}
          <div className="lg:col-span-6 space-y-7 pt-6 lg:pt-0">
            <SectionHeading
              eyebrow="About Wanderly"
              title="We Make Every Journey Meaningful."
              subtitle="Wanderly was founded on a simple belief: travel should slow down time, awaken curiosity, and connect you genuinely to the places you visit."
            />

            <p className="text-charcoal-muted text-base leading-relaxed">
              What began as a small collective of photographers, planners, and local storytellers has grown into a trusted travel startup serving thousands of curious explorers. Whether it’s waking above Bali’s mist-laced terraces, crossing high Swiss passes by rail, or lingering beside quiet Himalayan rivers, we craft journeys that feel deeply personal — never mass-produced.
            </p>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-6 rounded-2xl bg-sand-warm/70 border border-sand-border">
                <div className="w-10 h-10 rounded-xl bg-forest text-limeaccent flex items-center justify-center mb-4">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl text-forest font-medium">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
                  To make extraordinary, thoughtfully paced travel accessible through honest pricing, local expertise, and seamless design.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-sand-warm/70 border border-sand-border">
                <div className="w-10 h-10 rounded-xl bg-forest text-limeaccent flex items-center justify-center mb-4">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl text-forest font-medium">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
                  To become the world’s most loved modern travel brand — inspiring deeper cultural connection and responsible exploration.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Strip */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {ABOUT_STATS.map((stat, idx) => (
            <AnimatedStat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={idx * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
