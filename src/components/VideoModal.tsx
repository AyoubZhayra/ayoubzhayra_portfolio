import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  RotateCcw,
  CheckCircle,
  ExternalLink,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { ProjectItem, IntroVideoData } from '../types';
import { DEFAULT_INTRO_VIDEO } from '../data/portfolioData';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  project?: ProjectItem | null;
  isIntro?: boolean;
  introData?: IntroVideoData;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  onClose,
  project,
  isIntro,
  introData = DEFAULT_INTRO_VIDEO,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(14);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDraggingScrub, setIsDraggingScrub] = useState(false);
  const [showCenterIcon, setShowCenterIcon] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoBoxRef = useRef<HTMLDivElement>(null);
  const scrubBarRef = useRef<HTMLDivElement>(null);
  const html5VideoRef = useRef<HTMLVideoElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Active video source (from intro data or project)
  const activeVideoUrl = isIntro ? introData.videoUrl : project?.videoUrl;

  // Detect video embed type
  const embedInfo = React.useMemo(() => {
    if (!activeVideoUrl) return null;
    // YouTube
    const ytMatch = activeVideoUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (ytMatch && ytMatch[1]) {
      return {
        type: 'youtube' as const,
        embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0&modestbranding=1`,
      };
    }
    // Instagram Reel
    const igMatch = activeVideoUrl.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
    if (igMatch && igMatch[1]) {
      return {
        type: 'instagram' as const,
        embedUrl: `https://www.instagram.com/reel/${igMatch[1]}/embed/`,
        directUrl: activeVideoUrl,
      };
    }
    // Vimeo
    const vimeoMatch = activeVideoUrl.match(/(?:vimeo\.com\/)(\d+)/);
    if (vimeoMatch && vimeoMatch[1]) {
      return {
        type: 'vimeo' as const,
        embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
      };
    }
    // Direct HTML5 video (blob, data URL, or video extension)
    return {
      type: 'html5' as const,
      src: activeVideoUrl,
    };
  }, [activeVideoUrl]);

  const isIntroComingSoon = Boolean(isIntro && !embedInfo);

  // Active display titles & descriptions
  const title = isIntro
    ? introData.title || DEFAULT_INTRO_VIDEO.title
    : project?.title || 'Selected Work Showcase';

  const category = isIntro
    ? introData.category || DEFAULT_INTRO_VIDEO.category
    : project?.category || 'MASTER EDIT';

  const description = isIntro
    ? introData.description || DEFAULT_INTRO_VIDEO.description
    : project?.highlightHook || 'Multi-cam pacing, dynamic sound design, and retention-engineered visual hooks.';

  const thumbnail = isIntro
    ? introData.thumbnailUrl || DEFAULT_INTRO_VIDEO.thumbnailUrl || 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=85'
    : project?.thumbnail || 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=85';

  // Duration in seconds
  const totalDuration = React.useMemo(() => {
    const rawDur = isIntro ? introData.duration : project?.duration;
    if (rawDur) {
      const parts = rawDur.split(':').map(Number);
      if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        return parts[0] * 60 + parts[1];
      }
    }
    return isIntro ? 194 : 754;
  }, [project, isIntro, introData.duration]);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const s = Math.max(0, Math.floor(secs));
    const m = Math.floor(s / 60);
    const remSecs = s % 60;
    return `${m.toString().padStart(2, '0')}:${remSecs.toString().padStart(2, '0')}`;
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    setIsPlaying(true);
    setCurrentTime(14);
    setShowControls(true);
    setPlaybackSpeed(1);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' || e.code === 'Space') {
        if ((!embedInfo || embedInfo.type === 'html5') && !isIntroComingSoon) {
          e.preventDefault();
          setIsPlaying((prev) => !prev);
          triggerCenterFeedback();
        }
      } else if (e.key === 'm' || e.key === 'M') {
        setIsMuted((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentTime((prev) => Math.min(totalDuration, prev + 5));
        if (html5VideoRef.current) html5VideoRef.current.currentTime += 5;
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentTime((prev) => Math.max(0, prev - 5));
        if (html5VideoRef.current) html5VideoRef.current.currentTime -= 5;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, totalDuration, onClose, embedInfo]);

  // HTML5 Video synchronization
  useEffect(() => {
    if (embedInfo?.type === 'html5' && html5VideoRef.current) {
      if (isPlaying) {
        html5VideoRef.current.play().catch(() => {});
      } else {
        html5VideoRef.current.pause();
      }
      html5VideoRef.current.muted = isMuted;
      html5VideoRef.current.playbackRate = playbackSpeed;
    }
  }, [isPlaying, isMuted, playbackSpeed, embedInfo]);

  // Simulation timeline ticker when no video embed
  useEffect(() => {
    if (!isOpen || !isPlaying || isDraggingScrub || embedInfo || isIntroComingSoon) return;

    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= totalDuration) {
          return 0; // loop
        }
        return prev + 0.25 * playbackSpeed;
      });
    }, 250);

    return () => clearInterval(interval);
  }, [isOpen, isPlaying, playbackSpeed, isDraggingScrub, totalDuration, embedInfo, isIntroComingSoon]);

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  };

  const triggerCenterFeedback = () => {
    setShowCenterIcon(true);
    setTimeout(() => setShowCenterIcon(false), 600);
  };

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsPlaying((prev) => !prev);
    triggerCenterFeedback();
  };

  const handleScrub = useCallback(
    (e: React.MouseEvent<HTMLDivElement> | MouseEvent) => {
      if (!scrubBarRef.current) return;
      const rect = scrubBarRef.current.getBoundingClientRect();
      const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const targetTime = pos * totalDuration;
      setCurrentTime(targetTime);
      if (html5VideoRef.current) {
        html5VideoRef.current.currentTime = targetTime;
      }
    },
    [totalDuration]
  );

  const handleScrubMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsDraggingScrub(true);
    handleScrub(e);

    const onMouseMove = (moveEvent: MouseEvent) => {
      handleScrub(moveEvent);
    };

    const onMouseUp = () => {
      setIsDraggingScrub(false);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const toggleFullscreen = () => {
    if (!videoBoxRef.current) return;
    if (!document.fullscreenElement) {
      videoBoxRef.current.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const cycleSpeed = () => {
    const speeds = [1, 1.25, 1.5, 2];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    setPlaybackSpeed(speeds[nextIdx]);
  };

  if (!isOpen) return null;

  const progressPercent = Math.min(100, Math.max(0, (currentTime / totalDuration) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      {/* Ambient background glow matching brand colors */}
      <div
        className="fixed inset-0 pointer-events-none opacity-20 filter blur-3xl transition-opacity duration-700"
        style={{
          background: 'radial-gradient(circle at 50% 50%, #0050d1 0%, transparent 65%)',
        }}
      />

      <div
        ref={containerRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-neutral-950 border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.9)] text-white transition-all duration-300 flex flex-col group/modal my-auto"
      >
        {/* Main Video Viewport */}
        <div
          ref={videoBoxRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => isPlaying && !isIntroComingSoon && setShowControls(false)}
          onClick={(!embedInfo || embedInfo.type === 'html5') && !isIntroComingSoon ? togglePlay : undefined}
          className={`relative aspect-16/9 w-full bg-black flex items-center justify-center overflow-hidden select-none ${
            isIntroComingSoon ? 'cursor-default' : 'cursor-pointer'
          }`}
        >
          {/* 1. If YouTube or Vimeo embed */}
          {embedInfo && (embedInfo.type === 'youtube' || embedInfo.type === 'vimeo') ? (
            <iframe
              src={embedInfo.embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0 absolute inset-0 z-10"
            />
          ) : embedInfo && embedInfo.type === 'instagram' ? (
            /* Instagram Reel Viewport */
            <div className="w-full h-full flex flex-col items-center justify-center bg-black relative z-10">
              <iframe
                src={embedInfo.embedUrl}
                title={title}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                className="w-full max-w-[440px] h-full border-0 z-10"
              />
              <div className="absolute bottom-4 right-4 z-20">
                <a
                  href={embedInfo.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 text-white text-xs font-bold shadow-lg hover:brightness-110 flex items-center gap-1.5 transition-all"
                >
                  <span>Watch on Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : embedInfo && embedInfo.type === 'html5' ? (
            /* 2. Direct HTML5 Video File (Uploaded video or direct MP4) */
            <video
              ref={html5VideoRef}
              src={embedInfo.src}
              poster={thumbnail}
              playsInline
              loop
              onTimeUpdate={() => {
                if (html5VideoRef.current) {
                  setCurrentTime(html5VideoRef.current.currentTime);
                }
              }}
              className="w-full h-full object-contain bg-black absolute inset-0 z-10"
            />
          ) : isIntroComingSoon ? (
            /* 3A. Video Introduction Coming Soon State */
            <>
              <img
                src={thumbnail}
                alt={title}
                className="w-full h-full object-cover opacity-40 scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/75 to-neutral-950/60 pointer-events-none" />

              <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 max-w-lg mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-xl">
                  <Clock className="w-4 h-4 text-blue-400 animate-pulse" />
                  <span className="text-xs font-black uppercase tracking-widest">
                    Coming Soon
                  </span>
                </div>

                <h4 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Video Introduction Coming Soon
                </h4>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  Currently in the editing suite — crafting a full workflow showreel and editing breakdown. Explore Selected Work in the meantime.
                </p>

                <a
                  href="#work"
                  onClick={onClose}
                  className="mt-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0050d1] hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold shadow-lg transition-all active:scale-95"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </>
          ) : (
            /* 3B. Cinematic Canvas Simulation Mode */
            <>
              <img
                src={thumbnail}
                alt={title}
                className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                  isPlaying ? 'scale-[1.02] opacity-95' : 'scale-100 opacity-90'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/95 via-transparent to-neutral-950/60 pointer-events-none" />

              {/* Center Play/Pause Pulsing feedback */}
              <div
                className={`absolute inset-0 flex items-center justify-center pointer-events-none z-20 transition-all duration-300 ${
                  !isPlaying || showCenterIcon
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-90'
                }`}
              >
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-xl border border-white/20 text-white flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.8)] transition-all">
                  {isPlaying ? (
                    <Pause className="w-8 h-8 fill-current text-white/90" />
                  ) : (
                    <Play className="w-8 h-8 fill-current text-white translate-x-0.5" />
                  )}
                </div>
              </div>
            </>
          )}

          {/* Top Floating Glass Bar (Category + Title + Edit Button + Close Button) */}
          <div
            className={`absolute top-0 inset-x-0 p-4 sm:p-5 flex items-center justify-between gap-3 pointer-events-auto transition-opacity duration-300 z-30 ${
              showControls || isIntroComingSoon ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 min-w-0 pr-4">
              <span
                className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border shrink-0 backdrop-blur-md shadow-xs"
                style={{
                  backgroundColor: 'rgba(0, 80, 209, 0.25)',
                  borderColor: 'rgba(96, 165, 250, 0.4)',
                  color: '#93c5fd',
                }}
              >
                {category}
              </span>
              <h3 className="text-xs sm:text-sm font-bold text-white/95 truncate drop-shadow-md">
                {title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Frosted Circular Close Button */}
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 backdrop-blur-md text-white/80 hover:text-white flex items-center justify-center transition-all cursor-pointer border border-white/10 shadow-lg"
                title="Close (Esc)"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Floating Scrubber & Player Controls (For simulation & HTML5 video) */}
          {(!embedInfo || embedInfo.type === 'html5') && !isIntroComingSoon && (
            <div
              className={`absolute bottom-0 inset-x-0 pt-16 pb-4 px-4 sm:px-6 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent pointer-events-auto transition-opacity duration-300 z-30 space-y-3 ${
                showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Interactive Timeline Scrub Bar */}
              <div
                ref={scrubBarRef}
                onMouseDown={handleScrubMouseDown}
                className="relative h-2 py-2 flex items-center cursor-pointer group/scrub"
              >
                <div className="relative h-1.5 group-hover/scrub:h-2 w-full bg-white/15 rounded-full overflow-hidden transition-all duration-150">
                  {/* Buffered trace */}
                  <div
                    className="absolute top-0 bottom-0 left-0 bg-white/10 rounded-full"
                    style={{ width: `${Math.min(100, progressPercent + 22)}%` }}
                  />
                  {/* Active progress */}
                  <div
                    className="absolute top-0 bottom-0 left-0 rounded-full transition-all duration-75"
                    style={{
                      width: `${progressPercent}%`,
                      background: 'linear-gradient(90deg, #0050d1 0%, #3b82f6 100%)',
                      boxShadow: '0 0 12px rgba(59, 130, 246, 0.6)',
                    }}
                  />
                </div>

                {/* Scrubber Knob */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-md border border-neutral-900 opacity-0 group-hover/scrub:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    left: `calc(${progressPercent}% - 7px)`,
                  }}
                />
              </div>

              {/* Controls Row */}
              <div className="flex items-center justify-between text-xs text-white/80 select-none">
                {/* Left: Play/Pause, Rewind, Volume, Time */}
                <div className="flex items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                    title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentTime(0);
                      if (html5VideoRef.current) html5VideoRef.current.currentTime = 0;
                    }}
                    className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                    title="Replay from start"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  {/* Volume with hover slider */}
                  <div className="flex items-center gap-1.5 group/volume">
                    <button
                      type="button"
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                      title={isMuted ? 'Unmute (M)' : 'Mute (M)'}
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="w-4 h-4 text-red-400" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setVolume(val);
                        setIsMuted(false);
                        if (html5VideoRef.current) html5VideoRef.current.volume = val;
                      }}
                      className="w-16 h-1 accent-[#0050d1] bg-white/20 rounded-full appearance-none cursor-pointer hidden sm:block opacity-75 group-hover/volume:opacity-100 transition-opacity"
                      aria-label="Volume slider"
                    />
                  </div>

                  {/* Time Display */}
                  <span className="font-mono text-[11px] sm:text-xs text-neutral-300 tracking-wider">
                    {formatTime(currentTime)} / {formatTime(totalDuration)}
                  </span>
                </div>

                {/* Right: Quality Badge, Speed, Fullscreen */}
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-neutral-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>4K 60FPS</span>
                  </div>

                  {/* Speed toggle */}
                  <button
                    type="button"
                    onClick={cycleSpeed}
                    className="px-2 py-1 rounded-md text-[11px] font-mono font-semibold hover:bg-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                    title="Playback speed"
                  >
                    {playbackSpeed}x
                  </button>

                  {/* Fullscreen */}
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                    title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                  >
                    {isFullscreen ? (
                      <Minimize className="w-4 h-4" />
                    ) : (
                      <Maximize className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Refined Minimalist Bottom Tray */}
        <div className="p-4 sm:p-6 bg-neutral-900/90 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-white text-sm sm:text-base tracking-tight">
                {project ? project.creatorName : title}
              </span>

              {/* Updated badge: Top Rated on Upwork. */}
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Top Rated on Upwork.</span>
              </span>
            </div>

            <p className="text-neutral-400 text-xs sm:text-[13px] leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
