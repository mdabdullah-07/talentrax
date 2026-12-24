import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import { FolderInput, ShieldCheck, AlertTriangle, CheckCircle2, FileText } from 'lucide-react';
import { EASE_OUT_EXPO, GlowCard } from '@/src/components/motion/MotionPrimitives';
import { useMotionCapabilities } from '@/src/hooks/useMotionCapabilities';

interface ShieldStep {
  number: string;
  id: string;
  title: string;
  description: string;
  detail: string;
  icon: typeof FolderInput;
  accentText: string;
  accentBg: string;
  items: { label: string; meta: string; status: string }[];
}

const SHIELD_STEPS: ShieldStep[] = [
  {
    number: '01',
    id: 'collect',
    title: 'Collect documents',
    description:
      'Replace manual chasing with smart intake forms and the self-service Vendor Portal—gathering PAN, GST, TAN, bank proofs, and statutory registrations by vendor type.',
    detail: 'Centralized Vendor Master with unique ID allocation and automated document checklists.',
    icon: FolderInput,
    accentText: 'text-[#1e40af]',
    accentBg: 'bg-[#eff6ff]',
    items: [
      { label: 'PAN, GST, TAN & Bank Proofs', meta: 'Uploaded via Vendor Portal', status: 'Received' },
      { label: 'EPF & ESIC Registration Copies', meta: 'Smart intake requirement', status: 'Received' },
      { label: 'CLRA & Incorporation Certificates', meta: 'Proactive reminder queued', status: 'Queued' },
    ],
  },
  {
    number: '02',
    id: 'verify',
    title: 'Verify compliance',
    description:
      'Run 24/7 automated expiry scanning and Indian labour law checks across PF ECR, ESIC challans, Professional Tax, LWF returns, and state-wise minimum wages.',
    detail: 'Every upload, verification, and auditor review is systematically timestamped.',
    icon: ShieldCheck,
    accentText: 'text-emerald-700',
    accentBg: 'bg-emerald-50',
    items: [
      { label: 'EPF ECR & ESIC Challan Parity', meta: 'Verified on Auditor Dashboard', status: 'Verified' },
      { label: 'PT & LWF Statutory Returns', meta: 'Branch state rules matched', status: 'Verified' },
      { label: 'State-Wise Minimum Wage Check', meta: 'Contractor payout ledger', status: 'Verified' },
    ],
  },
  {
    number: '03',
    id: 'flag',
    title: 'Flag risk',
    description:
      'Proactively alert vendors 30 days ahead of expiration—and switch non-compliant vendors to global Red Status to help block unauthorized POs or downstream payments.',
    detail: 'One-click audit trail reports keep enterprises protected during statutory inspections.',
    icon: AlertTriangle,
    accentText: 'text-amber-700',
    accentBg: 'bg-amber-50',
    items: [
      { label: 'Expired Contractor License', meta: 'Global Red Status triggered', status: 'High risk' },
      { label: 'Pending ESIC Monthly Proof', meta: '30-day renewal notice sent', status: 'Action due' },
      { label: 'PO / Payout Hold Recommended', meta: 'Admin Command Center alert', status: 'Review' },
    ],
  },
];

function StepPreviewCard({ step }: { step: ShieldStep }) {
  const Icon = step.icon;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.2)]">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${step.accentBg} ${step.accentText}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-mono text-slate-500">Step {step.number} of 03</p>
            <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
          </div>
        </div>
        <span className="text-xs font-mono text-slate-500 whitespace-nowrap shrink-0">
          Sample data
        </span>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-slate-600">{step.detail}</p>

      <div className="mt-6 space-y-3">
        {step.items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/75 px-4 py-3.5"
          >
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{item.label}</p>
                <p className="text-xs text-slate-500 truncate">{item.meta}</p>
              </div>
            </div>
            <span
              className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                item.status === 'Verified' || item.status === 'Received'
                  ? 'text-emerald-700'
                  : item.status === 'High risk' || item.status === 'Action due'
                    ? 'text-amber-700'
                    : 'text-[#1e40af]'
              }`}
            >
              {(item.status === 'Verified' || item.status === 'Received') && (
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {item.status === 'High risk' && (
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PinnedRiskShield() {
  const { prefersReducedMotion } = useMotionCapabilities();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const railScaleY = useTransform(scrollYProgress, [0, 1], [0.12, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.34) {
      setActiveStep(0);
    } else if (latest < 0.68) {
      setActiveStep(1);
    } else {
      setActiveStep(2);
    }
  });

  return (
    <section
      id="risk-shield"
      ref={trackRef}
      className="relative border-t border-slate-200/80 bg-[#f8fafc]"
      style={{ height: '270vh' }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-medium text-[#1e40af] mb-2">
              TalentTrax Risk Shield · Scroll to explore
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-slate-900">
              Enterprise vendor compliance and third-party risk guardrails
            </h2>
          </div>

          <div className="grid grid-cols-12 gap-12 items-center">
            {/* Left side: 3 steps with vertical scroll progress rail */}
            <div className="col-span-5 relative pl-8">
              <div
                aria-hidden="true"
                className="absolute left-2 top-2 bottom-2 w-[2px] rounded-full bg-slate-200"
              >
                <motion.div
                  className="h-full w-full origin-top rounded-full bg-[#1e40af]"
                  style={{ scaleY: railScaleY }}
                />
              </div>

              <div className="space-y-8">
                {SHIELD_STEPS.map((step, index) => {
                  const isActive = index === activeStep;
                  const isCompleted = index < activeStep;
                  return (
                    <motion.div
                      key={step.id}
                      animate={{
                        opacity: isActive ? 1 : isCompleted ? 0.65 : 0.42,
                        x: isActive ? 6 : 0,
                      }}
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      className="cursor-default"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`font-mono text-xs font-medium ${
                            isActive ? step.accentText : 'text-slate-500'
                          }`}
                        >
                          {step.number}.
                        </span>
                        <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 pl-6">
                        {step.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right side: dynamic step preview card */}
            <div className="col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={SHIELD_STEPS[activeStep].id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.985 }}
                  transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
                >
                  <StepPreviewCard step={SHIELD_STEPS[activeStep]} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RiskShieldSection() {
  const { canPin } = useMotionCapabilities();

  if (canPin) {
    return <PinnedRiskShield />;
  }

  // Mobile / tablet / reduced motion: clean unpinned stacked layout
  return (
    <section
      id="risk-shield"
      className="border-t border-slate-200/80 bg-[#f8fafc] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#1e40af] mb-2">TalentTrax Risk Shield</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Enterprise vendor compliance and third-party risk guardrails
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Protect supply chains, contractors, and extended workforces with continuous statutory
            checks and Red Status alerts.
          </p>
        </div>

        <div className="space-y-6">
          {SHIELD_STEPS.map((step) => (
            <GlowCard
              key={step.id}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-5">
                  <span className="font-mono text-xs text-slate-500">{step.number}.</span>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
                <div className="md:col-span-7 space-y-2.5">
                  {step.items.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-medium text-slate-900 truncate">{item.label}</span>
                      <span className="text-slate-600 whitespace-nowrap shrink-0">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
