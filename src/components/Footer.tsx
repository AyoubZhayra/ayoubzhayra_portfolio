import React from 'react';
import { ArrowUp, ArrowRight, Camera, Lock, Unlock } from 'lucide-react';
import { UPWORK_PROFILE_URL, DEFAULT_AVATAR } from '../data/portfolioData';

interface FooterProps {
  onOpenContact: () => void;
  avatarUrl?: string;
  onOpenChangeAvatar?: () => void;
  isOwnerMode?: boolean;
  onToggleOwnerMode?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenContact,
  avatarUrl = DEFAULT_AVATAR,
  onOpenChangeAvatar,
  isOwnerMode = false,
  onToggleOwnerMode,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-100/70 dark:bg-neutral-950 border-t border-neutral-200/80 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-200 dark:border-neutral-800">
          {/* Left Column: Brand Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {/* Avatar with click to change if owner */}
              <div
                className={`relative shrink-0 ${onOpenChangeAvatar ? 'cursor-pointer group/avatar' : ''}`}
                onClick={onOpenChangeAvatar}
                title={onOpenChangeAvatar ? 'Click to customize your photo' : undefined}
              >
                <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-white dark:border-neutral-800 shadow-sm relative bg-[#0050d1]">
                  <img
                    src={avatarUrl}
                    alt="Ayoub ZHAYRA"
                    className={`w-full h-full object-cover ${onOpenChangeAvatar ? 'group-hover/avatar:scale-105' : ''} transition-transform`}
                  />
                  {onOpenChangeAvatar && (
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center transition-opacity text-white">
                      <Camera className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-neutral-900"
                  style={{ backgroundColor: '#0050d1' }}
                />
              </div>

              <div>
                <div className="font-bold text-neutral-900 dark:text-white text-base">
                  Ayoub ZHAYRA
                </div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  Professional Video Editor & Motion Designer
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-sm leading-relaxed">
              Transforming raw footage into high-retention stories for top creators, agencies, and businesses across YouTube and social platforms.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold" style={{ color: '#0050d1' }}>
              <span className="w-2 h-2 rounded-full inline-block animate-pulse" style={{ backgroundColor: '#0050d1' }} />
              <span>Available for New Projects</span>
            </div>
          </div>

          {/* Center Column: Navigation */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
              NAVIGATION
            </div>
            <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
              <li>
                <a href="#work" className="hover:text-[#0050d1] dark:hover:text-blue-400 transition-colors">
                  Work
                </a>
              </li>
              <li>
                <a href="#feedbacks" className="hover:text-[#0050d1] dark:hover:text-blue-400 transition-colors">
                  Feedbacks
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#0050d1] dark:hover:text-blue-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a
                  href={UPWORK_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold transition-colors cursor-pointer text-left block"
                  style={{ color: '#0050d1' }}
                >
                  Contact & Hire (Upwork)
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column: Upwork Hire Card */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
              GET IN TOUCH & HIRE
            </div>

            <a
              href={UPWORK_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-2xs hover:border-neutral-300 dark:hover:border-neutral-700 transition-all group"
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: '#0050d1' }} />
                <span className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">
                  Message Me on Upwork
                </span>
              </div>
              <span className="text-xs font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform" style={{ color: '#0050d1' }}>
                <span>Direct Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed pt-1">
              All project proposals, client discussions, milestone tracking, and payments are managed securely through Upwork.
            </p>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <p>
            © 2026 <strong className="font-semibold text-neutral-800 dark:text-neutral-200">Ayoub ZHAYRA</strong>. All rights reserved. Professional Video Editor & Motion Designer.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors shadow-2xs cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
