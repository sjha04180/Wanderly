import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Calendar, Users, ArrowRight } from 'lucide-react';
import { formatINR } from '../data/travelData';

export default function BookingModal({ isOpen, onClose, itemTitle, basePrice = 29999, defaultTravellers = 2 }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [travellers, setTravellers] = useState(defaultTravellers);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTravellers(defaultTravellers);
  }, [defaultTravellers]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !date) {
      setError('Please fill in your name, email, and preferred travel date.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setNotes('');
    onClose();
  };

  const totalEstimate = basePrice * travellers;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-forest-950/65 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-[#F8F9F5] shadow-elevated overflow-hidden border border-forest/10 max-h-[92vh] overflow-y-auto"
          >
            <div className="bg-forest px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-limeaccent">
                  Reserve Your Journey
                </p>
                <h3
                  id="booking-modal-title"
                  className="font-display text-2xl text-white mt-1"
                >
                  {itemTitle || 'Plan With Wanderly'}
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-limeaccent hover:text-forest flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-limeaccent/30 text-forest flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h4 className="font-display text-2xl text-forest">
                    Inquiry Received!
                  </h4>
                  <p className="text-sm text-charcoal-muted leading-relaxed max-w-sm mx-auto">
                    Thank you, <span className="font-semibold text-forest">{name}</span>. Our travel specialist will send your tailored itinerary for <span className="font-semibold text-forest">{itemTitle}</span> to <span className="font-semibold text-forest">{email}</span> within 2 hours.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded-full bg-forest text-limeaccent text-sm font-semibold hover:bg-forest-600 transition-colors"
                  >
                    Back to Exploring
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="rounded-2xl bg-sand-warm/65 p-4 flex items-center justify-between border border-sand-border">
                    <div>
                      <p className="text-xs font-medium text-charcoal-muted">
                        Estimated Total ({travellers} {travellers === 1 ? 'traveller' : 'travellers'})
                      </p>
                      <p className="font-display text-2xl text-forest font-semibold">
                        {formatINR(totalEstimate)}
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-limeaccent text-forest">
                      No deposit today
                    </span>
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-forest mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Mehta"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand-border text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-forest mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand-border text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-forest mb-1.5">
                        Preferred Travel Date *
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-forest/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="date"
                          value={date}
                          min={new Date().toISOString().split('T')[0]}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border border-sand-border text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-forest mb-1.5">
                        Travellers
                      </label>
                      <div className="relative">
                        <Users className="w-4 h-4 text-forest/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={travellers}
                          onChange={(e) => setTravellers(Number(e.target.value))}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white border border-sand-border text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest"
                        >
                          {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? 'Traveller' : 'Travellers'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-forest mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand-border text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-forest mb-1.5">
                      Special Requests
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Honeymoon surprise, vegetarian meals, room preference..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-sand-border text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-forest text-limeaccent font-semibold text-sm hover:bg-forest-600 transition-all shadow-md"
                  >
                    <span>Send Booking Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
