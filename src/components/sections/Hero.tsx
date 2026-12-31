import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, useMotionValue, MotionValue } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../../data/portfolioData';
import { trackConversionEvent } from '../../utils/analytics';

interface HeroProps {
  onOpenInquiry?: () => void;
}

interface CalloutCardItem {
  num: string;
  title: string;
  subtitle: string;
  to?: string;
  accentValue?: string;
}

/**
 * Card-locked glowing amber (#FACC15) SVG elbow connector.
 * Anchored directly to each card's inner edge so lines NEVER drift or misalign
 * on any aspect ratio (1024x600, 1280x680, 1366x768, 1920x1080, 2560x1440).
 */
const CardConnector: React.FC<{
  side: 'left' | 'right';
  position: 'top' | 'bottom';
  progress: MotionValue<number>;
}> = ({ side, position, progress }) => {
  const dotScale = useTransform(progress, [0, 0.35, 1], [0, 1, 1]);

  // Viewbox 200x44: line starts at card edge and elbows cleanly toward the centered portrait
  // Top connectors travel farther inward (head/temple is narrower than shoulders)
  const isLeft = side === 'left';
  const isTop = position === 'top';

  const d = isLeft
    ? isTop
      ? 'M 0 10 L 118 10 L 190 36'
      : 'M 0 34 L 118 34 L 190 8'
    : isTop
      ? 'M 200 10 L 82 10 L 10 36'
      : 'M 200 34 L 82 34 L 10 8';

  // Responsive reach: keeps the glowing anchor dot near Sheharyar's head (top) & shoulders (bottom)
  const connectorWidth = isTop
    ? 'w-[clamp(74px,11.5vw,200px)]'
    : 'w-[clamp(52px,7.5vw,138px)]';

  // Exact % position matching path endpoint inside viewBox 0 0 200 44 (circle stays perfectly round on all screens)
  const dotTopPct = isTop ? '81.8%' : '18.2%';
  const dotSideStyle = isLeft ? { left: '95%' } : { right: '95%' };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none hidden lg:block absolute top-1/2 -translate-y-1/2 h-[44px] z-10 ${connectorWidth} ${
        isLeft ? 'left-full ml-1' : 'right-full mr-1'
      }`}
    >
      <svg
        viewBox="0 0 200 44"
        preserveAspectRatio="none"
        fill="none"
        className="w-full h-full overflow-visible"
      >
        <motion.path
          d={d}
          stroke="#FACC15"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.95"
          style={{ pathLength: progress }}
        />
      </svg>
      <span
        style={{ top: dotTopPct, ...dotSideStyle }}
        className={`absolute -translate-y-1/2 flex items-center justify-center ${
          isLeft ? '-translate-x-1/2' : 'translate-x-1/2'
        }`}
      >
        <motion.span
          style={{ scale: dotScale }}
          className="block w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(250,204,21,0.95)] ring-4 ring-accent/25"
        />
      </span>
    </div>
  );
};

const DesktopCalloutCard: React.FC<{
  item: CalloutCardItem;
  side: 'left' | 'right';
  position: 'top' | 'bottom';
  progress: MotionValue<number>;
}> = ({ item, side, position, progress }) => {
  const cardBody = (
    <div
      className="group relative rounded-xl xl:rounded-2xl border border-white/15 hover:border-accent/60 transition-all shadow-[0_14px_38px_rgba(0,0,0,0.65)] text-left"
      style={{
        padding: 'clamp(0.65rem, min(1.05vw, 1.85vh), 1.25rem)',
        backgroundColor: 'rgba(14, 14, 16, 0.9)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <CardConnector side={side} position={position} progress={progress} />

      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="font-mono text-[clamp(0.58rem,min(0.75vw,1.35vh),0.72rem)] font-bold tracking-widest text-accent">
          {item.num}
        </span>
        {item.to && (
          <ArrowRight
            size={12}
            className="text-brand-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0"
          />
        )}
      </div>

      {item.accentValue ? (
        <div
          className="font-heading font-black text-accent tracking-tight leading-none mb-1"
          style={{ fontSize: 'clamp(1.25rem, min(2.1vw, 3.6vh), 2rem)' }}
        >
          {item.accentValue}
        </div>
      ) : null}

      <h3
        className="font-heading font-extrabold text-white tracking-wide uppercase leading-snug group-hover:text-accent transition-colors"
        style={{ fontSize: 'clamp(0.68rem, min(0.95vw, 1.75vh), 0.95rem)' }}
      >
        {item.title}
      </h3>
      <p
        className="font-mono text-brand-secondary mt-1 leading-snug"
        style={{ fontSize: 'clamp(0.56rem, min(0.74vw, 1.35vh), 0.75rem)' }}
      >
        {item.subtitle}
      </p>
    </div>
  );

  if (item.to) {
    return (
      <Link to={item.to} className="block pointer-events-auto">
        {cardBody}
      </Link>
    );
  }
  return <div className="pointer-events-auto">{cardBody}</div>;
};

const MobileGlassCard: React.FC<{ item: CalloutCardItem }> = ({ item }) => {
  const inner = (
    <div
      className="group relative h-full p-4 rounded-2xl border border-white/15 hover:border-accent/50 transition-all text-left overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
      style={{
        backgroundColor: 'rgba(14, 14, 16, 0.92)',
        borderColor: 'rgba(255, 255, 255, 0.12)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >
      <span
        aria-hidden="true"
        className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-accent/60 to-transparent"
      />
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-accent">
          <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_#FACC15]" />
          {item.num}
        </span>
        {item.to && (
          <ArrowRight size={13} className="text-brand-muted group-hover:text-accent shrink-0" />
        )}
      </div>
      {item.accentValue && (
        <div className="font-heading text-2xl font-black text-accent tracking-tight leading-none mb-1.5">
          {item.accentValue}
        </div>
      )}
      <h3 className="font-heading text-xs sm:text-sm font-extrabold text-white uppercase tracking-wide leading-snug group-hover:text-accent transition-colors">
        {item.title}
      </h3>
      <p className="text-[11px] font-mono text-brand-secondary mt-1.5 leading-relaxed">
        {item.subtitle}
      </p>
    </div>
  );

  if (item.to) {
    return (
      <Link to={item.to} className="block h-full">
        {inner}
      </Link>
    );
  }
  return <div className="h-full">{inner}</div>;
};

export const Hero: React.FC<HeroProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothP = useSpring(scrollYProgress, {
    stiffness: 52,
    damping: 22,
    mass: 0.85,
    restDelta: 0.0005,
  });

  // Portrait stays dead CENTER across every beat
  const portraitScale = useTransform(smoothP, [0, 0.22, 0.85, 1.0], [1.0, 0.96, 0.95, 0.9]);
  const portraitOpacity = useTransform(smoothP, [0, 0.94, 1.0], [1, 1, 0.2]);

  // BEAT 1 (0 -> 0.22): Original "Hi, I'm Sheharyar" untouched
  const beat1Opacity = useTransform(smoothP, [0, 0.13, 0.21], [1, 1, 0]);
  const beat1Y = useTransform(smoothP, [0, 0.21], [0, -36]);
  const beat1Events = useTransform(smoothP, (v) => (v < 0.18 ? 'auto' : 'none'));

  // BEAT 2 (0.22 -> 0.50): Centered portrait + "AI PRODUCT ENGINEER" behind + 4 card-locked callouts
  const beat2Opacity = useTransform(smoothP, [0.20, 0.27, 0.43, 0.50], [0, 1, 1, 0]);
  const beat2LineProgress = useTransform(smoothP, [0.23, 0.31, 0.44, 0.49], [0, 1, 1, 0]);
  const beat2LeftX = useTransform(smoothP, [0.21, 0.28, 0.44, 0.50], [-20, 0, 0, -14]);
  const beat2RightX = useTransform(smoothP, [0.21, 0.28, 0.44, 0.50], [20, 0, 0, 14]);
  const beat2Events = useTransform(smoothP, (v) => (v >= 0.22 && v <= 0.48 ? 'auto' : 'none'));

  // BEAT 3 (0.50 -> 0.76): Centered portrait + "VERIFIED RESULTS" behind + 4 metric callouts
  const beat3Opacity = useTransform(smoothP, [0.49, 0.56, 0.70, 0.76], [0, 1, 1, 0]);
  const beat3LineProgress = useTransform(smoothP, [0.51, 0.59, 0.70, 0.75], [0, 1, 1, 0]);
  const beat3LeftX = useTransform(smoothP, [0.50, 0.57, 0.70, 0.76], [-20, 0, 0, -14]);
  const beat3RightX = useTransform(smoothP, [0.50, 0.57, 0.70, 0.76], [20, 0, 0, 14]);
  const beat3Events = useTransform(smoothP, (v) => (v >= 0.51 && v <= 0.74 ? 'auto' : 'none'));

  // BEAT 4 (0.76 -> 1.0): Centered portrait + "LET'S BUILD" behind + 4 action callouts
  const beat4Opacity = useTransform(smoothP, [0.75, 0.82, 0.94, 1.0], [0, 1, 1, 0.25]);
  const beat4LineProgress = useTransform(smoothP, [0.77, 0.85, 0.95, 1.0], [0, 1, 1, 0.6]);
  const beat4LeftX = useTransform(smoothP, [0.76, 0.83, 0.95, 1.0], [-20, 0, 0, -10]);
  const beat4RightX = useTransform(smoothP, [0.76, 0.83, 0.95, 1.0], [20, 0, 0, 10]);
  const beat4Events = useTransform(smoothP, (v) => (v >= 0.77 && v <= 0.98 ? 'auto' : 'none'));

  // Living Portrait smooth mouse-follow lean
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMX = useSpring(mouseX, { stiffness: 55, damping: 20 });
  const smoothMY = useSpring(mouseY, { stiffness: 55, damping: 20 });
  const leanRotateY = useTransform(smoothMX, [-0.5, 0.5], [-4.5, 4.5]);
  const leanRotateX = useTransform(smoothMY, [-0.5, 0.5], [2.5, -2.5]);
  const glowX = useTransform(smoothMX, [-0.5, 0.5], [-26, 26]);
  const glowY = useTransform(smoothMY, [-0.5, 0.5], [-18, 18]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - r.left) / r.width - 0.5);
    mouseY.set((e.clientY - r.top) / r.height - 0.5);
  };

  const beat2Left: CalloutCardItem[] = [
    {
      num: '01',
      title: 'AI Agent Development',
      subtitle: 'LangGraph • Python • Tool Calling',
      to: '/services/agentic-ai-applications/',
    },
    {
      num: '02',
      title: 'Agentic Workflows',
      subtitle: 'n8n • Make • Zapier • 20 Projects',
      to: '/services/workflow-automation-n8n/',
    },
  ];
  const beat2Right: CalloutCardItem[] = [
    {
      num: '03',
      title: 'Voice AI & RAG Chatbots',
      subtitle: 'Vapi • Twilio • WhatsApp • MCP',
      to: '/services/ai-voice-agents/',
    },
    {
      num: '04',
      title: 'Data & WordPress',
      subtitle: 'SQL • Power BI • 1,200+ WP Projects',
      to: '/services/custom-wordpress-development/',
    },
  ];

  const beat3Left: CalloutCardItem[] = [
    {
      num: '01',
      accentValue: '1,200+',
      title: 'WordPress Projects',
      subtitle: 'Custom themes, Elementor, WooCommerce',
    },
    {
      num: '02',
      accentValue: '20',
      title: 'n8n Automation Projects',
      subtitle: 'Manual workload cut by 30 to 60 percent',
    },
  ];
  const beat3Right: CalloutCardItem[] = [
    {
      num: '03',
      accentValue: '5+ Years',
      title: 'Commercial Experience',
      subtitle: 'US, UK, Dubai, Canada, Australia, Europe',
    },
    {
      num: '04',
      accentValue: '40%',
      title: 'Faster Page Loads',
      subtitle: 'Up to 30% organic traffic growth',
    },
  ];

  const beat4Left: CalloutCardItem[] = [
    {
      num: '01',
      title: 'White Label Partner',
      subtitle: 'Your agency sells. I build under NDA.',
      to: '/services/white-label-agency-automation/',
    },
    {
      num: '02',
      title: 'Dubai & Remote',
      subtitle: 'Open to remote & Dubai, UAE relocation',
      to: '/locations/dubai/',
    },
  ];
  const beat4Right: CalloutCardItem[] = [
    {
      num: '03',
      title: 'Pay On Approval',
      subtitle: 'Fixed quotes • 10-day fix guarantee',
      to: '/pricing/',
    },
    {
      num: '04',
      title: 'Get a Free Demo',
      subtitle: 'See a working sample before you pay',
      to: '/free-demo/',
    },
  ];

  return (
    <>
      {/* ================================================================= */}
      {/* MOBILE & TABLET HERO (< 1024px): Modern Annotated Card Aesthetic  */}
      {/* ================================================================= */}
      <section className="lg:hidden relative w-full bg-[#080808] pt-24 pb-14 px-4 sm:px-8 border-b border-white/[0.08] overflow-hidden">
        {/* Subtle grid + ambient amber halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full bg-accent/[0.12] blur-[110px]"
        />

        <div className="max-w-2xl mx-auto relative z-10 flex flex-col items-center text-center">
          {/* Screen 1: Original Name + Portrait */}
          <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-accent uppercase px-3 py-1 rounded-full bg-accent/10 border border-accent/25 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            AI Product Engineer • Data Analyst
          </span>

          <p
            className="font-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap select-none bg-gradient-to-b from-[#646973] via-[#d7e2ea] to-accent bg-clip-text text-transparent mb-2"
            style={{ fontSize: 'clamp(1.95rem, 9.6vw, 3.6rem)' }}
          >
            Hi, I&apos;m Sheharyar
          </p>

          <div className="relative w-[min(270px,64vw)] sm:w-[300px] mx-auto mb-3">
            <img
              src="/assets/images/sheharyar-portrait-nobg.webp"
              alt="Sheharyar Siraj, AI Product Engineer, Agentic Workflow Architect and Data Analyst"
              width={300}
              height={300}
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto object-contain drop-shadow-[0_18px_45px_rgba(0,0,0,0.9)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#080808] to-transparent"
            />
          </div>

          <p className="text-xs sm:text-sm text-[#D7E2EA] leading-relaxed max-w-md mb-1.5">
            AI Product Engineer, Agentic Workflow Architect &amp; Data Analyst building AI agents,
            n8n workflows, voice AI, Power BI dashboards, SQL, Excel automation, and WordPress sites.
          </p>
          <p className="text-[11px] font-mono text-brand-muted mb-5">
            Open to remote work worldwide and relocation to Dubai, UAE.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 w-full max-w-md mb-10">
            <Link
              to="/free-demo/"
              className="px-6 py-3.5 rounded-full bg-accent text-black font-mono text-xs font-bold tracking-[0.12em] uppercase flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(250,204,21,0.3)]"
            >
              <span>Get a free demo</span>
              <ArrowRight size={14} />
            </Link>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              onClick={() => trackConversionEvent('email_click', { location: 'hero_mobile' })}
              className="px-5 py-3.5 rounded-full bg-surface-1/90 text-white border border-white/15 font-mono text-[11px] font-medium flex items-center justify-center gap-2"
            >
              <Mail size={14} className="text-accent shrink-0" />
              <span className="truncate">{CONTACT_INFO.email}</span>
            </a>
          </div>

          {/* Glowing vertical amber connector spine */}
          <div aria-hidden="true" className="w-px h-10 bg-gradient-to-b from-accent to-accent/20 relative">
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_12px_#FACC15]" />
          </div>

          {/* Modern Mobile Section 01: 4 Capability Callouts */}
          <div className="w-full pt-4 pb-8">
            <div className="inline-block font-mono text-[10px] tracking-[0.22em] text-accent uppercase mb-1.5">
              01 / Capabilities
            </div>
            <h2
              className="font-heading font-black uppercase tracking-tight leading-[1.02] bg-gradient-to-r from-[#646973] via-[#d7e2ea] to-accent bg-clip-text text-transparent mb-5"
              style={{ fontSize: 'clamp(1.5rem, 6.4vw, 2.3rem)' }}
            >
              AI Product Engineer
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {[...beat2Left, ...beat2Right].map((item) => (
                <MobileGlassCard key={item.num} item={item} />
              ))}
            </div>
          </div>

          {/* Connector dot */}
          <div aria-hidden="true" className="w-px h-8 bg-gradient-to-b from-accent/60 to-accent/10" />

          {/* Modern Mobile Section 02: Verified Numbers */}
          <div className="w-full pt-4 pb-8">
            <div className="inline-block font-mono text-[10px] tracking-[0.22em] text-accent uppercase mb-1.5">
              02 / Verified Results
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[...beat3Left, ...beat3Right].map((item) => (
                <MobileGlassCard key={item.num} item={item} />
              ))}
            </div>
          </div>

          {/* Connector dot */}
          <div aria-hidden="true" className="w-px h-8 bg-gradient-to-b from-accent/60 to-accent/10" />

          {/* Modern Mobile Section 03: Action Cards */}
          <div className="w-full pt-4">
            <div className="inline-block font-mono text-[10px] tracking-[0.22em] text-accent uppercase mb-1.5">
              03 / Let&apos;s Build
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[...beat4Left, ...beat4Right].map((item) => (
                <MobileGlassCard key={item.num} item={item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* DESKTOP HERO (>= 1024px): Fluid Scaling for Small Laptops to 4K   */}
      {/* ================================================================= */}
      <section
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          mouseX.set(0);
          mouseY.set(0);
        }}
        className="hidden lg:block relative h-[420vh] w-full bg-[#080808] border-b border-white/[0.08]"
      >
        <div
          className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between [perspective:1200px]"
          style={{
            paddingTop: 'clamp(4.4rem, 9vh, 6.2rem)',
            paddingBottom: 'clamp(0.75rem, 2vh, 1.75rem)',
          }}
        >
          {/* Architectural Grid & Warm Yellow Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
          />
          <motion.div
            aria-hidden="true"
            style={{ x: glowX, y: glowY }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(560px,55vh)] h-[min(560px,55vh)] rounded-full bg-accent/[0.11] blur-[140px]"
          />

          {/* BEAT 1: ORIGINAL "Hi, I'm Sheharyar" UNTOUCHED */}
          <motion.div
            style={{ opacity: beat1Opacity, y: beat1Y, pointerEvents: beat1Events as any }}
            className="relative z-10 w-full max-w-[1440px] mx-auto px-6 xl:px-10 flex-1 flex flex-col justify-between will-change-[transform,opacity]"
          >
            <div className="overflow-hidden pt-[clamp(0.5rem,2vh,1.5rem)] text-center">
              <motion.p
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="font-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap select-none bg-gradient-to-b from-[#646973] via-[#d7e2ea] to-accent bg-clip-text text-transparent"
                style={{ fontSize: 'clamp(3.1rem, min(7.2vw, 13vh), 7.2rem)' }}
              >
                Hi, I&apos;m Sheharyar
              </motion.p>
            </div>

            <div className="flex justify-between items-end gap-4 relative z-40 pb-[clamp(3.1rem,7.2vh,4.75rem)]">
              <div className="max-w-[min(360px,29vw)] space-y-1">
                <p className="text-[11px] xl:text-xs font-mono text-accent uppercase tracking-wider">
                  AI Product Engineer, Agentic Workflow Architect &amp; Data Analyst
                </p>
                <p
                  className="text-[#D7E2EA] font-light tracking-wide leading-snug"
                  style={{ fontSize: 'clamp(0.74rem, min(0.96vw, 1.8vh), 0.95rem)' }}
                >
                  AI products, n8n workflows, voice AI agents, RAG chatbots, Power BI dashboards, SQL, Excel automation, and WordPress builds. 1,200+ WP projects, 20 n8n projects, 5+ years.
                </p>
                <p className="text-[10px] xl:text-[11px] font-mono text-brand-muted">
                  Open to remote work worldwide and relocation to Dubai, UAE.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 pr-1 xl:pr-2">
                <Link
                  to="/free-demo/"
                  className="px-4 xl:px-6 py-2.5 xl:py-3 rounded-full bg-accent text-black hover:bg-white transition-all font-mono text-[11px] xl:text-xs font-bold tracking-[0.12em] uppercase flex items-center gap-2 shadow-[0_0_26px_rgba(250,204,21,0.3)] whitespace-nowrap"
                >
                  <span>Get a free demo</span>
                  <ArrowRight size={14} />
                </Link>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  onClick={() => trackConversionEvent('email_click', { location: 'hero_desktop' })}
                  className="px-3.5 xl:px-5 py-2.5 xl:py-3 rounded-full bg-surface-1/90 text-white border border-white/15 hover:border-accent transition-all font-mono text-[11px] xl:text-xs font-medium flex items-center gap-2 backdrop-blur-md whitespace-nowrap"
                >
                  <Mail size={13} className="text-accent shrink-0" />
                  <span className="hidden 2xl:inline">{CONTACT_INFO.email}</span>
                  <span className="2xl:hidden">Email</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* CENTERED REAL PORTRAIT — scales cleanly by both viewport height AND width */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center">
            <motion.div
              style={{
                scale: portraitScale,
                opacity: portraitOpacity,
                rotateY: leanRotateY,
                rotateX: leanRotateX,
                transformStyle: 'preserve-3d',
                width: 'clamp(330px, min(68vh, 34vw), 640px)',
              }}
              className="relative flex items-end justify-center will-change-transform origin-bottom"
            >
              <img
                src="/assets/images/sheharyar-portrait-nobg.webp"
                alt="Sheharyar Siraj, AI Product Engineer, Agentic Workflow Architect and Data Analyst"
                className="w-full h-auto object-contain drop-shadow-[0_24px_75px_rgba(0,0,0,0.92)] select-none"
                draggable={false}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-16 xl:h-20 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent"
              />
            </motion.div>
          </div>

          {/* BEAT 2: "AI PRODUCT ENGINEER" BEHIND + 4 CARD-LOCKED CALLOUTS */}
          <motion.div
            style={{ opacity: beat2Opacity, pointerEvents: beat2Events as any }}
            className="absolute inset-0 z-20 flex flex-col justify-between will-change-opacity"
          >
            <div
              className="w-full max-w-[1440px] mx-auto px-6 text-center"
              style={{ paddingTop: 'clamp(4.6rem, 11vh, 7.2rem)' }}
            >
              <h1
                className="font-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap select-none bg-gradient-to-r from-[#646973] via-[#d7e2ea] to-accent bg-clip-text text-transparent"
                style={{ fontSize: 'clamp(2.35rem, min(6.4vw, 11.2vh), 6.5rem)' }}
              >
                AI Product Engineer
                <span className="sr-only">, Agentic Workflow Architect &amp; Data Analyst</span>
              </h1>
            </div>

            <div
              className="absolute inset-x-0 max-w-[1380px] mx-auto px-5 lg:px-8 xl:px-12 flex items-stretch justify-between pointer-events-none z-40"
              style={{
                top: 'clamp(28%, 31vh, 33%)',
                bottom: 'clamp(7%, 11vh, 12%)',
              }}
            >
              <motion.div
                style={{ x: beat2LeftX, width: 'clamp(205px, 21.5vw, 300px)' }}
                className="h-full flex flex-col justify-between gap-3 py-2"
              >
                <DesktopCalloutCard item={beat2Left[0]} side="left" position="top" progress={beat2LineProgress} />
                <DesktopCalloutCard item={beat2Left[1]} side="left" position="bottom" progress={beat2LineProgress} />
              </motion.div>
              <motion.div
                style={{ x: beat2RightX, width: 'clamp(205px, 21.5vw, 300px)' }}
                className="h-full flex flex-col justify-between gap-3 py-2"
              >
                <DesktopCalloutCard item={beat2Right[0]} side="right" position="top" progress={beat2LineProgress} />
                <DesktopCalloutCard item={beat2Right[1]} side="right" position="bottom" progress={beat2LineProgress} />
              </motion.div>
            </div>
          </motion.div>

          {/* BEAT 3: "VERIFIED RESULTS" BEHIND + 4 CARD-LOCKED NUMBER CALLOUTS */}
          <motion.div
            style={{ opacity: beat3Opacity, pointerEvents: beat3Events as any }}
            className="absolute inset-0 z-20 flex flex-col justify-between will-change-opacity"
          >
            <div
              className="w-full max-w-[1440px] mx-auto px-6 text-center"
              style={{ paddingTop: 'clamp(4.6rem, 11vh, 7.2rem)' }}
            >
              <p
                className="font-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap select-none bg-gradient-to-r from-[#646973] via-[#d7e2ea] to-accent bg-clip-text text-transparent"
                style={{ fontSize: 'clamp(2.4rem, min(6.6vw, 11.4vh), 6.8rem)' }}
              >
                Verified Results
              </p>
            </div>

            <div
              className="absolute inset-x-0 max-w-[1380px] mx-auto px-5 lg:px-8 xl:px-12 flex items-stretch justify-between pointer-events-none z-40"
              style={{
                top: 'clamp(28%, 31vh, 33%)',
                bottom: 'clamp(7%, 11vh, 12%)',
              }}
            >
              <motion.div
                style={{ x: beat3LeftX, width: 'clamp(205px, 21.5vw, 300px)' }}
                className="h-full flex flex-col justify-between gap-3 py-2"
              >
                <DesktopCalloutCard item={beat3Left[0]} side="left" position="top" progress={beat3LineProgress} />
                <DesktopCalloutCard item={beat3Left[1]} side="left" position="bottom" progress={beat3LineProgress} />
              </motion.div>
              <motion.div
                style={{ x: beat3RightX, width: 'clamp(205px, 21.5vw, 300px)' }}
                className="h-full flex flex-col justify-between gap-3 py-2"
              >
                <DesktopCalloutCard item={beat3Right[0]} side="right" position="top" progress={beat3LineProgress} />
                <DesktopCalloutCard item={beat3Right[1]} side="right" position="bottom" progress={beat3LineProgress} />
              </motion.div>
            </div>
          </motion.div>

          {/* BEAT 4: "LET'S BUILD" BEHIND + 4 CARD-LOCKED ACTION CALLOUTS */}
          <motion.div
            style={{ opacity: beat4Opacity, pointerEvents: beat4Events as any }}
            className="absolute inset-0 z-20 flex flex-col justify-between will-change-opacity"
          >
            <div
              className="w-full max-w-[1440px] mx-auto px-6 text-center"
              style={{ paddingTop: 'clamp(4.6rem, 11vh, 7.2rem)' }}
            >
              <p
                className="font-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap select-none bg-gradient-to-r from-[#646973] via-[#d7e2ea] to-accent bg-clip-text text-transparent"
                style={{ fontSize: 'clamp(2.8rem, min(7.2vw, 12vh), 7.2rem)' }}
              >
                Let&apos;s Build
              </p>
            </div>

            <div
              className="absolute inset-x-0 max-w-[1380px] mx-auto px-5 lg:px-8 xl:px-12 flex items-stretch justify-between pointer-events-none z-40"
              style={{
                top: 'clamp(28%, 31vh, 33%)',
                bottom: 'clamp(7%, 11vh, 12%)',
              }}
            >
              <motion.div
                style={{ x: beat4LeftX, width: 'clamp(205px, 21.5vw, 300px)' }}
                className="h-full flex flex-col justify-between gap-3 py-2"
              >
                <DesktopCalloutCard item={beat4Left[0]} side="left" position="top" progress={beat4LineProgress} />
                <DesktopCalloutCard item={beat4Left[1]} side="left" position="bottom" progress={beat4LineProgress} />
              </motion.div>
              <motion.div
                style={{ x: beat4RightX, width: 'clamp(205px, 21.5vw, 300px)' }}
                className="h-full flex flex-col justify-between gap-3 py-2"
              >
                <DesktopCalloutCard item={beat4Right[0]} side="right" position="top" progress={beat4LineProgress} />
                <DesktopCalloutCard item={beat4Right[1]} side="right" position="bottom" progress={beat4LineProgress} />
              </motion.div>
            </div>
          </motion.div>

          {/* Bottom Micro Status Bar */}
          <div className="relative z-40 w-full max-w-[1440px] mx-auto px-6 xl:px-10 pr-20 xl:pr-24 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] text-brand-muted uppercase">
            <span>↓ SCROLL TO EXPLORE</span>
            <span className="inline-flex items-center gap-2 text-white/80">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              OPEN TO DUBAI, UAE &amp; REMOTE
            </span>
          </div>
        </div>
      </section>
    </>
  );
};
