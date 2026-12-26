import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { CONTACT_INFO } from '../data/portfolioData';
import { trackConversionEvent } from '../utils/analytics';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface PricingPageProps {
  onOpenInquiry?: () => void;
}

const PRICING_TIERS = [
  {
    name: 'WordPress and WooCommerce Website',
    startingPrice: 'Starting quote after free demo',
    timeline: 'Quoted by page count and features',
    description:
      'Custom WordPress sites, Elementor builds, Figma-to-WordPress conversion, plugin fixes, WooCommerce stores, and speed work targeting 40% faster page loads.',
    includes: [
      'Mobile-ready layout built with WordPress, Elementor, or custom PHP',
      'Clean contact forms and WhatsApp or CRM hookup',
      'Speed and Core Web Vitals tuning',
      'Handover notes so your team can edit pages safely',
    ],
    link: '/services/custom-wordpress-development/',
    linkLabel: 'See WordPress service',
  },
  {
    name: 'n8n, Make.com and Zapier Automation',
    startingPrice: 'Starting quote after free demo',
    timeline: 'Quoted by number of steps and apps',
    description:
      'Lead follow-up workflows, CRM sync, invoice routing, and error alerts that help cut manual workload by 30 to 60 percent.',
    includes: [
      'Workflow build in n8n, Make.com, or Zapier',
      'Testing with real sample records before go-live',
      'Error alert notifications so nothing fails quietly',
      'Clear walkthrough video and ownership of all credentials',
    ],
    link: '/services/workflow-automation-n8n/',
    linkLabel: 'See n8n automation service',
  },
  {
    name: 'Power BI, SQL and Excel Dashboard',
    startingPrice: 'Starting quote after free demo',
    timeline: 'Quoted by data sources and KPI views',
    description:
      'Turn scattered spreadsheets and database exports into clear Power BI KPI dashboards, SQL views, and automated Excel reports.',
    includes: [
      'Data cleaning and model setup (Power Query, SQL, or Python)',
      'Interactive Power BI or Excel KPI dashboard pages',
      'Scheduled refresh setup where your tools support it',
      'Plain-English guide to every chart and filter',
    ],
    link: '/services/data-analytics-power-bi/',
    linkLabel: 'See Power BI service',
  },
  {
    name: 'AI Receptionist and AI Voice Agent',
    startingPrice: 'Starting quote after free demo',
    timeline: 'Quoted by call flows and calendar sync',
    description:
      'Phone answering and lead qualification agents built on Vapi, Retell, ElevenLabs, and Twilio for clinics, real estate teams, and small businesses.',
    includes: [
      'Call script, prompt rules, and FAQ grounding',
      'Calendar booking and CRM or webhook logging',
      'Human call transfer fallback for urgent callers',
      'Test calls before going live on your business number',
    ],
    link: '/services/ai-voice-agents/',
    linkLabel: 'See AI receptionist service',
  },
];

export const PricingPage: React.FC<PricingPageProps> = () => {
  const pageSchema = generateSchemaGraph('/pricing/');

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto">
      <SEOHead
        title="Pricing and Guarantee | Sheharyar Siraj"
        description="Transparent pricing model for WordPress websites, n8n automation, Power BI dashboards, and AI receptionists. Pay on approval with a 10-day guarantee."
        canonicalUrl="https://sheharyarsiraj.com/pricing/"
        schema={pageSchema}
      />

      <Breadcrumbs items={[{ label: 'PRICING' }]} />

      <div className="mt-8 max-w-3xl space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent font-mono text-xs font-bold uppercase tracking-wider">
          TRANSPARENT PRICING MODEL
        </span>
        <h1 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]">
          Simple fixed pricing with pay on approval
        </h1>
        <p className="text-brand-secondary text-base sm:text-lg leading-relaxed">
          Every project is scoped as a fixed price after a free demo, so you know the exact cost
          before work starts. You review the finished build and pay on approval. Every build is
          backed by a 10-day guarantee.
        </p>
        <p className="text-xs font-mono text-brand-muted">
          Exact starting prices are confirmed with you after reviewing your scope in the free demo.
        </p>
      </div>

      {/* Guarantee Banner */}
      <div className="mt-8 p-6 rounded-2xl bg-accent/[0.06] border border-accent/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck size={22} className="text-accent shrink-0 mt-0.5" />
          <div>
            <h2 className="font-heading text-lg font-bold text-white">
              Pay on approval and 10-day guarantee
            </h2>
            <p className="text-sm text-brand-secondary mt-1">
              You see a working demo first. Full delivery comes with 10 days of fixes after launch
              if anything we built stops working as agreed.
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

      {/* Four Core Pricing Cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {PRICING_TIERS.map((tier) => (
          <article
            key={tier.name}
            className="p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <h2 className="font-heading text-2xl font-bold text-white">{tier.name}</h2>
              <div className="inline-block px-3 py-1 rounded-lg bg-bg border border-brand-border text-accent font-mono text-xs font-bold">
                {tier.startingPrice}
              </div>
              <p className="text-xs font-mono text-brand-muted">{tier.timeline}</p>
              <p className="text-sm text-brand-secondary leading-relaxed">{tier.description}</p>
              <ul className="space-y-2 pt-2">
                {tier.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-white/90">
                    <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-brand-border/50">
              <Link to={tier.link} className="text-xs font-mono text-brand-secondary hover:text-accent underline">
                {tier.linkLabel}
              </Link>
              <Link
                to="/free-demo/"
                className="px-4 py-2 rounded-full bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
              >
                Get a free demo
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* How payment works */}
      <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/70">
        <h2 className="font-heading text-2xl font-bold text-white mb-4">How pricing works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-sm">
          {[
            { step: '01', title: 'Call', desc: 'Short chat or email about your goal and current tools.' },
            { step: '02', title: 'Demo', desc: 'Free sample build or walkthrough showing the approach.' },
            { step: '03', title: 'Build', desc: 'Fixed-price build with clear milestones and testing.' },
            { step: '04', title: 'Handover', desc: 'Pay on approval, full ownership, and 10-day guarantee.' },
          ].map((item) => (
            <div key={item.step} className="p-4 rounded-2xl bg-bg border border-brand-border/60">
              <div className="font-mono text-xs font-bold text-accent mb-1">{item.step}</div>
              <div className="font-heading font-bold text-white mb-1">{item.title}</div>
              <p className="text-xs text-brand-secondary leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Single CTA Block */}
      <div className="mt-12 p-8 rounded-3xl bg-surface-1 border border-accent/25 text-center space-y-4">
        <h2 className="font-heading text-2xl sm:text-3xl font-black text-white">
          Want a fixed price for your project?
        </h2>
        <p className="text-sm sm:text-base text-brand-secondary max-w-xl mx-auto">
          Send what you want built. I will reply with a free demo plan and a clear fixed quote.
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
