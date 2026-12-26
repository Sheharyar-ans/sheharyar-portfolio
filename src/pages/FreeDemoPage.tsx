import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, Send, Clock, FileCheck2, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { CONTACT_INFO } from '../data/portfolioData';
import { dispatchLeadNotification } from '../utils/emailDispatch';
import { trackConversionEvent } from '../utils/analytics';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface FreeDemoPageProps {
  onOpenInquiry?: () => void;
}

export const FreeDemoPage: React.FC<FreeDemoPageProps> = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [whatToAutomate, setWhatToAutomate] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const pageSchema = generateSchemaGraph('/free-demo/');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !businessType.trim() || !whatToAutomate.trim()) {
      setErrorMsg('Please fill in all four fields so I can prepare your free demo.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const result = await dispatchLeadNotification({
      source: 'Free Demo Form',
      name: name.trim(),
      email: email.trim(),
      service: businessType.trim(),
      message: whatToAutomate.trim(),
    });

    if (result.success) {
      trackConversionEvent('demo_form_submit', {
        business_type: businessType.trim(),
      });
      setStatus('success');
      setName('');
      setEmail('');
      setBusinessType('');
      setWhatToAutomate('');
    } else {
      setErrorMsg(
        `Could not send right now. Please email ${CONTACT_INFO.email} directly with your details.`
      );
      setStatus('error');
    }
  };

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto">
      <SEOHead
        title="Free AI Automation Demo | Sheharyar Siraj"
        description="Request a free AI automation demo for your business. See a working Power BI dashboard, n8n workflow, AI receptionist, or WordPress sample before you pay."
        canonicalUrl="https://sheharyarsiraj.com/free-demo/"
        schema={pageSchema}
      />

      <Breadcrumbs items={[{ label: 'FREE DEMO' }]} />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent font-mono text-xs font-bold uppercase tracking-wider">
            NO OBLIGATION DEMO
          </span>

          <h1 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]">
            Get a free AI automation demo
          </h1>

          <p className="text-brand-secondary text-base sm:text-lg leading-relaxed">
            Tell me what takes too much manual time in your business. I will build a focused sample
            or recorded walkthrough showing how it works before you spend a dollar on a full build.
            Backed by 5+ years of work, 1,200+ WordPress projects, and 20 n8n automation projects.
          </p>

          <div className="space-y-4 pt-2">
            <div className="p-5 rounded-2xl bg-surface-1 border border-brand-border/60">
              <h2 className="font-heading text-lg font-bold text-white mb-3 flex items-center gap-2">
                <CheckCircle2 size={18} className="text-accent shrink-0" />
                What the free demo includes
              </h2>
              <ul className="space-y-2 text-sm text-brand-secondary">
                <li>A short screen recording or live preview using your real business flow</li>
                <li>One working sample slice (workflow map, dashboard mockup, AI call script, or page layout)</li>
                <li>Plain-English breakdown of tools, timeline, and next steps</li>
                <li>Honest advice if a simpler tool can solve your problem faster</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-surface-1 border border-brand-border/60">
              <h2 className="font-heading text-lg font-bold text-white mb-3 flex items-center gap-2">
                <FileCheck2 size={18} className="text-accent shrink-0" />
                What you need to provide
              </h2>
              <ul className="space-y-2 text-sm text-brand-secondary">
                <li>Your business type and the tools you already use (CRM, Excel, WordPress, WhatsApp)</li>
                <li>The one task, report, or phone flow you want fixed first</li>
                <li>Optional sample data (remove any private customer details first)</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-surface-1 border border-brand-border/60">
              <h2 className="font-heading text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Clock size={18} className="text-accent shrink-0" />
                Timeline and approval
              </h2>
              <p className="text-sm text-brand-secondary leading-relaxed">
                I reply within 1 business day to confirm scope. Most sample demos are ready in 2 to
                4 business days. You review the demo first, and full builds are pay on approval
                with a 10-day guarantee.
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-sm text-brand-secondary">
            <span>Prefer email?</span>
            <a
              href={`mailto:${CONTACT_INFO.email}?subject=Free%20Demo%20Request`}
              onClick={() => trackConversionEvent('email_click', { location: 'free_demo_page' })}
              className="inline-flex items-center gap-2 text-accent font-mono font-bold hover:underline"
            >
              <Mail size={15} />
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-surface-1 border border-brand-border/80 shadow-2xl">
            <h2 className="font-heading text-2xl font-bold text-white mb-2">
              Request your free demo
            </h2>
            <p className="text-sm text-brand-secondary mb-6">
              Four short fields. No sales fluff, no spam.
            </p>

            {status === 'success' ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-lg">
                  <CheckCircle2 size={20} />
                  Demo request received
                </div>
                <p className="text-sm text-brand-secondary leading-relaxed">
                  Thank you. I have your request and will reply within 1 business day. If you want
                  to share a file or screenshot now, email{' '}
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    onClick={() => trackConversionEvent('email_click', { location: 'free_demo_success' })}
                    className="text-accent underline"
                  >
                    {CONTACT_INFO.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="text-xs font-mono font-bold text-white hover:text-accent underline"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="demo-name" className="block text-xs font-mono text-brand-secondary uppercase mb-1.5">
                    Name *
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-bg border border-brand-border text-white text-sm focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label htmlFor="demo-email" className="block text-xs font-mono text-brand-secondary uppercase mb-1.5">
                    Email *
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-bg border border-brand-border text-white text-sm focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label htmlFor="demo-business" className="block text-xs font-mono text-brand-secondary uppercase mb-1.5">
                    Business type *
                  </label>
                  <input
                    id="demo-business"
                    type="text"
                    required
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    placeholder="e.g. Dental clinic, real estate agency, eCommerce store, marketing agency"
                    className="w-full px-4 py-3 rounded-xl bg-bg border border-brand-border text-white text-sm focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label htmlFor="demo-automate" className="block text-xs font-mono text-brand-secondary uppercase mb-1.5">
                    What do you want to automate or build? *
                  </label>
                  <textarea
                    id="demo-automate"
                    required
                    rows={5}
                    value={whatToAutomate}
                    onChange={(e) => setWhatToAutomate(e.target.value)}
                    placeholder="Example: Answer missed clinic calls and book slots into Google Calendar, or turn monthly Excel sales sheets into a live Power BI dashboard."
                    className="w-full px-4 py-3 rounded-xl bg-bg border border-brand-border text-white text-sm focus:outline-none focus:border-accent resize-y"
                  />
                </div>

                {status === 'error' && errorMsg && (
                  <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-2.5">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 px-6 rounded-xl bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Send size={14} />
                  <span>{status === 'submitting' ? 'Sending request...' : 'Get a free demo'}</span>
                </button>
              </form>
            )}

            <div className="mt-6 pt-5 border-t border-brand-border/50 flex flex-wrap items-center justify-between gap-3 text-xs text-brand-muted">
              <span>Pay on approval • 10-day guarantee</span>
              <Link to="/pricing/" className="text-accent hover:underline inline-flex items-center gap-1">
                See pricing <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
