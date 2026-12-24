import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, AlertTriangle, FileText } from 'lucide-react';
import { CountUpNumber, EASE_OUT_EXPO } from '@/src/components/motion/MotionPrimitives';
import { useMotionCapabilities } from '@/src/hooks/useMotionCapabilities';

interface DepartmentBar {
  department: string;
  shortLabel: string;
  rate: number;
  verified: number;
  total: number;
}

const DEPARTMENT_DATA: DepartmentBar[] = [
  { department: 'Chennai HQ (TN)', shortLabel: 'TN-HQ', rate: 99, verified: 312, total: 315 },
  { department: 'Bengaluru (KA)', shortLabel: 'KA-BLR', rate: 96, verified: 248, total: 258 },
  { department: 'Hyderabad (TS)', shortLabel: 'TS-HYD', rate: 100, verified: 142, total: 142 },
  { department: 'Pune Plant (MH)', shortLabel: 'MH-PNQ', rate: 91, verified: 214, total: 235 },
  { department: 'Gurugram (HR)', shortLabel: 'HR-GGN', rate: 98, verified: 118, total: 120 },
  { department: 'Ahmedabad (GJ)', shortLabel: 'GJ-AMD', rate: 100, verified: 64, total: 64 },
  { department: 'Kochi Site (KL)', shortLabel: 'KL-COK', rate: 94, verified: 186, total: 198 },
];

const RECENT_CHECKS = [
  {
    employee: 'Karthik Sundaram',
    record: 'EPF ECR & ESIC Challan Filing',
    department: 'TN-HQ',
    status: 'Verified',
    date: 'Dec 22',
  },
  {
    employee: 'Shree Logistics Vendors',
    record: 'CLRA License & Wage Register',
    department: 'MH-PNQ',
    status: 'Flagged',
    date: 'Dec 21',
  },
  {
    employee: 'Ananya Krishnan',
    record: 'TDS Form 24Q & Form 16 Pack',
    department: 'KA-BLR',
    status: 'Verified',
    date: 'Dec 20',
  },
];

interface DashboardPreviewProps {
  compact?: boolean;
}

export function DashboardPreview({ compact = false }: DashboardPreviewProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [hoveredDept, setHoveredDept] = useState<DepartmentBar | null>(null);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_24px_64px_-24px_rgba(15,23,42,0.18)] overflow-hidden">
      {/* Top workspace header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
          <span className="text-xs font-medium text-slate-700 truncate">
            TalentTrax Command Center · Monthly Payroll & Compliance
          </span>
        </div>
        <span className="text-xs font-mono text-slate-500 whitespace-nowrap shrink-0">
          Sample data · Illustrative metrics
        </span>
      </div>

      <div className={compact ? 'p-5 space-y-5' : 'p-5 sm:p-6 space-y-6'}>
        {/* KPI strip with count-up metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-slate-50/90 p-3.5 border border-slate-100">
            <p className="text-xs text-slate-500">Statutory Compliance</p>
            <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-slate-900">
              <CountUpNumber value={98.4} decimals={1} suffix="%" duration={1.4} />
            </p>
            <p className="mt-1 text-xs text-emerald-700">+3.2% vs last quarter</p>
          </div>
          <div className="rounded-xl bg-slate-50/90 p-3.5 border border-slate-100">
            <p className="text-xs text-slate-500">Active Employees</p>
            <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-slate-900">
              <CountUpNumber value={1284} duration={1.5} />
            </p>
            <p className="mt-1 text-xs text-slate-500">across 7 state branches</p>
          </div>
          <div className="rounded-xl bg-slate-50/90 p-3.5 border border-slate-100">
            <p className="text-xs text-slate-500">Open Vendor Flags</p>
            <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-amber-700">
              <CountUpNumber value={14} duration={1.1} />
            </p>
            <p className="mt-1 text-xs text-slate-500">4 expiring in 30 days</p>
          </div>
          <div className="rounded-xl bg-slate-50/90 p-3.5 border border-slate-100">
            <p className="text-xs text-slate-500">Payroll Run Time</p>
            <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-slate-900">
              <CountUpNumber value={4.2} decimals={1} suffix=" hrs" duration={1.3} />
            </p>
            <p className="mt-1 text-xs text-emerald-700">-61% manual processing</p>
          </div>
        </div>

        {/* Bar chart using transform scaleY only */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Statutory Readiness by Branch Location
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {hoveredDept
                  ? `${hoveredDept.department}: ${hoveredDept.verified} of ${hoveredDept.total} records verified (${hoveredDept.rate}%)`
                  : 'Hover a bar to inspect branch statutory status · Sample data'}
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500 tabular-nums">Target 95%</span>
          </div>

          <div className="relative h-44 sm:h-48 pt-2">
            {/* Reference target line at 95% */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-slate-300"
              style={{ bottom: 'calc(24px + 0.95 * (100% - 32px))' }}
            />

            <div className="flex h-full items-end justify-between gap-2 sm:gap-4">
              {DEPARTMENT_DATA.map((bar, index) => {
                const isBelowTarget = bar.rate < 95;
                const isActive = hoveredDept?.department === bar.department;
                return (
                  <div
                    key={bar.department}
                    className="group flex h-full flex-1 flex-col items-center justify-end gap-2 cursor-pointer"
                    onMouseEnter={() => setHoveredDept(bar)}
                    onMouseLeave={() => setHoveredDept(null)}
                    onFocus={() => setHoveredDept(bar)}
                    onBlur={() => setHoveredDept(null)}
                    tabIndex={0}
                    role="img"
                    aria-label={`${bar.department}: ${bar.rate}% verified`}
                  >
                    <div className="relative flex w-full flex-1 items-end">
                      <motion.div
                        className={`w-full origin-bottom rounded-t-md transition-colors duration-200 ${
                          isBelowTarget
                            ? isActive
                              ? 'bg-amber-600'
                              : 'bg-amber-500/85'
                            : isActive
                              ? 'bg-[#1e40af]'
                              : 'bg-[#1e40af]/85'
                        }`}
                        style={{ height: `${bar.rate}%` }}
                        initial={prefersReducedMotion ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0.4 }}
                        whileInView={{ scaleY: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{
                          duration: 0.72,
                          delay: prefersReducedMotion ? 0 : 0.1 + index * 0.06,
                          ease: EASE_OUT_EXPO,
                        }}
                      />
                    </div>
                    <span className="text-[11px] font-medium text-slate-600 whitespace-nowrap">
                      {bar.shortLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent activity rows */}
        <div className="divide-y divide-slate-100 border-t border-slate-100 pt-1">
          {RECENT_CHECKS.map((item) => (
            <div
              key={`${item.employee}-${item.record}`}
              className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="font-medium text-slate-900 truncate">{item.employee}</span>
                <span className="text-slate-400 hidden sm:inline" aria-hidden="true">·</span>
                <span className="text-slate-600 truncate hidden sm:inline">{item.record}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-slate-400 hidden md:inline">{item.department}</span>
                {item.status === 'Verified' ? (
                  <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-medium text-amber-700">
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    Flagged
                  </span>
                )}
                <span className="font-mono text-slate-400 w-12 text-right tabular-nums inline-flex items-center justify-end gap-1">
                  <Clock className="h-3 w-3 hidden lg:inline" aria-hidden="true" />
                  {item.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
