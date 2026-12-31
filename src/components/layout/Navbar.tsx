import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronDown, Sparkles, Layers, Cpu, Mic, Bot, Workflow, BarChart3, Terminal, Boxes, FlaskConical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenInquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setWorkOpen(false);
    setLocationsOpen(false);
  }, [location.pathname]);

  const dataAndAiServices = [
    { label: 'AI Product Engineering & MVPs', desc: 'SaaS MVPs, Claude Code, rescue', slug: 'ai-product-engineering', icon: Sparkles },
    { label: 'Power BI Dashboard Developer', desc: 'Power BI, SQL, Excel KPI reports', slug: 'data-analytics-power-bi', icon: BarChart3 },
    { label: 'Excel Automation & Cleaning', desc: 'Excel data cleaning, PDF to Excel', slug: 'excel-automation-data-cleaning', icon: BarChart3 },
    { label: 'Data Science & ML Services', desc: 'Churn prediction and Python models', slug: 'data-science', icon: FlaskConical },
    { label: 'n8n Automation Expert', desc: 'n8n, Make.com, Zapier, CRM sync', slug: 'workflow-automation-n8n', icon: Workflow },
    { label: 'AI Receptionist (Voice)', desc: 'Vapi, Retell, phone booking', slug: 'ai-voice-agents', icon: Mic },
    { label: 'AI Chatbot Developer', desc: 'RAG and WooCommerce chatbots', slug: 'ai-chatbots-rag', icon: Bot },
    { label: 'WhatsApp Automation', desc: 'Clinics, real estate, booking', slug: 'whatsapp-automation', icon: Bot },
  ];

  const webAndEngServices = [
    { label: 'MCP Server Development', desc: 'Connect APIs & SQL to Claude', slug: 'mcp-server-development', icon: Cpu },
    { label: 'Agentic AI Developer', desc: 'Autonomous business AI agents', slug: 'agentic-ai-applications', icon: Sparkles },
    { label: 'AI Engineering Services', desc: 'LLM APIs, RAG, and backend logic', slug: 'ai-engineering', icon: Cpu },
    { label: 'Vibe Coding Developer', desc: 'Claude Code, Lovable to WP, rescue', slug: 'vibe-coding-engineering', icon: Terminal },
    { label: 'Custom WordPress Developer', desc: 'Elementor, Figma to WP, AI add-ons', slug: 'custom-wordpress-development', icon: Layers },
    { label: 'WooCommerce Developer', desc: 'Store setup and speed work', slug: 'woocommerce-systems-architecture', icon: Cpu },
    { label: 'White Label for Agencies', desc: 'WordPress and AI under NDA', slug: 'white-label-agency-automation', icon: Boxes },
  ];

  const allServices = [...dataAndAiServices, ...webAndEngServices];

  const workCategoryItems = [
    { label: 'SaaS & AI Products', desc: 'Real dashboards & business apps', slug: 'saas-products' },
    { label: 'AI-Powered Websites', desc: 'Live AI web apps & calculators', slug: 'ai-websites' },
    { label: 'AI Automation & Agents', desc: 'Real n8n diagrams & voice AI', slug: 'ai-automation' },
    { label: 'Dashboards & Excel', desc: 'Power BI & KPI models', slug: 'dashboards' },
    { label: 'Data Science & ML', desc: 'Churn prediction & A/B testing', slug: 'data-science' },
    { label: 'WordPress & WooCommerce', desc: 'Business sites & sample builds', slug: 'websites' },
  ];

  const locationItems = [
    { country: 'Dubai, UAE', flag: '🇦🇪', slug: 'dubai' },
    { country: 'United States', flag: '🇺🇸', slug: 'usa' },
    { country: 'United Kingdom', flag: '🇬🇧', slug: 'uk' },
    { country: 'Canada', flag: '🇨🇦', slug: 'canada' },
    { country: 'Australia', flag: '🇦🇺', slug: 'australia' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 py-4 ${
        isScrolled
          ? 'bg-bg/95 backdrop-blur-md border-b border-brand-border shadow-lg'
          : 'bg-bg/60 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 font-heading font-extrabold text-sm sm:text-base tracking-wider text-white hover:text-accent transition-colors shrink-0"
        >
          <span>SHEHARYAR SIRAJ</span>
          <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_#FACC15]" />
        </Link>

        <nav className="hidden lg:flex items-center lg:gap-4 xl:gap-6 text-[11px] xl:text-xs font-mono tracking-wider text-brand-secondary">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              to="/services/"
              className={`hover:text-accent transition-colors py-1 flex items-center gap-1 ${
                location.pathname.startsWith('/services') ? 'text-accent font-bold' : ''
              }`}
            >
              <span>SERVICES</span>
              <ChevronDown size={12} className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-accent' : ''}`} />
            </Link>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16 }}
                  className="absolute top-full left-0 mt-2 w-[620px] rounded-2xl p-4 border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.85)] bg-[#0e0e10]/90 backdrop-blur-2xl"
                  style={{ backgroundColor: 'rgba(14, 14, 16, 0.90)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
                >
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <div className="text-[10px] font-mono font-bold tracking-widest text-accent uppercase px-2 mb-2">
                        Data, AI &amp; Automation
                      </div>
                      <div className="space-y-1">
                        {dataAndAiServices.map((svc) => {
                          const IconComp = svc.icon;
                          return (
                            <Link
                              key={svc.slug}
                              to={`/services/${svc.slug}/`}
                              className="flex items-start gap-2.5 p-2 rounded-xl text-brand-secondary hover:text-white hover:bg-surface-2 transition-all group"
                            >
                              <div className="p-1.5 rounded-lg bg-surface-2 text-accent shrink-0 mt-0.5">
                                <IconComp size={13} />
                              </div>
                              <div className="min-w-0">
                                <div className="text-[11px] font-medium text-white group-hover:text-accent truncate">
                                  {svc.label}
                                </div>
                                <div className="text-[9px] text-brand-muted truncate">{svc.desc}</div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] font-mono font-bold tracking-widest text-accent uppercase px-2 mb-2">
                        Engineering &amp; WordPress
                      </div>
                      <div className="space-y-1">
                        {webAndEngServices.map((svc) => {
                          const IconComp = svc.icon;
                          return (
                            <Link
                              key={svc.slug}
                              to={`/services/${svc.slug}/`}
                              className="flex items-start gap-2.5 p-2 rounded-xl text-brand-secondary hover:text-white hover:bg-surface-2 transition-all group"
                            >
                              <div className="p-1.5 rounded-lg bg-surface-2 text-accent shrink-0 mt-0.5">
                                <IconComp size={13} />
                              </div>
                              <div className="min-w-0">
                                <div className="text-[11px] font-medium text-white group-hover:text-accent truncate">
                                  {svc.label}
                                </div>
                                <div className="text-[9px] text-brand-muted truncate">{svc.desc}</div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <Link
                    to="/services/"
                    className="p-2.5 rounded-xl bg-accent/10 hover:bg-accent hover:text-black text-accent text-[11px] font-bold tracking-wider transition-colors flex items-center justify-between border border-accent/20"
                  >
                    <span>VIEW ALL 11 SERVICES</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/pricing/"
            className={`hover:text-accent transition-colors py-1 ${
              location.pathname.startsWith('/pricing') ? 'text-accent font-bold' : ''
            }`}
          >
            PRICING
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setWorkOpen(true)}
            onMouseLeave={() => setWorkOpen(false)}
          >
            <Link
              to="/work/"
              className={`hover:text-accent transition-colors py-1 flex items-center gap-1 ${
                location.pathname.startsWith('/work') || location.pathname.startsWith('/case-studies')
                  ? 'text-accent font-bold'
                  : ''
              }`}
            >
              <span>WORK</span>
              <ChevronDown size={12} className={`transition-transform duration-200 ${workOpen ? 'rotate-180 text-accent' : ''}`} />
            </Link>

            <AnimatePresence>
              {workOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16 }}
                  className="absolute top-full left-0 mt-2 w-72 rounded-2xl p-3 border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.85)] bg-[#0e0e10]/90 backdrop-blur-2xl space-y-1"
                  style={{ backgroundColor: 'rgba(14, 14, 16, 0.90)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
                >
                  {workCategoryItems.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/work/${cat.slug}/`}
                      className="block p-2 rounded-xl text-brand-secondary hover:text-white hover:bg-surface-2 transition-all group"
                    >
                      <div className="text-[11px] font-medium text-white group-hover:text-accent">
                        {cat.label}
                      </div>
                      <div className="text-[9px] text-brand-muted">{cat.desc}</div>
                    </Link>
                  ))}
                  <Link
                    to="/work/"
                    className="mt-1 p-2 rounded-xl bg-accent/10 hover:bg-accent hover:text-black text-accent text-[10px] font-bold tracking-wider transition-colors flex items-center justify-between border border-accent/20"
                  >
                    <span>VIEW FULL WORK HUB</span>
                    <ArrowUpRight size={12} />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/tools/"
            className={`hover:text-accent transition-colors py-1 ${
              location.pathname.startsWith('/tools') ? 'text-accent font-bold' : ''
            }`}
          >
            TOOLS
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setLocationsOpen(true)}
            onMouseLeave={() => setLocationsOpen(false)}
          >
            <Link
              to="/locations/"
              className={`hover:text-accent transition-colors py-1 flex items-center gap-1 ${
                location.pathname.startsWith('/locations') ? 'text-accent font-bold' : ''
              }`}
            >
              <span>LOCATIONS</span>
              <ChevronDown size={12} className={`transition-transform duration-200 ${locationsOpen ? 'rotate-180 text-accent' : ''}`} />
            </Link>

            <AnimatePresence>
              {locationsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16 }}
                  className="absolute top-full left-0 mt-2 w-60 rounded-2xl p-3 border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.85)] bg-[#0e0e10]/90 backdrop-blur-2xl space-y-1"
                  style={{ backgroundColor: 'rgba(14, 14, 16, 0.90)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
                >
                  {locationItems.map((loc) => (
                    <Link
                      key={loc.slug}
                      to={`/locations/${loc.slug}/`}
                      className="flex items-center gap-2 p-2 rounded-lg text-xs text-brand-secondary hover:text-white hover:bg-surface-2 transition-all"
                    >
                      <span>{loc.flag}</span>
                      <span>{loc.country}</span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/blog/"
            className={`hover:text-accent transition-colors py-1 ${
              location.pathname.startsWith('/blog') ? 'text-accent font-bold' : ''
            }`}
          >
            BLOG
          </Link>

          <Link
            to="/about/"
            className={`hover:text-accent transition-colors py-1 ${
              location.pathname.startsWith('/about') ? 'text-accent font-bold' : ''
            }`}
          >
            ABOUT
          </Link>

          <Link
            to="/contact/"
            className={`hover:text-accent transition-colors py-1 ${
              location.pathname.startsWith('/contact') ? 'text-accent font-bold' : ''
            }`}
          >
            CONTACT
          </Link>
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            to="/free-demo/"
            className="px-4 py-2 xl:px-5 xl:py-2.5 rounded-full text-[11px] xl:text-xs font-bold font-mono tracking-wider bg-accent text-black hover:bg-white transition-colors flex items-center gap-1.5 shrink-0"
          >
            <span>GET A FREE DEMO</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-white p-2 focus:outline-none hover:text-accent transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-[#0e0e10]/95 backdrop-blur-2xl border-b border-white/15 px-6 py-6 shadow-2xl max-h-[85vh] overflow-y-auto"
            style={{ backgroundColor: 'rgba(14, 14, 16, 0.95)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
          >
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-sm font-mono py-2 border-b border-brand-border/40 text-brand-secondary hover:text-accent">
                HOME
              </Link>

              <div className="border-b border-brand-border/40 pb-2">
                <div className="flex items-center justify-between py-2">
                  <Link to="/services/" className="text-sm font-mono text-brand-secondary hover:text-accent">
                    SERVICES
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="flex items-center gap-1 px-2 py-0.5 rounded bg-accent/10 text-accent font-mono text-[10px] font-bold"
                  >
                    <span>11</span>
                    <ChevronDown size={12} className={`transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                {mobileServicesOpen && (
                  <div className="pl-2 pt-1 pb-2 space-y-1">
                    {allServices.map((svc) => (
                      <Link
                        key={svc.slug}
                        to={`/services/${svc.slug}/`}
                        className="block py-1.5 px-2 text-xs text-brand-secondary hover:text-accent"
                      >
                        {svc.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/pricing/" className="text-sm font-mono py-2 border-b border-brand-border/40 text-brand-secondary hover:text-accent">
                PRICING
              </Link>
              <Link to="/work/" className="text-sm font-mono py-2 border-b border-brand-border/40 text-brand-secondary hover:text-accent">
                WORK &amp; PORTFOLIO
              </Link>
              <Link to="/tools/" className="text-sm font-mono py-2 border-b border-brand-border/40 text-brand-secondary hover:text-accent">
                TOOLS
              </Link>
              <Link to="/locations/dubai/" className="text-sm font-mono py-2 border-b border-brand-border/40 text-brand-secondary hover:text-accent">
                DUBAI, UAE
              </Link>
              <Link to="/blog/" className="text-sm font-mono py-2 border-b border-brand-border/40 text-brand-secondary hover:text-accent">
                BLOG
              </Link>
              <Link to="/about/" className="text-sm font-mono py-2 border-b border-brand-border/40 text-brand-secondary hover:text-accent">
                ABOUT
              </Link>
              <Link to="/contact/" className="text-sm font-mono py-2 border-b border-brand-border/40 text-brand-secondary hover:text-accent">
                CONTACT
              </Link>

              <Link
                to="/free-demo/"
                className="mt-3 w-full py-3.5 rounded-xl text-xs font-bold font-mono tracking-wider bg-accent text-black hover:bg-white flex items-center justify-center gap-2"
              >
                <span>GET A FREE DEMO</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
