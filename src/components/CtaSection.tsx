import React from 'react';
import { Send, Play, CheckCircle2, ShieldCheck, Zap, RotateCcw, ExternalLink, Clock } from 'lucide-react';
import { UPWORK_PROFILE_URL, DEFAULT_AVATAR } from '../data/portfolioData';

interface CtaSectionProps {
  onOpenIntro: () => void;
  onOpenContact: () => void;
  avatarUrl?: string;
  onOpenChangeAvatar?: () => void;
  isIntroComingSoon?: boolean;
}

export const CtaSection: React.FC<CtaSectionProps> = ({
  onOpenIntro,
  onOpenContact,
  avatarUrl = DEFAULT_AVATAR,
  onOpenChangeAvatar,
  isIntroComingSoon = false,
}) => {
  return (
    <section className="py-20 bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl sm:rounded-[2.5rem] border border-neutral-200/90 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-950/70 p-8 sm:p-14 text-center overflow-hidden shadow-sm">
          {/* Subtle brand glow behind heading */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-15 pointer-events-none"
            style={{ backgroundColor: '#0050d1' }}
          />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            {/* Top Pill */}
            <div className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-2xs"
                 style={{ 
                   borderColor: 'rgba(0, 80, 209, 0.22)', 
                   backgroundColor: 'rgba(0, 80, 209, 0.06)',
                   color: '#0050d1'
                 }}>
              READY TO SCALE YOUR CONTENT?
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-neutral-900 dark:text-white tracking-tight leading-[1.1]">
              Have Footage?
              <br />
              Let's Turn It Into Something Great.
            </h2>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              Whether you need a YouTube editor, short-form editor, or someone to handle your complete video production workflow, let's talk.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <a
                href={UPWORK_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2 cursor-pointer"
                style={{ backgroundColor: '#0050d1' }}
              >
                <Send className="w-4 h-4" />
                <span>Hire Me</span>
              </a>

              <button
                onClick={onOpenIntro}
                className="px-6 py-3.5 rounded-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 font-semibold text-sm hover:border-neutral-300 dark:hover:border-neutral-600 shadow-xs flex items-center gap-2 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700"
              >
                {isIntroComingSoon ? (
                  <>
                    <Clock className="w-4 h-4 text-[#0050d1] dark:text-blue-400" />
                    <span>Watch My Intro</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 text-[#0050d1] dark:text-blue-400 border border-blue-200/70 dark:border-blue-800/60">
                      Coming Soon
                    </span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Watch My Intro</span>
                  </>
                )}
              </button>
            </div>

            {/* Upwork Profile Card */}
            <div className="pt-6">
              <div className="inline-flex flex-col sm:flex-row items-center justify-between gap-4 p-3.5 sm:px-5 sm:py-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs text-left max-w-xl w-full mx-auto">
                <div className="flex items-center gap-3">
                  <div
                    className={`relative ${onOpenChangeAvatar ? 'cursor-pointer group/avatar' : ''}`}
                    onClick={onOpenChangeAvatar}
                    title={onOpenChangeAvatar ? "Click to change your photo" : undefined}
                  >
                    <img
                      src={avatarUrl}
                      alt="Ayoub ZHAYRA"
                      className={`w-10 h-10 rounded-full object-cover ${onOpenChangeAvatar ? 'group-hover/avatar:scale-105' : ''} transition-transform`}
                    />
                    <span
                      className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-neutral-900"
                      style={{ backgroundColor: '#0050d1' }}
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">
                        Ayoub ZHAYRA
                      </span>
                      <CheckCircle2 className="w-3.5 h-3.5" style={{ color: '#0050d1' }} />
                      <span
                        className="px-1.5 py-0.5 rounded text-[10px] font-bold border"
                        style={{
                          backgroundColor: 'rgba(0, 80, 209, 0.08)',
                          borderColor: 'rgba(0, 80, 209, 0.25)',
                          color: '#0050d1',
                        }}
                      >
                        100% JSS
                      </span>
                    </div>
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                      Top Rated Freelancer on Upwork
                    </div>
                  </div>
                </div>

                <a
                  href={UPWORK_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-semibold text-neutral-600 dark:text-neutral-300 hover:text-[#0050d1] dark:hover:text-blue-400 transition-colors"
                >
                  <span>View Verified Upwork Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Trust Perks */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-neutral-600 dark:text-neutral-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" style={{ color: '#0050d1' }} />
                <span>Escrow Payment Protection</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>Fast 24–48h Turnaround</span>
              </div>
              <div className="flex items-center gap-1.5">
                <RotateCcw className="w-4 h-4" style={{ color: '#0050d1' }} />
                <span>Unlimited Revisions Included</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
