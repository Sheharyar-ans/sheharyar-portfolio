import React from 'react';
import { TESTIMONIALS } from '../../data/portfolioData';

export const Testimonials: React.FC = () => {
  // Hidden until real, permission-verified client testimonials are confirmed.
  if (!TESTIMONIALS || TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="py-14 md:py-20 bg-[#080808] border-y border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.client + t.company}
              className="p-6 rounded-2xl bg-[#0e0e10] border border-white/[0.08]"
            >
              <p className="text-sm text-white/90 leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
              <div className="text-sm font-bold text-white">{t.client}</div>
              <div className="text-xs text-brand-secondary">
                {t.role}, {t.company}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
