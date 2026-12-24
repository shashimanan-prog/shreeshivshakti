import React, { useEffect, useState } from 'react';
import { Star, ExternalLink, PenLine, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { apiRequest } from '../utils/api';
import SectionHeading from './SectionHeading';

export default function ReviewSection({ compact = false }) {
  const { settings } = useStore();
  const [liveData, setLiveData] = useState(null);

  useEffect(() => {
    let active = true;
    apiRequest('/api/reviews')
      .then((res) => {
        if (active) setLiveData(res);
      })
      .catch(() => {
        // Fallback cleanly to verified Google Business Profile summary link (never fake reviews)
      });
    return () => {
      active = false;
    };
  }, []);

  const rating = liveData?.rating ?? settings.googleRating;
  const reviewCount = liveData?.reviewCount ?? settings.googleReviewCount;
  const profileUrl = liveData?.profileUrl || settings.googleProfileUrl;
  const reviews = liveData?.configured && Array.isArray(liveData?.reviews) ? liveData.reviews : [];

  return (
    <section className={compact ? 'py-16 bg-ivory' : 'py-20 bg-ivory'}>
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Google Business Profile"
          title="Customer Reviews & Ratings"
          subtitle="Read authentic, verified customer feedback directly on the Shree Shiv Shakti Google Business Profile."
        />

        {/* Summary Card */}
        <div className="mx-auto max-w-4xl rounded-sm border border-sand bg-white p-6 sm:p-10 shadow-card">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-sm bg-charcoal text-white border border-gold/50">
                <span className="font-display text-3xl font-semibold leading-none text-gold-light">
                  {rating}
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-wider text-ivory/70">
                  out of 5
                </span>
              </div>
              <div>
                <div className="flex items-center gap-1 text-gold" aria-label={`Rated ${rating} out of 5`}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-5 w-5 ${
                        star <= Math.round(Number(rating)) ? 'fill-gold text-gold' : 'text-sand'
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-2 font-display text-2xl font-medium text-charcoal">
                  Shree Shiv Shakti
                </p>
                <p className="text-sm text-ink/75">
                  Based on <strong className="text-charcoal">{reviewCount} Google reviews</strong>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-charcoal !text-xs uppercase tracking-wider"
              >
                <span>Read More Reviews</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold !text-xs uppercase tracking-wider"
              >
                <PenLine className="h-3.5 w-3.5" />
                <span>Write a Review</span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-2.5 border-t border-ivory-warm pt-4 text-xs text-ink/70 leading-relaxed">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
            <span>
              {liveData?.verifiedNote || settings.googleVerifiedNote} To protect authenticity, this website never displays fabricated testimonials.
            </span>
          </div>
        </div>

        {/* Dynamic Verified Google Places Reviews (ONLY rendered when authorized API returns real reviews) */}
        {reviews.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, compact ? 3 : 6).map((rev) => (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-sm border border-sand bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-gold">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-4 w-4 ${s <= rev.rating ? 'fill-gold text-gold' : 'text-sand'}`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-ink/60">Google</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink/85">{rev.text}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-ivory-warm pt-3 text-xs">
                  <span className="font-semibold text-charcoal">{rev.authorName}</span>
                  <span className="text-ink/60">{rev.relativeTime}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
