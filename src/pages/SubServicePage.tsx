import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { CheckCircle2, ChevronDown, ChevronUp, ArrowRight, Wrench, BookOpen } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { WordPressShowcase } from '../components/sections/WordPressShowcase';
import { DashboardShowcase } from '../components/sections/DashboardShowcase';
import { FreeDemoCta } from '../components/sections/FreeDemoCta';
import { OPTIMIZED_SUB_SERVICES, SERVICE_EXTRAS } from '../data/optimizedServices';
import {
  SERVICE_STARTING_PRICES,
  PRICING_POLICY_NOTE,
  THIRD_PARTY_COSTS_NOTE,
} from '../data/pricingData';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface SubServicePageProps {
  onOpenInquiry?: () => void;
}

const DEPRECATED_SERVICE_REDIRECTS: Record<string, string> = {
  'data-science-analytics': '/services/data-analytics-power-bi/',
  'data-analytics-data-science': '/services/data-analytics-power-bi/',
  'woocommerce-development': '/services/woocommerce-systems-architecture/',
  'ai-video-ads-ugc': '/services/ai-chatbots-rag/',
  'custom-saas-mvp-development': '/services/ai-engineering/',
};

export const SubServicePage: React.FC<SubServicePageProps> = () => {
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (serviceSlug && DEPRECATED_SERVICE_REDIRECTS[serviceSlug]) {
    return <Navigate to={DEPRECATED_SERVICE_REDIRECTS[serviceSlug]} replace />;
  }

  if (!serviceSlug || !OPTIMIZED_SUB_SERVICES[serviceSlug]) {
    return <Navigate to="/services/" replace />;
  }

  const data = OPTIMIZED_SUB_SERVICES[serviceSlug];
  const extra = SERVICE_EXTRAS[serviceSlug];
  const priceInfo = SERVICE_STARTING_PRICES[serviceSlug];
  const pageSchema = generateSchemaGraph(`/services/${data.slug}/`);
  const related = data.relatedSlugs
    .slice(0, 2)
    .map((slug) => OPTIMIZED_SUB_SERVICES[slug])
    .filter(Boolean);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto">
      <SEOHead
        title={data.metaTitle}
        description={data.metaDescription}
        canonicalUrl={`https://sheharyarsiraj.com/services/${data.slug}/`}
        schema={pageSchema}
      />

      <Breadcrumbs
        items={[
          { label: 'SERVICES', href: '/services/' },
          { label: data.title.toUpperCase() },
        ]}
      />

      {/* Hero / Opening */}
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

        {extra?.whoItIsFor && (
          <p className="text-sm text-brand-secondary leading-relaxed">
            <strong className="text-white">Best for:</strong> {extra.whoItIsFor}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/free-demo/"
            className="px-7 py-3.5 rounded-full bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-2"
          >
            <span>Get a free demo</span>
            <ArrowRight size={14} />
          </Link>
          <Link
            to="/pricing/"
            className="text-sm font-mono text-brand-secondary hover:text-accent underline"
          >
            See pricing and 10-day guarantee
          </Link>
        </div>
      </header>

      {/* What you get (deliverables) + Tools */}
      <section className="my-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70">
          <h2 className="font-heading text-2xl font-bold text-white mb-4">What you get</h2>
          <ul className="space-y-3">
            {(extra?.deliverables || data.coreCapabilities).map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/90 leading-relaxed">
                <CheckCircle2 size={17} className="text-accent shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70 flex flex-col justify-between gap-6">
          <div>
            <h2 className="font-heading text-2xl font-bold text-white mb-4">Tools I use</h2>
            <div className="flex flex-wrap gap-2">
              {data.techStack.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1.5 rounded-xl bg-bg border border-brand-border/70 text-xs font-mono text-white"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-brand-border/50">
            {data.specs.map((spec) => (
              <div key={spec.label} className="text-xs flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="font-mono text-brand-muted uppercase">{spec.label}</span>
                <span className="text-white/90 sm:text-right">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Starting Price Block */}
      {priceInfo && (
        <section className="my-10 p-6 sm:p-8 rounded-3xl bg-surface-1 border border-accent/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
              Starting from (USD)
            </span>
            <div className="font-heading text-2xl sm:text-3xl font-black text-white">
              {priceInfo.label}: <span className="text-accent">{priceInfo.priceDisplay}</span>
            </div>
            <p className="text-sm text-brand-secondary leading-relaxed">{priceInfo.note}</p>
            <p className="text-xs font-mono text-brand-muted leading-relaxed">
              {PRICING_POLICY_NOTE} {THIRD_PARTY_COSTS_NOTE}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-2.5 shrink-0">
            <Link
              to="/free-demo/"
              className="px-6 py-3 rounded-full bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Get a free demo</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/pricing/"
              className="text-xs font-mono text-brand-secondary hover:text-accent underline text-center md:text-right whitespace-nowrap"
            >
              See all starting prices
            </Link>
          </div>
        </section>
      )}

      {/* Proof / Benchmarks */}
      <section className="my-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {data.benchmarks.map((b) => (
          <div
            key={b.label}
            className="p-6 rounded-2xl bg-surface-1 border border-brand-border/60 text-left"
          >
            <div className="font-heading text-3xl font-black text-accent mb-1">{b.metric}</div>
            <div className="font-mono text-xs font-bold text-white uppercase">{b.value}</div>
            <div className="text-xs text-brand-secondary mt-1">{b.label}</div>
          </div>
        ))}
      </section>

      {/* Deep plain-English sections */}
      <section className="my-12 space-y-6">
        {data.contentSections.map((sec) => (
          <article
            key={sec.h2Question}
            className="p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70 space-y-3"
          >
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
              {sec.h2Question}
            </h2>
            <p className="text-sm sm:text-base text-white/95 leading-relaxed p-4 rounded-xl bg-accent/[0.05] border border-accent/20">
              {sec.capsuleAnswer}
            </p>
            <p className="text-sm text-brand-secondary leading-relaxed">{sec.technicalBreakdown}</p>
          </article>
        ))}
      </section>

      {/* Sample work with honest labels */}
      {extra?.showcaseType === 'dashboard' && (
        <div className="my-12 -mx-4 sm:-mx-8">
          <DashboardShowcase
            title="Sample dashboards and data projects"
            subtitle="Real Power BI, Excel, SQL, and Python projects. Click any card to inspect details."
            maxItems={3}
            viewAllHref="/case-studies/"
          />
        </div>
      )}

      {extra?.showcaseType === 'wordpress' && (
        <div className="my-12 -mx-4 sm:-mx-8">
          <WordPressShowcase
            title="Sample WordPress builds"
            subtitle="Website layouts and fixes. Speculative redesign demos are labeled Sample build."
            maxItems={3}
            viewAllHref="/case-studies/"
          />
        </div>
      )}

      {/* Comparison table */}
      {data.comparisonItems && data.comparisonItems.length > 0 && (
        <section className="my-12 p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70">
          <h2 className="font-heading text-2xl font-bold text-white mb-2">{data.comparisonH2}</h2>
          <p className="text-sm text-brand-secondary mb-6">{data.comparisonCapsule}</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-brand-border/60 text-xs font-mono text-brand-muted uppercase">
                  <th className="py-3 pr-4">Area</th>
                  <th className="py-3 pr-4">Common problem</th>
                  <th className="py-3 text-accent">How I build it</th>
                </tr>
              </thead>
              <tbody>
                {data.comparisonItems.map((row) => (
                  <tr key={row.feature} className="border-b border-brand-border/30">
                    <td className="py-3.5 pr-4 font-bold text-white">{row.feature}</td>
                    <td className="py-3.5 pr-4 text-brand-secondary">{row.standard}</td>
                    <td className="py-3.5 text-white/95">{row.engineered}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 4-step process */}
      <section className="my-12 p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70">
        <h2 className="font-heading text-2xl font-bold text-white mb-4">
          Simple 4-step process (pay on approval)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { step: '01', title: 'Call', desc: 'Short chat about your goal, data, and current tools.' },
            { step: '02', title: 'Demo', desc: 'Free sample demo showing the exact approach first.' },
            { step: '03', title: 'Build', desc: 'Fixed-price build tested on real cases before launch.' },
            { step: '04', title: 'Handover', desc: 'Pay on approval with full ownership and 10-day guarantee.' },
          ].map((s) => (
            <div key={s.step} className="p-4 rounded-2xl bg-bg border border-brand-border/60">
              <div className="font-mono text-xs font-bold text-accent mb-1">{s.step}</div>
              <div className="font-heading font-bold text-white mb-1">{s.title}</div>
              <p className="text-xs text-brand-secondary leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      {data.faqs && data.faqs.length > 0 && (
        <section className="my-12 max-w-4xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">
            {data.faqH2}
          </h2>
          <p className="text-sm text-brand-secondary mb-6">{data.faqCapsule}</p>
          <div className="space-y-3">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-surface-1 border border-brand-border/70 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-heading font-bold text-white hover:text-accent transition-colors"
                  >
                    <span className="text-sm sm:text-base">{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp size={18} className="text-accent shrink-0" />
                    ) : (
                      <ChevronDown size={18} className="text-brand-muted shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-brand-secondary leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Internal links: 1-2 related services, 1 tool, 2 related blog posts */}
      <section className="my-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {related.slice(0, 1).map((rel) => (
          <Link
            key={rel.slug}
            to={`/services/${rel.slug}/`}
            className="p-5 rounded-2xl bg-surface-1 border border-brand-border/60 hover:border-accent/50 transition-colors"
          >
            <div className="text-[10px] font-mono text-accent uppercase mb-1">Related service</div>
            <div className="font-heading font-bold text-sm text-white">{rel.title}</div>
          </Link>
        ))}
        {extra?.toolLink && (
          <Link
            to={extra.toolLink.to}
            className="p-5 rounded-2xl bg-surface-1 border border-brand-border/60 hover:border-accent/50 transition-colors"
          >
            <div className="text-[10px] font-mono text-accent uppercase mb-1 flex items-center gap-1">
              <Wrench size={11} /> Free tool
            </div>
            <div className="font-heading font-bold text-sm text-white">{extra.toolLink.label}</div>
          </Link>
        )}
        {(extra?.blogLinks && extra.blogLinks.length > 0
          ? extra.blogLinks.slice(0, 2)
          : extra?.blogLink
            ? [extra.blogLink]
            : []
        ).map((blog) => (
          <Link
            key={blog.to}
            to={blog.to}
            className="p-5 rounded-2xl bg-surface-1 border border-brand-border/60 hover:border-accent/50 transition-colors"
          >
            <div className="text-[10px] font-mono text-accent uppercase mb-1 flex items-center gap-1">
              <BookOpen size={11} /> Guide
            </div>
            <div className="font-heading font-bold text-sm text-white">{blog.label}</div>
          </Link>
        ))}
      </section>

      {/* Single CTA block */}
      <FreeDemoCta />
    </div>
  );
};
