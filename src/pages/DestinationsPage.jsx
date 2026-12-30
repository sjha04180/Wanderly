import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Star, ArrowUpRight, Calendar, Users, SlidersHorizontal } from 'lucide-react';
import { DESTINATIONS, formatINR } from '../data/travelData';
import NewsletterSection from '../components/NewsletterSection';

const REGIONS = ['All', 'Asia', 'Europe', 'Islands', 'India'];

export default function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDest = searchParams.get('destination') || '';
  const initialDate = searchParams.get('date') || '';
  const initialTravellers = searchParams.get('travellers') || '2';

  const [query, setQuery] = useState(
    initialDest
      ? DESTINATIONS.find((d) => d.slug === initialDest)?.name || initialDest
      : ''
  );
  const [region, setRegion] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  const results = useMemo(() => {
    let list = [...DESTINATIONS];
    if (region !== 'All') {
      list = list.filter((d) => d.region === region);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.startingPrice - a.startingPrice);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [query, region, sortBy]);

  const clearFilters = () => {
    setQuery('');
    setRegion('All');
    setSortBy('popular');
    setSearchParams({});
  };

  return (
    <div className="pt-28 bg-[#F8F9F5] min-h-screen">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-10">
        <div className="rounded-[2.25rem] bg-forest text-white p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-elevated">
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-limeaccent/15 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-limeaccent text-xs font-semibold uppercase tracking-[0.16em] mb-4">
              Destination Directory
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight leading-tight">
              Find Your Next Escape.
            </h1>
            <p className="mt-4 text-white/80 text-base leading-relaxed">
              Explore handpicked mountain valleys, turquoise islands, and storied cultural capitals crafted by our local specialists.
            </p>
            {(initialDate || searchParams.get('travellers')) && (
              <div className="mt-5 inline-flex flex-wrap items-center gap-3 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs text-limeaccent font-medium">
                {initialDate && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    Preferred Date: {initialDate}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  {initialTravellers} {Number(initialTravellers) === 1 ? 'Traveller' : 'Travellers'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 bg-white rounded-3xl p-4 sm:p-5 border border-forest/10 shadow-soft flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-forest/55 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Bali, Alps, Kyoto..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#F8F9F5] border border-sand-border text-sm focus:outline-none focus:ring-2 focus:ring-forest/25 focus:border-forest"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {REGIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  region === r
                    ? 'bg-forest text-limeaccent'
                    : 'bg-sand-warm/50 text-charcoal-muted hover:text-forest'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-forest/60 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort destinations"
              className="px-4 py-2 rounded-full bg-[#F8F9F5] border border-sand-border text-xs font-semibold text-forest focus:outline-none cursor-pointer"
            >
              <option value="popular">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {results.length === 0 ? (
          <div className="mt-16 text-center py-16 bg-white rounded-3xl border border-forest/10">
            <p className="font-display text-2xl text-forest">
              No destinations matched &ldquo;{query}&rdquo;
            </p>
            <p className="mt-2 text-sm text-charcoal-muted">
              Try searching another country or resetting your filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 px-6 py-2.5 rounded-full bg-forest text-limeaccent text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {results.map((dest, index) => (
              <motion.article
                key={dest.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group bg-white rounded-3xl overflow-hidden border border-forest/10 shadow-soft hover:shadow-elevated transition-all duration-500 flex flex-col"
              >
                <Link
                  to={`/destinations/${dest.slug}`}
                  className="relative aspect-[4/3] overflow-hidden block"
                >
                  <img
                    src={dest.image}
                    alt={`${dest.name}, ${dest.country}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 text-forest text-xs font-semibold">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {dest.rating.toFixed(1)}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-forest/85 text-limeaccent text-xs font-semibold">
                      {dest.duration}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-white text-xs font-medium">
                    <MapPin className="w-3.5 h-3.5 text-limeaccent" />
                    <span>{dest.country}</span>
                  </div>
                </Link>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-display text-2xl text-forest font-medium">
                      {dest.name}
                    </h2>
                    <div className="text-right">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal-light">
                        From
                      </span>
                      <span className="text-base font-bold text-forest">
                        {formatINR(dest.startingPrice)}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
                    {dest.description}
                  </p>
                  <div className="mt-6 pt-4 border-t border-forest/10 flex items-center justify-between">
                    <span className="text-xs text-charcoal-light">
                      Best: {dest.bestTime}
                    </span>
                    <Link
                      to={`/destinations/${dest.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest"
                    >
                      <span>Explore</span>
                      <span className="w-8 h-8 rounded-full bg-sand-warm group-hover:bg-limeaccent flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-4 h-4 text-forest" />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <NewsletterSection />
    </div>
  );
}
