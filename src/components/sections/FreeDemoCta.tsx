import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../../data/portfolioData';
import { trackConversionEvent } from '../../utils/analytics';

interface FreeDemoCtaProps {
  heading?: string;
  subtext?: string;
  className?: string;
}

export const FreeDemoCta: React.FC<FreeDemoCtaProps> = ({
  heading = 'Ready to see how this works for your business?',
  subtext = 'Tell me what you want to build or automate. I will send a free sample demo before you pay for the full project.',
  className = '',
}) => {
  return (
    <section
      className={`my-12 p-7 sm:p-10 rounded-3xl bg-surface-1 border border-accent/25 text-center ${className}`}
    >
      <h2 className="font-heading text-2xl sm:text-3xl font-black text-white tracking-tight mb-3">
        {heading}
      </h2>
      <p className="text-sm sm:text-base text-brand-secondary max-w-xl mx-auto leading-relaxed mb-6">
        {subtext}
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/free-demo/"
          className="px-7 py-3.5 rounded-full bg-accent text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-2"
        >
          <span>Get a free demo</span>
          <ArrowRight size={14} />
        </Link>
        <a
          href={`mailto:${CONTACT_INFO.email}`}
          onClick={() => trackConversionEvent('email_click', { location: 'page_cta' })}
          className="inline-flex items-center gap-2 text-sm font-mono text-white hover:text-accent transition-colors"
        >
          <Mail size={15} className="text-accent" />
          <span>{CONTACT_INFO.email}</span>
        </a>
      </div>
    </section>
  );
};
