import React from 'react';
import { Clock, Users, Film, Award, CheckCircle, Camera } from 'lucide-react';
import { DEFAULT_AVATAR } from '../data/portfolioData';

interface AboutProps {
  avatarUrl?: string;
  onOpenChangeAvatar?: () => void;
}

export const About: React.FC<AboutProps> = ({
  avatarUrl = DEFAULT_AVATAR,
  onOpenChangeAvatar,
}) => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Portrait Card & Software Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Main Portrait Box */}
            <div className="relative rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-lg bg-amber-400 group/portrait">
              <div className="aspect-4/5 w-full relative">
                {/* Photo matching yellow studio backdrop or user photo */}
                <img
                  src={avatarUrl}
                  alt="Ayoub ZHAYRA - Lead Video Editor"
                  className="w-full h-full object-cover object-center group-hover/portrait:scale-102 transition-transform duration-500"
                />
                
                {/* Warm Yellow backdrop ambience overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Top-Right Change Photo Floating Button */}
                {onOpenChangeAvatar && (
                  <button
                    onClick={onOpenChangeAvatar}
                    className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md cursor-pointer border border-white/20 active:scale-95"
                    title="Change profile photo"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Change Photo</span>
                  </button>
                )}

                {/* Dark Banner inside card bottom */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-neutral-950/90 backdrop-blur-md border border-neutral-800 text-white">
                  <div className="flex items-center justify-between text-xs mb-1 font-semibold">
                    <span className="uppercase tracking-wider text-[11px] font-bold" style={{ color: '#0050d1' }}>
                      CREATOR & EDITOR
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-neutral-300">
                      <span className="w-2 h-2 rounded-full inline-block animate-pulse" style={{ backgroundColor: '#0050d1' }} />
                      Available
                    </span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-white">
                    Ayoub ZHAYRA
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Lead Video Editor & Motion Designer
                  </p>
                </div>
              </div>
            </div>

            {/* Software badges */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 shadow-2xs">
                <div className="text-xs font-bold text-neutral-900 dark:text-white">
                  Adobe Premiere Pro
                </div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Pacing & Timeline Master
                </div>
              </div>

              <div className="p-3.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 shadow-2xs">
                <div className="text-xs font-bold text-neutral-900 dark:text-white">
                  After Effects
                </div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Motion & VFX
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Stats */}
          <div className="lg:col-span-7 space-y-6">
            {/* Kicker */}
            <div className="text-xs font-bold tracking-widest uppercase" style={{ color: '#0050d1' }}>
              WHO I AM
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight leading-tight">
              Helping creators and brands produce content that looks high-end, feels engaging, and keeps viewers watching.
            </h2>

            {/* Paragraphs */}
            <div className="space-y-4 text-neutral-600 dark:text-neutral-300 text-base leading-relaxed">
              <p>
                I don't simply trim silences and slap stock music on a timeline. When I edit your videos, I approach every second with an analytical and creative eye: analyzing viewer drop-off psychology, crafting soundscapes that pull people deeper into the story, and building custom motion graphics that make complex concepts instantly digestible.
              </p>
              <p>
                Whether you run a large-scale YouTube channel with hundreds of thousands of subscribers, a growing brand documentary series, or a high-converting short-form channel, my goal is to make your content stand out in a saturated feed and turn casual viewers into loyal subscribers.
              </p>
            </div>

            {/* 4 Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
              {/* Stat 1 */}
              <div className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-800/40">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-3" style={{ color: '#0050d1' }}>
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-2xl font-black text-neutral-900 dark:text-white tracking-tight">
                  5+ Years
                </div>
                <div className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 mt-1">
                  Industry Experience
                </div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-tight">
                  Dedicated YouTube & Video Editing
                </div>
              </div>

              {/* Stat 2 */}
              <div className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-800/40">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-3" style={{ color: '#0050d1' }}>
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-2xl font-black text-neutral-900 dark:text-white tracking-tight">
                  63M+
                </div>
                <div className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 mt-1">
                  Total Views Generated
                </div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-tight">
                  Across Client Channels & Series
                </div>
              </div>

              {/* Stat 3 */}
              <div className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-800/40">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-3" style={{ color: '#0050d1' }}>
                  <Film className="w-5 h-5" />
                </div>
                <div className="text-2xl font-black text-neutral-900 dark:text-white tracking-tight">
                  350+
                </div>
                <div className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 mt-1">
                  Videos Delivered
                </div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-tight">
                  Long-form, Shorts, Documentaries
                </div>
              </div>

              {/* Stat 4 */}
              <div className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-800/40">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-3" style={{ color: '#0050d1' }}>
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-2xl font-black text-neutral-900 dark:text-white tracking-tight">
                  Top Rated
                </div>
                <div className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 mt-1">
                  50+ Channels & Brands
                </div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-tight">
                  100% Satisfaction & Retention
                </div>
              </div>
            </div>

            {/* Bottom Hook Feature Line */}
            <div className="pt-2 flex items-start gap-2.5">
              <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: '#0050d1' }} />
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                <strong className="font-semibold text-neutral-900 dark:text-white">Retention-Engineered Hooks</strong>: The first 30 seconds are meticulously edited to guarantee strong initial watch graphs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
