import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Maximize2 } from 'lucide-react';
import { BuildLabel, WorkItem } from '../../data/workCatalog';

const LABEL_STYLES: Record<BuildLabel, string> = {
  'Product Build': 'bg-accent/15 text-accent border-accent/40',
  'Portfolio Build': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  'Internship Project': 'bg-sky-500/15 text-sky-300 border-sky-500/40',
  'Sample build': 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  'Website Build': 'bg-white/10 text-zinc-200 border-white/20',
};

interface WorkCardProps {
  item: WorkItem;
  onPreview?: (item: WorkItem) => void;
}

export const WorkCard: React.FC<WorkCardProps> = ({ item, onPreview }) => {
  const isFullPageScroll =
    item.category === 'websites' ||
    item.image.includes('/assets/images/portfolio/') ||
    item.image.includes('/assets/images/work/woo-');

  const href = item.publishPage
    ? `/work/${item.category}/${item.slug}/`
    : `/work/${item.category}/`;

  const cardInner = (
    <article className="group h-full flex flex-col rounded-2xl overflow-hidden bg-[#0e0e10] border border-white/[0.08] hover:border-accent/50 transition-all duration-300">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#09090b] border-b border-white/[0.06]">
        <img
          src={item.image}
          alt={item.imageAlt}
          width={1200}
          height={675}
          loading="lazy"
          decoding="async"
          className={
            isFullPageScroll
              ? 'w-full h-full object-cover object-top transition-[object-position] duration-[3200ms] ease-linear group-hover:object-bottom'
              : 'w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500'
          }
        />
        {isFullPageScroll && (
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute bottom-2 right-2 px-2 py-1 rounded-md bg-black/80 border border-white/20 text-[9px] font-mono text-white inline-flex items-center gap-1">
            <Maximize2 size={10} className="text-accent" />
            <span>Scroll preview</span>
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4 text-left">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-mono tracking-[0.14em] text-brand-muted uppercase truncate">
              {item.badge}
            </span>
            <span
              className={`shrink-0 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase border ${LABEL_STYLES[item.buildLabel]}`}
            >
              {item.buildLabel}
            </span>
          </div>
          <h3 className="font-heading text-lg font-extrabold text-white group-hover:text-accent transition-colors leading-snug line-clamp-2">
            {item.title}
          </h3>
          <p className="text-sm text-brand-secondary leading-relaxed line-clamp-3">
            {item.shortDesc}
          </p>
        </div>

        <div className="space-y-3 pt-2 border-t border-white/[0.06]">
          <div className="flex flex-wrap gap-1.5">
            {item.tools.slice(0, 4).map((tool) => (
              <span
                key={tool}
                className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono text-zinc-300"
              >
                {tool}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs font-mono font-bold text-accent">
            <span className="inline-flex items-center gap-1.5">
              <span>{item.publishPage ? 'View problem & solution' : 'Open full preview'}</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </span>
            {item.githubUrl && (
              <ExternalLink size={12} className="text-brand-muted group-hover:text-accent" />
            )}
          </div>
        </div>
      </div>
    </article>
  );

  if (!item.publishPage && onPreview) {
    return (
      <button
        type="button"
        onClick={() => onPreview(item)}
        className="text-left h-full w-full focus:outline-none focus:ring-2 focus:ring-accent/50 rounded-2xl"
      >
        {cardInner}
      </button>
    );
  }

  return (
    <Link to={href} className="block h-full focus:outline-none focus:ring-2 focus:ring-accent/50 rounded-2xl">
      {cardInner}
    </Link>
  );
};
