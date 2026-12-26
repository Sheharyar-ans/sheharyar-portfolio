import React from 'react';
import { FAQ_ITEMS } from '../../data/portfolioData';
import { FaqAccordion } from '../ui/faq-accordion';

export const AeoFaq: React.FC = () => {
  return (
    <section id="faq" className="py-14 md:py-20 bg-[#080808] border-y border-white/[0.08]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="mb-8 text-center">
          <span className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase block mb-2">
            QUESTIONS &amp; ANSWERS
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight mb-2">
            Frequently asked questions
          </h2>
          <p className="text-sm sm:text-base text-brand-secondary max-w-xl mx-auto">
            Plain answers about my services, tools, free demos, and Dubai relocation availability.
          </p>
        </div>

        <FaqAccordion items={FAQ_ITEMS} defaultOpenIndex={0} />
      </div>
    </section>
  );
};
