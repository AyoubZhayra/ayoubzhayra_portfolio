import React from 'react';
import { UploadCloud, Scissors, MessageSquare, CheckCircle, ArrowRight } from 'lucide-react';
import { UPWORK_PROFILE_URL } from '../data/portfolioData';

interface ProcessProps {
  onStartProject: () => void;
}

export const Process: React.FC<ProcessProps> = ({ onStartProject }) => {
  const steps = [
    {
      num: '01',
      icon: <UploadCloud className="w-5 h-5" />,
      title: 'Send Your Footage',
      description: 'Upload your raw files via Google Drive, Dropbox, Frame.io, or WeTransfer along with brief notes, script, or references.',
      bullets: [
        'Secure cloud transfer',
        'Script & storyboard ingestion',
        'Review of brand guidelines & style preferences',
      ],
    },
    {
      num: '02',
      icon: <Scissors className="w-5 h-5" />,
      title: 'I Edit & Refine',
      description: 'I assemble the rough cut, engineer retention hooks, add motion graphics, polish sound design, and color grade every shot.',
      bullets: [
        'Rough cut assembly & pacing trim',
        'Custom motion graphics & SFX layering',
        'DaVinci Resolve color grading & audio master',
      ],
    },
    {
      num: '03',
      icon: <MessageSquare className="w-5 h-5" />,
      title: 'Review & Feedback',
      description: 'You receive a time-stamped Frame.io or private link to review and request any revisions with zero friction.',
      bullets: [
        'Timecoded feedback platform',
        'Rapid revisions turnaround',
        'Fine-tuning pacing & visual adjustments',
      ],
    },
    {
      num: '04',
      icon: <CheckCircle className="w-5 h-5" />,
      title: 'Final Delivery',
      description: 'Receive your polished 4K master files ready for direct upload, complete with thumbnail assets and project archives.',
      bullets: [
        'Rendered in crystal clear 4K ProRes / MP4',
        'YouTube chapter timestamps ready',
        'Archive project backup',
      ],
    },
  ];

  return (
    <section id="process" className="py-20 bg-neutral-50/60 dark:bg-neutral-950/60 border-t border-neutral-100 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-2xs"
               style={{ 
                 borderColor: 'rgba(0, 80, 209, 0.22)', 
                 backgroundColor: 'rgba(0, 80, 209, 0.06)',
                 color: '#0050d1'
               }}>
            WORKFLOW & PROCESS
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            Simple Process. Great Results.
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-base leading-relaxed">
            A streamlined 4-step workflow designed for zero friction, fast turnarounds, and crystal-clear communication.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header row with icon & number */}
                <div className="flex items-center justify-between">
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center border shadow-xs"
                    style={{
                      backgroundColor: 'rgba(0, 80, 209, 0.06)',
                      borderColor: 'rgba(0, 80, 209, 0.18)',
                      color: '#0050d1',
                    }}
                  >
                    {step.icon}
                  </div>
                  <span className="text-xl font-black text-neutral-300 dark:text-neutral-700 tracking-tighter">
                    {step.num}
                  </span>
                </div>

                {/* Title & Desc */}
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Bullets */}
                <div className="pt-2 space-y-2 border-t border-neutral-100 dark:border-neutral-800">
                  {step.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5" style={{ backgroundColor: '#0050d1' }} />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="p-6 sm:p-8 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold text-neutral-900 dark:text-white">
              Have a raw project sitting on your drive?
            </h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Send over your footage link and let's start cutting your next high-retention video.
            </p>
          </div>

          <a
            href={UPWORK_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3.5 rounded-full text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2 cursor-pointer"
            style={{ backgroundColor: '#0050d1' }}
          >
            <span>Start Step 01 (Upwork)</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
