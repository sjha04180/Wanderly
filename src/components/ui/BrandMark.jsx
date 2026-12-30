import React from 'react';

export default function BrandMark({ light = false, size = 'md', showTagline = false }) {
  const sizes = {
    sm: { box: 'w-8 h-8 rounded-xl', text: 'text-xl', icon: 'w-5 h-5' },
    md: { box: 'w-10 h-10 rounded-xl', text: 'text-2xl', icon: 'w-6 h-6' },
    lg: { box: 'w-12 h-12 rounded-2xl', text: 'text-3xl', icon: 'w-7 h-7' },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div className="inline-flex items-center gap-2.5 select-none group">
      <div
        className={`${s.box} flex items-center justify-center transition-transform duration-500 group-hover:rotate-12 ${
          light
            ? 'bg-limeaccent text-forest shadow-lg shadow-limeaccent/20'
            : 'bg-forest text-limeaccent shadow-md shadow-forest/15'
        }`}
      >
        <svg viewBox="0 0 32 32" fill="none" className={s.icon} aria-hidden="true">
          <circle
            cx="16"
            cy="16"
            r="11.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeOpacity="0.4"
          />
          <path
            d="M21.5 10.5L18.2 18.2L10.5 21.5L13.8 13.8L21.5 10.5Z"
            fill="currentColor"
          />
          <circle
            cx="16"
            cy="16"
            r="2"
            fill={light ? '#123C32' : '#C5F277'}
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-tight ${s.text} ${
            light ? 'text-white' : 'text-forest'
          }`}
        >
          Wanderly<span className={light ? 'text-limeaccent' : 'text-forest-500'}>.</span>
        </span>
        {showTagline && (
          <span
            className={`text-[10px] font-medium tracking-[0.22em] uppercase mt-1 ${
              light ? 'text-white/65' : 'text-charcoal-light'
            }`}
          >
            Explore Beyond
          </span>
        )}
      </div>
    </div>
  );
}
