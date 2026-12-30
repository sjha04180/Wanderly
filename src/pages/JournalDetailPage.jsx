import React, { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, Share2, Check } from 'lucide-react';
import { BLOG_POSTS } from '../data/travelData';
import NewsletterSection from '../components/NewsletterSection';

export default function JournalDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const [copied, setCopied] = useState(false);

  if (!post) return <Navigate to="/journal" replace />;

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pt-28 bg-[#F8F9F5] min-h-screen">
      <article className="max-w-4xl mx-auto px-5 sm:px-8">
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Travel Journal</span>
        </Link>

        <span className="inline-block px-3.5 py-1 rounded-full bg-forest text-limeaccent text-xs font-semibold mb-4">
          {post.category}
        </span>

        <h1 className="font-display text-3xl sm:text-5xl text-forest font-medium leading-[1.12] tracking-tight">
          {post.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-forest/10 text-xs text-charcoal-light">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-1.5 font-medium text-forest">
              <User className="w-3.5 h-3.5" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-forest/10 text-forest font-semibold hover:bg-sand-warm/60 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-forest" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-8 aspect-[16/9] rounded-3xl overflow-hidden shadow-elevated">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        <p className="mt-8 text-lg text-forest font-medium leading-relaxed">
          {post.excerpt}
        </p>

        <div className="mt-8 space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl sm:text-3xl text-forest font-medium mb-3">
                {section.heading}
              </h2>
              <p className="text-charcoal-muted leading-[1.8] text-base">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        {/* Related Stories */}
        <div className="mt-16 pt-10 border-t border-forest/10">
          <h3 className="font-display text-2xl text-forest mb-6">
            Keep Reading
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/journal/${r.slug}`}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-forest/10 hover:shadow-soft transition-all"
              >
                <img
                  src={r.image}
                  alt={r.title}
                  className="w-24 h-20 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-500">
                    {r.category}
                  </span>
                  <h4 className="font-display text-lg text-forest leading-snug group-hover:text-forest-600 line-clamp-2 mt-0.5">
                    {r.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <div className="mt-10">
        <NewsletterSection />
      </div>
    </div>
  );
}
