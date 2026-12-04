import React from 'react';
import { Sun, Moon, Play, ArrowRight, Menu, X, Camera, Clock } from 'lucide-react';
import { UPWORK_PROFILE_URL, DEFAULT_AVATAR } from '../data/portfolioData';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  onOpenIntro: () => void;
  onOpenContact: () => void;
  avatarUrl?: string;
  onOpenChangeAvatar?: () => void;
  isIntroComingSoon?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenIntro,
  onOpenContact,
  avatarUrl = DEFAULT_AVATAR,
  onOpenChangeAvatar,
  isIntroComingSoon = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Feedbacks', href: '#feedbacks' },
    { name: 'About', href: '#about' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div
            className={`relative ${onOpenChangeAvatar ? 'cursor-pointer group/avatar' : ''}`}
            onClick={onOpenChangeAvatar}
            title={onOpenChangeAvatar ? "Click to customize your profile picture" : undefined}
          >
            <div className="w-10 h-10 rounded-full overflow-hidden bg-amber-400 border-2 border-white dark:border-neutral-800 shadow-sm flex items-center justify-center relative">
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
              className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-neutral-900"
              style={{ backgroundColor: '#0050d1' }}
              title="Available for projects"
            />
          </div>
          <a href="#">
            <div className="font-bold text-neutral-900 dark:text-white text-base tracking-tight leading-none hover:text-[#0050d1] transition-colors">
              Ayoub ZHAYRA
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 flex items-center gap-1.5 font-medium">
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: '#0050d1' }} />
              Video Editor & Motion Designer
            </div>
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600 dark:text-neutral-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#0050d1] dark:hover:text-blue-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Action buttons */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Dual Pill Theme switch */}
          <div
            className="flex items-center p-1 rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-100/80 dark:bg-neutral-800 transition-colors cursor-pointer select-none"
            onClick={() => setDarkMode((prev) => !prev)}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            role="button"
            tabIndex={0}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDarkMode(false);
              }}
              className={`p-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                !darkMode
                  ? 'bg-white text-amber-500 shadow-xs'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
              aria-label="Switch to Light mode"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDarkMode(true);
              }}
              className={`p-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                darkMode
                  ? 'bg-neutral-700 text-blue-300 shadow-xs'
                  : 'text-neutral-400 hover:text-neutral-600'
              }`}
              aria-label="Switch to Dark mode"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Watch My Intro */}
          <button
            onClick={onOpenIntro}
            className="px-4 py-2 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-sm font-semibold hover:border-neutral-300 dark:hover:border-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all flex items-center gap-2 shadow-xs cursor-pointer"
          >
            {isIntroComingSoon ? (
              <>
                <Clock className="w-3.5 h-3.5 text-[#0050d1] dark:text-blue-400" />
                <span>Watch My Intro</span>
                <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 text-[#0050d1] dark:text-blue-400 border border-blue-200/70 dark:border-blue-800/60">
                  Soon
                </span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current text-neutral-700 dark:text-neutral-300" />
                <span>Watch My Intro</span>
              </>
            )}
          </button>

          {/* Hire Me */}
          <a
            href={UPWORK_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full text-white text-sm font-semibold transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer flex items-center gap-2"
            style={{ backgroundColor: '#0050d1' }}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <div
            className="flex items-center p-1 rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-100/80 dark:bg-neutral-800"
            onClick={() => setDarkMode((prev) => !prev)}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDarkMode(false);
              }}
              className={`p-1 rounded-full ${!darkMode ? 'bg-white text-amber-500 shadow-2xs' : 'text-neutral-400'}`}
              aria-label="Light mode"
            >
              <Sun className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDarkMode(true);
              }}
              className={`p-1 rounded-full ${darkMode ? 'bg-neutral-700 text-blue-300 shadow-2xs' : 'text-neutral-400'}`}
              aria-label="Dark mode"
            >
              <Moon className="w-3 h-3" />
            </button>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-700 dark:text-neutral-200"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-5 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-neutral-700 dark:text-neutral-200 py-1 hover:text-[#0050d1]"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-2 border-t border-neutral-100 dark:border-neutral-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenIntro();
              }}
              className="w-full py-2.5 rounded-full border border-neutral-200 dark:border-neutral-700 text-center text-sm font-semibold text-neutral-800 dark:text-neutral-200 flex items-center justify-center gap-2"
            >
              {isIntroComingSoon ? (
                <>
                  <Clock className="w-3.5 h-3.5 text-[#0050d1] dark:text-blue-400" />
                  <span>Watch My Intro</span>
                  <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 text-[#0050d1] dark:text-blue-400 border border-blue-200/70 dark:border-blue-800/60">
                    Soon
                  </span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch My Intro</span>
                </>
              )}
            </button>
            <a
              href={UPWORK_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-full text-white text-center text-sm font-semibold block"
              style={{ backgroundColor: '#0050d1' }}
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
