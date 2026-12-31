import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '../../data/portfolioData';
import { trackConversionEvent } from '../../utils/analytics';

interface FooterProps {
  onOpenInquiry?: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="border-t border-brand-border/60 bg-surface-1/90 pt-14 pb-10 text-left relative z-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 border-b border-brand-border/50">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-2 font-heading font-extrabold text-base text-white hover:text-accent">
              <span>SHEHARYAR SIRAJ</span>
              <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_#FACC15]" />
            </Link>
            <div className="text-xs font-mono text-accent">
              AI Product Engineer, Agentic Workflow Architect &amp; Data Analyst
            </div>
            <p className="text-xs sm:text-sm text-brand-secondary leading-relaxed max-w-sm">
              1,200+ WordPress projects, 20 n8n automation projects, and 5+ years of work. Open to
              remote work worldwide and relocation to Dubai, UAE.
            </p>
            <Link
              to="/free-demo/"
              className="px-4 py-2.5 rounded-full text-xs font-mono font-bold bg-accent text-black hover:bg-white transition-colors inline-flex items-center gap-1.5"
            >
              <span>Get a free demo</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-2.5">
            <div className="text-xs font-mono tracking-widest text-brand-muted uppercase font-bold">
              Services
            </div>
            <ul className="space-y-1.5 text-xs font-mono text-brand-secondary">
              <li><Link to="/services/ai-product-engineering/" className="hover:text-accent">AI Product Engineering &amp; MVPs</Link></li>
              <li><Link to="/services/data-analytics-power-bi/" className="hover:text-accent">Power BI Dashboard Developer</Link></li>
              <li><Link to="/services/excel-automation-data-cleaning/" className="hover:text-accent">Excel Automation &amp; Data Cleaning</Link></li>
              <li><Link to="/services/data-science/" className="hover:text-accent">Data Science &amp; ML Services</Link></li>
              <li><Link to="/services/workflow-automation-n8n/" className="hover:text-accent">n8n Automation Expert</Link></li>
              <li><Link to="/services/ai-voice-agents/" className="hover:text-accent">AI Receptionist (Voice)</Link></li>
              <li><Link to="/services/ai-chatbots-rag/" className="hover:text-accent">AI Chatbot Developer</Link></li>
              <li><Link to="/services/mcp-server-development/" className="hover:text-accent">MCP Server Development</Link></li>
              <li><Link to="/services/whatsapp-automation/" className="hover:text-accent">WhatsApp Automation</Link></li>
              <li><Link to="/services/agentic-ai-applications/" className="hover:text-accent">Agentic AI Developer</Link></li>
              <li><Link to="/services/ai-engineering/" className="hover:text-accent">AI Engineering Services</Link></li>
              <li><Link to="/services/vibe-coding-engineering/" className="hover:text-accent">Vibe Coding Developer</Link></li>
              <li><Link to="/services/custom-wordpress-development/" className="hover:text-accent">Custom WordPress Developer</Link></li>
              <li><Link to="/services/woocommerce-systems-architecture/" className="hover:text-accent">WooCommerce Developer</Link></li>
              <li><Link to="/services/white-label-agency-automation/" className="hover:text-accent">White Label for Agencies</Link></li>
            </ul>
          </div>

          {/* Regions & Agencies */}
          <div className="lg:col-span-2 space-y-2.5">
            <div className="text-xs font-mono tracking-widest text-brand-muted uppercase font-bold">
              Regions &amp; Agencies
            </div>
            <ul className="space-y-1.5 text-xs font-mono text-brand-secondary">
              <li><Link to="/locations/dubai/" className="text-accent font-semibold hover:underline">Dubai, UAE</Link></li>
              <li><Link to="/locations/usa/" className="hover:text-accent">United States</Link></li>
              <li><Link to="/locations/uk/" className="hover:text-accent">United Kingdom</Link></li>
              <li><Link to="/locations/canada/" className="hover:text-accent">Canada</Link></li>
              <li><Link to="/locations/australia/" className="hover:text-accent">Australia</Link></li>
              <li><Link to="/freelancer-in-pakistan/" className="hover:text-accent">Freelancer in Pakistan</Link></li>
              <li className="pt-2"><Link to="/white-label/marketing-agencies/" className="hover:text-accent">Marketing Agencies</Link></li>
              <li><Link to="/white-label/seo-agencies/" className="hover:text-accent">SEO Agencies</Link></li>
            </ul>
          </div>

          {/* Quick Links & Direct */}
          <div className="lg:col-span-3 space-y-2.5">
            <div className="text-xs font-mono tracking-widest text-brand-muted uppercase font-bold">
              Quick Links &amp; Contact
            </div>
            <ul className="space-y-1.5 text-xs font-mono text-brand-secondary">
              <li><Link to="/free-demo/" className="text-accent font-bold hover:underline">Free AI Automation Demo</Link></li>
              <li><Link to="/pricing/" className="hover:text-accent text-white">Pricing &amp; 10-Day Guarantee</Link></li>
              <li><Link to="/work/" className="text-accent font-bold hover:underline">Work Portfolio Hub</Link></li>
              <li><Link to="/work/saas-products/" className="hover:text-accent">SaaS &amp; AI Products</Link></li>
              <li><Link to="/work/ai-websites/" className="hover:text-accent">AI-Powered Websites</Link></li>
              <li><Link to="/work/ai-automation/" className="hover:text-accent">n8n Workflows &amp; Voice AI</Link></li>
              <li><Link to="/work/dashboards/" className="hover:text-accent">Power BI &amp; Excel Dashboards</Link></li>
              <li><Link to="/work/data-science/" className="hover:text-accent">Data Science &amp; ML</Link></li>
              <li><Link to="/work/websites/" className="hover:text-accent">WordPress &amp; WooCommerce</Link></li>
              <li><Link to="/case-studies/" className="hover:text-accent">Case Studies Archive</Link></li>
              <li><Link to="/tools/" className="hover:text-accent">Free Tools</Link></li>
              <li><Link to="/blog/" className="hover:text-accent">Guides &amp; Blog</Link></li>
              <li><Link to="/about/" className="hover:text-accent">About</Link></li>
              <li><Link to="/certifications/" className="hover:text-accent">Certifications</Link></li>
              <li><Link to="/contact/" className="hover:text-accent">Contact</Link></li>
              <li className="pt-2">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  onClick={() => trackConversionEvent('email_click', { location: 'footer' })}
                  className="inline-flex items-center gap-2 text-white hover:text-accent"
                >
                  <Mail size={13} className="text-accent" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('whatsapp_click', { location: 'footer' })}
                  className="inline-flex items-center gap-2 text-white hover:text-emerald-400"
                >
                  <MessageSquare size={13} className="text-emerald-400" />
                  <span>WhatsApp: {CONTACT_INFO.phone}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-brand-muted">
          <div>© {new Date().getFullYear()} Sheharyar Siraj. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/privacy-policy/" className="hover:text-accent">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms/" className="hover:text-accent">Terms</Link>
            <span>•</span>
            <a href="/sitemap.xml" className="hover:text-accent">sitemap.xml</a>
            <span>•</span>
            <a href="/llms.txt" className="hover:text-accent">llms.txt</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
