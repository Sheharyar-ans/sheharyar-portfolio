import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { CheckCircle2, ChevronDown, ChevronUp, ArrowRight, Clock, CreditCard } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { FreeDemoCta } from '../components/sections/FreeDemoCta';
import { OPTIMIZED_LOCATIONS } from '../data/optimizedServices';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface LocationPageProps {
  onOpenInquiry?: () => void;
}

const DEPRECATED_LOCATIONS: Record<string, string> = {
  uae: '/locations/dubai/',
  'uae-saudi-ai-automation': '/locations/dubai/',
  'saudi-arabia': '/locations/',
  germany: '/locations/',
  singapore: '/locations/',
  malaysia: '/locations/',
  netherlands: '/locations/',
};

export const LocationPage: React.FC<LocationPageProps> = () => {
  const { geoSlug } = useParams<{ geoSlug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (geoSlug && DEPRECATED_LOCATIONS[geoSlug]) {
    return <Navigate to={DEPRECATED_LOCATIONS[geoSlug]} replace />;
  }

  if (!geoSlug || !OPTIMIZED_LOCATIONS[geoSlug]) {
    return <Navigate to="/locations/dubai/" replace />;
  }

  const data = OPTIMIZED_LOCATIONS[geoSlug];
  const pageSchema = generateSchemaGraph(`/locations/${data.slug}/`);
  const activeSlugs = Object.keys(OPTIMIZED_LOCATIONS);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto">
      <SEOHead
        title={data.metaTitle}
        description={data.metaDescription}
        canonicalUrl={`https://sheharyarsiraj.com/locations/${data.slug}/`}
        schema={pageSchema}
      />

      <Breadcrumbs
        items={[
          { label: 'LOCATIONS', href: '/locations/' },
          { label: `${data.flag} ${data.country.toUpperCase()}` },
        ]}
      />

      <header className="mt-8 space-y-5 max-w-4xl">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{data.flag}</span>
          <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent font-mono text-xs font-bold uppercase tracking-wider">
            {data.badge}
          </span>
        </div>

        <h1 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]">
          {data.title}
        </h1>

        <p className="text-base sm:text-lg text-[#D7E2EA] leading-relaxed">{data.regionalIntro}</p>

        <p className="text-xs sm:text-sm font-mono text-accent">
          Open to remote work worldwide and relocation to Dubai, UAE.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/free-demo/"
            className="px-7 py-3.5 rounded-full bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-2"
          >
            <span>Get a free demo</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      <section className="my-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {data.localProofMetrics.map((m) => (
          <div key={m.label} className="p-6 rounded-2xl bg-surface-1 border border-brand-border/60 text-left">
            <div className="font-heading text-3xl font-black text-accent">{m.value}</div>
            <div className="text-xs font-mono text-white uppercase mt-1">{m.label}</div>
          </div>
        ))}
      </section>

      <section className="my-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-surface-1 border border-brand-border/60 space-y-3">
          <div className="flex items-center gap-2 text-accent font-mono text-xs font-bold uppercase">
            <Clock size={15} /> Timezone overlap
          </div>
          <p className="text-sm text-white/90">{data.timezoneOverlap}</p>
          <div className="flex items-center gap-2 text-accent font-mono text-xs font-bold uppercase pt-3">
            <CreditCard size={15} /> Payments
          </div>
          <p className="text-sm text-white/90">{data.currencySettlement}</p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-1 border border-brand-border/60 space-y-2.5">
          <h2 className="font-heading text-lg font-bold text-white mb-2">What we cover</h2>
          {data.keyTakeaways.map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-sm text-white/90">
              <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
              <span>{item}</span>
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

      <section className="my-12 max-w-4xl">
        <h2 className="font-heading text-2xl font-bold text-white mb-4">{data.faqH2}</h2>
        <div className="space-y-3">
          {data.regionalFaqs.map((faq, idx) => {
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

      <section className="my-10 flex flex-wrap gap-2">
        {activeSlugs.map((slug) => {
          const item = OPTIMIZED_LOCATIONS[slug];
          return (
            <Link
              key={slug}
              to={`/locations/${slug}/`}
              className={`px-4 py-2 rounded-full text-xs font-mono border transition-colors ${
                slug === data.slug
                  ? 'bg-accent text-black border-accent font-bold'
                  : 'bg-surface-1 text-white border-brand-border/60 hover:border-accent'
              }`}
            >
              {item.flag} {item.country}
            </Link>
          );
        })}
      </section>

      <FreeDemoCta />
    </div>
  );
};
