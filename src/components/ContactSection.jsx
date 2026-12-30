import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
} from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Twitter, label: 'Twitter / X', href: 'https://x.com' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (form.message.trim().length < 12) {
      next.message = 'Please share at least a short message (12+ characters).';
    }
    return next;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-sand-warm/55 border-t border-forest/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Start Planning Your Next Escape."
          subtitle="Have a question about an itinerary, custom group getaway, or honeymoon surprise? Our travel desk is always happy to help."
          className="mb-12 lg:mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-3xl bg-forest text-white p-8 sm:p-10 flex flex-col justify-between shadow-elevated relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-limeaccent/10 blur-3xl" />

            <div className="relative z-10">
              <h3 className="font-display text-2xl sm:text-3xl text-white">
                Reach Our Travel Concierge
              </h3>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">
                Speak directly with a destination specialist who has actually walked the streets and vetted the stays we recommend.
              </p>

              <div className="mt-8 space-y-6">
                <a
                  href="mailto:hello@wanderlytravel.com"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-limeaccent group-hover:bg-limeaccent group-hover:text-forest transition-colors shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                      Email Address
                    </p>
                    <p className="text-sm font-medium text-white mt-0.5">
                      hello@wanderlytravel.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+919876543210"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-limeaccent group-hover:bg-limeaccent group-hover:text-forest transition-colors shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                      Phone Number
                    </p>
                    <p className="text-sm font-medium text-white mt-0.5">
                      +91 98765 43210
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-limeaccent shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                      Office Address
                    </p>
                    <p className="text-sm font-medium text-white mt-0.5 leading-relaxed">
                      Level 4, Horizon Courtyard, 100 Feet Road, Indiranagar, Bengaluru 560038, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-limeaccent shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                      Office Hours
                    </p>
                    <p className="text-sm font-medium text-white mt-0.5">
                      Mon – Sat · 9:30 AM – 7:00 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-7 border-t border-white/10 relative z-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55 mb-3.5">
                Follow Our Journeys
              </p>
              <div className="flex items-center gap-2.5">
                {SOCIALS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-limeaccent hover:text-forest hover:border-limeaccent transition-all duration-300"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Form Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl bg-white p-8 sm:p-10 border border-forest/10 shadow-soft"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-limeaccent/35 text-forest flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-display text-3xl text-forest">
                    Message Sent Successfully
                  </h3>
                  <p className="text-sm text-charcoal-muted max-w-md leading-relaxed">
                    Thank you for reaching out, <span className="font-semibold text-forest">{form.name}</span>. One of our travel planners will reply to <span className="font-semibold text-forest">{form.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="mt-2 px-6 py-3 rounded-full bg-forest text-limeaccent text-sm font-semibold hover:bg-forest-600 transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-forest mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Priya Nair"
                        className={`w-full px-4 py-3 rounded-xl bg-[#F8F9F5] border text-sm focus:outline-none focus:ring-2 focus:ring-forest/25 transition-colors ${
                          errors.name
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-sand-border focus:border-forest'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-forest mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="priya@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-[#F8F9F5] border text-sm focus:outline-none focus:ring-2 focus:ring-forest/25 transition-colors ${
                          errors.email
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-sand-border focus:border-forest'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-forest mb-1.5"
                    >
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="Custom 7-day itinerary to Bali & Maldives"
                      className={`w-full px-4 py-3 rounded-xl bg-[#F8F9F5] border text-sm focus:outline-none focus:ring-2 focus:ring-forest/25 transition-colors ${
                        errors.subject
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-sand-border focus:border-forest'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-forest mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us about your ideal travel dates, group size, and the kind of experience you have in mind..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#F8F9F5] border text-sm focus:outline-none focus:ring-2 focus:ring-forest/25 transition-colors resize-none ${
                        errors.message
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-sand-border focus:border-forest'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-forest text-limeaccent font-semibold text-sm hover:bg-forest-600 transition-all duration-300 shadow-md shadow-forest/20 w-full sm:w-auto"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
