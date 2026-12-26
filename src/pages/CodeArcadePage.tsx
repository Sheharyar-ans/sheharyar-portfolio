import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Gamepad2, 
  Terminal, 
  Sparkles, 
  Trophy, 
  ChevronDown, 
  CheckCircle2, 
  ArrowRight, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  HelpCircle, 
  ChevronUp, 
  Layers, 
  ExternalLink,
  Flame,
  Star,
  RefreshCw
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/seo/SEOHead';
import { ARCADE_TRACKS, LanguageKey, ArcadeLevel } from '../data/arcadeGameData';
import { ARCADE_GAMES_CATALOG } from '../data/arcadeGamesCatalog';
import { ArcadeHero } from '../components/arcade/ArcadeHero';
import { Arcade3DViewport } from '../components/arcade/Arcade3DViewport';
import { ArcadeEditor } from '../components/arcade/ArcadeEditor';
import { InteractiveGameArena } from '../components/arcade/InteractiveGameArena';
import { arcadeAudio } from '../utils/arcadeAudio';

gsap.registerPlugin(ScrollTrigger);

interface CodeArcadePageProps {
  onOpenInquiry: () => void;
}

const ARCADE_FAQS = [
  {
    q: 'What is the best free browser game to learn Python and JavaScript without video tutorials?',
    a: 'Sheharyar Siraj Code Arcade is a free browser-based 2D and 3D coding game with zero signup required. Instead of watching passive video tutorials, beginners and developers write real JavaScript and Python functions that control an autonomous 2D cyber bot, dodge patrol drones, or power playable 2D platformer physics in fullscreen.'
  },
  {
    q: 'How can I learn JavaScript by building retro 2D arcade games in my browser?',
    a: 'Switch to the "Code Your 2D Game" mode inside the arena and write your own onFrame(player, input, world) physics loop. You code real velocity, gravity, jumping, and enemy-chase AI in JavaScript or Python, then press Run & Play 2D to control your game live with WASD or Arrow keys.'
  },
  {
    q: 'How does the in-browser code evaluation engine execute JavaScript and Python safely?',
    a: 'JavaScript runs in an isolated strict sandbox, while Python code is transpiled in-browser into deterministic JavaScript with full support for indentation blocks, loops, list comprehensions, and built-in functions. Everything executes 100% client-side in your browser with zero server lag.'
  },
  {
    q: 'Can I play the 2D coding game in Fullscreen mode without distractions?',
    a: 'Yes. Click the Fullscreen button in the top control bar to hide all surrounding page sections and expand the 2D Canvas, code editor, live tick debugger, and console across your entire screen. Press Esc or Exit Fullscreen anytime to return.'
  },
  {
    q: 'Is this interactive Python and JavaScript coding game suitable for complete beginners?',
    a: 'Yes. Every mode includes Easy, Medium, and Hard difficulty tiers with clean starter templates, API guides, and tactical hints. Beginners can start with simple nearestCoin() movement or WASD velocity, while advanced coders can build multi-drone evasion and seeker AI.'
  },
  {
    q: 'How is player progress, XP, and streaks saved across browser sessions?',
    a: 'All player telemetry, including total experience points (XP), player rank, and win streaks, is persisted automatically in your browser localStorage. Your progress remains saved across reloads with zero account creation.'
  }
];

export const CodeArcadePage: React.FC<CodeArcadePageProps> = ({ onOpenInquiry }) => {
  // Game State
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageKey>('javascript');
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // 3D Viewport Reactive State
  const [isExecuting, setIsExecuting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Victory Modal State
  const [showVictoryModal, setShowVictoryModal] = useState(false);
  const [lastEarnedXp, setLastEarnedXp] = useState(0);

  // Player Progress (LocalStorage)
  const [playerStats, setPlayerStats] = useState({
    totalXp: 0,
    playerLevel: 1,
    streakDays: 1,
    solvedCount: 0
  });

  const arenaRef = useRef<HTMLDivElement>(null);
  const tiltCardsRef = useRef<HTMLDivElement>(null);

  // Load progress from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedXp = Number(localStorage.getItem('sheharyar_arcade_xp') || 0);
      const savedSolved = Number(localStorage.getItem('sheharyar_arcade_solved') || 0);
      const calculatedLevel = Math.max(1, Math.floor(savedXp / 500) + 1);

      setPlayerStats({
        totalXp: savedXp,
        playerLevel: calculatedLevel,
        streakDays: 1,
        solvedCount: savedSolved
      });
    }
  }, []);

  const currentTrack = ARCADE_TRACKS[selectedLanguage];
  const currentLevel = currentTrack.levels[currentLevelIndex] || currentTrack.levels[0];

  // GSAP ScrollTrigger for 3D tilt cards
  useEffect(() => {
    // Refresh ScrollTrigger after layout settles
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    const ctx = gsap.context(() => {
      if (tiltCardsRef.current && tiltCardsRef.current.children.length > 0) {
        gsap.fromTo(
          tiltCardsRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: tiltCardsRef.current,
              start: 'top 95%',
              once: true
            },
            clearProps: 'all'
          }
        );
      }
    });

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  const handleScrollToArena = () => {
    arenaRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLanguageChange = (lang: LanguageKey) => {
    arcadeAudio.playClick();
    setSelectedLanguage(lang);
    setCurrentLevelIndex(0);
    setLanguageDropdownOpen(false);
    setIsSuccess(false);
    setHasError(false);
    setIsExecuting(false);
  };

  const handleLevelSelect = (index: number) => {
    arcadeAudio.playClick();
    setCurrentLevelIndex(index);
    setIsSuccess(false);
    setHasError(false);
    setIsExecuting(false);
  };

  const handleLevelSuccess = (xp: number) => {
    setIsSuccess(true);
    setHasError(false);
    setLastEarnedXp(xp);
    setShowVictoryModal(true);

    // Update player progress
    setPlayerStats((prev) => {
      const nextXp = prev.totalXp + xp;
      const nextSolved = prev.solvedCount + 1;
      const nextLevel = Math.max(1, Math.floor(nextXp / 500) + 1);

      if (typeof window !== 'undefined') {
        localStorage.setItem('sheharyar_arcade_xp', String(nextXp));
        localStorage.setItem('sheharyar_arcade_solved', String(nextSolved));
      }

      return {
        ...prev,
        totalXp: nextXp,
        solvedCount: nextSolved,
        playerLevel: nextLevel
      };
    });
  };

  const handleNextLevel = () => {
    arcadeAudio.playClick();
    setShowVictoryModal(false);
    if (currentLevelIndex < currentTrack.levels.length - 1) {
      setCurrentLevelIndex(currentLevelIndex + 1);
    } else {
      // Loop to first level or switch track
      setCurrentLevelIndex(0);
    }
    setIsSuccess(false);
    setHasError(false);
  };

  // Structured Schema for Google & AEO
  const arcadeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'VideoGame',
        '@id': 'https://sheharyarsiraj.com/code-arcade/#game',
        name: '3D Code Arcade: Gamified Software Practice Arena',
        description: 'Free browser-based 3D coding game to practice JavaScript, Python, React, HTML/CSS, and Webhook APIs with zero login.',
        genre: ['Educational', 'Coding Practice', 'Puzzle', 'Arcade'],
        gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
        operatingSystem: 'Any (Chrome, Firefox, Safari, Edge)',
        inLanguage: 'en-US',
        author: {
          '@type': 'Person',
          '@id': 'https://sheharyarsiraj.com/#person',
          name: 'Sheharyar Siraj',
          url: 'https://sheharyarsiraj.com/'
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock'
        }
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Sheharyar Siraj 3D Code Arcade',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web Browser',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        }
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://sheharyarsiraj.com/code-arcade/#faq',
        mainEntity: ARCADE_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a
          }
        }))
      }
    ]
  };

  return (
    <div className="relative min-h-screen bg-bg text-white selection:bg-accent/30 selection:text-white">
      <SEOHead
        title="Free 2D Browser Coding Game: Learn Python & JavaScript | No Signup"
        description="Play one of the best browser games to learn Python and JavaScript free without video tutorials. Code real 2D cyber arenas, build retro arcade game physics, and play in fullscreen with zero signup."
        canonicalUrl="https://sheharyarsiraj.com/code-arcade/"
        schema={arcadeSchema}
        noindex={true}
      />

      {/* Hero Section */}
      <ArcadeHero
        playerStats={playerStats}
        onScrollToArena={handleScrollToArena}
      />

      {/* ================= SECTION 2: ALL INTERACTIVE CODING & DATA GAMES DIRECTORY ================= */}
      <section
        ref={arenaRef}
        id="arcade-arena"
        className="pt-8 pb-20 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-b border-brand-border/60 pb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent font-bold uppercase tracking-wider mb-2">
              <Gamepad2 size={14} />
              <span>7 FREE BROWSER GAMES • NO SIGNUP REQUIRED</span>
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
              Choose Your Interactive Coding, Data &amp; AI Game
            </h2>
            <p className="text-xs sm:text-sm text-brand-secondary mt-2 max-w-2xl">
              Select any game below to launch its dedicated fullscreen coding arena. Practice Python, JavaScript, SQL, Excel, Power BI DAX, ETL pipelines, and Agentic AI hands-on.
            </p>
          </div>
          <Link
            to="/blog/best-browser-coding-games-learn-python-javascript-2d-arena/"
            className="text-xs font-mono text-accent hover:text-white inline-flex items-center gap-1 shrink-0"
          >
            <span>Read: How 2D Coding Games Work</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARCADE_GAMES_CATALOG.map((game) => (
            <Link
              key={game.slug}
              to={`/code-arcade/${game.slug}/`}
              className="p-6 rounded-2xl bg-surface-1 border border-brand-border/80 hover:border-accent transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border ${game.accentClass}`}>
                    {game.badge}
                  </span>
                  <span className="text-[10px] font-mono text-brand-muted uppercase">
                    {game.phase}
                  </span>
                </div>

                <h3 className="font-heading text-lg sm:text-xl font-bold text-white group-hover:text-accent transition-colors mb-2.5 leading-snug">
                  {game.title}
                </h3>

                <p className="text-xs sm:text-sm text-brand-secondary font-body leading-relaxed mb-5">
                  {game.shortDesc}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-brand-border/40">
                  {game.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-2 text-zinc-300 border border-brand-border/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="w-full py-2.5 px-4 rounded-xl bg-surface-2 group-hover:bg-accent group-hover:text-black text-white font-mono text-xs font-bold flex items-center justify-between transition-all border border-brand-border group-hover:border-accent">
                  <span>PLAY GAME IN FULLSCREEN</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Soft "Built By" Contextual Link Bar */}
        <div className="mt-8 p-4 rounded-2xl bg-surface-1/80 border border-brand-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
          <p className="text-brand-secondary">
            Built by <Link to="/about/" className="text-white hover:text-accent font-semibold">Sheharyar Siraj</Link>, independent developer working remotely with teams needing{' '}
            <Link to="/services/white-label-agency-automation/" className="text-accent hover:underline">white-label WordPress development</Link>,{' '}
            <Link to="/services/workflow-automation-n8n/" className="text-accent hover:underline">n8n workflow automation</Link>, or{' '}
            <Link to="/services/data-science-analytics/" className="text-accent hover:underline">SQL &amp; Power BI analytics</Link>.
          </p>
          <Link
            to="/services/"
            className="text-accent hover:text-white font-bold shrink-0 inline-flex items-center gap-1"
          >
            <span>Explore Engineering Services</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </section>

      {/* ================= VICTORY CELEBRATION MODAL ================= */}
      {showVictoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-surface-1 border border-accent/40 shadow-[0_0_50px_rgba(250,204,21,0.25)] text-center font-mono">
            {/* Mascot Avatar */}
            <div className="w-24 h-24 aspect-square rounded-2xl bg-black border border-accent/40 p-1 mx-auto mb-4 overflow-hidden shadow-xl">
              <img
                src="/assets/images/arcade/arcade-cyber-bot.webp"
                alt="Cyber-Bot Pilot Code Arcade Security Mascot"
                width="96"
                height="96"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 text-accent text-xs font-bold uppercase tracking-wider mb-2">
              <Trophy size={13} />
              <span>SECTOR PROTOCOL CLEARED</span>
            </div>

            <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-2">
              EXCELLENT WORK, PILOT!
            </h3>

            <p className="text-xs text-brand-secondary font-body leading-relaxed mb-6">
              You successfully injected the algorithmic payload, decrypted the target nodes, and secured the telemetry stream.
            </p>

            <div className="p-4 rounded-xl bg-surface-2/80 border border-brand-border/60 mb-6 flex items-center justify-around text-xs">
              <div>
                <div className="text-brand-muted text-[10px]">XP HARVESTED</div>
                <div className="text-accent font-bold text-base">+{lastEarnedXp} XP</div>
              </div>
              <div className="h-6 w-[1px] bg-brand-border/60" />
              <div>
                <div className="text-brand-muted text-[10px]">NEXT RANK AT</div>
                <div className="text-cyan-400 font-bold text-base">{playerStats.playerLevel * 500} XP</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setShowVictoryModal(false)}
                className="flex-1 py-3 rounded-xl bg-surface-2 border border-brand-border text-white text-xs font-bold hover:bg-surface-3 transition-colors"
              >
                Review Code
              </button>
              <button
                onClick={handleNextLevel}
                className="flex-1 py-3 rounded-xl bg-accent text-black font-bold text-xs hover:bg-white transition-all shadow-md shadow-accent/20 flex items-center justify-center gap-1.5 active:scale-95"
              >
                <span>NEXT SECTOR</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= SECTION 3: HOW THE CODE ARENA WORKS ================= */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto border-t border-brand-border/60">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-accent font-bold uppercase tracking-wider mb-2">
            <Zap size={13} />
            <span>THE 3-STEP GAME LOOP</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
            HOW THE 3D CODE ARENA WORKS
          </h2>
          <p className="text-xs sm:text-sm text-brand-secondary font-body mt-2 leading-relaxed">
            Deliberate practice engineered around low latency, real-time visual feedback, and zero cognitive friction.
          </p>
        </div>

        <div ref={tiltCardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: '01',
              title: 'Choose Mode & Language',
              desc: 'Select between Step-by-Step Puzzle Solver and 1v1 Arcade Fighter. Practice Python, JavaScript, React, CSS, or JSON APIs with Easy, Medium, or Hard difficulty.',
              badge: 'ZERO PRE-FILLED CODE',
              icon: Gamepad2,
              glowColor: 'from-cyan-500/20 to-blue-500/0',
              accentColor: 'text-cyan-400 border-cyan-500/30 bg-cyan-950/40'
            },
            {
              num: '02',
              title: 'Write Algorithmic Logic',
              desc: 'Start with a completely blank IDE. Type your own logic from scratch. Strict sandbox compilers evaluate syntax, navigation vectors, and test assertions.',
              badge: 'STRICT EVALUATION',
              icon: Cpu,
              glowColor: 'from-amber-500/20 to-yellow-500/0',
              accentColor: 'text-amber-400 border-amber-500/30 bg-amber-950/40'
            },
            {
              num: '03',
              title: 'Watch Real-Time Simulation',
              desc: 'Execute your code to watch the drone navigate step-by-step or strike enemy bosses in 1v1 combat with HP bars, combo meters, and infinite endless replay.',
              badge: 'ENDLESS GAMEPLAY',
              icon: Zap,
              glowColor: 'from-lime-500/20 to-emerald-500/0',
              accentColor: 'text-accent border-accent/30 bg-accent/10'
            }
          ].map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.num}
                className="p-6 sm:p-7 rounded-2xl bg-surface-1 border border-brand-border/80 hover:border-accent transition-all duration-300 group relative overflow-hidden flex flex-col justify-between shadow-xl"
              >
                {/* Subtle top neon ambient glow */}
                <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${card.glowColor} blur-2xl pointer-events-none group-hover:scale-150 transition-transform duration-500`} />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border ${card.accentColor}`}>
                      {card.badge}
                    </span>
                    <div className="text-3xl font-heading font-black text-white/20 group-hover:text-accent/40 transition-colors font-mono">
                      {card.num}
                    </div>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-surface-2 border border-brand-border/80 flex items-center justify-center mb-4 text-white group-hover:text-accent group-hover:scale-110 transition-all shadow-md">
                    <IconComponent size={22} />
                  </div>

                  <h3 className="font-heading font-bold text-lg text-white mb-2.5 group-hover:text-accent transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-brand-secondary font-body leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-brand-border/40 flex items-center justify-between text-[11px] font-mono text-brand-muted">
                  <span>STEP {card.num} / 03</span>
                  <span className="text-accent group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 font-bold">
                    ACTIVE &gt;
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= SECTION 4: SUPPORTED LANGUAGES & SKILL TRACKS ================= */}
      <section id="skill-tracks" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto border-t border-brand-border/60">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-2">
            <Layers size={13} />
            <span>DISCIPLINE MATRIX</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
            5 DEDICATED CODING TRACKS
          </h2>
          <p className="text-xs sm:text-sm text-brand-secondary font-body mt-2">
            Each track includes 5 progressive algorithmic sectors specifically calibrated for real-world software engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(Object.keys(ARCADE_TRACKS) as LanguageKey[]).map((key) => {
            const track = ARCADE_TRACKS[key];
            return (
              <div
                key={key}
                onClick={() => {
                  handleLanguageChange(key);
                  handleScrollToArena();
                }}
                className="p-6 rounded-2xl bg-surface-1 border border-brand-border/80 hover:border-accent transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{track.icon}</span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-surface-2 text-brand-muted">
                      5 SECTORS
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white group-hover:text-accent transition-colors mb-2">
                    {track.name}
                  </h3>
                  <p className="text-xs text-brand-secondary font-body leading-relaxed">
                    {track.description}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-brand-border/40 flex items-center justify-between text-xs font-mono text-accent">
                  <span>LAUNCH TRACK</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}

          {/* Bonus Track: Architecture Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-surface-1 via-surface-2 to-black border border-accent/40 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">🛡️</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-accent/20 text-accent">
                  COMING SOON
                </span>
              </div>
              <h3 className="font-heading font-bold text-lg text-white mb-2">
                SQL & Database Indexing
              </h3>
              <p className="text-xs text-brand-secondary font-body leading-relaxed">
                Query profiler puzzles, deadlocks resolution, and InnoDB buffer tuning challenges.
              </p>
            </div>

            <div className="pt-6 mt-4 border-t border-brand-border/40 text-xs font-mono text-brand-muted">
              EXPANDING IN SEASON 02
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: WHY GAMIFIED CODING ACCELERATES MASTERY (SEO/AEO HUB) ================= */}
      <section className="py-20 px-4 sm:px-6 max-w-5xl mx-auto border-t border-brand-border/60 text-left">
        <article className="space-y-8 font-body">
          <header className="space-y-3">
            <span className="text-xs font-mono text-accent font-bold uppercase tracking-wider">
              EDUCATIONAL COGNITIVE ARCHITECTURE
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
              Why 2D Browser Coding Games Help You Learn Python and JavaScript Faster
            </h2>
          </header>

          <p className="content-capsule p-4 rounded-xl bg-accent/[0.04] border border-accent/20 text-sm sm:text-base text-white/95 font-medium leading-relaxed">
            Interactive 2D browser coding games accelerate programming mastery by turning abstract loops, conditionals, and functions into instant visual feedback. Instead of watching passive video tutorials, learners write real Python and JavaScript side by side to steer autonomous bots, dodge hazards, and build playable 2D arcade physics with zero setup or signup.
          </p>

          <p className="text-sm sm:text-base text-brand-secondary leading-relaxed">
            Traditional software engineering education suffers from an acute feedback latency problem. When developers read syntax manuals or work through disconnected documentation tutorials, the cognitive gap between writing logic and observing its consequence can span minutes or hours. In deliberate practice, tight feedback loops ensure every line of code immediately produces an observable, deterministic result on the 2D canvas.
          </p>

          <div className="p-6 rounded-2xl bg-surface-1 border border-brand-border space-y-4">
            <h3 className="font-heading font-bold text-lg text-white">
              Lightweight 2D Game Physics + Real-Time Code Execution (Fullscreen Ready)
            </h3>
            <p className="text-xs sm:text-sm text-brand-secondary leading-relaxed">
              By pairing an in-browser code editor with a lightweight 60 FPS HTML5 2D Canvas simulation, the Code Arcade activates procedural memory pathways. Whether you are practicing Python logic with puzzle challenges or learning JavaScript by building retro arcade game mechanics, you see your algorithm run tick-by-tick in real time.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-white/90 pl-4 list-disc marker:text-accent">
              <li><strong>Coding Practice Without Video Tutorials:</strong> Zero IDE installation, zero dependencies, and no signup walls so beginners can write real code within seconds.</li>
              <li><strong>2D Arena &amp; Build-Your-Own-Game Modes:</strong> Code autonomous bot sensors with <code>onTick(bot, world)</code> or program your own WASD movement and platformer gravity with <code>onFrame(player, input, world)</code>.</li>
              <li><strong>Distraction-Free Fullscreen Mode:</strong> Expand the 2D game and code editor to fill your entire browser screen with one click, complete with live tick debugging and synthesized audio feedback.</li>
            </ul>
          </div>
        </article>
      </section>

      {/* ================= SECTION 6: FAQ ACCORDION ================= */}
      <section className="py-20 px-4 sm:px-6 max-w-4xl mx-auto border-t border-brand-border/60">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-accent font-bold uppercase tracking-wider mb-2">
            <HelpCircle size={13} />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
            ARCADE TECHNICAL INTEL
          </h2>
        </div>

        <div className="space-y-3">
          {ARCADE_FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-surface-1 border border-brand-border/60 overflow-hidden text-left"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 sm:p-5 font-heading font-bold text-sm sm:text-base text-white hover:text-accent transition-colors flex items-center justify-between gap-4 text-left"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp size={16} className="text-accent shrink-0" />
                ) : (
                  <ChevronDown size={16} className="text-brand-muted shrink-0" />
                )}
              </button>

              {openFaq === idx && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-brand-secondary font-body leading-relaxed border-t border-brand-border/30">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECTION 7: ARCHITECT CREDIT BANNER ================= */}
      <section className="py-20 px-4 sm:px-6 max-w-5xl mx-auto border-t border-brand-border/60">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-surface-1 via-surface-2 to-surface-1 border border-brand-border relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-left">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-accent font-bold uppercase tracking-wider">
              <Cpu size={14} />
              <span>ARCHITECTED BY SHEHARYAR SIRAJ</span>
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
              Need High-Performance Web Architecture or Custom AI Systems?
            </h3>
            <p className="text-xs sm:text-sm text-brand-secondary font-body leading-relaxed">
              From zero-bloat custom WordPress VIP platforms to sub-600ms conversational AI voice agents and autonomous n8n pipelines, Sheharyar Siraj engineers mission-critical digital systems for international enterprises.
            </p>
          </div>

          <button
            onClick={onOpenInquiry}
            className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-accent text-black font-mono font-bold text-xs hover:bg-white transition-all shadow-lg shadow-accent/20 flex items-center justify-center gap-2 shrink-0 active:scale-95"
          >
            <span>Initiate Project Consultation</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>
    </div>
  );
};
