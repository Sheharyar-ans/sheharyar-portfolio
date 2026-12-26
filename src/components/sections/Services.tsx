import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ServicesProps {
  onOpenInquiry?: () => void;
}

const SERVICE_LINKS = [
  {
    num: '01',
    title: 'Power BI Dashboard Developer',
    tools: 'Power BI, SQL, Excel',
    desc: 'KPI dashboards, Excel dashboards, and SQL reporting built for clear business decisions.',
    to: '/services/data-analytics-power-bi/',
  },
  {
    num: '02',
    title: 'Data Science and ML Services',
    tools: 'Python, Pandas, Scikit-learn',
    desc: 'Churn prediction models, forecasting, and predictive analytics you can act on.',
    to: '/services/data-science/',
  },
  {
    num: '03',
    title: 'n8n Automation Expert',
    tools: 'n8n, Make.com, Zapier',
    desc: '20 n8n automation projects delivered. Cut manual workload by 30 to 60 percent.',
    to: '/services/workflow-automation-n8n/',
  },
  {
    num: '04',
    title: 'AI Receptionist for Small Business',
    tools: 'Vapi, Retell, ElevenLabs, Twilio',
    desc: 'AI phone answering and appointment booking for clinics, real estate, and local businesses.',
    to: '/services/ai-voice-agents/',
  },
  {
    num: '05',
    title: 'AI Chatbot Developer',
    tools: 'RAG, OpenAI, WhatsApp API',
    desc: 'Website chat agents and WhatsApp AI chatbots trained on your approved business docs.',
    to: '/services/ai-chatbots-rag/',
  },
  {
    num: '06',
    title: 'Agentic AI Developer',
    tools: 'LangGraph, Python, n8n',
    desc: 'Autonomous AI agents that call APIs, update CRMs, and finish multi-step tasks.',
    to: '/services/agentic-ai-applications/',
  },
  {
    num: '07',
    title: 'AI Engineering Services',
    tools: 'OpenAI, Claude, Gemini, pgvector',
    desc: 'LLM integration, RAG setup, and reliable AI API endpoints inside your existing apps.',
    to: '/services/ai-engineering/',
  },
  {
    num: '08',
    title: 'Vibe Coding Developer',
    tools: 'Claude Code, Lovable, React',
    desc: 'AI app rescue, bug fixes, security cleanup, and Lovable to WordPress conversions.',
    to: '/services/vibe-coding-engineering/',
  },
  {
    num: '09',
    title: 'Custom WordPress Developer',
    tools: 'WordPress, Elementor, PHP',
    desc: '1,200+ WordPress projects. Figma to WordPress, custom plugins, and 40% faster page loads.',
    to: '/services/custom-wordpress-development/',
  },
  {
    num: '10',
    title: 'WooCommerce Developer',
    tools: 'WooCommerce, WordPress, MySQL',
    desc: 'Store setup, payment gateways, speed optimization, and automated order sync.',
    to: '/services/woocommerce-systems-architecture/',
  },
  {
    num: '11',
    title: 'White Label WordPress Developer',
    tools: 'WordPress, WooCommerce, n8n',
    desc: 'Behind-the-scenes WordPress and AI automation builds for agencies under NDA.',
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
