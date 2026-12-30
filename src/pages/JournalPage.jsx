import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/travelData';
import NewsletterSection from '../components/NewsletterSection';

const CATEGORIES = ['All', 'Destinations', 'Travel Guide', 'Planning Tips'];

export default function JournalPage() {
  const [category, setCategory] = useState('All');

  const posts =
    category === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === category);

  return (
    <div className="pt-28 bg-[#F8F9F5] min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-10">
        <div className="rounded-[2.25rem] bg-forest text-white p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-elevated">
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-limeaccent/15 blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-limeaccent text-xs font-semibold uppercase tracking-[0.16em] mb-4">
              Travel Journal
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight leading-tight">
              Inspiration for Your Next Adventure.
            </h1>
            <p className="mt-4 text-white/80 text-base leading-relaxed">
              Slow-travel essays, destination playbooks, and honest advice from the Wanderly editorial team.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                category === cat
                  ? 'bg-forest text-limeaccent'
                  : 'bg-white border border-forest/10 text-charcoal-muted hover:text-forest'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
          {posts.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group bg-white rounded-3xl overflow-hidden border border-forest/10 shadow-soft hover:shadow-elevated transition-all duration-500 flex flex-col"
            >
              <Link
                to={`/journal/${post.slug}`}
                className="relative aspect-[16/11] overflow-hidden block"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-forest/90 text-limeaccent text-xs font-semibold">
                  {post.category}
                </span>
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-charcoal-light mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="font-display text-2xl text-forest font-medium leading-snug">
                  <Link to={`/journal/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <div className="mt-6 pt-4 border-t border-forest/10">
                  <Link
                    to={`/journal/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest"
                  >
                    <span>Read More</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <NewsletterSection />
    </div>
  );
}
