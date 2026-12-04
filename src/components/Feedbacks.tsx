import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, ExternalLink, ChevronUp, ChevronDown } from 'lucide-react';
import { CLIENT_REVIEWS, UPWORK_PROFILE_URL } from '../data/portfolioData';
import { ClientReview } from '../types';

interface FeedbacksProps {
  reviews?: ClientReview[];
}

export const Feedbacks: React.FC<FeedbacksProps> = ({ reviews = CLIENT_REVIEWS }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex >= reviews.length && reviews.length > 0) {
      setCurrentIndex(0);
    }
  }, [reviews.length, currentIndex]);

  if (!reviews.length) return null;

  const safeIndex = Math.min(currentIndex, reviews.length - 1);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const currentReview = reviews[safeIndex];
  const filledStars = Math.round(currentReview.rating);

  return (
    <section id="feedbacks" className="py-20 bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <div
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-2xs"
            style={{
              borderColor: 'rgba(0, 80, 209, 0.22)',
              backgroundColor: 'rgba(0, 80, 209, 0.06)',
              color: '#0050d1',
            }}
          >
            <CheckCircle className="w-3.5 h-3.5 stroke-[2.5]" style={{ color: '#0050d1' }} />
            <span>VERIFIED UPWORK REVIEWS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            Recent Client Reviews
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-base leading-relaxed">
            Real Upwork reviews from completed client projects — you can check all of them directly in my Upwork portfolio.
          </p>

          <div className="pt-2 flex items-center justify-center">
            <a
              href={UPWORK_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:border-neutral-300 dark:hover:border-neutral-600 shadow-2xs transition-all"
            >
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#14a800' }} />
              <span>Check Upwork Profile & Reviews</span>
              <ExternalLink className="w-3 h-3 text-neutral-400" />
            </a>
          </div>
        </div>

        {/* Stacked Deck Container */}
        <div className="max-w-2xl mx-auto relative pt-4 pb-8">
          <div className="flex items-center gap-6">
            {/* The Stacked Card Stack */}
            <div className="relative flex-1">
              {/* Stack depth visual underlayers */}
              <div className="absolute inset-0 bg-neutral-100 dark:bg-neutral-800/50 rounded-3xl transform translate-y-4 scale-[0.94] border border-neutral-200/50 dark:border-neutral-800" />
              <div className="absolute inset-0 bg-neutral-200/80 dark:bg-neutral-800/80 rounded-3xl transform translate-y-2 scale-[0.97] border border-neutral-200/70 dark:border-neutral-800" />

              {/* Active Card */}
              <div
                onClick={handleNext}
                className="relative p-6 sm:p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-lg cursor-pointer transition-all duration-300 hover:border-neutral-300 dark:hover:border-neutral-700"
              >
                {/* Top Row: Upwork Badge, Date & Title */}
                <div className="space-y-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: 'rgba(20, 168, 0, 0.1)',
                        color: '#14a800',
                      }}
                    >
                      Upwork Review
                    </span>
                    {currentReview.date && (
                      <span className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500">
                        {currentReview.date}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-snug">
                    {currentReview.contractTitle}
                  </h3>
                </div>

                {/* Stars and Upwork Note */}
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < filledStars
                            ? 'text-amber-500 fill-current'
                            : 'text-neutral-300 dark:text-neutral-700'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-neutral-900 dark:text-white">
                    {currentReview.rating.toFixed(1)}
                  </span>
                  <span className="text-neutral-300 dark:text-neutral-700">•</span>
                  <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: '#0050d1' }}>
                    <CheckCircle className="w-3.5 h-3.5 fill-current" />
                    Upwork Client Review
                  </span>
                </div>

                {/* Quote */}
                <p className="text-sm sm:text-base italic text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6 font-normal">
                  {currentReview.quote}
                </p>

                {/* Endorsement chips & Upwork portfolio note */}
                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500 mb-2">
                      Endorsed by client
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {currentReview.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 shrink-0">
                    Check on my Upwork profile
                  </span>
                </div>
              </div>
            </div>

            {/* Vertical Controls (Right Side) */}
            <div className="flex flex-col items-center gap-3">
              {/* Up button */}
              <button
                onClick={handlePrev}
                aria-label="Previous review"
                className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center justify-center shadow-xs cursor-pointer active:scale-95 transition-all"
              >
                <ChevronUp className="w-5 h-5" />
              </button>

              {/* Vertical dots indicator */}
              <div className="flex flex-col items-center gap-1.5 py-2">
                {reviews.map((_, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <div
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`cursor-pointer transition-all duration-300 ${
                        isActive
                          ? 'w-1.5 h-5 rounded-full'
                          : 'w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-400'
                      }`}
                      style={isActive ? { backgroundColor: '#0050d1' } : {}}
                    />
                  );
                })}
              </div>

              {/* Down button */}
              <button
                onClick={handleNext}
                aria-label="Next review"
                className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center justify-center shadow-xs cursor-pointer active:scale-95 transition-all"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Caption */}
          <div className="text-center text-xs text-neutral-500 dark:text-neutral-400 mt-6 font-medium">
            Click card or use arrows to flip ({safeIndex + 1} of {reviews.length})
          </div>
        </div>
      </div>
    </section>
  );
};
