import React, { useState } from 'react';
import { ArrowRight, Send, Play, ExternalLink, Star, ChevronDown, ChevronUp, Youtube, Clock } from 'lucide-react';
import { CREATOR_CHANNELS, UPWORK_PROFILE_URL } from '../data/portfolioData';
import { IntroVideoData } from '../types';

interface HeroProps {
  onOpenIntro: () => void;
  onOpenContact: () => void;
  introData?: IntroVideoData;
}

export const Hero: React.FC<HeroProps> = ({ onOpenIntro, onOpenContact, introData }) => {
  const [showAllCreators, setShowAllCreators] = useState(false);

  const displayedCreators = showAllCreators ? CREATOR_CHANNELS : CREATOR_CHANNELS.slice(0, 4);

  return (
    <section className="relative pt-12 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold tracking-wide uppercase shadow-2xs"
                 style={{ 
                   borderColor: 'rgba(0, 80, 209, 0.22)', 
                   backgroundColor: 'rgba(0, 80, 209, 0.06)',
                   color: '#0050d1'
                 }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: '#0050d1' }} />
              <span>VIDEO EDITOR • MOTION DESIGNER</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-900 dark:text-white tracking-tight leading-[1.08]">
              Your Videos Should Be <span style={{ color: '#0050d1' }}>Making You Money.</span>
              <br />
              Let's Fix That.
            </h1>

            {/* Bio description */}
            <p className="text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed font-normal">
              I'm <strong className="font-semibold text-neutral-900 dark:text-white">Ayoub</strong>, a video editor with <strong className="font-semibold text-neutral-900 dark:text-white">63M+ views</strong> delivered for creators and brands. I build videos that hold attention and drive action.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#work"
                className="px-6 py-3.5 rounded-full bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 font-semibold text-sm transition-all shadow-md hover:shadow-lg flex items-center gap-2 group cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={UPWORK_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600 text-neutral-800 dark:text-neutral-200 font-semibold text-sm transition-all shadow-xs flex items-center gap-2.5 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700"
              >
                <Send className="w-4 h-4" style={{ color: '#0050d1' }} />
                <span>Hire Me</span>
              </a>
            </div>

            {/* Social Proof */}
            <div className="pt-8 border-t border-neutral-100 dark:border-neutral-800 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">
                  {CREATOR_CHANNELS.slice(0, 4).map((c, i) => (
                    <img
                      key={i}
                      src={c.avatar}
                      alt={c.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-neutral-900 object-cover"
                    />
                  ))}
                </div>
                <p className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  <span className="font-semibold text-neutral-900 dark:text-white">+ Trusted by 50+ creators</span>, businesses & YouTube channels
                </p>
              </div>

              {/* Creator Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {displayedCreators.map((creator, i) => (
                  <a
                    key={i}
                    href={creator.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-800/60 shadow-2xs hover:border-[#0050d1]/40 dark:hover:border-[#0050d1]/50 hover:bg-neutral-50/80 dark:hover:bg-neutral-800 transition-all flex items-center gap-2.5 group cursor-pointer"
                    title={`Visit ${creator.name} on YouTube`}
                  >
                    <img
                      src={creator.avatar}
                      alt={creator.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-8 h-8 rounded-full object-cover shrink-0 ring-1 ring-neutral-200 dark:ring-neutral-700"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold text-neutral-900 dark:text-white truncate group-hover:text-[#0050d1] transition-colors">
                          {creator.name}
                        </span>
                        <ExternalLink className="w-2.5 h-2.5 text-neutral-400 group-hover:text-[#0050d1] shrink-0 transition-colors" />
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-neutral-500 dark:text-neutral-400">
                        <Youtube className="w-3 h-3 text-red-500 shrink-0" />
                        <span className="truncate">{creator.subs}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Expand Toggle */}
              <button
                onClick={() => setShowAllCreators(!showAllCreators)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-700 text-xs font-semibold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                {showAllCreators ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>Show Less</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <span>View All +{CREATOR_CHANNELS.length - 4} Channels</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Visual Showcase & Stats */}
          <div className="lg:col-span-5 relative space-y-4">
            {/* Main Showcase Video Card */}
            {(() => {
              const isComingSoon = !introData?.videoUrl?.trim();
              return (
                <div
                  onClick={onOpenIntro}
                  className="relative group rounded-3xl overflow-hidden border border-neutral-200/90 dark:border-neutral-800 bg-neutral-900 shadow-xl cursor-pointer"
                >
                  {/* Image banner representing video workstation */}
                  <div className="relative aspect-16/10 w-full overflow-hidden">
                    <img
                      src={introData?.thumbnailUrl || "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80"}
                      alt="Ayoub ZHAYRA Video Editing Suite"
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${isComingSoon ? 'opacity-55' : 'opacity-80'}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-black/35" />

                    {/* Top-Left Pill Badge */}
                    <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 pointer-events-none flex items-center gap-2">
                      <span className="inline-flex items-center px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-black tracking-wider text-emerald-600 dark:text-emerald-400 bg-white/95 dark:bg-neutral-900/90 backdrop-blur-md shadow-md uppercase border border-neutral-100/60 dark:border-neutral-800">
                        TOP RATED VIDEO EDITOR
                      </span>
                    </div>

                    {/* Center Play Button OR Coming Soon State */}
                    {isComingSoon ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white shadow-2xl group-hover:scale-105 transition-transform">
                          <Clock className="w-4 h-4 text-blue-400 animate-pulse" />
                          <span className="text-xs sm:text-sm font-black uppercase tracking-widest">
                            Coming Soon
                          </span>
                        </div>
                        <p className="text-[11px] sm:text-xs font-medium text-neutral-200/90 mt-2.5 drop-shadow">
                          Video introduction currently in editing
                        </p>
                      </div>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-center p-6 z-10">
                        <div className="w-16 h-16 rounded-full bg-white/90 group-hover:bg-white text-neutral-900 flex items-center justify-center shadow-xl group-hover:scale-110 transition-all">
                          <Play className="w-7 h-7 fill-current ml-1" />
                        </div>
                      </div>
                    )}

                    {/* Bottom Overlay Info */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white truncate drop-shadow-sm">
                        {isComingSoon
                          ? 'Video Introduction — Coming Soon'
                          : introData?.title || 'Watch Workflow Showreel & Editing Breakdown'}
                      </h3>
                      {isComingSoon && (
                        <span className="px-2 py-0.5 rounded-md bg-blue-600/80 backdrop-blur-xs text-[10px] font-bold uppercase tracking-wider text-white shrink-0">
                          In Progress
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Bottom 3 Stat Cards (Clean, balanced, no truncation) */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {/* Card 1: Top Rated on Upwork */}
              <a
                href={UPWORK_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 sm:p-3.5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-800/80 shadow-xs flex flex-col justify-between hover:border-[#0050d1]/40 transition-all group cursor-pointer"
                title="View Verified Upwork Profile"
              >
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0050d1] shrink-0" />
                    Top Rated
                  </span>
                  <ExternalLink className="w-3 h-3 text-neutral-400 group-hover:text-[#0050d1] shrink-0 transition-colors" />
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-black text-neutral-900 dark:text-white tracking-tight">
                    100% <span style={{ color: '#0050d1' }} className="text-xs sm:text-base font-bold">JSS</span>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 fill-current" />
                    ))}
                  </div>
                </div>
              </a>

              {/* Card 2: Total Videos Delivered */}
              <div className="p-3 sm:p-3.5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-800/80 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
                    <span className="text-[11px]">🎬</span>
                    Delivered
                  </span>
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-black text-neutral-900 dark:text-white tracking-tight">
                    350+ <span style={{ color: '#0050d1' }} className="text-xs sm:text-base font-bold">Videos</span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-neutral-500 dark:text-neutral-400 mt-1 font-medium truncate">
                    Master Edits
                  </p>
                </div>
              </div>

              {/* Card 3: Total Reach */}
              <div className="p-3 sm:p-3.5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-800/80 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5 gap-1">
                  <span className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
                    <span>↗</span>
                    Reach
                  </span>
                  <span className="text-[9.5px] sm:text-[10.5px] text-neutral-400 font-medium whitespace-nowrap shrink-0">
                    5+ Years
                  </span>
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-black text-neutral-900 dark:text-white tracking-tight">
                    63M+ <span style={{ color: '#0050d1' }} className="text-xs sm:text-base font-bold">Views</span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-neutral-500 dark:text-neutral-400 mt-1 font-medium truncate">
                    High-Retention
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
