import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Cpu, HelpCircle, Lightbulb, GitBranch, UserCheck, Tag, ExternalLink } from 'lucide-react';
import { CaseStudy } from '../../data/portfolioData';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ caseStudy, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (caseStudy) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      if (typeof window !== 'undefined' && (window as any).__lenis) {
        (window as any).__lenis.stop();
      }
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (typeof window !== 'undefined' && (window as any).__lenis) {
        (window as any).__lenis.start();
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [caseStudy, onClose]);

  return (
    <AnimatePresence>
      {caseStudy && (
        <div data-lenis-prevent="true" className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full h-[100dvh] max-h-[100dvh] sm:h-auto sm:max-h-[85vh] md:max-h-[88vh] sm:max-w-2xl bg-surface-1 border-0 sm:border sm:border-brand-border rounded-none sm:rounded-2xl shadow-2xl z-10 my-auto overflow-hidden flex flex-col pb-[env(safe-area-inset-bottom,0px)]"
          >
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent z-20" />

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 sm:top-5 right-4 sm:right-5 w-8 h-8 rounded-full bg-surface-2 text-brand-secondary hover:text-white hover:bg-surface-3 flex items-center justify-center transition-colors shrink-0 z-20"
              aria-label="Close Case Study Details"
            >
              <X size={18} />
            </button>

            {/* Pinned Header */}
            <div className="p-4 sm:p-6 pb-3 shrink-0">
              {/* Header Tags */}
              <div className="flex flex-wrap items-center gap-2 mb-2 pr-8">
                <span className="text-[11px] font-mono tracking-widest text-accent uppercase font-bold">
                  {caseStudy.category}
                </span>
                <span className="text-brand-muted">•</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-surface-2 border border-brand-border text-white">
                  <Tag size={11} className="text-accent" />
                  <span>{caseStudy.projectType}</span>
                </span>
              </div>

              {/* Title */}
              <h2 className="text-lg sm:text-xl md:text-2xl font-heading font-bold text-white pr-8 leading-snug">
                {caseStudy.title}
              </h2>
            </div>

            {/* Scrollable Content Sections */}
            <div 
              data-lenis-prevent="true"
              onWheel={(e) => e.stopPropagation()}
              className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar px-4 sm:px-6 space-y-3.5 pb-2"
            >
              {/* Architecture Flow */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-surface-2/70 border border-brand-border/60">
                <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-accent mb-1.5 font-semibold">
                  <GitBranch size={15} />
                  <span>SYSTEM ARCHITECTURE FLOW</span>
                </div>
                <p className="text-xs sm:text-sm font-mono text-white/90">
                  {caseStudy.architecture}
                </p>
              </div>

              {/* The Problem */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-surface-2/60 border border-brand-border/60">
                <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-rose-400 mb-1.5 font-semibold">
                  <HelpCircle size={15} />
                  <span>THE PROBLEM</span>
                </div>
                <p className="text-xs sm:text-sm text-brand-secondary leading-relaxed">
                  {caseStudy.problem}
                </p>
              </div>

              {/* The System */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-surface-2/60 border border-brand-border/60">
                <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-accent mb-1.5 font-semibold">
                  <Lightbulb size={15} />
                  <span>THE SYSTEM BUILT</span>
                </div>
                <p className="text-xs sm:text-sm text-brand-secondary leading-relaxed">
                  {caseStudy.system}
                </p>
              </div>

              {/* Technology Used */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-surface-2/60 border border-brand-border/60">
                <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-sky-400 mb-1.5 font-semibold">
                  <Cpu size={15} />
                  <span>TECHNOLOGY STACK</span>
                </div>
                <p className="text-xs sm:text-sm text-white font-mono font-medium">
                  {caseStudy.tech}
                </p>
              </div>

              {/* Role */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-surface-2/60 border border-brand-border/60">
                <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-amber-400 mb-1.5 font-semibold">
                  <UserCheck size={15} />
                  <span>ROLE & EXECUTION</span>
                </div>
                <p className="text-xs sm:text-sm text-brand-secondary">
                  {caseStudy.role}
                </p>
              </div>

              {/* Documented Outcome Badge */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-accent/10 border border-accent/30 flex items-start gap-3">
                <CheckCircle2 size={20} className="text-accent shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono tracking-wider text-accent font-bold mb-0.5">
                    DOCUMENTED PROJECT RESULT
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    {caseStudy.outcome}
                  </div>
                </div>
              </div>
            </div>

            {/* Pinned Footer */}
            <div className="p-3 sm:p-4 px-4 sm:px-6 border-t border-brand-border/50 flex items-center justify-between gap-3 shrink-0 bg-surface-2/50">
              {caseStudy.githubUrl ? (
                <a
                  href={caseStudy.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-mono font-bold bg-accent text-black hover:bg-white transition-colors"
                >
                  <span>VIEW GITHUB REPO</span>
                  <ExternalLink size={13} />
                </a>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 rounded-full text-xs font-mono font-semibold bg-surface-2 text-white hover:bg-surface-3 transition-colors border border-brand-border"
              >
                CLOSE
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
