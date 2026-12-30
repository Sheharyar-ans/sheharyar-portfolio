import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ServicesProps {
  onOpenInquiry?: () => void;
}

const SERVICE_LINKS = [
  {
    num: '01',
    title: 'AI Agent Development',
    tools: 'LangGraph, Python, n8n',
    desc: 'Hire an AI agent developer for small business workflows, lead generation agents, and multi-step tool calling.',
    to: '/services/agentic-ai-applications/',
  },
  {
    num: '02',
    title: 'Agentic Workflow Automation (n8n, Make, Zapier)',
    tools: 'n8n, Make.com, Zapier',
    desc: 'n8n workflow automation for agencies and real estate teams. 20 n8n automation projects cutting manual workload by 30 to 60 percent.',
    to: '/services/workflow-automation-n8n/',
  },
  {
    num: '03',
    title: 'Voice AI Agents (Vapi, Twilio)',
    tools: 'Vapi, Retell, ElevenLabs, Twilio',
    desc: 'Voice AI agent with Vapi and Twilio, including AI voice receptionist for dental clinics and after-hours call booking.',
    to: '/services/ai-voice-agents/',
  },
  {
    num: '04',
    title: 'AI Product Development and Vibe Coding',
    tools: 'Claude Code, Lovable, React, TypeScript',
    desc: 'AI product engineer for startup MVP builds, Claude Code developer for hire, and vibe coded website fix and launch.',
    to: '/services/vibe-coding-engineering/',
  },
  {
    num: '05',
    title: 'RAG Chatbots and MCP Servers',
    tools: 'RAG, OpenAI, Claude, pgvector, WhatsApp API',
    desc: 'RAG chatbot development services, custom MCP server development, WhatsApp AI automation for clinics, and AI chatbot for WooCommerce store.',
    to: '/services/ai-chatbots-rag/',
  },
  {
    num: '06',
    title: 'AI Integration Services',
    tools: 'OpenAI, Claude, Gemini, APIs',
    desc: 'End-to-end LLM integration, AI SaaS development, and backend API connections inside your existing product.',
    to: '/services/ai-engineering/',
  },
  {
    num: '07',
    title: 'Data Analytics (SQL, Power BI, Python)',
    tools: 'SQL, Power BI, Excel, Python',
    desc: 'KPI dashboards, SQL reporting, automated Excel reports, and clean business data pipelines.',
    to: '/services/data-analytics-power-bi/',
  },
  {
    num: '08',
    title: 'Data Science and ML Services',
    tools: 'Python, Pandas, Scikit-learn',
    desc: 'Churn prediction models, forecasting, and predictive analytics built for practical business action.',
    to: '/services/data-science/',
  },
  {
    num: '09',
    title: 'WordPress and WooCommerce Development',
    tools: 'WordPress, Elementor, PHP',
    desc: 'AI website development and custom WordPress builds across 1,200+ WordPress projects with 40% faster page loads.',
    to: '/services/custom-wordpress-development/',
  },
  {
    num: '10',
    title: 'WooCommerce Store Development',
    tools: 'WooCommerce, WordPress, MySQL',
    desc: 'Store setup, payment gateways, speed optimization, AI chatbot hooks, and automated order sync.',
    to: '/services/woocommerce-systems-architecture/',
  },
  {
    num: '11',
    title: 'White Label AI Automation for Agencies',
    tools: 'WordPress, WooCommerce, n8n, AI Agents',
    desc: 'White label ai automation for marketing agencies and behind-the-scenes WordPress development under NDA.',
    to: '/services/white-label-agency-automation/',
  },
];

export const Services: React.FC<ServicesProps> = () => {
  return (
    <section id="services" className="py-14 md:py-20 bg-[#080808] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6 text-left">
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase block mb-2">
              ALL SERVICES
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
              Services built for real business work
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-secondary max-w-2xl">
              Pick the exact service you need, or combine a fast WordPress site with n8n automation
              and Power BI reporting.
            </p>
          </div>
          <Link
            to="/services/"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-accent hover:underline shrink-0"
          >
            <span>View all services</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICE_LINKS.map((svc) => (
            <Link
              key={svc.to}
              to={svc.to}
              className="group p-5 rounded-2xl bg-[#0e0e10] border border-white/[0.08] hover:border-accent/50 transition-colors flex flex-col justify-between gap-3 text-left"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-bold text-accent">{svc.num}</span>
                  <ArrowRight
                    size={14}
                    className="text-brand-muted group-hover:text-accent group-hover:translate-x-1 transition-all"
                  />
                </div>
                <h3 className="text-base sm:text-lg font-heading font-bold text-white group-hover:text-accent transition-colors">
                  {svc.title}
                </h3>
                <p className="text-[11px] font-mono text-accent/90 mt-1">{svc.tools}</p>
                <p className="text-sm text-brand-secondary leading-relaxed mt-2">{svc.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
