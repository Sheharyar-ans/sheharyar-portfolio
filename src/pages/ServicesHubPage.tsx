import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { FreeDemoCta } from '../components/sections/FreeDemoCta';
import { OPTIMIZED_SUB_SERVICES, OPTIMIZED_WHITE_LABEL } from '../data/optimizedServices';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface ServicesHubPageProps {
  onOpenInquiry?: () => void;
}

export const ServicesHubPage: React.FC<ServicesHubPageProps> = () => {
  const pageSchema = generateSchemaGraph('/services/');
  const services = Object.values(OPTIMIZED_SUB_SERVICES);
  const portals = Object.values(OPTIMIZED_WHITE_LABEL);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto">
      <SEOHead
        title="AI Product Engineering, Agentic Automation & Data Analytics Services | Sheharyar Siraj"
        description="AI product engineering, agentic workflow automation, voice AI receptionists, RAG chatbots, MCP servers, WhatsApp automation, Power BI dashboards, SQL, Excel automation, and WordPress services."
        canonicalUrl="https://sheharyarsiraj.com/services/"
        schema={pageSchema}
      />

      <Breadcrumbs items={[{ label: 'SERVICES' }]} />

      <header className="mt-8 max-w-4xl space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent font-mono text-xs font-bold uppercase tracking-wider">
          ALL SERVICES
        </span>
        <h1 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]">
          AI product engineering, agentic workflow automation and data analytics services
        </h1>
        <p className="text-base sm:text-lg text-brand-secondary leading-relaxed">
          AI Product Engineer, Agentic Workflow Architect &amp; Data Analyst delivering AI SaaS MVPs,
          n8n automations, voice AI receptionists, RAG chatbots, MCP servers, WhatsApp automation,
          Power BI dashboards, SQL reporting, Excel automation, and WordPress builds.
        </p>
      </header>

      <section className="my-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((svc) => (
          <Link
            key={svc.slug}
            to={`/services/${svc.slug}/`}
            className="group p-6 rounded-3xl bg-surface-1 border border-brand-border/70 hover:border-accent/50 transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-accent uppercase font-bold">{svc.badge}</span>
              <h2 className="font-heading text-xl font-bold text-white group-hover:text-accent transition-colors">
                {svc.title}
              </h2>
              <p className="text-sm text-brand-secondary leading-relaxed">{svc.shortDesc}</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-brand-border/40 text-xs font-mono text-accent">
              <span>View service</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </section>

      <section className="my-12">
        <h2 className="font-heading text-2xl font-bold text-white mb-4">White label agency portals</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {portals.map((p) => (
            <Link
              key={p.slug}
              to={`/white-label/${p.slug}/`}
              className="group p-6 rounded-3xl bg-surface-1 border border-brand-border/70 hover:border-accent/50 transition-colors"
            >
              <div className="text-[10px] font-mono text-accent uppercase mb-1">{p.targetAudience}</div>
              <div className="font-heading text-xl font-bold text-white group-hover:text-accent mb-2">
                {p.title}
              </div>
              <p className="text-sm text-brand-secondary">{p.aeoDirectAnswer}</p>
            </Link>
          ))}
        </div>
      </section>

      <FreeDemoCta />
    </div>
  );
};
