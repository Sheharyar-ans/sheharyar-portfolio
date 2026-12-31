import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Mail,
  Maximize2,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import {
  getWorkCategory,
  getWorkItem,
  getWorkItemsByCategory,
} from '../data/workCatalog';
import { WorkCard } from '../components/work/WorkCard';
import { ImageLightboxModal } from '../components/work/ImageLightboxModal';
import { CONTACT_INFO } from '../data/portfolioData';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface WorkDetailPageProps {
  onOpenInquiry?: () => void;
}

export const WorkDetailPage: React.FC<WorkDetailPageProps> = () => {
  const { categorySlug, projectSlug } = useParams<{
    categorySlug: string;
    projectSlug: string;
  }>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const item =
    categorySlug && projectSlug ? getWorkItem(categorySlug, projectSlug) : undefined;
  const category = categorySlug ? getWorkCategory(categorySlug) : undefined;

  if (!item || !category || !item.publishPage) {
    return <Navigate to={category ? `/work/${category.slug}/` : '/work/'} replace />;
  }

  const similar = getWorkItemsByCategory(item.category)
    .filter((x) => x.slug !== item.slug)
    .slice(0, 3);

  const isFullPageImage =
    item.category === 'websites' ||
    item.image.includes('/assets/images/portfolio/') ||
    item.image.includes('/assets/images/work/woo-');

  const schema = generateSchemaGraph(`/work/${item.category}/${item.slug}/`);

  return (
    <div className="pt-28 pb-20 bg-bg min-h-screen">
      <SEOHead
        title={item.metaTitle}
        description={item.metaDescription}
        canonicalUrl={`https://sheharyarsiraj.com/work/${item.category}/${item.slug}/`}
        schema={schema}
      />

      <article className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12 text-left">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-brand-muted">
          <Link to="/" className="hover:text-accent">Home</Link>
          <span>/</span>
          <Link to="/work/" className="hover:text-accent">Work</Link>
          <span>/</span>
          <Link to={`/work/${category.slug}/`} className="hover:text-accent">{category.title}</Link>
          <span>/</span>
          <span className="text-accent">{item.shortTitle}</span>
        </nav>

        {/* Header */}
        <header className="space-y-5 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-accent/15 border border-accent/40 text-[11px] font-mono font-bold text-accent uppercase tracking-wider">
              {item.buildLabel}
            </span>
            <span className="text-xs font-mono text-brand-muted uppercase tracking-wider">
              {item.badge}
            </span>
            {item.nodeCount && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-[11px] font-mono font-bold text-emerald-300">
                {item.nodeCount} n8n nodes
              </span>
            )}
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-black text-white leading-tight">
            {item.title}
          </h1>

          {/* Direct answer summary for AEO / GEO / LLM */}
          <p className="text-base sm:text-lg text-zinc-200 leading-relaxed p-5 rounded-2xl bg-[#0e0e10] border border-white/[0.09]">
            {item.directAnswer}
          </p>

          <div className="flex flex-wrap gap-2">
            {item.tools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-zinc-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </header>

        {/* Hero visual — hover-to-scroll for full-page screenshots + click for responsive lightbox */}
        <figure className="rounded-3xl overflow-hidden border border-white/[0.1] bg-[#09090b] shadow-2xl">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open full preview of ${item.title}`}
            className="group relative w-full block overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <div className={isFullPageImage ? 'aspect-[16/9] w-full overflow-hidden bg-[#09090b]' : 'w-full overflow-hidden bg-[#09090b]'}>
              <img
                src={item.image}
                alt={item.imageAlt}
                width={1200}
                height={675}
                className={
                  isFullPageImage
                    ? 'w-full h-full object-cover object-top transition-[object-position] duration-[4200ms] ease-linear group-hover:object-bottom block'
                    : 'w-full h-auto block group-hover:scale-[1.01] transition-transform duration-300'
                }
              />
            </div>
            <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-[11px] font-mono font-bold text-white group-hover:text-accent group-hover:border-accent/60 transition-colors inline-flex items-center gap-1.5 shadow-lg">
              <Maximize2 size={12} className="text-accent" />
              <span>{isFullPageImage ? 'Hover to scroll · Click for full page' : 'Click to expand'}</span>
            </span>
          </button>
          <figcaption className="px-5 py-3 text-xs font-mono text-brand-muted border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
            <span>{item.imageAlt}</span>
            <span className="text-accent">{item.buildLabel}</span>
          </figcaption>
        </figure>

        {/* Problem vs Solution */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0e0e10] border border-rose-500/30 space-y-3">
            <div className="text-xs font-mono font-bold tracking-[0.16em] text-rose-400 uppercase">
              The Problem
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-black text-white">
              What bottleneck this solves
            </h2>
            <p className="text-sm sm:text-base text-brand-secondary leading-relaxed">
              {item.problem}
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#0e0e10] border border-emerald-500/30 space-y-3">
            <div className="text-xs font-mono font-bold tracking-[0.16em] text-emerald-400 uppercase">
              The Solution
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-black text-white">
              What was built
            </h2>
            <p className="text-sm sm:text-base text-brand-secondary leading-relaxed">
              {item.solution}
            </p>
          </div>
        </section>

        {/* How it works / flow */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#0e0e10] border border-white/[0.08] space-y-3">
          <div className="text-xs font-mono font-bold tracking-[0.16em] text-accent uppercase">
            How It Works
          </div>
          <h2 className="font-heading text-xl sm:text-2xl font-black text-white">
            Step-by-step build flow
          </h2>
          <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-mono">
            {item.architectureSummary}
          </p>
        </section>

        {/* Highlights + Deliverables */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0e0e10] border border-white/[0.08] space-y-4">
            <h2 className="font-heading text-xl font-black text-white">Key features</h2>
            <ul className="space-y-3">
              {item.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-brand-secondary leading-relaxed">
                  <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#0e0e10] border border-white/[0.08] space-y-4">
            <h2 className="font-heading text-xl font-black text-white">What you get in a custom build</h2>
            <ul className="space-y-3">
              {item.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm text-brand-secondary leading-relaxed">
                  <Wrench size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 mt-4 border-t border-white/[0.08] flex items-start gap-2.5 text-xs text-zinc-300 leading-relaxed">
              <ShieldCheck size={16} className="text-accent shrink-0 mt-0.5" />
              <span>{item.outcomeNote}</span>
            </div>

            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-black hover:bg-white transition-colors text-xs font-mono font-bold mr-3 mt-2"
              >
                <span>View live website</span>
                <ExternalLink size={12} />
              </a>
            )}

            {item.githubUrl && (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-accent hover:underline pt-2"
              >
                <span>Inspect repository on GitHub</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </section>

        {/* Related service + tool */}
        <section className="p-6 rounded-2xl bg-[#0e0e10] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[11px] font-mono text-accent uppercase tracking-widest">
              Related Service &amp; Category
            </div>
            <div className="text-sm text-brand-secondary">
              Want this customized for your own workflow, team, or website?
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to={`/services/${item.relatedServiceSlug}/`}
              className="px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/15 hover:border-accent text-xs font-mono font-bold text-white hover:text-accent inline-flex items-center gap-1.5"
            >
              <span>{item.relatedServiceLabel}</span>
              <ArrowRight size={13} />
            </Link>
            {item.relatedToolSlug && item.relatedToolLabel && (
              <Link
                to={`/tools/${item.relatedToolSlug}/`}
                className="px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/15 hover:border-accent text-xs font-mono text-zinc-200 hover:text-accent inline-flex items-center gap-1.5"
              >
                <span>{item.relatedToolLabel}</span>
              </Link>
            )}
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-4 max-w-4xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {item.faqs.map((faq, idx) => (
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
        <section className="rounded-3xl p-8 sm:p-10 bg-[#0e0e10] border border-accent/35 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
              Get a free demo
            </h2>
            <p className="text-sm sm:text-base text-brand-secondary leading-relaxed">
              Send your workflow or requirements. I will show a working demo first, and you pay only after approval.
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

        {/* Similar builds */}
        {similar.length > 0 && (
          <section className="space-y-6 pt-8 border-t border-white/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-heading text-2xl font-black text-white">
                More {category.title}
              </h2>
              <Link
                to={`/work/${category.slug}/`}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-accent hover:text-white"
              >
                <ArrowLeft size={13} />
                <span>Back to {category.title}</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similar.map((s) => (
                <WorkCard key={s.slug} item={s} />
              ))}
            </div>
          </section>
        )}
      </article>

      <ImageLightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        image={item.image}
        alt={item.imageAlt}
        title={item.title}
        subtitle={item.badge}
        buildLabel={item.buildLabel}
        isFullPage={isFullPageImage}
      />
    </div>
  );
};
