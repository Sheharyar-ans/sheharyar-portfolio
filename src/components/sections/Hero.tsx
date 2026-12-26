import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Bot, Layers, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../../data/portfolioData';
import { trackConversionEvent } from '../../utils/analytics';

interface HeroProps {
  onOpenInquiry?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const pillars = [
    {
      title: 'Data Analytics',
      tools: 'Power BI, SQL, Excel',
      desc: 'KPI dashboards and automated SQL reporting that replace manual spreadsheet work.',
      to: '/services/data-analytics-power-bi/',
      icon: BarChart3,
    },
    {
      title: 'AI Automation and Agentic AI',
      tools: 'n8n, Make, Zapier, voice agents',
      desc: 'Workflows, AI receptionists, and chatbots that answer leads and cut manual workload by 30 to 60 percent.',
      to: '/services/workflow-automation-n8n/',
      icon: Bot,
    },
    {
      title: 'WordPress and WooCommerce',
      tools: 'WordPress, Elementor, WooCommerce',
      desc: 'Fast custom sites, stores, and plugin builds with 40% faster page loads.',
      to: '/services/custom-wordpress-development/',
      icon: Layers,
    },
  ];

  return (
    <section className="relative w-full bg-[#080808] pt-24 sm:pt-28 pb-12 sm:pb-16 px-5 sm:px-8 border-b border-white/[0.08] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-1/4 w-[420px] h-[420px] rounded-full bg-accent/[0.08] blur-[140px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Clear buyer-focused headline, numbers, and single CTA */}
          <div className="lg:col-span-8 text-left space-y-5">
            <span className="inline-block font-mono text-[11px] tracking-[0.18em] text-accent uppercase px-3 py-1 rounded-full bg-accent/10 border border-accent/25">
              Data Analyst and AI Automation Developer
            </span>

            <h1 className="font-heading font-black text-white tracking-tight leading-[1.06] text-3xl sm:text-5xl lg:text-[3.35rem] max-w-3xl">
              Dashboards, AI agents and WordPress sites that do the work for you.
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#D7E2EA] leading-relaxed max-w-2xl">
              1,200+ WordPress projects, 20 n8n automation projects, 5+ years, clients in US, UK,
              Dubai, Canada, Australia.
            </p>

            <p className="text-xs sm:text-sm font-mono text-brand-muted">
              Open to remote work worldwide and relocation to Dubai, UAE.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/free-demo/"
                className="px-7 py-3.5 rounded-full bg-accent text-black hover:bg-white transition-colors font-mono text-xs font-bold tracking-[0.12em] uppercase inline-flex items-center gap-2 shadow-[0_0_24px_rgba(250,204,21,0.28)]"
              >
                <span>Get a free demo</span>
                <ArrowRight size={14} />
              </Link>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                onClick={() => trackConversionEvent('email_click', { location: 'hero' })}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-surface-1 text-white border border-white/15 hover:border-accent transition-colors font-mono text-xs"
              >
                <Mail size={14} className="text-accent" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Right: Clean fast-loading portrait */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-[220px] sm:w-[270px] lg:w-[300px]">
              <img
                src="/assets/images/sheharyar-portrait-nobg.webp"
                alt="Sheharyar Siraj, data analyst and AI automation developer"
                width={300}
                height={300}
                fetchPriority="high"
                decoding="async"
                className="w-full h-auto object-contain drop-shadow-[0_18px_45px_rgba(0,0,0,0.85)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#080808] to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Three Service Blocks above the fold */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.title}
                to={pillar.to}
                className="group p-5 sm:p-6 rounded-2xl bg-surface-1/90 border border-white/[0.1] hover:border-accent/50 transition-colors flex flex-col justify-between gap-3 text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="p-2 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                      <Icon size={18} />
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-brand-muted group-hover:text-accent group-hover:translate-x-1 transition-all"
                    />
                  </div>
                  <h2 className="font-heading text-lg font-bold text-white group-hover:text-accent transition-colors">
                    {pillar.title}
                  </h2>
                  <p className="text-xs font-mono text-accent mt-1">{pillar.tools}</p>
                  <p className="text-sm text-brand-secondary leading-relaxed mt-2">{pillar.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
