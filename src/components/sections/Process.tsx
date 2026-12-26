import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Call',
    desc: 'We talk through your goal, current tools, and what manual work or reporting problem you want solved first.',
  },
  {
    step: '02',
    title: 'Demo',
    desc: 'I build a free sample demo or short walkthrough so you can see how the solution runs before committing.',
  },
  {
    step: '03',
    title: 'Build',
    desc: 'Fixed-price build in WordPress, Power BI, Python, n8n, or Vapi with clear milestones and testing on real scenarios.',
  },
  {
    step: '04',
    title: 'Handover',
    desc: 'You pay on approval, get full ownership of files and accounts, plus a 10-day post-launch fix guarantee.',
  },
];

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-14 md:py-20 bg-[#080808] border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6 text-left">
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase block mb-2">
              HOW IT WORKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
              Four simple steps. Pay on approval.
            </h2>
          </div>
          <Link
            to="/pricing/"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-accent hover:underline shrink-0"
          >
            <span>See pricing and guarantee</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl bg-[#0e0e10] border border-white/[0.08] text-left"
            >
              <div className="font-mono text-xs font-bold text-accent mb-2">{item.step}</div>
              <h3 className="font-heading text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-brand-secondary leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
