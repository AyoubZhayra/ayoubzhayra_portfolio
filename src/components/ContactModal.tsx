import React, { useState } from 'react';
import { X, Send, ShieldCheck, CheckCircle2, ExternalLink, Zap } from 'lucide-react';
import { UPWORK_PROFILE_URL } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [selectedFormat, setSelectedFormat] = useState('YouTube Long-Form');
  const [footageLength, setFootageLength] = useState('1–2 Hours Raw');
  const [footageLink, setFootageLink] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // Keep state for user to see
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-xl my-8 rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl text-neutral-900 dark:text-white">
        {/* Header */}
        <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#0050d1' }}>
              <span className="w-2 h-2 rounded-full inline-block animate-pulse" style={{ backgroundColor: '#0050d1' }} />
              START STEP 01
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Hire Me
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full mx-auto flex items-center justify-center" style={{ backgroundColor: 'rgba(0, 80, 209, 0.1)', color: '#0050d1' }}>
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold">Project Details Received!</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-sm mx-auto leading-relaxed">
              Ayoub will review your footage and brief within 2 hours. We can also continue directly on Upwork with full escrow protection.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={UPWORK_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 rounded-full text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5"
                style={{ backgroundColor: '#0050d1' }}
              >
                <span>Open Upwork Contract</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-neutral-300 dark:border-neutral-700 text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Format Selection */}
            <div>
              <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-2 uppercase tracking-wider">
                Select Content Format
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  'YouTube Long-Form',
                  'Shorts / Reels',
                  'Documentary',
                  'VSL / Talking Head',
                  'Podcast Highlight',
                  'Monthly Retainer',
                ].map((format) => (
                  <button
                    type="button"
                    key={format}
                    onClick={() => setSelectedFormat(format)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all cursor-pointer ${
                      selectedFormat === format
                        ? 'text-white shadow-xs'
                        : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/60 text-neutral-700 dark:text-neutral-300 hover:border-neutral-300'
                    }`}
                    style={selectedFormat === format ? { backgroundColor: '#0050d1', borderColor: '#0050d1' } : {}}
                  >
                    {format}
                  </button>
                ))}
              </div>
            </div>

            {/* Raw Footage Length */}
            <div>
              <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-2 uppercase tracking-wider">
                Raw Footage Volume
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['< 1 Hour Raw', '1–3 Hours Raw', '3+ Hours Raw'].map((vol) => (
                  <button
                    type="button"
                    key={vol}
                    onClick={() => setFootageLength(vol)}
                    className={`p-2 rounded-lg border text-xs font-medium text-center transition-all cursor-pointer ${
                      footageLength === vol
                        ? 'border-[#0050d1] text-[#0050d1] bg-blue-50/50 dark:bg-blue-950/20 font-bold'
                        : 'border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400'
                    }`}
                  >
                    {vol}
                  </button>
                ))}
              </div>
            </div>

            {/* Cloud Link Input */}
            <div>
              <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wider">
                Footage Link (Drive / Dropbox / Frame.io)
              </label>
              <input
                type="url"
                required
                value={footageLink}
                onChange={(e) => setFootageLink(e.target.value)}
                placeholder="https://drive.google.com/drive/folders/..."
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/80 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0050d1]"
              />
            </div>

            {/* Email Contact */}
            <div>
              <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wider">
                Your Email / Upwork Username
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="creator@channel.com"
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/80 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0050d1]"
              />
            </div>

            {/* Brief Notes */}
            <div>
              <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wider">
                Project Notes or Target Channel Style
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell me about your retention target, upload deadline, or reference videos..."
                className="w-full px-4 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/80 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0050d1]"
              />
            </div>

            {/* Trust highlights */}
            <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-[11px] text-neutral-600 dark:text-neutral-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" style={{ color: '#0050d1' }} />
                <span>Upwork Escrow Protection</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>24–48h Turnaround</span>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="pt-2 flex items-center justify-between gap-3">
              <a
                href={UPWORK_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold hover:underline flex items-center gap-1"
                style={{ color: '#0050d1' }}
              >
                <span>Direct Hire on Upwork</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-full text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                style={{ backgroundColor: '#0050d1' }}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Footage & Brief</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
