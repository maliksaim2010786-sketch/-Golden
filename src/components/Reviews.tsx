import React from 'react';
import { Star, Quote, ThumbsUp, ShieldCheck } from 'lucide-react';
import { REVIEWS, VENUE_INFO } from '../data/venueData';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-stone-900 text-stone-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Rating Header Spotlight */}
        <div className="bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950 border-2 border-amber-500/30 rounded-3xl p-8 sm:p-12 mb-16 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-300 px-4 py-1.5 rounded-full text-xs font-semibold mb-4">
            <ShieldCheck className="w-4 h-4 text-amber-400" /> Google Verified Reviews
          </div>

          <div className="flex flex-col items-center justify-center gap-2 my-2">
            <div className="text-5xl sm:text-6xl font-bold font-serif text-stone-100 flex items-center gap-3">
              <span>{VENUE_INFO.rating}</span>
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 fill-amber-400" />
                ))}
              </div>
            </div>
            <p className="text-stone-300 text-sm font-sans mt-2">
              Based on over <strong className="text-amber-400 font-mono text-base">{VENUE_INFO.reviewCount}+ Google Reviews</strong> from couples and families in Faisalabad.
            </p>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-stone-950/80 border border-stone-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-amber-500/40 transition-all shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-stone-500">{review.date}</span>
                </div>

                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed italic mb-6">
                  "{review.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-stone-800">
                <div className="w-9 h-9 rounded-full bg-amber-500/20 text-amber-300 font-bold flex items-center justify-center text-xs border border-amber-500/40 font-serif">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-200">{review.author}</h4>
                  <p className="text-[10px] text-stone-400">Google Local Guide • Faisalabad</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
