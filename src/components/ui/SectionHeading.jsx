import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = '',
}) {
  const alignClasses =
    align === 'center'
      ? 'text-center items-center mx-auto max-w-2xl'
      : 'text-left items-start max-w-2xl';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${alignClasses} ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] px-3.5 py-1.5 rounded-full mb-4 ${
            light
              ? 'bg-white/10 text-limeaccent border border-white/15'
              : 'bg-forest/5 text-forest border border-forest/10'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              light ? 'bg-limeaccent' : 'bg-forest'
            }`}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-medium tracking-tight leading-[1.1] text-balance ${
          light ? 'text-white' : 'text-forest'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-[1.06rem] leading-relaxed ${
            light ? 'text-white/75' : 'text-charcoal-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
