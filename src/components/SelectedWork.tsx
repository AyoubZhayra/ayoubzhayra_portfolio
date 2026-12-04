import React, { useState, useMemo } from 'react';
import { Play, ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem) => void;
  onPlayVideo: (project: ProjectItem) => void;
  projects?: ProjectItem[];
}

const CATEGORIES = [
  'All',
  'Talking-Head',
  'VSLs',
  'Documentaries',
  'Entertainment',
  'Podcasts',
  'Vlogs',
  'Gaming',
  'Faceless Channels',
  'Short-Form',
] as const;

export const SelectedWork: React.FC<SelectedWorkProps> = ({
  onSelectProject,
  onPlayVideo,
  projects = PROJECTS,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState<number>(9);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, projects]);

  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredProjects.length - visibleCount);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: projects.length };
    projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [projects]);

  return (
    <section id="work" className="py-20 bg-neutral-50/60 dark:bg-neutral-950/60 border-t border-neutral-100 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-2xs"
                 style={{ 
                   borderColor: 'rgba(0, 80, 209, 0.22)', 
                   backgroundColor: 'rgba(0, 80, 209, 0.06)',
                   color: '#0050d1'
                 }}>
              PORTFOLIO & SHOWCASE
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
              Selected Work
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed">
              A curated showcase of 30+ client projects I've edited across YouTube, VSLs, Documentaries, Podcasts, and Social — engineered for high retention and narrative momentum.
            </p>
          </div>

          {/* Master Edits Count Badge */}
          <div className="shrink-0">
            <div className="px-4 py-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-medium text-neutral-600 dark:text-neutral-400 shadow-2xs">
              Showing <strong className="text-neutral-900 dark:text-white font-bold">{Math.min(visibleCount, filteredProjects.length)} of {filteredProjects.length}</strong> {selectedCategory === 'All' ? 'Master Edits' : selectedCategory}
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            const count = categoryCounts[cat] || 0;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(9);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'text-white shadow-sm'
                    : 'bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-neutral-300 dark:hover:border-neutral-700'
                }`}
                style={isActive ? { backgroundColor: '#0050d1' } : {}}
              >
                <span>{cat}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-3xl overflow-hidden border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              {/* Thumbnail Area with Badges & Play Button */}
              <div
                onClick={() => onPlayVideo(project)}
                className="relative aspect-16/10 w-full overflow-hidden bg-neutral-900 cursor-pointer"
              >
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 group-hover:from-black/70 transition-colors" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-bold">
                  <span className="px-2.5 py-1 rounded-md bg-black/60 text-white backdrop-blur-xs uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-black/70 text-white backdrop-blur-xs font-mono">
                    {project.duration}
                  </span>
                </div>

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 text-neutral-900 flex items-center justify-center shadow-lg group-hover:scale-115 group-hover:bg-white transition-all">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                </div>

                {/* Bottom Left Metric Badge */}
                <div className="absolute bottom-3 left-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/70 text-white text-[11px] font-medium backdrop-blur-xs">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#0050d1' }} />
                    {project.views}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  {/* Creator Info */}
                  <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                    <div className="flex items-center gap-1.5 font-semibold text-neutral-800 dark:text-neutral-200">
                      <span>{project.creatorName}</span>
                      {project.verified && (
                        <CheckCircle2 className="w-3.5 h-3.5 fill-current shrink-0" style={{ color: '#0050d1' }} />
                      )}
                    </div>
                    <span className="text-[11px]">{project.creatorSubs}</span>
                  </div>

                  {/* Title */}
                  <h3
                    onClick={() => onSelectProject(project)}
                    className="text-base font-bold text-neutral-900 dark:text-white leading-snug line-clamp-2 hover:text-[#0050d1] cursor-pointer transition-colors"
                  >
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Bottom Link Action */}
                <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-bold flex items-center gap-1 hover:underline cursor-pointer transition-colors"
                    style={{ color: '#0050d1' }}
                  >
                    <span>View Project Breakdown</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More / Expand Toggle */}
        {remainingCount > 0 ? (
          <div className="mt-12 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 9)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm font-bold text-neutral-800 dark:text-neutral-200 hover:border-neutral-300 dark:hover:border-neutral-700 shadow-xs hover:shadow-sm transition-all cursor-pointer"
            >
              <span>View More Projects ({remainingCount} remaining)</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        ) : filteredProjects.length > 9 ? (
          <div className="mt-12 text-center">
            <button
              onClick={() => setVisibleCount(9)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm font-bold text-neutral-800 dark:text-neutral-200 hover:border-neutral-300 dark:hover:border-neutral-700 shadow-xs hover:shadow-sm transition-all cursor-pointer"
            >
              <span>Show Less</span>
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
};
