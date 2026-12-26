import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { CheckCircle2, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { FreeDemoCta } from '../components/sections/FreeDemoCta';
import { OPTIMIZED_WHITE_LABEL } from '../data/optimizedServices';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface WhiteLabelPageProps {
  onOpenInquiry?: () => void;
}

export const WhiteLabelPage: React.FC<WhiteLabelPageProps> = () => {
  const { portalSlug } = useParams<{ portalSlug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!portalSlug || !OPTIMIZED_WHITE_LABEL[portalSlug]) {
    return <Navigate to="/services/white-label-agency-automation/" replace />;
  }

  const data = OPTIMIZED_WHITE_LABEL[portalSlug];
  const pageSchema = generateSchemaGraph(`/white-label/${data.slug}/`);
  const otherSlug = portalSlug === 'marketing-agencies' ? 'seo-agencies' : 'marketing-agencies';
  const otherPortal = OPTIMIZED_WHITE_LABEL[otherSlug];

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto">
      <SEOHead
        title={data.metaTitle}
        description={data.metaDescription}
        canonicalUrl={`https://sheharyarsiraj.com/white-label/${data.slug}/`}
        schema={pageSchema}
      />

      <Breadcrumbs
        items={[
          { label: 'SERVICES', href: '/services/' },
          { label: 'WHITE LABEL', href: '/services/white-label-agency-automation/' },
          { label: data.targetAudience.toUpperCase() },
        ]}
      />

      <header className="mt-8 space-y-5 max-w-4xl">
        <span className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent font-mono text-xs font-bold uppercase tracking-wider">
          {data.badge}
        </span>
        <h1 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]">
          {data.title}
        </h1>
        <p className="text-base sm:text-lg text-[#D7E2EA] leading-relaxed">
          {data.aeoDirectAnswer}
        </p>
        <p className="text-sm text-brand-secondary leading-relaxed">{data.marginBenefit}</p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/free-demo/"
            className="px-7 py-3.5 rounded-full bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-2"
          >
            <span>Get a free demo</span>
            <ArrowRight size={14} />
          </Link>
          <Link to="/pricing/" className="text-sm font-mono text-brand-secondary hover:text-accent underline">
            See pricing model
          </Link>
        </div>
      </header>

      <section className="my-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70">
          <h2 className="font-heading text-2xl font-bold text-white mb-4">What your agency gets</h2>
          <ul className="space-y-3">
            {data.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/90">
                <CheckCircle2 size={17} className="text-accent shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70 space-y-4">
          <h2 className="font-heading text-2xl font-bold text-white">Partnership terms</h2>
          {data.slaTerms.map((term) => (
            <div key={term.label} className="border-b border-brand-border/40 pb-3">
              <div className="text-[11px] font-mono text-accent uppercase">{term.label}</div>
              <div className="text-sm text-white/90 mt-0.5">{term.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="my-12 space-y-6">
        {data.contentSections.map((sec) => (
          <article key={sec.h2Question} className="p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70 space-y-3">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">{sec.h2Question}</h2>
            <p className="text-sm sm:text-base text-white/95 leading-relaxed p-4 rounded-xl bg-accent/[0.05] border border-accent/20">
              {sec.capsuleAnswer}
            </p>
            <p className="text-sm text-brand-secondary leading-relaxed">{sec.technicalBreakdown}</p>
          </article>
        ))}
      </section>

      <section className="my-12 p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70">
        <h2 className="font-heading text-2xl font-bold text-white mb-4">Four-step workflow</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.workflowSteps.map((s) => (
            <div key={s.step} className="p-4 rounded-2xl bg-bg border border-brand-border/60">
              <div className="font-mono text-xs font-bold text-accent mb-1">{s.step}</div>
              <div className="font-heading font-bold text-white mb-1">{s.title}</div>
              <p className="text-xs text-brand-secondary leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="my-12 max-w-4xl">
        <h2 className="font-heading text-2xl font-bold text-white mb-4">{data.faqH2}</h2>
        <div className="space-y-3">
          {data.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question} className="rounded-2xl bg-surface-1 border border-brand-border/70 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-heading font-bold text-white hover:text-accent"
                >
                  <span className="text-sm sm:text-base">{faq.question}</span>
                  {isOpen ? <ChevronUp size={18} className="text-accent shrink-0" /> : <ChevronDown size={18} className="text-brand-muted shrink-0" />}
                </button>
                {isOpen && <div className="px-5 pb-5 text-sm text-brand-secondary leading-relaxed">{faq.answer}</div>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="my-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link to="/services/white-label-agency-automation/" className="p-5 rounded-2xl bg-surface-1 border border-brand-border/60 hover:border-accent/50">
          <div className="text-[10px] font-mono text-accent uppercase mb-1">Overview</div>
          <div className="font-heading font-bold text-sm text-white">White label WordPress developer for agencies</div>
        </Link>
        <Link to={`/white-label/${otherPortal.slug}/`} className="p-5 rounded-2xl bg-surface-1 border border-brand-border/60 hover:border-accent/50">
          <div className="text-[10px] font-mono text-accent uppercase mb-1">Related portal</div>
          <div className="font-heading font-bold text-sm text-white">{otherPortal.targetAudience}</div>
        </Link>
        <Link to="/services/workflow-automation-n8n/" className="p-5 rounded-2xl bg-surface-1 border border-brand-border/60 hover:border-accent/50">
          <div className="text-[10px] font-mono text-accent uppercase mb-1">Automation</div>
          <div className="font-heading font-bold text-sm text-white">n8n automation expert</div>
        </Link>
      </section>

      <FreeDemoCta />
    </div>
  );
};
