import React from 'react';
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
        title="Sheharyar Siraj | AI Product Engineer & Agentic Workflow Architect"
        description="AI agent developer building agentic workflows, voice AI agents, RAG chatbots and complete AI products with n8n, LangGraph and vibe coding for agencies and businesses in the US, UK and Gulf."
        canonicalUrl="https://sheharyarsiraj.com/"
        schema={homeSchema}
      />
      <Hero />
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
