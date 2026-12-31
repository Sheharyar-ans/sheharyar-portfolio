import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../components/sections/Hero';
import { TrustMetrics } from '../components/sections/TrustMetrics';
import { Services } from '../components/sections/Services';
import { CaseStudies } from '../components/sections/CaseStudies';
import { WordPressShowcase } from '../components/sections/WordPressShowcase';
import { DashboardShowcase } from '../components/sections/DashboardShowcase';
import { Process } from '../components/sections/Process';
import { AeoFaq } from '../components/sections/AeoFaq';
import { CtaContact } from '../components/sections/CtaContact';
import { SEOHead } from '../components/seo/SEOHead';
import { CaseStudy } from '../data/portfolioData';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface HomePageProps {
  onOpenInquiry: () => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectCaseStudy,
}) => {
  const homeSchema = generateSchemaGraph('/');

  return (
    <>
      <SEOHead
        title="Sheharyar Siraj | AI Product Engineer, Agentic Workflow Architect & Data Analyst"
        description="AI agent developer & data analyst: agentic workflows, voice AI agents, RAG chatbots, n8n, vibe coding, Power BI dashboards, SQL & Excel automation."
        canonicalUrl="https://sheharyarsiraj.com/"
        schema={homeSchema}
      />
      <Hero />
      {/* Three Core Positioning Pillars */}
      <section className="py-12 md:py-16 bg-[#080808] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            to="/services/ai-product-engineering/"
            className="group p-6 rounded-2xl bg-[#0e0e10] border border-white/[0.08] hover:border-accent/50 transition-colors flex flex-col justify-between gap-4 text-left"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase block mb-2">
                Pillar 01
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-black text-white group-hover:text-accent transition-colors leading-snug">
                AI Product Engineer
              </h2>
              <p className="text-sm text-brand-secondary leading-relaxed mt-2">
                AI SaaS MVPs, vibe coding with Claude Code, AI website development, fixing and launching vibe coded apps, and Lovable to WordPress conversions.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-accent">
              <span>Explore AI product builds</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          <Link
            to="/services/workflow-automation-n8n/"
            className="group p-6 rounded-2xl bg-[#0e0e10] border border-white/[0.08] hover:border-accent/50 transition-colors flex flex-col justify-between gap-4 text-left"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase block mb-2">
                Pillar 02
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-black text-white group-hover:text-accent transition-colors leading-snug">
                Agentic Workflow Architect
              </h2>
              <p className="text-sm text-brand-secondary leading-relaxed mt-2">
                Autonomous AI agents with LangGraph, n8n, Make.com, and Zapier automation, voice AI receptionists with Vapi and Twilio, RAG chatbots, custom MCP servers, and WhatsApp automation.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-accent">
              <span>Explore agentic automation</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          <Link
            to="/services/data-analytics-power-bi/"
            className="group p-6 rounded-2xl bg-[#0e0e10] border border-white/[0.08] hover:border-accent/50 transition-colors flex flex-col justify-between gap-4 text-left"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase block mb-2">
                Pillar 03
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-black text-white group-hover:text-accent transition-colors leading-snug">
                Data Analyst: Power BI, SQL, Excel, Python
              </h2>
              <p className="text-sm text-brand-secondary leading-relaxed mt-2">
                Power BI dashboards, SQL reporting, Excel automation, Excel data cleaning, PDF to Excel conversion, and Python business intelligence reporting.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-accent">
              <span>Explore data analytics</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </section>
      <TrustMetrics />
      {/* Selected work order: dashboards first, then automation, then websites */}
      <DashboardShowcase
        title="Selected dashboards and data work"
        subtitle="Power BI dashboards, Excel models, SQL reporting, and Python machine learning projects."
        maxItems={3}
        viewAllHref="/case-studies/"
      />
      <CaseStudies
        onSelectCaseStudy={onSelectCaseStudy}
        maxItems={3}
        viewAllHref="/case-studies/"
      />
      <WordPressShowcase
        title="Selected WordPress and WooCommerce builds"
        subtitle="Fast WordPress sites and WooCommerce stores. Speculative redesign demos are clearly labeled as Sample build."
        maxItems={4}
        viewAllHref="/case-studies/"
      />
      <Services />
      <Process />
      <AeoFaq />
      <CtaContact />
    </>
  );
};
