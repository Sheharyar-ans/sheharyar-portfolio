import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Layers } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import {
  WORK_CATEGORIES,
  WORK_ITEMS,
  getFeaturedWorkItems,
  getWorkItemsByCategory,
} from '../data/workCatalog';
import { WorkCard } from '../components/work/WorkCard';
import { CONTACT_INFO } from '../data/portfolioData';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface WorkHubPageProps {
  onOpenInquiry?: () => void;
}

export const WorkHubPage: React.FC<WorkHubPageProps> = () => {
  const schema = generateSchemaGraph('/work/');

  return (
    <div className="pt-28 pb-20 bg-bg min-h-screen">
      <SEOHead
        title="Work Portfolio: SaaS, n8n, Dashboards & Sites | Sheharyar"
        description="Browse SaaS product builds, real n8n workflow diagrams, Power BI dashboards, Python data science projects, and WordPress sites with honest labels."
        canonicalUrl="https://sheharyarsiraj.com/work/"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Hero */}
        <header className="max-w-4xl text-left space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-[11px] font-mono font-bold text-accent uppercase tracking-widest">
            <Layers size={13} />
            <span>{WORK_ITEMS.length} Portfolio Items Across {WORK_CATEGORIES.length} Categories</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-black text-white leading-tight">
            Portfolio of SaaS products, n8n automations, dashboards and websites
          </h1>
          <p className="text-base sm:text-lg text-brand-secondary leading-relaxed">
            Every project below explains the exact business problem, what was built to solve it, and the tools used. Self-built apps are clearly labeled Product Build, real n8n flows as Portfolio Build, virtual internship work as Internship Project, and speculative site layouts as Sample build.
          </p>

          {/* Category quick nav */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {WORK_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/work/${cat.slug}/`}
                className="px-4 py-2 rounded-full bg-surface-1 border border-white/10 hover:border-accent text-xs font-mono font-bold text-white hover:text-accent transition-colors"
              >
                {cat.title} ({getWorkItemsByCategory(cat.slug).length})
              </Link>
            ))}
            <Link
              to="/case-studies/"
              className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-accent text-xs font-mono text-brand-secondary hover:text-accent transition-colors"
            >
              Legacy case studies
            </Link>
          </div>
        </header>

        {/* Category overview sections */}
        {WORK_CATEGORIES.map((cat, idx) => {
          const items = getFeaturedWorkItems(cat.slug, 3);
          const total = getWorkItemsByCategory(cat.slug).length;

          return (
            <section
              key={cat.slug}
              className="space-y-6 pt-8 border-t border-white/[0.08]"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="text-left max-w-2xl">
                  <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-accent uppercase block mb-1.5">
                    0{idx + 1} • {cat.eyebrow}
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
                    {cat.title}
                  </h2>
                  <p className="text-sm text-brand-secondary mt-2 leading-relaxed">
                    {cat.intro}
                  </p>
                </div>

                <Link
                  to={`/work/${cat.slug}/`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-accent text-black hover:bg-white transition-colors text-xs font-mono font-bold self-start md:self-auto shrink-0"
                >
                  <span>{cat.viewAllLabel} ({total})</span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <WorkCard key={item.slug} item={item} />
                ))}
              </div>
            </section>
          );
        })}

        {/* Single CTA */}
        <section className="rounded-3xl p-8 sm:p-12 bg-[#0e0e10] border border-accent/30 text-left flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
              Want one of these built for your business?
            </h2>
            <p className="text-sm sm:text-base text-brand-secondary leading-relaxed">
              Share your workflow, spreadsheet, or site idea. I will show you a working sample before you pay a dollar.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/free-demo/"
              className="px-6 py-3.5 rounded-full bg-accent text-black hover:bg-white transition-colors font-mono text-xs font-bold inline-flex items-center justify-center gap-2"
            >
              <span>Get a free demo</span>
              <ArrowRight size={14} />
            </Link>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="px-6 py-3.5 rounded-full bg-white/[0.06] border border-white/15 hover:border-accent text-white hover:text-accent transition-colors font-mono text-xs font-bold inline-flex items-center justify-center gap-2"
            >
              <Mail size={14} />
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
