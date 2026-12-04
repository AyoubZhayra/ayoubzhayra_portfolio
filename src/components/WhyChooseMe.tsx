import React from 'react';
import {
  BookOpen,
  TrendingUp,
  Eye,
  Zap,
  Clock,
  CheckCheck,
  Volume2,
  Sparkles,
  Check,
} from 'lucide-react';

export const WhyChooseMe: React.FC = () => {
  const reasons = [
    {
      icon: <BookOpen className="w-5 h-5" />,
      badge: 'NARRATIVE ARC',
      title: 'Strong Storytelling',
      description:
        'I structure raw footage with narrative momentum, curiosity loops, and emotional peaks that keep audiences glued.',
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      badge: 'ALGORITHM OPTIMIZED',
      title: 'Retention-Focused Pacing',
      description:
        'Every cut, zoom, punch-in, and B-roll insert is placed with psychological intention to eliminate drop-off points.',
    },
    {
      icon: <Eye className="w-5 h-5" />,
      badge: 'HIGH PRODUCTION VALUE',
      title: 'Clean & Professional Visuals',
      description:
        'Sleek color harmony, flawless 4K mastering, zero amateur artifacts, and visual polish that reflects high authority.',
    },
    {
      icon: <Zap className="w-5 h-5" />,
      badge: '< 2H RESPONSE TIME',
      title: 'Fast & Clear Communication',
      description:
        'Daily asynchronous progress updates via Slack, WhatsApp, or email. You will never be left wondering where your project stands.',
    },
    {
      icon: <Clock className="w-5 h-5" />,
      badge: '100% ON-TIME RECORD',
      title: 'Reliable Deadlines',
      description:
        'I respect your upload schedules and content calendars. If a delivery date is set, you receive your video on time, every time.',
    },
    {
      icon: <CheckCheck className="w-5 h-5" />,
      badge: 'PIXEL PERFECT',
      title: 'Meticulous Attention to Detail',
      description:
        'From micro-framing audio clicks to frame-perfect transitions, every single millisecond is scrutinized before export.',
    },
    {
      icon: <Volume2 className="w-5 h-5" />,
      badge: 'HOLLYWOOD AUDIO',
      title: 'Professional Sound Design',
      description:
        '50% of video quality is audio. Multi-track Foley, risers, impacts, clean dialogue, and immersive spatial balance.',
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      badge: 'AFTER EFFECTS PRO',
      title: 'Motion Graphics When Needed',
      description:
        'Custom 2D/3D kinetic text, infographics, battle maps, and UI elements designed to explain complex ideas effortlessly.',
    },
  ];

  return (
    <section className="py-20 bg-neutral-50/60 dark:bg-neutral-950/60 border-t border-neutral-100 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            Why Creators Choose Me
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-base leading-relaxed">
            Built for YouTubers, creators, and brands who want high production standards without the headache of micromanaging editors.
          </p>
        </div>

        {/* 8 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                {/* Icon & top badge */}
                <div className="flex items-center justify-between">
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center border shadow-xs"
                    style={{
                      backgroundColor: 'rgba(0, 80, 209, 0.06)',
                      borderColor: 'rgba(0, 80, 209, 0.18)',
                      color: '#0050d1',
                    }}
                  >
                    {r.icon}
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 uppercase">
                    {r.badge}
                  </span>
                </div>

                {/* Title & Desc */}
                <div>
                  <h3 className="text-base font-bold text-neutral-900 dark:text-white leading-snug">
                    {r.title}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                    {r.description}
                  </p>
                </div>
              </div>

              {/* Bottom Guarantee */}
              <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center gap-1.5 text-xs font-semibold"
                   style={{ color: '#0050d1' }}>
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Guaranteed Standard</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
