import React, { useState } from 'react';
import { X, Play, TrendingUp, Scissors, Volume2, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import { ProjectItem } from '../types';
import { UPWORK_PROFILE_URL } from '../data/portfolioData';

interface ProjectBreakdownModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPlayVideo: (project: ProjectItem) => void;
  onStartProject: () => void;
}

export const ProjectBreakdownModal: React.FC<ProjectBreakdownModalProps> = ({
  project,
  onClose,
  onPlayVideo,
  onStartProject,
}) => {
  const [activeTab, setActiveTab] = useState<'retention' | 'timeline' | 'color'>('retention');

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl text-neutral-900 dark:text-white">
        {/* Header */}
        <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span
                className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border"
                style={{
                  backgroundColor: 'rgba(0, 80, 209, 0.08)',
                  borderColor: 'rgba(0, 80, 209, 0.22)',
                  color: '#0050d1',
                }}
              >
                {project.category}
              </span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                Duration: {project.duration}
              </span>
              <span className="text-xs font-semibold" style={{ color: '#0050d1' }}>
                • {project.views}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              {project.title}
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
              Client: <strong className="text-neutral-800 dark:text-neutral-200">{project.creatorName}</strong> ({project.creatorSubs})
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Hero Preview Bar */}
          <div className="relative aspect-16/9 rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={() => {
                  onClose();
                  onPlayVideo(project);
                }}
                className="px-5 py-2.5 rounded-full bg-white text-neutral-900 font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-xl hover:scale-105 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current ml-0.5" />
                <span>Play Showcase Clip</span>
              </button>
            </div>

            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span className="bg-black/60 px-2.5 py-1 rounded backdrop-blur-xs font-mono">
                Average View Duration Retention: <strong style={{ color: '#60a5fa' }}>{project.retentionRate || '74.2%'}</strong>
              </span>
              <span className="bg-black/60 px-2.5 py-1 rounded backdrop-blur-xs">
                Hook Window: {project.hooksDuration || '0:30s'}
              </span>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-neutral-100 dark:border-neutral-800">
            <button
              onClick={() => setActiveTab('retention')}
              className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                activeTab === 'retention'
                  ? 'border-[#0050d1] text-[#0050d1]'
                  : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              Retention Curve
            </button>
            <button
              onClick={() => setActiveTab('timeline')}
              className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                activeTab === 'timeline'
                  ? 'border-[#0050d1] text-[#0050d1]'
                  : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              Timeline & Sound Architecture
            </button>
            <button
              onClick={() => setActiveTab('color')}
              className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                activeTab === 'color'
                  ? 'border-[#0050d1] text-[#0050d1]'
                  : 'border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              Color & Pacing Strategy
            </button>
          </div>

          {/* Tab 1: Retention Analysis */}
          {activeTab === 'retention' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/50 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-bold text-neutral-900 dark:text-white">
                    <TrendingUp className="w-4 h-4" style={{ color: '#0050d1' }} />
                    Audience Retention Graph (YouTube Analytics)
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    +24% vs Platform Avg
                  </span>
                </div>

                {/* SVG Visual Graph */}
                <div className="h-28 w-full bg-white dark:bg-neutral-900 rounded-xl p-3 border border-neutral-200 dark:border-neutral-700/80 relative flex items-end">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 p-3 flex flex-col justify-between opacity-15 pointer-events-none">
                    <div className="border-b border-neutral-500 w-full" />
                    <div className="border-b border-neutral-500 w-full" />
                    <div className="border-b border-neutral-500 w-full" />
                  </div>

                  {/* SVG Curves */}
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 400 80">
                    {/* Industry Average line */}
                    <path
                      d="M 0 10 Q 50 45, 120 55 T 250 65 T 400 72"
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    {/* Souhail's Optimized Retention Curve */}
                    <path
                      d="M 0 10 Q 40 18, 100 22 T 220 28 T 320 32 T 400 38"
                      fill="none"
                      stroke="#0050d1"
                      strokeWidth="3.5"
                    />
                  </svg>

                  <div className="absolute bottom-2 left-4 text-[10px] font-medium text-neutral-400">
                    0:00 (Hook)
                  </div>
                  <div className="absolute bottom-2 right-4 text-[10px] font-medium text-neutral-400">
                    End (Outro)
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-neutral-500">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-1 inline-block rounded" style={{ backgroundColor: '#0050d1' }} />
                    <span className="font-semibold text-neutral-800 dark:text-neutral-200">Ayoub's Edit (AVD {project.retentionRate || '74.2%'})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-1 inline-block rounded bg-neutral-400" />
                    <span>Niche Average (48.0%)</span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed space-y-2">
                <p className="font-semibold text-neutral-900 dark:text-white">
                  Hook Execution Strategy:
                </p>
                <p>
                  {project.highlightHook}
                </p>
              </div>
            </div>
          )}

          {/* Tab 2: Timeline Architecture */}
          {activeTab === 'timeline' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/40 space-y-1">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-2" style={{ color: '#0050d1', backgroundColor: 'rgba(0,80,209,0.08)' }}>
                  <Scissors className="w-4 h-4" />
                </div>
                <div className="text-2xl font-black text-neutral-900 dark:text-white">
                  {project.timelineCuts || 320}
                </div>
                <div className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                  Precision Cuts
                </div>
                <p className="text-[11px] text-neutral-500">
                  Average cut interval: 2.8s for maximum flow.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/40 space-y-1">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-2" style={{ color: '#0050d1', backgroundColor: 'rgba(0,80,209,0.08)' }}>
                  <Volume2 className="w-4 h-4" />
                </div>
                <div className="text-2xl font-black text-neutral-900 dark:text-white">
                  {project.sfxTracks || 64}
                </div>
                <div className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                  Audio & Foley Layers
                </div>
                <p className="text-[11px] text-neutral-500">
                  Spatial sweeps, risers, sub-drops, and ducking.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/40 space-y-1">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-2" style={{ color: '#0050d1', backgroundColor: 'rgba(0,80,209,0.08)' }}>
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-2xl font-black text-neutral-900 dark:text-white">
                  4K 60FPS
                </div>
                <div className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                  Master Render
                </div>
                <p className="text-[11px] text-neutral-500">
                  Color graded in DaVinci Resolve Studio.
                </p>
              </div>
            </div>
          )}

          {/* Tab 3: Color & Strategy */}
          {activeTab === 'color' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/40 space-y-2 text-xs leading-relaxed">
                <h4 className="font-bold text-neutral-900 dark:text-white">
                  Color Profile & Film Emulation
                </h4>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Custom conversion from Log camera footage into Rec.709 color space with subtle Kodak 2383 print emulation, skin tone isolation, and shadow roll-off correction.
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-[11px] font-mono">
                    DaVinci Wide Gamut
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-[11px] font-mono">
                    Skin Smoothing VFX
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-[11px] font-mono">
                    LUFS -14 Broadcast Audio
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer CTAs */}
        <div className="p-6 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-600 dark:text-neutral-400">
            <CheckCircle className="w-4 h-4" style={{ color: '#0050d1' }} />
            <span>Turnaround Time: 24–48 Hours</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onPlayVideo(project);
              }}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-bold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700 cursor-pointer"
            >
              Watch Video
            </button>
            <a
              href={UPWORK_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-full text-white text-xs font-bold transition-all shadow-sm hover:shadow flex items-center justify-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: '#0050d1' }}
            >
              <span>Start Similar Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
