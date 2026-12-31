import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, Mail, X } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import {
  WORK_CATEGORIES,
  WorkItem,
  getWorkCategory,
  getWorkItemsByCategory,
} from '../data/workCatalog';
import { WorkCard } from '../components/work/WorkCard';
import { CONTACT_INFO } from '../data/portfolioData';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface WorkCategoryPageProps {
  onOpenInquiry?: () => void;
}

export const WorkCategoryPage: React.FC<WorkCategoryPageProps> = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [previewItem, setPreviewItem] = useState<WorkItem | null>(null);

  const category = categorySlug ? getWorkCategory(categorySlug) : undefined;
  if (!category) {
    return <Navigate to="/work/" replace />;
  }

  const items = getWorkItemsByCategory(category.slug);
  const schema = generateSchemaGraph(`/work/${category.slug}/`);

  return (
    <div className="pt-28 pb-20 bg-bg min-h-screen">
      <SEOHead
        title={category.metaTitle}
        description={category.metaDescription}
        canonicalUrl={`https://sheharyarsiraj.com/work/${category.slug}/`}
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-brand-muted">
          <Link to="/" className="hover:text-accent">Home</Link>
          <span>/</span>
          <Link to="/work/" className="hover:text-accent">Work</Link>
          <span>/</span>
          <span className="text-accent">{category.title}</span>
        </nav>

        {/* Header */}
        <header className="max-w-4xl text-left space-y-5">
          <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-accent uppercase block">
            {category.eyebrow}
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-black text-white leading-tight">
            {category.h1}
          </h1>
          <p className="text-base sm:text-lg text-brand-secondary leading-relaxed">
            {category.directAnswer}
          </p>

          {/* Switch categories */}
          <div className="flex flex-wrap gap-2 pt-2">
            <Link
              to="/work/"
              className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-accent text-xs font-mono text-brand-secondary hover:text-accent inline-flex items-center gap-1.5"
            >
              <ArrowLeft size={12} />
              <span>All Work</span>
            </Link>
            {WORK_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/work/${cat.slug}/`}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold border transition-colors ${
                  cat.slug === category.slug
                    ? 'bg-accent text-black border-accent'
                    : 'bg-surface-1 text-zinc-300 border-white/10 hover:border-accent hover:text-accent'
                }`}
              >
                {cat.shortTitle}
              </Link>
            ))}
          </div>
        </header>

        {/* Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <WorkCard
              key={item.slug}
              item={item}
              onPreview={item.publishPage ? undefined : (it) => setPreviewItem(it)}
            />
          ))}
        </section>

        {/* Related services */}
        <section className="rounded-2xl p-6 sm:p-8 bg-[#0e0e10] border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-5 text-left">
          <div>
            <div className="text-[11px] font-mono text-accent uppercase tracking-widest mb-1">
              Matching Services
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-black text-white">
              Need custom work in {category.title}?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to={`/services/${category.relatedServiceSlug}/`}
              className="px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/15 hover:border-accent text-xs font-mono font-bold text-white hover:text-accent inline-flex items-center gap-1.5"
            >
              <span>{category.relatedServiceLabel}</span>
              <ArrowRight size={13} />
            </Link>
            <Link
              to={`/services/${category.secondaryServiceSlug}/`}
              className="px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/15 hover:border-accent text-xs font-mono font-bold text-white hover:text-accent inline-flex items-center gap-1.5"
            >
              <span>{category.secondaryServiceLabel}</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl space-y-5 text-left">
          <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
            Frequently asked questions about {category.shortTitle.toLowerCase()}
          </h2>
          <div className="space-y-3">
            {category.faqs.map((faq, idx) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#0e0e10] border border-white/[0.08] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-heading text-base font-bold text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-accent shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-sm text-brand-secondary leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Single CTA */}
        <section className="rounded-3xl p-8 sm:p-10 bg-[#0e0e10] border border-accent/30 text-left flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
              Get a free demo
            </h2>
            <p className="text-sm text-brand-secondary leading-relaxed">
              See how your custom {category.shortTitle.toLowerCase()} build works before committing to the full project.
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

      {/* Quick modal preview for gallery-only items */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="max-w-3xl w-full rounded-3xl bg-[#0e0e10] border border-white/15 overflow-hidden text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-black">
              <img
                src={previewItem.image}
                alt={previewItem.imageAlt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/75 border border-white/20 text-white hover:text-accent flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-accent/15 text-accent border border-accent/35">
                  {previewItem.buildLabel}
                </span>
                <span className="text-[11px] font-mono text-brand-muted">{previewItem.badge}</span>
              </div>
              <h3 className="font-heading text-2xl font-black text-white">{previewItem.title}</h3>
              <p className="text-sm text-brand-secondary leading-relaxed">{previewItem.solution}</p>
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <div className="font-mono text-rose-300 uppercase text-[10px] mb-1">Problem</div>
                  <div className="text-zinc-300 leading-relaxed">{previewItem.problem}</div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <div className="font-mono text-emerald-300 uppercase text-[10px] mb-1">Honest Note</div>
                  <div className="text-zinc-300 leading-relaxed">{previewItem.outcomeNote}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/free-demo/"
                  onClick={() => setPreviewItem(null)}
                  className="px-5 py-2.5 rounded-full bg-accent text-black font-mono text-xs font-bold inline-flex items-center gap-1.5 hover:bg-white"
                >
                  <span>Request similar build</span>
                  <ArrowRight size={13} />
                </Link>
                <Link
                  to={`/services/${previewItem.relatedServiceSlug}/`}
                  onClick={() => setPreviewItem(null)}
                  className="px-5 py-2.5 rounded-full bg-white/[0.06] border border-white/15 text-white font-mono text-xs font-bold hover:border-accent hover:text-accent"
                >
                  {previewItem.relatedServiceLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
