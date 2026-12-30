import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Mail } from 'lucide-react';
import { NEWSLETTER_IMAGE } from '../data/travelData';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address (e.g. name@domain.com).');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-12 lg:py-20 bg-[#F8F9F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[2.25rem] overflow-hidden bg-forest px-6 py-16 sm:px-12 lg:py-20 text-center shadow-elevated"
        >
          {/* Background texture image */}
          <img
            src={NEWSLETTER_IMAGE}
            alt="Tropical shoreline view"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-forest-950/90 via-forest/90 to-forest-900/95" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-limeaccent border border-white/15 text-xs font-semibold uppercase tracking-[0.18em] mb-5">
              <Mail className="w-3.5 h-3.5" />
              Wanderly Dispatch
            </span>

            <h2 className="font-display text-3xl sm:text-5xl text-white font-medium tracking-tight leading-tight">
              Let the Journey Begin.
            </h2>

            <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
              Get travel inspiration, exclusive deals, and destination guides delivered straight to your inbox.
            </p>

            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-8 inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-limeaccent/15 border border-limeaccent/40 text-limeaccent text-sm font-semibold"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>
                    You&rsquo;re on the list! Expect our next travel dispatch soon.
                  </span>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubscribe}
                  noValidate
                  className="mt-8 max-w-lg mx-auto"
                >
                  <div className="flex flex-col sm:flex-row gap-3 p-2 rounded-3xl sm:rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your email address"
                      aria-label="Email address for newsletter"
                      className="flex-1 px-5 py-3 bg-transparent text-white placeholder:text-white/60 text-sm focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-limeaccent text-forest text-sm font-semibold hover:bg-white transition-all duration-300 shadow-lg shrink-0"
                    >
                      <span>Subscribe</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {error && (
                    <p className="mt-3 text-xs font-medium text-limeaccent-300">
                      {error}
                    </p>
                  )}
                  <p className="mt-4 text-[11px] text-white/55">
                    One thoughtful email a week. Zero spam, unsubscribe anytime.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
