import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/travelData';
import SectionHeading from './ui/SectionHeading';

export default function JournalSection() {
  return (
    <section id="journal" className="py-20 lg:py-28 bg-[#F8F9F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Travel Journal"
            title="Inspiration for Your Next Adventure."
            subtitle="Field notes, slow-travel guides, and practical wisdom written by our editors and local hosts."
          />
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-forest/20 text-forest text-sm font-semibold hover:bg-forest hover:text-limeaccent hover:border-forest transition-all duration-300 w-fit"
          >
            <span>All Stories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-white rounded-3xl overflow-hidden border border-forest/10 shadow-soft hover:shadow-elevated transition-all duration-500 flex flex-col"
            >
              <Link
                to={`/journal/${post.slug}`}
                className="relative aspect-[16/11] overflow-hidden block"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-forest/90 backdrop-blur-md text-limeaccent text-xs font-semibold">
                  {post.category}
                </span>
              </Link>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-charcoal-light mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-forest/60" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-forest/60" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-[1.4rem] text-forest font-medium leading-snug group-hover:text-forest-600 transition-colors">
                  <Link to={`/journal/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="mt-3 text-sm text-charcoal-muted leading-relaxed flex-1">
                  {post.excerpt}
                </p>

                <div className="mt-6 pt-4 border-t border-forest/10">
                  <Link
                    to={`/journal/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest group/btn"
                  >
                    <span>Read More</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
