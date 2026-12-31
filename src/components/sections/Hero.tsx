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
 * Reusable 4-point glowing amber (#FACC15) SVG leader lines radiating
 * outward from the centered portrait shoulders/jacket to the 4 corner cards.
 */
const AnimatedCalloutLines: React.FC<{ progress: MotionValue<number>; idPrefix: string }> = ({
  progress,
  idPrefix,
}) => {
  const filterId = `${idPrefix}-amber-glow`;
  const paths = [
    // Top-Left (shoulder -> card)
    { d: 'M 498 308 L 430 238 L 318 238', cx: 498, cy: 308 },
    // Bottom-Left (jacket -> card)
    { d: 'M 468 426 L 404 476 L 318 476', cx: 468, cy: 426 },
    // Top-Right (shoulder -> card)
    { d: 'M 702 308 L 770 238 L 882 238', cx: 702, cy: 308 },
    // Bottom-Right (jacket -> card)
    { d: 'M 732 426 L 796 476 L 882 476', cx: 732, cy: 426 },
  ];

  const dotScale = useTransform(progress, [0, 0.25, 1], [0, 1, 1]);

  return (
    <svg
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-[35]"
    >
      <defs>
        <filter id={filterId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {paths.map((item, idx) => (
        <g key={idx}>
          <motion.path
            d={item.d}
            fill="none"
            stroke="#FACC15"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
            style={{ pathLength: progress }}
          />
          <motion.circle
            cx={item.cx}
            cy={item.cy}
            r="5"
            fill="#FACC15"
            filter={`url(#${filterId})`}
            style={{ scale: dotScale, transformOrigin: `${item.cx}px ${item.cy}px` }}
          />
          <motion.circle
            cx={item.cx}
            cy={item.cy}
            r="10"
            fill="none"
            stroke="#FACC15"
            strokeWidth="1"
            opacity="0.45"
            style={{ scale: dotScale, transformOrigin: `${item.cx}px ${item.cy}px` }}
          />
        </g>
      ))}
    </svg>
  );
};

const CalloutCard: React.FC<{
  item: CalloutCardItem;
  align: 'left' | 'right';
}> = ({ item, align }) => {
  const inner = (
    <div
      className={`group p-4 xl:p-5 rounded-2xl border border-white/15 hover:border-accent/60 transition-all shadow-[0_18px_45px_rgba(0,0,0,0.65)] ${
        align === 'right' ? 'text-left' : 'text-left'
      }`}
      style={{
        backgroundColor: 'rgba(14, 14, 16, 0.88)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="font-mono text-[11px] font-bold tracking-widest text-accent">
          {item.num}
        </span>
        {item.to && (
          <ArrowRight
            size={13}
            className="text-brand-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all"
          />
        )}
      </div>
      {item.accentValue ? (
        <div className="font-heading text-2xl xl:text-3xl font-black text-accent tracking-tight leading-none mb-1.5">
          {item.accentValue}
        </div>
      ) : null}
      <h3 className="font-heading text-sm xl:text-[15px] font-extrabold text-white tracking-wide uppercase leading-snug group-hover:text-accent transition-colors">
        {item.title}
      </h3>
      <p className="text-[11px] xl:text-xs font-mono text-brand-secondary mt-1.5 leading-snug">
        {item.subtitle}
      </p>
    </div>
  );

  if (item.to) {
    return (
      <Link to={item.to} className="block pointer-events-auto">
        {inner}
      </Link>
    );
  }
  return <div className="pointer-events-auto">{inner}</div>;
};

export const Hero: React.FC<HeroProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Extra-silky spring physics for desktop scroll choreography
  const smoothP = useSpring(scrollYProgress, {
    stiffness: 52,
    damping: 22,
    mass: 0.85,
    restDelta: 0.0005,
  });

  // Portrait stays dead CENTER across every single beat (no left/right sliding!)
  const portraitScale = useTransform(smoothP, [0, 0.22, 0.85, 1.0], [1.0, 0.96, 0.95, 0.9]);
  const portraitOpacity = useTransform(smoothP, [0, 0.94, 1.0], [1, 1, 0.2]);

  // BEAT 1 (0 -> 0.22): Original "Hi, I'm Sheharyar" untouched!
  const beat1Opacity = useTransform(smoothP, [0, 0.13, 0.21], [1, 1, 0]);
  const beat1Y = useTransform(smoothP, [0, 0.21], [0, -40]);
  const beat1Events = useTransform(smoothP, (v) => (v < 0.18 ? 'auto' : 'none'));

  // BEAT 2 (0.22 -> 0.50): Centered portrait + "AI PRODUCT ENGINEER" behind + 4 animated service callouts
  const beat2Opacity = useTransform(smoothP, [0.20, 0.27, 0.43, 0.50], [0, 1, 1, 0]);
  const beat2LineProgress = useTransform(smoothP, [0.23, 0.31, 0.44, 0.49], [0, 1, 1, 0]);
  const beat2LeftX = useTransform(smoothP, [0.21, 0.28, 0.44, 0.50], [-24, 0, 0, -18]);
  const beat2RightX = useTransform(smoothP, [0.21, 0.28, 0.44, 0.50], [24, 0, 0, 18]);
  const beat2Events = useTransform(smoothP, (v) => (v >= 0.22 && v <= 0.48 ? 'auto' : 'none'));

  // BEAT 3 (0.50 -> 0.76): Centered portrait + "VERIFIED RESULTS" behind + 4 animated number callouts
  const beat3Opacity = useTransform(smoothP, [0.49, 0.56, 0.70, 0.76], [0, 1, 1, 0]);
  const beat3LineProgress = useTransform(smoothP, [0.51, 0.59, 0.70, 0.75], [0, 1, 1, 0]);
  const beat3LeftX = useTransform(smoothP, [0.50, 0.57, 0.70, 0.76], [-24, 0, 0, -18]);
  const beat3RightX = useTransform(smoothP, [0.50, 0.57, 0.70, 0.76], [24, 0, 0, 18]);
  const beat3Events = useTransform(smoothP, (v) => (v >= 0.51 && v <= 0.74 ? 'auto' : 'none'));

  // BEAT 4 (0.76 -> 1.0): Centered portrait + "LET'S BUILD" behind + 4 animated action callouts
  const beat4Opacity = useTransform(smoothP, [0.75, 0.82, 0.94, 1.0], [0, 1, 1, 0.25]);
  const beat4LineProgress = useTransform(smoothP, [0.77, 0.85, 0.95, 1.0], [0, 1, 1, 0.6]);
  const beat4LeftX = useTransform(smoothP, [0.76, 0.83, 0.95, 1.0], [-24, 0, 0, -12]);
  const beat4RightX = useTransform(smoothP, [0.76, 0.83, 0.95, 1.0], [24, 0, 0, 12]);
  const beat4Events = useTransform(smoothP, (v) => (v >= 0.77 && v <= 0.98 ? 'auto' : 'none'));

  // Living Portrait smooth mouse-follow lean
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMX = useSpring(mouseX, { stiffness: 55, damping: 20 });
  const smoothMY = useSpring(mouseY, { stiffness: 55, damping: 20 });
  const leanRotateY = useTransform(smoothMX, [-0.5, 0.5], [-4.5, 4.5]);
  const leanRotateX = useTransform(smoothMY, [-0.5, 0.5], [2.8, -2.8]);
  const glowX = useTransform(smoothMX, [-0.5, 0.5], [-28, 28]);
  const glowY = useTransform(smoothMY, [-0.5, 0.5], [-20, 20]);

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
      {/* MOBILE & TABLET HERO (< 1024px): Clean Zero-Overlap Flow          */}
      {/* ================================================================= */}
      <section className="lg:hidden relative w-full bg-[#080808] pt-24 pb-12 px-5 sm:px-8 border-b border-white/[0.08] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[320px] h-[320px] rounded-full bg-accent/[0.12] blur-[110px]"
        />

        <div className="max-w-xl mx-auto relative z-10 flex flex-col items-center text-center">
          <span className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase mb-2">
            AI PRODUCT ENGINEER &amp; AGENTIC WORKFLOW ARCHITECT
          </span>

          <p className="font-heading font-black uppercase tracking-tight leading-[0.96] text-[10.5vw] sm:text-5xl bg-gradient-to-b from-[#646973] via-[#d7e2ea] to-accent bg-clip-text text-transparent mb-4">
            Hi, I&apos;m Sheharyar
          </p>

          {/* Centered Portrait on Mobile */}
          <div className="relative w-[240px] sm:w-[290px] mx-auto mb-4">
            <img
              src="/assets/images/sheharyar-portrait-nobg.webp"
              alt="Sheharyar Siraj, AI Product Engineer and Agentic Workflow Architect"
              width={290}
              height={290}
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto object-contain drop-shadow-[0_18px_45px_rgba(0,0,0,0.9)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#080808] to-transparent"
            />
          </div>

          <p className="text-xs sm:text-sm text-[#D7E2EA] font-normal leading-relaxed max-w-md mb-2">
            AI agent developer building agentic workflows, voice AI agents, RAG chatbots, data
            analytics, and WordPress and WooCommerce systems for the US, UK, and Gulf.
          </p>

          <p className="text-[11px] font-mono text-brand-muted mb-6">
            Open to remote work worldwide and relocation to Dubai, UAE.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full mb-10">
            <Link
              to="/free-demo/"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-accent text-black font-mono text-xs font-bold tracking-[0.14em] uppercase flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(250,204,21,0.28)]"
            >
              <span>Get a free demo</span>
              <ArrowRight size={14} />
            </Link>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              onClick={() => trackConversionEvent('email_click', { location: 'hero_mobile' })}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-surface-1 text-white border border-white/15 font-mono text-xs font-bold flex items-center justify-center gap-2"
            >
              <Mail size={14} className="text-accent" />
              <span>{CONTACT_INFO.email}</span>
            </a>
          </div>

          {/* Mobile Card 1: 4 Callout Capabilities */}
          <div className="w-full text-left p-5 rounded-2xl bg-surface-1/90 border border-white/[0.08] mb-4">
            <span className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase block mb-1.5">
              01 / AI PRODUCT ENGINEER
            </span>
            <h2 className="font-heading text-xl font-black text-white leading-tight mb-3">
              AI Product Engineer &amp; Agentic Workflow Architect
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[...beat2Left, ...beat2Right].map((item) => (
                <CalloutCard key={item.num} item={item} align="left" />
              ))}
            </div>
          </div>

          {/* Mobile Card 2: Verified Numbers */}
          <div className="w-full text-left p-5 rounded-2xl bg-surface-1/90 border border-white/[0.08]">
            <span className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase block mb-1.5">
              02 / VERIFIED RESULTS
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {[...beat3Left, ...beat3Right].map((item) => (
                <div key={item.num} className="p-3 rounded-xl bg-bg border border-white/[0.08]">
                  <div className="font-heading text-xl font-black text-accent">{item.accentValue}</div>
                  <div className="font-mono text-[9px] tracking-widest text-brand-muted uppercase mt-0.5">
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* DESKTOP HERO (>= 1024px): Beat 1 Untouched + Centered Callouts    */}
      {/* ================================================================= */}
      <section
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          mouseX.set(0);
          mouseY.set(0);
        }}
        className="hidden lg:block relative h-[430vh] w-full bg-[#080808] border-b border-white/[0.08]"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-24 pb-8 [perspective:1200px]">
          {/* Architectural Grid & Warm Yellow Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
          />
          <motion.div
            aria-hidden="true"
            style={{ x: glowX, y: glowY }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-accent/[0.11] blur-[150px]"
          />

          {/* BEAT 1: ORIGINAL "Hi, I'm Sheharyar" UNTOUCHED */}
          <motion.div
            style={{ opacity: beat1Opacity, y: beat1Y, pointerEvents: beat1Events as any }}
            className="relative z-10 w-full max-w-[1440px] mx-auto px-10 flex-1 flex flex-col justify-between will-change-[transform,opacity]"
          >
            <div className="overflow-hidden pt-6 text-center">
              <motion.p
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="font-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap select-none text-[7.4vw] xl:text-[7.2vw] bg-gradient-to-b from-[#646973] via-[#d7e2ea] to-accent bg-clip-text text-transparent"
              >
                Hi, I&apos;m Sheharyar
              </motion.p>
            </div>

            <div className="flex justify-between items-end gap-4 relative z-40 pb-14">
              <div className="max-w-[390px] space-y-1.5">
                <p className="text-xs font-mono text-accent uppercase tracking-wider">
                  AI Product Engineer &amp; Agentic Workflow Architect
                </p>
                <p className="text-[#D7E2EA] font-light tracking-wide leading-snug text-sm md:text-[15px]">
                  AI automation, voice AI agents, RAG chatbots, data analytics, and WordPress and
                  WooCommerce builds. 1,200+ WordPress projects, 20 n8n projects, 5+ years.
                </p>
                <p className="text-[11px] font-mono text-brand-muted">
                  Open to remote work worldwide and relocation to Dubai, UAE.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to="/free-demo/"
                  className="px-7 py-3.5 rounded-full bg-accent text-black hover:bg-white transition-all font-mono text-xs font-bold tracking-[0.14em] uppercase flex items-center gap-2 shadow-[0_0_28px_rgba(250,204,21,0.3)]"
                >
                  <span>Get a free demo</span>
                  <ArrowRight size={14} />
                </Link>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  onClick={() => trackConversionEvent('email_click', { location: 'hero_desktop' })}
                  className="px-5 py-3.5 rounded-full bg-surface-1/90 text-white border border-white/15 hover:border-accent transition-all font-mono text-xs font-medium flex items-center gap-2 backdrop-blur-md"
                >
                  <Mail size={14} className="text-accent" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* CENTERED REAL PORTRAIT (NEVER SLIDES LEFT/RIGHT) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center">
            <motion.div
              style={{
                scale: portraitScale,
                opacity: portraitOpacity,
                rotateY: leanRotateY,
                rotateX: leanRotateX,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-[min(490px,64vh)] flex items-end justify-center will-change-transform origin-bottom"
            >
              <img
                src="/assets/images/sheharyar-portrait-nobg.webp"
                alt="Sheharyar Siraj, AI Product Engineer and Agentic Workflow Architect"
                className="w-full h-auto object-contain drop-shadow-[0_24px_75px_rgba(0,0,0,0.92)] select-none"
                draggable={false}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent"
              />
            </motion.div>
          </div>

          {/* BEAT 2: "AI PRODUCT ENGINEER" BEHIND + 4 ANIMATED SERVICE CALLOUTS */}
          <motion.div
            style={{ opacity: beat2Opacity, pointerEvents: beat2Events as any }}
            className="absolute inset-0 z-20 pt-24 pb-12 will-change-opacity"
          >
            {/* Giant Background Headline behind shoulders */}
            <div className="w-full max-w-[1440px] mx-auto px-8 text-center pt-5">
              <h1 className="font-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap select-none text-[clamp(3.2rem,6.9vw,6.8rem)] bg-gradient-to-r from-[#646973] via-[#d7e2ea] to-accent bg-clip-text text-transparent">
                AI Product Engineer
                <span className="sr-only"> &amp; Agentic Workflow Architect</span>
              </h1>
            </div>

            {/* Animated Glowing Amber SVG Leader Lines */}
            <AnimatedCalloutLines progress={beat2LineProgress} idPrefix="beat2" />

            {/* 4 Corner Frosted-Glass Callout Cards */}
            <div className="absolute inset-x-0 top-[29%] bottom-[13%] max-w-[1320px] mx-auto px-8 xl:px-12 flex items-center justify-between pointer-events-none z-40">
              <motion.div style={{ x: beat2LeftX }} className="w-[265px] xl:w-[300px] h-full flex flex-col justify-between py-4">
                <CalloutCard item={beat2Left[0]} align="left" />
                <CalloutCard item={beat2Left[1]} align="left" />
              </motion.div>
              <motion.div style={{ x: beat2RightX }} className="w-[265px] xl:w-[300px] h-full flex flex-col justify-between py-4">
                <CalloutCard item={beat2Right[0]} align="right" />
                <CalloutCard item={beat2Right[1]} align="right" />
              </motion.div>
            </div>
          </motion.div>

          {/* BEAT 3: "VERIFIED RESULTS" BEHIND + 4 ANIMATED NUMBER CALLOUTS */}
          <motion.div
            style={{ opacity: beat3Opacity, pointerEvents: beat3Events as any }}
            className="absolute inset-0 z-20 pt-24 pb-12 will-change-opacity"
          >
            <div className="w-full max-w-[1440px] mx-auto px-8 text-center pt-5">
              <p className="font-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap select-none text-[clamp(3.2rem,7.2vw,7.1rem)] bg-gradient-to-r from-[#646973] via-[#d7e2ea] to-accent bg-clip-text text-transparent">
                Verified Results
              </p>
            </div>

            <AnimatedCalloutLines progress={beat3LineProgress} idPrefix="beat3" />

            <div className="absolute inset-x-0 top-[29%] bottom-[13%] max-w-[1320px] mx-auto px-8 xl:px-12 flex items-center justify-between pointer-events-none z-40">
              <motion.div style={{ x: beat3LeftX }} className="w-[265px] xl:w-[300px] h-full flex flex-col justify-between py-4">
                <CalloutCard item={beat3Left[0]} align="left" />
                <CalloutCard item={beat3Left[1]} align="left" />
              </motion.div>
              <motion.div style={{ x: beat3RightX }} className="w-[265px] xl:w-[300px] h-full flex flex-col justify-between py-4">
                <CalloutCard item={beat3Right[0]} align="right" />
                <CalloutCard item={beat3Right[1]} align="right" />
              </motion.div>
            </div>
          </motion.div>

          {/* BEAT 4: "LET'S BUILD" BEHIND + 4 ANIMATED ACTION CALLOUTS */}
          <motion.div
            style={{ opacity: beat4Opacity, pointerEvents: beat4Events as any }}
            className="absolute inset-0 z-20 pt-24 pb-12 will-change-opacity"
          >
            <div className="w-full max-w-[1440px] mx-auto px-8 text-center pt-5">
              <p className="font-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap select-none text-[clamp(3.6rem,7.8vw,7.6rem)] bg-gradient-to-r from-[#646973] via-[#d7e2ea] to-accent bg-clip-text text-transparent">
                Let&apos;s Build
              </p>
            </div>

            <AnimatedCalloutLines progress={beat4LineProgress} idPrefix="beat4" />

            <div className="absolute inset-x-0 top-[29%] bottom-[13%] max-w-[1320px] mx-auto px-8 xl:px-12 flex items-center justify-between pointer-events-none z-40">
              <motion.div style={{ x: beat4LeftX }} className="w-[265px] xl:w-[300px] h-full flex flex-col justify-between py-4">
                <CalloutCard item={beat4Left[0]} align="left" />
                <CalloutCard item={beat4Left[1]} align="left" />
              </motion.div>
              <motion.div style={{ x: beat4RightX }} className="w-[265px] xl:w-[300px] h-full flex flex-col justify-between py-4">
                <CalloutCard item={beat4Right[0]} align="right" />
                <CalloutCard item={beat4Right[1]} align="right" />
              </motion.div>
            </div>
          </motion.div>

          {/* Bottom Micro Status Bar */}
          <div className="relative z-40 w-full max-w-[1440px] mx-auto px-10 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] text-brand-muted uppercase">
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
