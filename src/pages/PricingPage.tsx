import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronUp, Info, Mail, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { CONTACT_INFO } from '../data/portfolioData';
import {
  PRICING_GROUPS,
  PRICING_FAQS,
  PRICING_POLICY_NOTE,
  THIRD_PARTY_COSTS_NOTE,
} from '../data/pricingData';
import { trackConversionEvent } from '../utils/analytics';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface PricingPageProps {
  onOpenInquiry?: () => void;
}

export const PricingPage: React.FC<PricingPageProps> = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const pageSchema = generateSchemaGraph('/pricing/');

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto">
      <SEOHead
        title="AI Automation, Voice AI and Data Analytics Pricing | Sheharyar Siraj"
        description="Transparent USD starting prices for AI voice receptionists, n8n workflows, RAG chatbots, SaaS MVPs, Power BI dashboards, Excel automation, and WordPress. Free demo first, pay on approval."
        canonicalUrl="https://sheharyarsiraj.com/pricing/"
        schema={pageSchema}
      />

      <Breadcrumbs items={[{ label: 'PRICING' }]} />

      <header className="mt-8 max-w-4xl space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent font-mono text-xs font-bold uppercase tracking-wider">
          TRANSPARENT STARTING PRICES (USD)
        </span>
        <h1 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]">
          Transparent starting prices. Free demo first, pay on approval.
        </h1>
        <p className="text-brand-secondary text-base sm:text-lg leading-relaxed">
          {PRICING_POLICY_NOTE}
        </p>
        <p className="text-xs sm:text-sm font-mono text-brand-muted flex items-start gap-2">
          <Info size={15} className="text-accent shrink-0 mt-0.5" />
          <span>{THIRD_PARTY_COSTS_NOTE}</span>
        </p>
      </header>

      {/* Guarantee Banner */}
      <div className="mt-8 p-6 rounded-2xl bg-accent/[0.06] border border-accent/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck size={22} className="text-accent shrink-0 mt-0.5" />
          <div>
            <h2 className="font-heading text-lg font-bold text-white">
              Free demo first, pay on approval, 10-day guarantee
            </h2>
            <p className="text-sm text-brand-secondary mt-1">
              You see a working demo before paying. Full delivery includes a 10-day post-launch
              guarantee for anything built inside the agreed scope.
            </p>
          </div>
        </div>
        <Link
          to="/free-demo/"
          className="px-5 py-3 rounded-full bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors shrink-0 inline-flex items-center gap-2"
        >
          <span>Get a free demo</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Grouped Pricing by Pillar */}
      <div className="mt-14 space-y-14">
        {PRICING_GROUPS.map((group) => (
          <section key={group.id} id={group.id} className="space-y-5">
            <div className="border-b border-brand-border/60 pb-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
                {group.pillar}
              </h2>
              <p className="text-sm sm:text-base text-brand-secondary mt-1">{group.tagline}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {group.items.map((item) => (
                <article
                  key={item.id}
                  className="p-6 rounded-3xl bg-surface-1 border border-brand-border/70 hover:border-accent/40 transition-colors flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <h3 className="font-heading text-xl font-bold text-white leading-snug">
                      {item.name}
                    </h3>
                    <div className="inline-block px-3 py-1 rounded-lg bg-bg border border-accent/30 text-accent font-mono text-sm font-bold">
                      {item.priceDisplay}
                    </div>
                    <p className="text-sm text-brand-secondary leading-relaxed">{item.scope}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-brand-border/50">
                    {item.servicePath && item.serviceLabel && (
                      <Link
                        to={item.servicePath}
                        className="text-xs font-mono text-brand-secondary hover:text-accent underline"
                      >
                        {item.serviceLabel}
                      </Link>
                    )}
                    <Link
                      to="/free-demo/"
                      className="px-4 py-2 rounded-full bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Get a free demo</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* How payment works */}
      <section className="mt-16 p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70">
        <h2 className="font-heading text-2xl font-bold text-white mb-4">How pricing works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-sm">
          {[
            { step: '01', title: 'Call', desc: 'Short chat or email about your goal and current tools.' },
            { step: '02', title: 'Demo', desc: 'Free sample build or walkthrough showing the approach.' },
            { step: '03', title: 'Build', desc: 'Fixed quote confirmed after demo, built and tested.' },
            { step: '04', title: 'Handover', desc: 'Pay on approval, full ownership, and 10-day guarantee.' },
          ].map((item) => (
            <div key={item.step} className="p-4 rounded-2xl bg-bg border border-brand-border/60">
              <div className="font-mono text-xs font-bold text-accent mb-1">{item.step}</div>
              <div className="font-heading font-bold text-white mb-1">{item.title}</div>
              <p className="text-xs text-brand-secondary leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="mt-16 max-w-4xl">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">
          Frequently asked questions about pricing
        </h2>
        <p className="text-sm text-brand-secondary mb-6">
          Direct answers on AI receptionist costs, n8n workflows, Power BI dashboards, payment terms,
          and third-party usage.
        </p>
        <div className="space-y-3">
          {PRICING_FAQS.map((faq, idx) => {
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

      {/* Single CTA Block */}
      <div className="mt-14 p-8 rounded-3xl bg-surface-1 border border-accent/25 text-center space-y-4">
        <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
          Want a fixed price for your project?
        </h2>
        <p className="text-sm sm:text-base text-brand-secondary max-w-xl mx-auto">
          Send what you want built. I will reply with a free demo plan and a final fixed quote.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            to="/free-demo/"
            className="px-7 py-3.5 rounded-full bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-2"
          >
            <span>Get a free demo</span>
            <ArrowRight size={14} />
          </Link>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            onClick={() => trackConversionEvent('email_click', { location: 'pricing_cta' })}
            className="inline-flex items-center gap-2 text-sm font-mono text-white hover:text-accent"
          >
            <Mail size={15} className="text-accent" />
            <span>{CONTACT_INFO.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
