import React, { useEffect, useState } from 'react';
import { Maximize2, Minimize2, X, ZoomIn } from 'lucide-react';
import { BuildLabel } from '../../data/workCatalog';

interface ImageLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  image: string;
  alt: string;
  title: string;
  subtitle?: string;
  buildLabel?: BuildLabel;
  isFullPage?: boolean;
  footerContent?: React.ReactNode;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  isOpen,
  onClose,
  image,
  alt,
  title,
  subtitle,
  buildLabel,
  isFullPage = false,
  footerContent,
}) => {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setExpanded(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative w-full flex flex-col rounded-2xl sm:rounded-3xl bg-[#0e0e10] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.9)] overflow-hidden transition-all duration-200 ${
          expanded
            ? 'max-w-[98vw] h-[94dvh]'
            : 'max-w-5xl max-h-[92dvh]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Bar */}
        <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5 bg-[#0b0b0d] border-b border-white/10">
          <div className="min-w-0 flex items-center gap-2.5 text-left">
            {buildLabel && (
              <span className="hidden sm:inline-flex shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-accent/15 text-accent border border-accent/40">
                {buildLabel}
              </span>
            )}
            <div className="min-w-0">
              <div className="font-heading text-xs sm:text-sm md:text-base font-bold text-white truncate">
                {title}
              </div>
              {subtitle && (
                <div className="text-[10px] font-mono text-brand-muted truncate hidden sm:block">
                  {subtitle}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isFullPage && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="px-2.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/15 hover:border-accent text-zinc-200 hover:text-accent text-[10px] sm:text-xs font-mono font-bold inline-flex items-center gap-1.5 transition-colors"
                aria-label={expanded ? 'Fit to dialog' : 'Expand full width'}
              >
                {expanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                <span className="hidden sm:inline">{expanded ? 'Fit' : 'Full Width'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.06] border border-white/20 text-white hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
            >
              <X size={17} />
            </button>
          </div>
        </div>

        {/* Scrollable Full Image Viewport — Never Clips on Any Screen */}
        <div
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden bg-[#060608] overscroll-contain"
          data-lenis-prevent
        >
          <div className={isFullPage ? 'w-full' : 'min-h-full w-full flex items-center justify-center p-2 sm:p-4'}>
            <img
              src={image}
              alt={alt}
              className={
                isFullPage
                  ? 'w-full h-auto block select-none'
                  : 'max-w-full max-h-[76dvh] w-auto h-auto object-contain rounded-xl mx-auto block select-none'
              }
            />
          </div>
        </div>

        {/* Optional Footer Bar */}
        {footerContent ? (
          <div className="shrink-0 px-4 py-3 sm:px-5 bg-[#0b0b0d] border-t border-white/10">
            {footerContent}
          </div>
        ) : isFullPage ? (
          <div className="shrink-0 px-4 py-2 sm:px-5 bg-[#0b0b0d] border-t border-white/10 flex items-center justify-between gap-2 text-[10px] sm:text-xs font-mono text-brand-muted">
            <span className="inline-flex items-center gap-1.5">
              <ZoomIn size={12} className="text-accent" />
              <span>Scroll down to inspect full-page screenshot</span>
            </span>
            <span className="hidden sm:inline">Press Esc to close</span>
          </div>
        ) : null}
      </div>
    </div>
  );
};
