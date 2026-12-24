import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import {
  CountUpNumber,
  EASE_OUT_EXPO,
  MagneticButton,
  WordReveal,
} from '@/src/components/motion/MotionPrimitives';
import { DashboardPreview } from '@/src/components/sections/DashboardPreview';
import { useMotionCapabilities } from '@/src/hooks/useMotionCapabilities';

interface HeroSectionProps {
  onOpenDemo: () => void;
}

export function HeroSection({ onOpenDemo }: HeroSectionProps) {
  const { canUseMouseEffects, prefersReducedMotion } = useMotionCapabilities();
  const heroRef = useRef<HTMLElement>(null);

  // Scroll parallax on the dashboard container
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const dashboardParallaxY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 68]);

  // 3D mouse tilt & floating card subtle offset (desktop fine-pointer only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6.5, 6.5]), {
    stiffness: 170,
    damping: 22,
    mass: 0.6,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 170,
    damping: 22,
    mass: 0.6,
  });

  const floatCardOffsetX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 140,
    damping: 24,
  });
  const floatCardOffsetY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 140,
    damping: 24,
  });
  const inverseFloatCardX = useTransform(floatCardOffsetX, (v) => -v * 0.85);
  const inverseFloatCardY = useTransform(floatCardOffsetY, (v) => -v * 0.85);

  const handleStageMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canUseMouseEffects) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="overview"
      ref={heroRef}
      className="relative overflow-x-clip pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Slowly drifting soft gradient background (GPU transform only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-36 left-[8%] h-[460px] w-[460px] rounded-full bg-blue-100/80 blur-3xl will-change-transform"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 44, -18, 0],
                  y: [0, 26, -16, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-12 right-[6%] h-[420px] w-[420px] rounded-full bg-emerald-100/65 blur-3xl will-change-transform"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, -38, 22, 0],
                  y: [0, -24, 30, 0],
                  scale: [1, 0.94, 1.06, 1],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-8 left-[36%] h-[360px] w-[520px] rounded-full bg-slate-200/55 blur-3xl will-change-transform"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 28, -32, 0],
                  y: [0, -18, 12, 0],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered proposition copy */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs sm:text-sm font-medium text-slate-600 mb-5">
            Integrated HRMS <span aria-hidden="true">·</span> Automated Payroll{' '}
            <span aria-hidden="true">·</span> Vendor Compliance
          </p>

          <h1
            className="font-bold tracking-tight text-slate-900 leading-[1.08]"
            style={{ fontSize: 'clamp(2.25rem, 4.6vw, 3.85rem)' }}
          >
            <WordReveal
              text="Unified HRMS, payroll, and vendor compliance for Indian enterprises"
              delayStart={0.04}
              wordDelay={0.055}
            />
          </h1>

          <motion.p
            className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600"
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 0.42, ease: EASE_OUT_EXPO }}
          >
            TalentTrax unifies multi-state salary calculations, GPS-verified attendance, EPF and
            ESIC statutory filings, and Risk Shield vendor compliance in one enterprise platform.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.56, ease: EASE_OUT_EXPO }}
          >
            <MagneticButton
              onClick={onOpenDemo}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1e40af] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1d4ed8] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af]"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <a
              href="#risk-shield"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-400 hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              Explore Risk Shield
            </a>
          </motion.div>
        </div>

        {/* Interactive 3D tilting dashboard + floating stat cards */}
        <div
          className="hero-perspective relative mt-14 sm:mt-16 lg:mt-20"
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
        >
          <motion.div
            style={{ y: dashboardParallaxY }}
            className="relative mx-auto max-w-5xl"
          >
            <motion.div
              className="preserve-3d will-change-transform"
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: prefersReducedMotion ? 0 : 0.25, ease: EASE_OUT_EXPO }}
              style={
                canUseMouseEffects
                  ? {
                      rotateX,
                      rotateY,
                    }
                  : undefined
              }
            >
              <DashboardPreview />
            </motion.div>

            {/* Floating stat card 1 (desktop floating overlay) */}
            <motion.div
              style={
                canUseMouseEffects
                  ? { x: floatCardOffsetX, y: floatCardOffsetY }
                  : undefined
              }
              className="hidden lg:block absolute -left-8 top-14 z-20 w-56"
            >
              <motion.div
                className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm p-4 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.22)]"
                animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Statutory Filing</span>
                </div>
                <p className="mt-2 font-mono text-xl font-semibold text-slate-900">
                  <CountUpNumber value={99.2} decimals={1} suffix="%" duration={1.5} />
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  EPF, ESIC & PT returns filed on time · Sample
                </p>
              </motion.div>
            </motion.div>

            {/* Floating stat card 2 (desktop floating overlay) */}
            <motion.div
              style={
                canUseMouseEffects
                  ? { x: inverseFloatCardX, y: inverseFloatCardY }
                  : undefined
              }
              className="hidden lg:block absolute -right-7 bottom-16 z-20 w-56"
            >
              <motion.div
                className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm p-4 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.22)]"
                animate={prefersReducedMotion ? undefined : { y: [0, 9, 0] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[#1e40af]">
                  <RefreshCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Trax HRMS Sync</span>
                </div>
                <p className="mt-2 font-mono text-xl font-semibold text-slate-900">
                  <CountUpNumber value={482} duration={1.4} />
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  GPS punches & challans synced today · Sample
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Mobile / Tablet clean non-floating stat row */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Statutory Filing</span>
              </div>
              <p className="mt-1.5 font-mono text-xl font-semibold text-slate-900">
                <CountUpNumber value={99.2} decimals={1} suffix="%" duration={1.4} />
              </p>
              <p className="text-xs text-slate-500">EPF, ESIC & PT returns filed on time · Sample</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1e40af]">
                <RefreshCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Trax HRMS Sync</span>
              </div>
              <p className="mt-1.5 font-mono text-xl font-semibold text-slate-900">
                <CountUpNumber value={482} duration={1.3} />
              </p>
              <p className="text-xs text-slate-500">GPS punches & challans synced today · Sample</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
