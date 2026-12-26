import React from 'react';
import { FreeDemoCta } from './FreeDemoCta';

interface CtaContactProps {
  onOpenInquiry?: () => void;
}

export const CtaContact: React.FC<CtaContactProps> = () => {
  return (
    <div id="contact" className="py-10 md:py-14 bg-[#080808] px-5 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <FreeDemoCta
          heading="Get a free demo for your next project"
          subtext="Share the dashboard, n8n workflow, AI receptionist, or WordPress site you need. You review a working sample first, and pay on approval."
        />
      </div>
    </div>
  );
};
