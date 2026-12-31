import React from 'react';
import { 
  ArrowUpRight, 
  Award, 
  CheckCircle2, 
  ShieldCheck, 
  MapPin, 
  Calendar, 
  ExternalLink, 
  Briefcase, 
  Terminal, 
  Code2, 
  GraduationCap, 
  TrendingUp, 
  Sparkles, 
  Cpu, 
  Check, 
  Layers 
} from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { AeoDirectAnswer } from '../components/seo/AeoDirectAnswer';
import { FreeDemoCta } from '../components/sections/FreeDemoCta';
import { 
  CONTACT_INFO, 
  METRICS, 
  TIMELINE, 
  CERTIFICATIONS, 
  EDUCATION, 
  REAL_RESULTS_DELIVERED, 
  TECH_CATEGORIES 
} from '../data/portfolioData';

interface AboutPageProps {
  onOpenInquiry: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenInquiry }) => {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': 'https://sheharyarsiraj.com/about/#profilepage',
    url: 'https://sheharyarsiraj.com/about/',
    name: 'About Sheharyar Siraj | AI Product Engineer, Agentic Workflow Architect & Data Analyst',
    mainEntity: {
      '@type': 'Person',
      '@id': 'https://sheharyarsiraj.com/#person',
      name: 'Sheharyar Siraj',
      jobTitle: 'AI Product Engineer, Agentic Workflow Architect & Data Analyst',
      email: 'sheharyar@sheharyarsiraj.com',
      telephone: '+923132080033',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Karachi',
        addressRegion: 'Sindh',
        addressCountry: 'Pakistan'
      },
      sameAs: [
        'https://www.linkedin.com/in/sheharyar-siraj/',
        'https://www.upwork.com/freelancers/sheharyarsiraj',
        'https://www.fiverr.com/sellers/mr_shehary/'
      ],
      alumniOf: [
        {
          '@type': 'EducationalOrganization',
          name: 'Virtual University of Pakistan',
          url: 'https://www.vu.edu.pk/'
        },
        {
          '@type': 'EducationalOrganization',
          name: 'Sir Syed University of Engineering & Technology (SSUET)',
          url: 'https://www.ssuet.edu.pk/'
        }
      ],
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Networking Academy Learn-A-Thon 2022',
          credentialCategory: 'Professional Certification',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Cisco Networking Academy'
          }
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'AI for App Building & Development Workflows',
          credentialCategory: 'Professional Certification'
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'AI for Data Analysis & Automation',
          credentialCategory: 'Professional Certification'
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'AI for Content Creation',
          credentialCategory: 'Professional Certification'
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Google Cloud Vertex AI Certified Specialist',
          credentialCategory: 'Professional Certification',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Google Cloud',
            url: 'https://cloud.google.com/'
          }
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Anthropic AI Fluency & Prompt Engineering Certification',
          credentialCategory: 'Professional Certification',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Anthropic',
            url: 'https://www.anthropic.com/'
          }
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Cisco Certified CyberOps Associate',
          credentialCategory: 'Professional Certification',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Cisco Systems',
            url: 'https://www.cisco.com/'
          }
        }
      ],
      knowsAbout: [
        'Agentic AI Workflows & Autonomous Tool Calling',
        'Full-Stack Vibe Coding with LLMs',
        'WordPress VIP & Custom Theme Architecture',
        'WooCommerce Systems Engineering & Custom Gateways',
        'Elementor Pro Advanced Design Systems',
        'Conversational AI Voice Agents (Vapi, ElevenLabs, Retell AI)',
        'Vector Search & RAG Knowledge Bases (Pinecone)',
        'Event-Driven Workflow Automation (n8n, Make.com)',
        'Power BI Dashboards, DAX & Executive Business Intelligence',
        'Excel Automation, Data Cleaning & Automated Reporting',
        'Data Analytics & Data Visualization',
        'Python Data Science, SQL ETL Pipelines & Predictive Analytics',
        'Technical SEO, Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO)',
        'WordPress Security Hardening & Malware Recovery'
      ]
    }
  };

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 max-w-7xl mx-auto">
      <SEOHead
        title="About Sheharyar Siraj | AI Product Engineer, Agentic Workflow Architect & Data Analyst"
        description="AI Product Engineer, Agentic Workflow Architect & Data Analyst delivering AI products, agentic workflows, voice AI agents, Power BI dashboards, SQL reporting, and Excel automation."
        canonicalUrl="https://sheharyarsiraj.com/about/"
        schema={aboutSchema}
      />

      <Breadcrumbs items={[{ label: 'ABOUT & CREDENTIALS' }]} />

      {/* Hero Header */}
      <div className="mt-8 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs font-bold uppercase tracking-wider mb-4">
          <Award size={14} />
          <span>AI PRODUCT ENGINEER, AGENTIC WORKFLOW ARCHITECT &amp; DATA ANALYST</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
          AI Product Engineer, Agentic Workflow Architect &amp; <span className="text-accent">Data Analyst</span>
        </h1>
        <p className="text-brand-secondary text-base sm:text-xl max-w-4xl leading-relaxed font-body">
          I work across three core pillars: building complete AI products end to end, architecting agentic automation workflows, and delivering practical Data Analytics with SQL, Power BI, Excel automation, and Python. Backed by a 3-month data analytics internship, 5+ years of commercial work, 1,200+ WordPress projects, and 20 n8n automation projects, I help businesses and agencies in the US, UK, Dubai, Canada, Australia, and Europe replace manual work with reliable systems.
        </p>

        {/* Relocation & Status Banner */}
        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className="px-3 py-1 rounded-md bg-accent/15 border border-accent/30 text-accent flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            OPEN TO REMOTE WORK WORLDWIDE &amp; RELOCATION TO DUBAI, UAE
          </span>
          <span className="px-3 py-1 rounded-md bg-surface-2 border border-brand-border/60 text-white flex items-center gap-1.5">
            <MapPin size={13} className="text-accent" />
            Karachi, Pakistan
          </span>
          <span className="px-3 py-1 rounded-md bg-surface-2 border border-brand-border/60 text-white flex items-center gap-1.5">
            <Briefcase size={13} className="text-accent" />
            White-Label AI Automation &amp; Custom Projects
          </span>
        </div>
      </div>

      {/* AEO Direct Answer */}
      <AeoDirectAnswer
        summary="Sheharyar Siraj is an AI Product Engineer, Agentic Workflow Architect & Data Analyst with 5+ years of commercial experience, a 3-month data analytics internship, 1,200+ WordPress projects, and 20 n8n automation projects delivered worldwide. His three core pillars cover AI product engineering (AI SaaS MVPs, vibe coding, Claude Code), agentic workflow automation (n8n, Make.com, Zapier, LangGraph, Vapi/Twilio voice AI, RAG chatbots, MCP servers, WhatsApp automation), and data analytics (SQL, Power BI dashboards, Excel automation, data cleaning, and Python)."
        keyTakeaways={[
          'AI Product Engineer: end-to-end AI SaaS MVPs, vibe coding with Claude Code, AI website development, and Lovable to WordPress conversions.',
          'Agentic Workflow Architect: n8n, Make.com, Zapier, LangGraph agents, Vapi/Twilio voice AI receptionists, RAG chatbots, MCP servers, and WhatsApp automation.',
          'Data Analyst: SQL reporting, Power BI dashboards, Excel automation, data cleaning, Python analytics, and a 3-month data analytics internship.',
          'Open to remote work worldwide and relocation to Dubai, UAE.'
        ]}
        badge="AEO PROFILE SUMMARY: SHEHARYAR SIRAJ"
      />

      {/* Three Core Pillars Equal Weight Breakdown */}
      <div className="my-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-brand-border/70 space-y-3">
          <div className="text-xs font-mono font-bold text-accent uppercase tracking-wider">Pillar 01</div>
          <h2 className="font-heading text-xl font-bold text-white">AI Product Engineer</h2>
          <p className="text-sm text-brand-secondary leading-relaxed">
            I ship complete AI products and startup MVPs using React, TypeScript, Python, Claude Code, and vibe coding workflows. That includes fixing and launching vibe coded apps, adding production LLM features, and converting Lovable prototypes to WordPress.
          </p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-brand-border/70 space-y-3">
          <div className="text-xs font-mono font-bold text-accent uppercase tracking-wider">Pillar 02</div>
          <h2 className="font-heading text-xl font-bold text-white">Agentic Workflow Architect</h2>
          <p className="text-sm text-brand-secondary leading-relaxed">
            I build autonomous AI agents with LangGraph, n8n, Make.com, and Zapier across 20 n8n automation projects that cut manual workload by 30 to 60 percent. Services include voice AI receptionists (Vapi, Twilio), RAG chatbots, custom MCP servers, and WhatsApp automation.
          </p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-brand-border/70 space-y-3">
          <div className="text-xs font-mono font-bold text-accent uppercase tracking-wider">Pillar 03</div>
          <h2 className="font-heading text-xl font-bold text-white">Data Analyst</h2>
          <p className="text-sm text-brand-secondary leading-relaxed">
            Grounded in a 3-month data analytics internship and real reporting engagements, I build Power BI dashboards, SQL reporting views, Excel automation, Excel data cleaning pipelines, PDF to Excel workflows, and Python analytics models that give owners clear KPI visibility every morning.
          </p>
        </div>
      </div>

      {/* Visual Workstation & Engineering Laboratory Banner (0 CLS / Responsive 16:9) */}
      <div className="my-10 w-full aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden border border-brand-border/80 shadow-2xl relative bg-surface-1 group">
        <img
          src="/assets/images/sheharyar-engineering-lab-workstation.webp"
          alt="Sheharyar Siraj systems engineering workstation and development laboratory with dual code editors and enterprise monitoring terminals"
          width="1200"
          height="675"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
        <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 flex items-center gap-2">
          <span className="px-3 py-1 rounded-lg bg-surface-1/90 border border-accent/40 text-accent font-mono text-[11px] font-bold uppercase tracking-wider backdrop-blur-md">
            ENGINEERING LAB • 1,200+ GLOBAL DEPLOYMENTS
          </span>
        </div>
      </div>

      {/* Real Results Delivered Highlight Strip */}
      <div className="my-16">
        <div className="mb-8">
          <span className="text-xs font-mono text-accent tracking-widest uppercase block mb-1">
            VERIFIED BUSINESS OUTCOMES
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
            Real Quantified Results Delivered
          </h2>
          <p className="content-capsule text-sm sm:text-base text-white/95 font-medium leading-relaxed my-3 p-4 rounded-xl bg-accent/[0.04] border border-accent/20">
            Sheharyar Siraj delivers measurable enterprise software benchmarks worldwide, achieving up to 60% manual process automation, 40% page speed acceleration, and sub-1-second Largest Contentful Paint across 1,200+ completed deployments for clients in North America, Europe, and the Middle East.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {REAL_RESULTS_DELIVERED.map((res, idx) => (
            <div 
              key={idx} 
              className="glass-panel p-6 rounded-2xl border border-brand-border/70 hover:border-accent/40 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-accent px-2 py-0.5 rounded bg-accent/10 border border-accent/20">
                    {res.category}
                  </span>
                  <TrendingUp size={16} className="text-accent group-hover:scale-110 transition-transform" />
                </div>
                <div className="font-heading text-2xl sm:text-3xl font-black text-white group-hover:text-accent transition-colors mb-2">
                  {res.metric}
                </div>
                <h3 className="font-heading text-sm font-bold text-white mb-2 leading-snug">
                  {res.title}
                </h3>
              </div>
              <p className="text-xs text-brand-secondary font-body leading-relaxed mt-2 border-t border-brand-border/40 pt-3">
                {res.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-12">
        {METRICS.map((metric, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-2xl border border-brand-border/60 text-center">
            <div className="font-heading text-3xl sm:text-4xl font-extrabold text-accent mb-1 tracking-tight">
              {metric.value}{metric.suffix}
            </div>
            <div className="font-mono text-[11px] font-bold text-white uppercase tracking-wider">
              {metric.label}
            </div>
          </div>
        ))}
      </div>

      {/* Philosophy Grid */}
      <div className="my-16">
        <div className="mb-8">
          <span className="text-xs font-mono text-accent tracking-widest uppercase block mb-1">
            CORE PRINCIPLES
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
            Engineering & Architecture Philosophy
          </h2>
          <p className="content-capsule text-sm sm:text-base text-white/95 font-medium leading-relaxed my-3 p-4 rounded-xl bg-accent/[0.04] border border-accent/20">
            Modern software architecture demands clean, custom engineering over brittle plugin dependencies. Every web application and AI pipeline is built with deterministic TypeScript, decoupled WordPress VIP APIs, strict asynchronous queueing, and enterprise-grade security to ensure long-term scalability and zero operational downtime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-brand-border/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
              <Code2 className="text-accent" size={20} />
            </div>
            <h3 className="font-heading text-lg font-bold text-white">1. Clean Code Over Plugin Bloat</h3>
            <p className="text-xs sm:text-sm text-brand-secondary font-body leading-relaxed">
              We never stack 40+ bloated third-party plugins that slow down your website and introduce security risks. Every feature is written in clean, modern code, bespoke custom themes, or high-performance React interfaces.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-brand-border/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
              <Terminal className="text-accent" size={20} />
            </div>
            <h3 className="font-heading text-lg font-bold text-white">2. Connected Operational Systems</h3>
            <p className="text-xs sm:text-sm text-brand-secondary font-body leading-relaxed">
              A website should not be a static billboard. It must function as an operational machine: capturing leads, answering inquiries via AI voice & chat, and synchronizing CRMs in seconds via automated n8n workflows.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-brand-border/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
              <ShieldCheck className="text-accent" size={20} />
            </div>
            <h3 className="font-heading text-lg font-bold text-white">3. Dependable White-Label Partner</h3>
            <p className="text-xs sm:text-sm text-brand-secondary font-body leading-relaxed">
              For marketing, SEO, and web agencies needing senior engineering support, I work quietly behind the scenes under strict NDA while you maintain the client relationship and brand.
            </p>
          </div>
        </div>
      </div>

      {/* Verified Marketplace Proof Links */}
      <div className="my-16 p-8 rounded-2xl glass-panel border border-brand-border/60 bg-surface-1">
        <h3 className="font-heading text-lg font-bold text-white mb-2">
          Verified Marketplace Profiles & Public Track Record
        </h3>
        <p className="text-xs sm:text-sm text-brand-secondary mb-6 font-body">
          Inspect client reviews, completed contracts, ratings, and escrow-verified delivery records:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
          <a
            href={CONTACT_INFO.upwork}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-surface-2 border border-brand-border/60 hover:border-accent transition-all flex items-center justify-between group"
          >
            <div>
              <div className="font-bold text-white group-hover:text-accent">UPWORK PROFILE</div>
              <div className="text-[11px] text-accent">Top Rated • 5.0 Star • Active Escrow</div>
            </div>
            <ExternalLink size={14} className="text-brand-muted group-hover:text-accent" />
          </a>

          <a
            href={CONTACT_INFO.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-surface-2 border border-brand-border/60 hover:border-accent transition-all flex items-center justify-between group"
          >
            <div>
              <div className="font-bold text-white group-hover:text-accent">FIVERR PROFILE</div>
              <div className="text-[11px] text-accent">5-Star Reviews • Speed & Custom Code</div>
            </div>
            <ExternalLink size={14} className="text-brand-muted group-hover:text-accent" />
          </a>

          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-surface-2 border border-brand-border/60 hover:border-accent transition-all flex items-center justify-between group"
          >
            <div>
              <div className="font-bold text-white group-hover:text-accent">LINKEDIN PROFILE</div>
              <div className="text-[11px] text-accent">Professional Network • Recommendations</div>
            </div>
            <ExternalLink size={14} className="text-brand-muted group-hover:text-accent" />
          </a>
        </div>
      </div>

      {/* Technical Skills Matrix */}
      <div className="my-16">
        <div className="mb-8">
          <span className="text-xs font-mono text-accent tracking-widest uppercase block mb-1">
            SKILLS & ARCHITECTURE DOMAINS
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
            Core Technical Capabilities
          </h2>
          <p className="content-capsule text-sm sm:text-base text-white/95 font-medium leading-relaxed my-3 p-4 rounded-xl bg-accent/[0.04] border border-accent/20">
            Core technical competencies span enterprise decoupled WordPress engineering, sub-600ms conversational AI voice agents, contextual RAG vector pipelines, self-hosted n8n cluster automations, and high-concurrency WooCommerce infrastructure. Every component is rigorously tested for sub-second latency, security hardening, and high-volume transaction throughput.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_CATEGORIES.map((cat, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl border border-brand-border/60">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-brand-border/40">
                <Cpu size={16} className="text-accent" />
                <h3 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                  {cat.category}
                </h3>
              </div>
              <ul className="space-y-2">
                {cat.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-start gap-2 text-xs text-brand-secondary font-body">
                    <Check size={14} className="text-accent shrink-0 mt-0.5" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Career Timeline */}
      <div className="my-16">
        <div className="mb-8">
          <span className="text-xs font-mono text-accent tracking-widest uppercase block mb-1">
            EXPERIENCE MILESTONES
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
            Professional Timeline & Work History
          </h2>
          <p className="content-capsule text-sm sm:text-base text-white/95 font-medium leading-relaxed my-3 p-4 rounded-xl bg-accent/[0.04] border border-accent/20">
            Spanning more than five years of production software engineering, this timeline details progressive milestones from high-volume freelance client delivery to senior architectural leadership, international enterprise consulting, and white-label development partnerships across North America, the United Kingdom, Europe, and GCC regions.
          </p>
        </div>

        <div className="space-y-6">
          {TIMELINE.map((item, idx) => (
            <div key={idx} className="glass-panel p-6 sm:p-8 rounded-2xl border border-brand-border/60 hover:border-accent/40 transition-all">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-bold text-accent px-2.5 py-0.5 rounded bg-accent/10 border border-accent/25">
                  {item.year}
                </span>
                <span className="font-mono text-xs text-brand-muted flex items-center gap-1">
                  <MapPin size={12} className="text-accent" />
                  {item.location}
                </span>
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-white mb-1">
                {item.title}
              </h3>
              <div className="font-mono text-xs text-brand-secondary mb-3">
                {item.role} • <strong className="text-white">{item.company}</strong>
              </div>
              <p className="text-xs sm:text-sm text-brand-secondary font-body leading-relaxed mb-4">
                {item.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {item.highlights.map((hl, i) => (
                  <span key={i} className="text-[11px] font-mono px-2.5 py-1 rounded bg-surface-2 text-white border border-brand-border/40">
                    {hl}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <div className="my-16">
        <div className="mb-8">
          <span className="text-xs font-mono text-accent tracking-widest uppercase block mb-1">
            ACADEMIC FOUNDATION
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
            Education & Academic Degrees
          </h2>
          <p className="content-capsule text-sm sm:text-base text-white/95 font-medium leading-relaxed my-3 p-4 rounded-xl bg-accent/[0.04] border border-accent/20">
            Academic foundations in Computer Science and Software Systems Engineering provide theoretical grounding in algorithmic complexity, distributed systems architecture, relational database normalization, and network protocol design, reinforcing practical production code deployed across hundreds of global high-traffic web environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION.map((edu, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl border border-brand-border/60 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
                  <GraduationCap className="text-accent" size={20} />
                </div>
                <span className="text-[10px] font-mono font-bold text-accent px-2 py-0.5 rounded bg-accent/10 border border-accent/20 inline-block mb-2">
                  {edu.year}
                </span>
                <h3 className="font-heading text-base sm:text-lg font-bold text-white mb-1 leading-snug">
                  {edu.degree}
                </h3>
                <div className="font-mono text-xs text-brand-secondary mb-3">
                  {edu.institution}
                </div>
                {edu.field && (
                  <div className="text-xs font-mono text-accent/90 mb-3">
                    Focus: {edu.field}
                  </div>
                )}
              </div>
              {edu.description && (
                <p className="text-xs text-brand-secondary font-body leading-relaxed border-t border-brand-border/40 pt-3">
                  {edu.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Certifications Section */}
      <div className="my-16">
        <div className="mb-8">
          <span className="text-xs font-mono text-accent tracking-widest uppercase block mb-1">
            CREDENTIALS & AUDITED CERTIFICATIONS
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
            Professional Certifications
          </h2>
          <p className="content-capsule text-sm sm:text-base text-white/95 font-medium leading-relaxed my-3 p-4 rounded-xl bg-accent/[0.04] border border-accent/20">
            Industry certifications from Cisco Systems and global artificial intelligence programs validate deep domain mastery across enterprise computer networking, secure routing infrastructure, advanced machine learning workflows, and data-driven systems automation, providing enterprise clients with audited, verifiable technical credibility.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTIFICATIONS.map((cert, idx) => (
            <div 
              key={idx} 
              className="p-5 rounded-2xl glass-panel border border-brand-border/60 hover:border-accent/40 transition-all flex items-start gap-3.5 group"
            >
              <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                <Award size={18} className="text-accent" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-white group-hover:text-accent transition-colors leading-snug">
                  {cert.title}
                </h3>
                <div className="text-xs font-mono text-brand-secondary mt-1">
                  Issuer: <span className="text-white font-medium">{cert.issuer}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <FreeDemoCta />
    </div>
  );
};
