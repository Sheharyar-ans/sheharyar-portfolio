import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { FreeDemoCta } from '../components/sections/FreeDemoCta';
import { OPTIMIZED_LOCATIONS } from '../data/optimizedServices';
import { generateSchemaGraph } from '../utils/schemaGenerator';

interface LocationsHubPageProps {
  onOpenInquiry?: () => void;
}

export const LocationsHubPage: React.FC<LocationsHubPageProps> = () => {
  const pageSchema = generateSchemaGraph('/locations/');
  const locations = Object.values(OPTIMIZED_LOCATIONS);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 max-w-6xl mx-auto">
      <SEOHead
        title="Locations: Dubai, US, UK, Canada & Australia | Sheharyar"
        description="Remote data analyst, AI automation developer, and WordPress developer serving Dubai, United States, United Kingdom, Canada, and Australia."
        canonicalUrl="https://sheharyarsiraj.com/locations/"
        schema={pageSchema}
      />

      <Breadcrumbs items={[{ label: 'LOCATIONS' }]} />

      <header className="mt-8 max-w-3xl space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent font-mono text-xs font-bold uppercase tracking-wider">
          REGIONS SERVED
        </span>
        <h1 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]">
          Working with businesses across five core markets
        </h1>
        <p className="text-base sm:text-lg text-brand-secondary leading-relaxed">
          Based in Karachi, Pakistan. Open to remote work worldwide and relocation to Dubai, UAE.
        </p>
      </header>

      <section className="my-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {locations.map((loc) => (
          <Link
            key={loc.slug}
            to={`/locations/${loc.slug}/`}
            className="group p-6 rounded-3xl bg-surface-1 border border-brand-border/70 hover:border-accent/50 transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="text-3xl">{loc.flag}</div>
              <h2 className="font-heading text-xl font-bold text-white group-hover:text-accent">
                {loc.country}
              </h2>
              <p className="text-xs font-mono text-accent">{loc.timezoneOverlap}</p>
              <p className="text-sm text-brand-secondary leading-relaxed">{loc.regionalIntro}</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-brand-border/40 text-xs font-mono text-accent">
              <span>View region page</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </section>

      <FreeDemoCta />
    </div>
  );
};
