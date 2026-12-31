import React from 'react';
import { METRICS, MARQUEE_LOCATIONS } from '../../data/portfolioData';
import StatsCounter from '../ui/stats-counter';

export const TrustMetrics: React.FC = () => {
  return (
    <section
      id="trust"
      className="hidden lg:block py-10 md:py-12 border-b border-white/[0.08] bg-[#080808] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Numbers-only proof strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="p-5 sm:p-6 rounded-2xl bg-[#0e0e10] border border-white/[0.08] text-left"
            >
              <div className="text-3xl sm:text-4xl font-heading font-black text-white flex items-baseline gap-0.5 tracking-tight">
                <StatsCounter value={metric.value} decimals={0} />
                <span className="text-accent">{metric.suffix}</span>
              </div>
              <div className="mt-2 text-[10px] sm:text-[11px] font-mono tracking-[0.14em] text-brand-secondary uppercase">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Client regions strip (no unverified badges, no Saudi Arabia) */}
        <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-mono tracking-[0.18em] text-brand-secondary/80 uppercase">
          {MARQUEE_LOCATIONS.map((loc) => (
            <span key={loc}>{loc}</span>
          ))}
          <span className="text-accent">•</span>
          <span className="text-white/90 normal-case tracking-normal font-sans text-xs">
            Manual workload cut by 30 to 60 percent • Up to 30% organic traffic growth
          </span>
        </div>
      </div>
    </section>
  );
};
