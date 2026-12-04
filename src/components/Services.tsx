import React from 'react';
import { Youtube, Tv, Smartphone, Check } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      icon: <Youtube className="w-5 h-5" />,
      title: 'YouTube Video Editing',
      description: 'Complete YouTube editing focused on retention, pacing, storytelling, and production value.',
      whatIEdit: ['Vlogs', 'Talking Head', 'Entertainment', 'Gaming'],
      features: [
        'Retention-engineered hooks & pacing',
        'Dynamic multi-cam framing & cuts',
        'Contextual B-roll curation & sound FX',
      ],
      bestFor: 'YouTube Creators, Talking Heads & Entertainment',
    },
    {
      icon: <Tv className="w-5 h-5" />,
      title: 'Long-Form & Documentary Editing',
      description: 'Story-driven editing for long-form content where pacing, narrative structure, and viewer retention matter.',
      whatIEdit: ['Documentary', 'Podcast', 'Deep-Dive Content'],
      features: [
        'Multi-act narrative structure & curiosity loops',
        'Complex multi-hour timeline mastering',
        'Archival research & seamless B-roll',
      ],
      bestFor: 'Documentary Channels, Deep Dives & In-Depth Podcasts',
    },
    {
      icon: <Smartphone className="w-5 h-5" />,
      title: 'Short-Form Content',
      description: 'Fast-paced short-form editing built around strong hooks, retention, captions, motion, and visual storytelling.',
      whatIEdit: ['Shorts', 'Reels', 'Social Content'],
      features: [
        '1.5-second thumb-stopping visual hooks',
        'Kinetic typography & animated captions',
        'Fast-paced visual transitions & punchy SFX',
      ],
      bestFor: 'TikTok, YouTube Shorts, Instagram Reels & Repurposing',
    },
  ];

  return (
    <section id="services" className="py-20 bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-2xs"
               style={{ 
                 borderColor: 'rgba(0, 80, 209, 0.22)', 
                 backgroundColor: 'rgba(0, 80, 209, 0.06)',
                 color: '#0050d1'
               }}>
            MY SERVICES
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            What I Can Do For You
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-base leading-relaxed">
            Story-driven video editing, retention engineering, and motion design across a wide range of content formats and niches.
          </p>
        </div>

        {/* 3 Column Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-800/40 hover:bg-white dark:hover:bg-neutral-800/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Icon box */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-xs"
                  style={{
                    backgroundColor: 'rgba(0, 80, 209, 0.06)',
                    borderColor: 'rgba(0, 80, 209, 0.18)',
                    color: '#0050d1',
                  }}
                >
                  {service.icon}
                </div>

                {/* Title & Desc */}
                <div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* What I Edit */}
                <div>
                  <div className="text-[11px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider mb-2.5">
                    WHAT I EDIT
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {service.whatIEdit.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-neutral-700/80 border border-neutral-200 dark:border-neutral-600 text-neutral-700 dark:text-neutral-200 shadow-2xs"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features with Blue Checkmarks */}
                <div className="space-y-3 pt-2">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                      <div
                        className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: 'rgba(0, 80, 209, 0.12)', color: '#0050d1' }}
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Best for Footer */}
              <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-700/80 text-xs text-neutral-500 dark:text-neutral-400">
                Best for: <strong className="font-semibold text-neutral-800 dark:text-neutral-200">{service.bestFor}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
