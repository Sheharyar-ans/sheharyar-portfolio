import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Sparkles,
  Gamepad2
} from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { AeoDirectAnswer } from '../components/seo/AeoDirectAnswer';
import { InteractiveGameArena } from '../components/arcade/InteractiveGameArena';
import { ARCADE_GAMES_CATALOG } from '../data/arcadeGamesCatalog';

interface IndividualGamePageProps {
  onOpenInquiry: () => void;
}

export const IndividualGamePage: React.FC<IndividualGamePageProps> = ({ onOpenInquiry }) => {
  const { gameSlug } = useParams<{ gameSlug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const game = ARCADE_GAMES_CATALOG.find((g) => g.slug === gameSlug);
  if (!game) {
    return <Navigate to="/code-arcade/" replace />;
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [gameSlug]);

  const relatedGames = ARCADE_GAMES_CATALOG.filter((g) => game.relatedGameSlugs.includes(g.slug));

  const gameSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'VideoGame',
        '@id': `https://sheharyarsiraj.com/code-arcade/${game.slug}/#game`,
        name: game.title,
        description: game.metaDescription,
        genre: ['Educational', 'Coding Practice', 'Simulation'],
        gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
        operatingSystem: 'Any',
        author: {
          '@type': 'Person',
          '@id': 'https://sheharyarsiraj.com/#person',
          name: 'Sheharyar Siraj'
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock'
        }
      },
      {
        '@type': 'FAQPage',
        mainEntity: game.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <SEOHead
        title={game.metaTitle}
        description={game.metaDescription}
        canonicalUrl={`https://sheharyarsiraj.com/code-arcade/${game.slug}/`}
        schema={gameSchema}
        noindex={true}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <Breadcrumbs
          items={[
            { label: 'CODE ARCADE', href: '/code-arcade/' },
            { label: game.title.split(':')[0].toUpperCase() }
          ]}
        />
        <Link
          to="/code-arcade/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-accent hover:text-white transition-colors"
        >
          <ArrowLeft size={13} />
          <span>All 7 Coding Games Hub</span>
        </Link>
      </div>

      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold border ${game.accentClass}`}>
            {game.badge}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-brand-muted uppercase">
            {game.phase}
          </span>
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.1] mb-4">
          {game.title}
        </h1>

        <p className="text-brand-secondary text-sm sm:text-base max-w-3xl leading-relaxed">
          {game.shortDesc}
        </p>
      </header>

      {/* Interactive Game Arena */}
      <section className="mb-14">
        <InteractiveGameArena
          initialMode={game.mode}
          lockedMode={game.slug !== 'algorithmic-puzzle-boss-arena'}
          onXpGained={(xp) => {
            if (typeof window !== 'undefined') {
              const prevXp = Number(localStorage.getItem('sheharyar_arcade_xp') || 0);
              const prevSolved = Number(localStorage.getItem('sheharyar_arcade_solved') || 0);
              localStorage.setItem('sheharyar_arcade_xp', String(prevXp + xp));
              localStorage.setItem('sheharyar_arcade_solved', String(prevSolved + 1));
            }
          }}
        />
      </section>

      {/* AEO Direct Answer */}
      <AeoDirectAnswer
        summary={game.aeoDirectAnswer}
        keyTakeaways={game.skills.map((s) => `Hands-on real-code practice in ${s}`)}
        badge={`AEO OVERVIEW • ${game.badge}`}
      />

      {/* Related Games Internal Linking Grid */}
      <section className="my-14 p-6 sm:p-8 rounded-2xl bg-surface-1 border border-brand-border/70">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-brand-border/40">
          <div>
            <span className="text-[10px] font-mono text-accent font-bold uppercase tracking-widest block mb-1">
              CONTINUE PRACTICING
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
              Related Interactive Coding &amp; Data Games
            </h2>
          </div>
          <Link
            to="/code-arcade/"
            className="text-xs font-mono text-accent hover:text-white flex items-center gap-1"
          >
            <Gamepad2 size={13} />
            <span>Explore All 7 Games</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {relatedGames.map((rg) => (
            <Link
              key={rg.slug}
              to={`/code-arcade/${rg.slug}/`}
              className="p-4 rounded-xl bg-surface-2/60 border border-brand-border/50 hover:border-accent transition-all group flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono text-accent block mb-1">{rg.badge}</span>
                <h3 className="font-heading text-sm font-bold text-white group-hover:text-accent mb-1.5">
                  {rg.title}
                </h3>
                <p className="text-[11px] text-brand-secondary line-clamp-2">{rg.shortDesc}</p>
              </div>
              <span className="mt-3 text-[11px] font-mono text-accent inline-flex items-center gap-1 font-bold">
                Play Now <ArrowRight size={12} />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-brand-border/40 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <span className="text-brand-secondary">
            Built by <Link to="/about/" className="text-white hover:text-accent font-semibold">Sheharyar Siraj</Link>, independent engineer for{' '}
            <Link to={game.relatedService.href} className="text-accent hover:underline font-semibold">
              {game.relatedService.label}
            </Link>{' '}
            and{' '}
            <Link to="/services/white-label-agency-automation/" className="text-accent hover:underline font-semibold">
              white-label agency development
            </Link>.
          </span>
          <div className="flex items-center gap-4">
            <Link to="/services/" className="text-brand-secondary hover:text-accent">
              All Services →
            </Link>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="px-4 py-1.5 rounded-lg bg-surface-2 border border-accent/40 text-accent font-bold hover:bg-accent hover:text-black transition-colors"
            >
              Discuss a Project
            </button>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="my-12 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent font-bold uppercase tracking-wider mb-2">
            <HelpCircle size={13} />
            <span>GAME FAQ</span>
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {game.faqs.map((faq, idx) => (
            <div key={idx} className="rounded-xl bg-surface-1 border border-brand-border/60 overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 font-heading font-bold text-sm text-white hover:text-accent flex items-center justify-between gap-4 text-left"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp size={16} className="text-accent shrink-0" /> : <ChevronDown size={16} className="text-brand-muted shrink-0" />}
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-4 text-xs sm:text-sm text-brand-secondary leading-relaxed border-t border-brand-border/30 pt-2">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
