import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  WORK_CATEGORIES,
  getFeaturedWorkItems,
  getWorkItemsByCategory,
} from '../../data/workCatalog';
import { WorkCard } from '../work/WorkCard';

export const WorkPreviewSection: React.FC = () => {
  return (
    <section
      id="work"
      aria-label="Selected portfolio work by category"
      className="py-16 md:py-24 bg-[#080808] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16 md:space-y-20">
        {/* Main Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div className="max-w-2xl text-left">
            <span className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase block mb-2">
              Selected Work &amp; Real Builds
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-white leading-tight">
              SaaS products, n8n workflows, dashboards and websites
            </h2>
            <p className="text-sm sm:text-base text-brand-secondary leading-relaxed mt-3">
              Three featured builds per category with honest labels. Open any category to inspect full problem and solution breakdowns.
            </p>
          </div>
          <Link
            to="/work/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.06] border border-white/15 hover:border-accent text-xs font-mono font-bold text-white hover:text-accent transition-colors self-start md:self-auto"
          >
            <span>Explore full work hub</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* 5 Category Rows (3 cards each) */}
        {WORK_CATEGORIES.map((category, idx) => {
          const featured = getFeaturedWorkItems(category.slug, 3);
          const totalCount = getWorkItemsByCategory(category.slug).length;

          return (
            <div key={category.slug} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="text-left max-w-2xl">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="font-mono text-[11px] font-bold text-accent">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.16em] text-brand-muted uppercase">
                      {category.eyebrow}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-black text-white leading-tight">
                    {category.title}
                  </h3>
                  <p className="text-sm text-brand-secondary mt-1.5 leading-relaxed">
                    {category.homepageSubtitle}
                  </p>
                </div>

                <Link
                  to={`/work/${category.slug}/`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-accent hover:text-white transition-colors shrink-0"
                >
                  <span>{category.viewAllLabel} ({totalCount})</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featured.map((item) => (
                  <WorkCard key={item.slug} item={item} />
                ))}
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={`/services/${category.relatedServiceSlug}/`}
                  className="text-xs font-mono text-brand-muted hover:text-accent transition-colors"
                >
                  Related service: <span className="underline">{category.relatedServiceLabel}</span>
                </Link>
                <Link
                  to={`/work/${category.slug}/`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-accent/60 text-xs font-mono font-bold text-white hover:text-accent transition-colors"
                >
                  <span>More {category.shortTitle}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
