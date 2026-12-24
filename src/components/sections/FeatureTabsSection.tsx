import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
} from 'framer-motion';
import { CheckCircle2, FileCheck2, ShieldAlert, ClipboardCheck, Layers } from 'lucide-react';
import {
  EASE_OUT_EXPO,
  GlowCard,
  StaggerGroup,
  StaggerItem,
} from '@/src/components/motion/MotionPrimitives';
import { useMotionCapabilities } from '@/src/hooks/useMotionCapabilities';

interface FeatureTab {
  id: string;
  label: string;
  title: string;
  summary: string;
  bullets: string[];
  metricLabel: string;
  metricValue: string;
  metricNote: string;
  icon: typeof FileCheck2;
  previewRows: { label: string; detail: string; state: string }[];
}

const FEATURE_TABS: FeatureTab[] = [
  {
    id: 'payroll',
    label: 'Smart Payroll',
    title: 'One-click payroll built for Indian statutory laws',
    summary:
      'Automate monthly CTC calculations, deductions, arrears, loans, and reimbursements with statutory outputs generated straight from your attendance ledger.',
    bullets: [
      'Automatic EPF (PF ECR), ESIC challans, Professional Tax, and LWF returns',
      'Built-in TDS computations generating Form 24Q and Form 16 packets',
      'Multi-state salary rules synced across branches and contract teams',
    ],
    metricLabel: 'Processing speed',
    metricValue: '3.4×',
    metricNote: 'faster monthly payroll close · Sample',
    icon: FileCheck2,
    previewRows: [
      { label: 'PF ECR & ESIC Challans (Dec)', detail: '1,284 employees covered', state: 'Verified' },
      { label: 'Professional Tax & LWF Returns', detail: 'TN, KA, MH & TS states', state: 'Ready' },
      { label: 'TDS Form 24Q Reconciliation', detail: 'Q3 quarterly filing due', state: 'Pending' },
    ],
  },
  {
    id: 'attendance',
    label: 'Attendance & ESS',
    title: 'GPS-verified attendance and Trax HRMS mobile app',
    summary:
      'Track multi-shift and multi-location teams with geofenced mobile punch-ins, live field tracking, leave approvals, and employee self-service on Android and iOS.',
    bullets: [
      'GPS-verified check-ins with custom geofence radius per branch or client site',
      'Dynamic shift rostering, overtime rules, and instant leave workflows',
      'Trax HRMS self-service app for payslips, shift schedules, and claims',
    ],
    metricLabel: 'On-time sync',
    metricValue: '98.7%',
    metricNote: 'field & branch shifts captured · Sample',
    icon: ClipboardCheck,
    previewRows: [
      { label: 'Chennai HQ Morning Shift', detail: '418 GPS check-ins verified', state: 'On track' },
      { label: 'Field Technician Geofence Log', detail: 'Client-site punches active', state: 'Verified' },
      { label: 'Mobile Payslip & Leave Requests', detail: 'Trax HRMS ESS app', state: 'In progress' },
    ],
  },
  {
    id: 'performance',
    label: 'Performance & KRAs',
    title: 'Goal-driven appraisals and continuous feedback',
    summary:
      'Align managers and teams around measurable Key Result Areas (KRAs), structured review cycles, and 360-degree feedback connected to your HRMS records.',
    bullets: [
      'Role-mapped KRA tracking with transparent weightages and milestones',
      'Self, peer, and manager 360-degree feedback cycles in one portal',
      'Completed appraisal outcomes linked directly to payroll revisions',
    ],
    metricLabel: 'Review completion',
    metricValue: '96.4%',
    metricNote: 'completed before cycle close · Sample',
    icon: ShieldAlert,
    previewRows: [
      { label: 'Annual KRA Goal Calibration', detail: 'All 7 state branches mapped', state: 'Verified' },
      { label: 'Operations Manager 360° Cycle', detail: '14 reviews awaiting sign-off', state: 'Pending' },
      { label: 'Increment Revision Letters', detail: 'Linked to payroll CTC sheet', state: 'Scheduled' },
    ],
  },
  {
    id: 'managed',
    label: 'Statutory Services',
    title: 'Licensing, registrations, and inspection support',
    summary:
      'Combine software automation with managed Indian compliance services covering factory licenses, contract labour registrations, safety clearances, and audits.',
    bullets: [
      'Factory & Establishment, S&E, CLRA, ISMW, and BOCW registrations',
      'EPFO & ESIC portal setups plus Fire NOC clearances and renewals',
      'Dedicated compliance audits and industrial insurance coordination',
    ],
    metricLabel: 'Prep time saved',
    metricValue: '24 hrs',
    metricNote: 'per statutory inspection cycle · Sample',
    icon: Layers,
    previewRows: [
      { label: 'Factory & S&E License Packet', detail: 'Renewals tracked by branch', state: 'Ready' },
      { label: 'CLRA & ISMW Contractor Setup', detail: 'Vendor registrations verified', state: 'Ready' },
      { label: 'Fire NOC & Safety Clearances', detail: 'Audit documents indexed', state: 'Ready' },
    ],
  },
];

const AUTO_ADVANCE_MS = 5000;

export function FeatureTabsSection() {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasStoppedByClick, setHasStoppedByClick] = useState(false);

  const elapsedRef = useRef(0);
  const progress = useMotionValue(0);

  const isAutoPlaying = !prefersReducedMotion && !hasStoppedByClick && !isHovered;

  useAnimationFrame((_, delta) => {
    if (!isAutoPlaying) return;
    const clampedDelta = Math.min(delta, 100);
    elapsedRef.current += clampedDelta;

    if (elapsedRef.current >= AUTO_ADVANCE_MS) {
      elapsedRef.current = 0;
      progress.set(0);
      setActiveIndex((prev) => (prev + 1) % FEATURE_TABS.length);
    } else {
      progress.set(elapsedRef.current / AUTO_ADVANCE_MS);
    }
  });

  useEffect(() => {
    if (hasStoppedByClick || prefersReducedMotion) {
      elapsedRef.current = 0;
      progress.set(0);
    }
  }, [hasStoppedByClick, prefersReducedMotion, progress]);

  const handleTabClick = (index: number) => {
    setActiveIndex(index);
    setHasStoppedByClick(true);
    elapsedRef.current = 0;
    progress.set(0);
  };

  const handleResumeAutoPlay = () => {
    elapsedRef.current = 0;
    progress.set(0);
    setHasStoppedByClick(false);
  };

  const activeTab = FEATURE_TABS[activeIndex];
  const ActiveIcon = activeTab.icon;

  return (
    <section
      id="features"
      className="border-t border-slate-200/80 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <StaggerGroup className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <StaggerItem>
              <p className="text-xs font-medium text-[#1e40af] mb-2">TalentTrax Platform</p>
            </StaggerItem>
            <StaggerItem>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Complete HRMS, payroll, and statutory governance
              </h2>
            </StaggerItem>
          </div>
          <StaggerItem className="flex items-center gap-3 text-xs text-slate-500 shrink-0">
            {prefersReducedMotion ? (
              <span>Manual tab switching enabled</span>
            ) : hasStoppedByClick ? (
              <>
                <span>Auto-advance stopped</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={handleResumeAutoPlay}
                  className="font-semibold text-[#1e40af] hover:underline cursor-pointer whitespace-nowrap"
                >
                  Resume 5s cycle
                </button>
              </>
            ) : isHovered ? (
              <span>Paused while hovering</span>
            ) : (
              <span>Advances every 5 seconds · Hover to pause</span>
            )}
          </StaggerItem>
        </StaggerGroup>

        {/* Interactive tab container (hover pauses timer, click stops it) */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Tab strip with sliding active indicator + 5s progress line */}
          <div
            role="tablist"
            aria-label="Platform capabilities"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2 rounded-xl bg-slate-100/90 p-1.5"
          >
            {FEATURE_TABS.map((tab, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`feature-panel-${tab.id}`}
                  id={`feature-tab-${tab.id}`}
                  onClick={() => handleTabClick(index)}
                  className={`relative overflow-hidden rounded-lg px-4 py-3 text-left text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af] ${
                    isSelected
                      ? 'text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeFeatureTab"
                      className="absolute inset-0 rounded-lg bg-white shadow-sm"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-between gap-2">
                    <span className="truncate">{tab.label}</span>
                    <span className="font-mono text-[11px] font-normal text-slate-400">
                      0{index + 1}
                    </span>
                  </span>

                  {/* 5-second progress bar on active tab */}
                  {isSelected && !hasStoppedByClick && !prefersReducedMotion && (
                    <div
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 z-20 h-[2.5px] bg-slate-200/80"
                    >
                      <motion.div
                        className="h-full w-full origin-left bg-[#1e40af]"
                        style={{ scaleX: progress }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab content panel */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                role="tabpanel"
                id={`feature-panel-${activeTab.id}`}
                aria-labelledby={`feature-tab-${activeTab.id}`}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
              >
                <GlowCard className="lg:col-span-7 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
                  <div className="flex flex-col h-full justify-between gap-8">
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#eff6ff] text-[#1e40af]">
                        <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900">
                        {activeTab.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-slate-600 max-w-xl">
                        {activeTab.summary}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {activeTab.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-3 border-t border-slate-200/80 pt-5">
                      <span className="font-mono text-3xl font-semibold text-slate-900 tabular-nums">
                        {activeTab.metricValue}
                      </span>
                      <span className="text-sm font-medium text-slate-700">
                        {activeTab.metricLabel}
                      </span>
                      <span className="text-xs text-slate-500">· {activeTab.metricNote}</span>
                    </div>
                  </div>
                </GlowCard>

                <GlowCard
                  glowColor="rgba(4, 120, 87, 0.12)"
                  className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                      <span className="text-sm font-semibold text-slate-900">
                        {activeTab.label} Queue
                      </span>
                      <span className="text-xs font-mono text-slate-500">Sample data</span>
                    </div>

                    <div className="mt-4 space-y-3">
                      {activeTab.previewRows.map((row, idx) => (
                        <motion.div
                          key={row.label}
                          initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.32,
                            delay: prefersReducedMotion ? 0 : idx * 0.06,
                            ease: EASE_OUT_EXPO,
                          }}
                          className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-slate-900 truncate">
                                {row.label}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-500">{row.detail}</p>
                            </div>
                            <span
                              className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                                row.state === 'Flagged'
                                  ? 'text-amber-700'
                                  : row.state === 'Pending' || row.state === 'In progress'
                                    ? 'text-[#1e40af]'
                                    : 'text-emerald-700'
                              }`}
                            >
                              {row.state}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <p className="mt-6 text-xs text-slate-500">
                    Illustrative workflow records synced across TalentTrax HRMS and statutory modules.
                  </p>
                </GlowCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
