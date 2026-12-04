import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { Feedbacks } from './components/Feedbacks';
import { About } from './components/About';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { ProjectBreakdownModal } from './components/ProjectBreakdownModal';
import { ContactModal } from './components/ContactModal';
import { OwnerStudioModal, OwnerStudioTab } from './components/OwnerStudioModal';
import {
  DEFAULT_AVATAR,
  DEFAULT_INTRO_VIDEO,
  PROJECTS as DEFAULT_PROJECTS,
  CLIENT_REVIEWS as DEFAULT_REVIEWS,
} from './data/portfolioData';
import { ProjectItem, IntroVideoData, ClientReview } from './types';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ayoub_portfolio_theme') || localStorage.getItem('souhail_portfolio_theme');
      if (saved) return saved === 'dark';
    }
    return false; // Default to crisp light mode matching user screenshot
  });

  const [avatarUrl, setAvatarUrl] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ayoub_avatar_url');
      if (saved) return saved;
    }
    return DEFAULT_AVATAR;
  });

  // Visitor Lock: Default to true so visitors see no edit buttons or camera icons.
  // Owner can unlock by pressing Ctrl+Alt+Shift+C or using ?admin=true in URL.
  const [isLocked, setIsLocked] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has('admin') || urlParams.has('edit') || urlParams.has('owner')) {
        return false;
      }
      const savedLock = localStorage.getItem('ayoub_avatar_locked');
      if (savedLock !== null) {
        return savedLock === 'true';
      }
    }
    return true; // Default locked for public visitors
  });

  // Owner Studio Modal (Triggered by Ctrl + Alt + Shift + C)
  const [ownerStudioOpen, setOwnerStudioOpen] = useState(false);
  const [ownerStudioTab, setOwnerStudioTab] = useState<OwnerStudioTab>('projects');

  // Selected Work Projects with localStorage persistence and versioning
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    if (typeof window !== 'undefined') {
      const CURRENT_VERSION = 'v2_organized_youtube_reels';
      const storedVersion = localStorage.getItem('ayoub_projects_version');
      if (storedVersion !== CURRENT_VERSION) {
        localStorage.setItem('ayoub_projects_version', CURRENT_VERSION);
        localStorage.setItem('ayoub_projects_data', JSON.stringify(DEFAULT_PROJECTS));
        return DEFAULT_PROJECTS;
      }
      const saved = localStorage.getItem('ayoub_projects_data');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {}
      }
    }
    return DEFAULT_PROJECTS;
  });

  const handleSaveProjects = (newProjects: ProjectItem[]) => {
    setProjects(newProjects);
    try {
      localStorage.setItem('ayoub_projects_data', JSON.stringify(newProjects));
    } catch (e) {
      console.error('Failed to save projects to localStorage:', e);
    }
  };

  // Client Reviews with localStorage persistence and versioning
  const [reviews, setReviews] = useState<ClientReview[]>(() => {
    if (typeof window !== 'undefined') {
      const REVIEWS_VERSION = 'v3_upwork_reviews_only';
      const storedVersion = localStorage.getItem('ayoub_reviews_version');
      if (storedVersion !== REVIEWS_VERSION) {
        localStorage.setItem('ayoub_reviews_version', REVIEWS_VERSION);
        localStorage.setItem('ayoub_reviews_data', JSON.stringify(DEFAULT_REVIEWS));
        return DEFAULT_REVIEWS;
      }
      const saved = localStorage.getItem('ayoub_reviews_data');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {}
      }
    }
    return DEFAULT_REVIEWS;
  });

  const handleSaveReviews = (newReviews: ClientReview[]) => {
    setReviews(newReviews);
    try {
      localStorage.setItem('ayoub_reviews_data', JSON.stringify(newReviews));
    } catch (e) {
      console.error('Failed to save reviews to localStorage:', e);
    }
  };

  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [videoModalProject, setVideoModalProject] = useState<ProjectItem | null>(null);
  const [isIntroVideo, setIsIntroVideo] = useState(false);
  const [breakdownProject, setBreakdownProject] = useState<ProjectItem | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  // Intro video custom configuration with localStorage persistence
  const [introVideoData, setIntroVideoData] = useState<IntroVideoData>(() => {
    if (typeof window !== 'undefined') {
      const INTRO_VERSION = 'v2_coming_soon';
      const storedVersion = localStorage.getItem('ayoub_intro_version');
      const saved = localStorage.getItem('ayoub_intro_video_data');
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as IntroVideoData;
          if (storedVersion === INTRO_VERSION || parsed?.videoUrl?.trim()) {
            if (storedVersion !== INTRO_VERSION) {
              localStorage.setItem('ayoub_intro_version', INTRO_VERSION);
            }
            return parsed;
          }
        } catch {}
      }
      localStorage.setItem('ayoub_intro_version', INTRO_VERSION);
      localStorage.setItem('ayoub_intro_video_data', JSON.stringify(DEFAULT_INTRO_VIDEO));
    }
    return DEFAULT_INTRO_VIDEO;
  });

  const handleSaveIntroVideo = (newData: IntroVideoData) => {
    setIntroVideoData(newData);
    try {
      localStorage.setItem('ayoub_intro_video_data', JSON.stringify(newData));
    } catch (e) {
      console.error('Failed to save intro video:', e);
    }
  };

  // Sync dark mode class with root html element and localStorage
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('ayoub_portfolio_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('ayoub_portfolio_theme', 'light');
    }
  }, [darkMode]);

  // Press Ctrl + Alt + Shift + C to open Owner Studio (Profile Picture, Video Intro & Selected Work)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isC = e.key === 'c' || e.key === 'C' || e.code === 'KeyC';
      const hasCtrl = e.ctrlKey || e.metaKey;
      if (hasCtrl && e.altKey && e.shiftKey && isC) {
        e.preventDefault();
        setOwnerStudioOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSaveAvatar = (newUrl: string, shouldLock: boolean) => {
    setAvatarUrl(newUrl);
    setIsLocked(shouldLock);
    try {
      localStorage.setItem('ayoub_avatar_url', newUrl);
      localStorage.setItem('ayoub_avatar_locked', shouldLock ? 'true' : 'false');
    } catch (e) {
      console.error('Failed to save avatar to localStorage:', e);
    }
  };

  const handleOpenIntro = () => {
    setIsIntroVideo(true);
    setVideoModalProject(null);
    setVideoModalOpen(true);
  };

  const handlePlayProjectVideo = (project: ProjectItem) => {
    setIsIntroVideo(false);
    setVideoModalProject(project);
    setVideoModalOpen(true);
  };

  const handleSelectProjectBreakdown = (project: ProjectItem) => {
    setBreakdownProject(project);
  };

  const handleOpenContact = () => {
    setContactModalOpen(true);
  };

  const handleOpenChangeAvatar = () => {
    setOwnerStudioTab('avatar');
    setOwnerStudioOpen(true);
  };

  // When locked, visitors cannot see or click any change photo buttons
  const canEdit = !isLocked;
  const isIntroComingSoon = !introVideoData.videoUrl?.trim();

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 antialiased selection:bg-[#0050d1] selection:text-white transition-colors duration-300">
      {/* Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenIntro={handleOpenIntro}
        onOpenContact={handleOpenContact}
        avatarUrl={avatarUrl}
        onOpenChangeAvatar={canEdit ? handleOpenChangeAvatar : undefined}
        isIntroComingSoon={isIntroComingSoon}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenIntro={handleOpenIntro}
          onOpenContact={handleOpenContact}
          introData={introVideoData}
        />

        {/* 2. Selected Work ("PORTFOLIO & SHOWCASE") */}
        <SelectedWork
          projects={projects}
          onSelectProject={handleSelectProjectBreakdown}
          onPlayVideo={handlePlayProjectVideo}
        />

        {/* 3. Reviews & Feedbacks ("Recent Client Reviews") */}
        <Feedbacks reviews={reviews} />

        {/* 4. About Section ("WHO I AM") */}
        <About
          avatarUrl={avatarUrl}
          onOpenChangeAvatar={canEdit ? handleOpenChangeAvatar : undefined}
        />

        {/* 5. Bottom CTA Banner ("Have Footage? Let's Turn It Into Something Great.") */}
        <CtaSection
          onOpenIntro={handleOpenIntro}
          onOpenContact={handleOpenContact}
          avatarUrl={avatarUrl}
          onOpenChangeAvatar={canEdit ? handleOpenChangeAvatar : undefined}
          isIntroComingSoon={isIntroComingSoon}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenContact={handleOpenContact}
        avatarUrl={avatarUrl}
        onOpenChangeAvatar={canEdit ? handleOpenChangeAvatar : undefined}
        isOwnerMode={!isLocked}
        onToggleOwnerMode={() => {
          if (isLocked) {
            setOwnerStudioTab('projects');
            setOwnerStudioOpen(true);
          } else {
            setIsLocked(true);
            try {
              localStorage.setItem('ayoub_avatar_locked', 'true');
            } catch {}
          }
        }}
      />

      {/* Owner Studio Modal (All-in-One: Profile Picture, Intro Showreel & Selected Work Videos) */}
      <OwnerStudioModal
        isOpen={ownerStudioOpen}
        onClose={() => setOwnerStudioOpen(false)}
        initialTab={ownerStudioTab}
        currentAvatar={avatarUrl}
        onSaveAvatar={handleSaveAvatar}
        isLocked={isLocked}
        onToggleLock={(locked) => {
          setIsLocked(locked);
          try {
            localStorage.setItem('ayoub_avatar_locked', locked ? 'true' : 'false');
          } catch {}
        }}
        currentIntroData={introVideoData}
        onSaveIntroData={handleSaveIntroVideo}
        projects={projects}
        onSaveProjects={handleSaveProjects}
        reviews={reviews}
        onSaveReviews={handleSaveReviews}
      />

      {/* Video Showcase Modal */}
      <VideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        project={videoModalProject}
        isIntro={isIntroVideo}
        introData={introVideoData}
      />

      {/* Project Case Study Breakdown Modal */}
      <ProjectBreakdownModal
        project={breakdownProject}
        onClose={() => setBreakdownProject(null)}
        onPlayVideo={handlePlayProjectVideo}
        onStartProject={handleOpenContact}
      />

      {/* Contact & Step 01 Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </div>
  );
}
