import { useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import {
  EASE_OUT_EXPO,
  GlowCard,
  MagneticButton,
  ScrollProgressBar,
  StaggerGroup,
  StaggerItem,
} from '@/src/components/motion/MotionPrimitives';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { FeatureTabsSection } from '@/src/components/sections/FeatureTabsSection';
import { RiskShieldSection } from '@/src/components/sections/RiskShieldSection';
import { DataSyncSection } from '@/src/components/sections/DataSyncSection';
import { DemoModal } from '@/src/components/DemoModal';

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Features', href: '#features' },
  { label: 'Risk Shield', href: '#risk-shield' },
  { label: 'Data Sync', href: '#data-sync' },
];

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] flex flex-col">
        <ScrollProgressBar />

        {/* Clean 3-zone top navigation bar */}
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
            <a
              href="#overview"
              className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            >
              TalentTrax
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <MagneticButton
                onClick={() => setDemoOpen(true)}
                strength={0.22}
                className="hidden sm:inline-flex items-center rounded-lg bg-[#1e40af] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af]"
              >
                Book Demo
              </MagneticButton>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                aria-label="Mobile navigation"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="md:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-2"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setDemoOpen(true);
                  }}
                  className="mt-2 w-full rounded-lg bg-[#1e40af] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Book Demo
                </button>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main className="flex-1">
          <HeroSection onOpenDemo={() => setDemoOpen(true)} />
          <FeatureTabsSection />
          <RiskShieldSection />
          <DataSyncSection />

          {/* Closing proof & CTA section */}
          <section className="border-t border-slate-200/80 bg-[#f8fafc] py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <StaggerGroup>
                <StaggerItem>
                  <GlowCard
                    glowColor="rgba(30, 64, 175, 0.12)"
                    className="rounded-3xl border border-slate-200 bg-white px-6 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_60px_-32px_rgba(15,23,42,0.14)]"
                  >
                    <p className="text-xs font-medium text-[#1e40af]">
                      TalentTrax · Tirunelveli, Tamil Nadu, India
                    </p>
                    <h2 className="mx-auto mt-3 max-w-2xl text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                      Unify payroll, attendance, and vendor compliance under one roof
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-base text-slate-600">
                      Simplify Indian labour law filings, empower teams on the Trax HRMS mobile
                      app, and protect your supply chain with Risk Shield.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                      <MagneticButton
                        onClick={() => setDemoOpen(true)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#1e40af] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1d4ed8] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af]"
                      >
                        Schedule a Walkthrough
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </MagneticButton>
                      <a
                        href="mailto:sales@talenttrax.in"
                        className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-400 transition-colors whitespace-nowrap shrink-0"
                      >
                        sales@talenttrax.in
                      </a>
                    </div>
                  </GlowCard>
                </StaggerItem>
              </StaggerGroup>
            </div>
          </section>
        </main>

        {/* Quiet footer */}
        <footer className="border-t border-slate-200 bg-white py-10">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <span className="font-display text-sm font-bold text-slate-900">
                TalentTrax
              </span>
              <div className="flex flex-wrap items-center justify-center gap-6">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="hover:text-slate-900 transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="mailto:info@talenttrax.in"
                  className="hover:text-slate-900 transition-colors whitespace-nowrap"
                >
                  info@talenttrax.in
                </a>
                <a
                  href="tel:+917305750220"
                  className="hover:text-slate-900 transition-colors whitespace-nowrap tabular-nums"
                >
                  +91 73057 50220
                </a>
              </div>
              <span>© 2026 Talent Trax (OPC) Pvt. Ltd.</span>
            </div>
            <p className="text-center text-[11px] text-slate-400">
              P No. 198, Suganya Nagar, Parpakulam, Krishnapuram, Tirunelveli, Palayankottai, Tamil Nadu 627011 · Sample metrics displayed in previews
            </p>
          </div>
        </footer>

        <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      </div>
    </MotionConfig>
  );
}
