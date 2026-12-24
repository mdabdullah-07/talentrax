import { useEffect, useRef } from 'react';
import { motion, useAnimationFrame } from 'framer-motion';
import { Database, ShieldCheck, ArrowRight, RefreshCw } from 'lucide-react';
import {
  GlowCard,
  StaggerGroup,
  StaggerItem,
} from '@/src/components/motion/MotionPrimitives';
import { useMotionCapabilities } from '@/src/hooks/useMotionCapabilities';

interface SyncNode {
  label: string;
  sublabel: string;
  y: number;
}

const HRMS_NODES: SyncNode[] = [
  { label: 'Core HRMS & CTC', sublabel: 'Salary & employee master', y: 66 },
  { label: 'GPS Attendance', sublabel: 'Shifts & geofencing', y: 158 },
  { label: 'Vendor Portal', sublabel: 'PAN, GST & licenses', y: 250 },
  { label: 'Trax Mobile App', sublabel: 'Leaves, claims & ESS', y: 342 },
];

const COMPLIANCE_NODES: SyncNode[] = [
  { label: 'EPF & ESIC Filings', sublabel: 'PF ECR & challans', y: 66 },
  { label: 'PT, LWF & TDS', sublabel: 'Form 24Q & Form 16', y: 158 },
  { label: 'Risk Shield Alerts', sublabel: 'Global Red Status', y: 250 },
  { label: 'Audit Trail Vault', sublabel: 'Timestamped reports', y: 342 },
];

const LEFT_PATHS = HRMS_NODES.map(
  (node) => `M 218 ${node.y} C 315 ${node.y}, 342 204, 434 204`,
);
const RIGHT_PATHS = COMPLIANCE_NODES.map(
  (node) => `M 566 204 C 658 204, 685 ${node.y}, 782 ${node.y}`,
);

const ALL_PATHS = [...LEFT_PATHS, ...RIGHT_PATHS];

export function DataSyncSection() {
  const { prefersReducedMotion } = useMotionCapabilities();
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const dotRefs = useRef<(SVGGElement | null)[]>([]);
  const timeRef = useRef(0);

  const updateDotPositions = (elapsed: number) => {
    ALL_PATHS.forEach((_, index) => {
      const pathEl = pathRefs.current[index];
      const dotEl = dotRefs.current[index];
      if (!pathEl || !dotEl) return;

      const totalLength = pathEl.getTotalLength();
      if (!totalLength) return;

      const speed = 0.28 + (index % 4) * 0.035;
      const offset = (index * 0.23) % 1;
      const t = (elapsed * speed + offset) % 1;
      const point = pathEl.getPointAtLength(t * totalLength);
      dotEl.setAttribute('transform', `translate(${point.x}, ${point.y})`);
    });
  };

  useEffect(() => {
    if (prefersReducedMotion) return;
    updateDotPositions(timeRef.current);
  }, [prefersReducedMotion]);

  // Move dots directly along real SVG path lengths for crisp cross-browser alignment
  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;
    timeRef.current += Math.min(delta, 80) * 0.001;
    updateDotPositions(timeRef.current);
  });

  return (
    <section
      id="data-sync"
      className="border-t border-slate-200/80 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <StaggerGroup className="mx-auto max-w-2xl text-center mb-12 sm:mb-16">
          <StaggerItem>
            <p className="text-xs font-medium text-[#1e40af] mb-2">Unified Data Sync</p>
          </StaggerItem>
          <StaggerItem>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              One continuous pipeline between HRMS and Statutory Compliance
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-3 text-base text-slate-600">
              Every attendance punch, salary revision, and vendor upload flows straight from
              TalentTrax HRMS into statutory filings, Risk Shield alerts, and audit-ready vaults.
            </p>
          </StaggerItem>
        </StaggerGroup>

        {/* Desktop interactive animated SVG sync diagram */}
        <div className="hidden lg:block rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-3 px-2">
            <span className="inline-flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-[#1e40af]" aria-hidden="true" />
              HRMS Sources
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RefreshCw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              Automated field mapping
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              Compliance Targets
            </span>
          </div>

          <div className="relative w-full aspect-[1000/408]">
            <svg
              viewBox="0 0 1000 408"
              className="w-full h-full overflow-visible"
              role="img"
              aria-label="Animated diagram showing data syncing from Core HRMS and CTC, GPS Attendance, Vendor Portal, and Trax Mobile App through TalentTrax Sync Engine into EPF and ESIC Filings, PT LWF and TDS, Risk Shield Alerts, and Audit Trail Vault"
            >
              {/* Static hairline tracks */}
              {LEFT_PATHS.map((d, i) => (
                <path
                  key={`left-path-${i}`}
                  ref={(el) => {
                    pathRefs.current[i] = el;
                  }}
                  d={d}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              ))}
              {RIGHT_PATHS.map((d, i) => (
                <path
                  key={`right-path-${i}`}
                  ref={(el) => {
                    pathRefs.current[i + LEFT_PATHS.length] = el;
                  }}
                  d={d}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              ))}

              {/* Subtle animated traveling dots along paths */}
              {!prefersReducedMotion &&
                ALL_PATHS.map((_, i) => {
                  const isRight = i >= LEFT_PATHS.length;
                  const fill = isRight ? '#047857' : '#1e40af';
                  const halo = isRight ? 'rgba(4,120,87,0.2)' : 'rgba(30,64,175,0.2)';
                  return (
                    <g
                      key={`dot-${i}`}
                      ref={(el) => {
                        dotRefs.current[i] = el;
                      }}
                    >
                      <circle r="9" fill={halo} />
                      <circle r="4" fill={fill} />
                    </g>
                  );
                })}

              {/* HRMS left cards */}
              {HRMS_NODES.map((node) => (
                <g key={node.label} transform={`translate(24, ${node.y - 32})`}>
                  <rect
                    width="194"
                    height="64"
                    rx="12"
                    fill="#ffffff"
                    stroke="#e2e8f0"
                    strokeWidth="1.25"
                  />
                  <text
                    x="18"
                    y="28"
                    fontSize="14"
                    fontWeight="700"
                    fill="#0f172a"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {node.label}
                  </text>
                  <text
                    x="18"
                    y="47"
                    fontSize="11.5"
                    fill="#64748b"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {node.sublabel}
                  </text>
                </g>
              ))}

              {/* Central Sync Hub */}
              <g transform="translate(434, 148)">
                <motion.rect
                  width="132"
                  height="112"
                  rx="16"
                  fill="#0f172a"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: [1, 1.025, 1] }
                  }
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '66px 56px' }}
                />
                <text
                  x="66"
                  y="52"
                  textAnchor="middle"
                  fontSize="14.5"
                  fontWeight="700"
                  fill="#ffffff"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  TalentTrax
                </text>
                <text
                  x="66"
                  y="73"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="500"
                  fill="#94a3b8"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Sync Engine
                </text>
              </g>

              {/* Compliance right cards */}
              {COMPLIANCE_NODES.map((node) => (
                <g key={node.label} transform={`translate(782, ${node.y - 32})`}>
                  <rect
                    width="194"
                    height="64"
                    rx="12"
                    fill="#ffffff"
                    stroke="#e2e8f0"
                    strokeWidth="1.25"
                  />
                  <text
                    x="18"
                    y="28"
                    fontSize="14"
                    fontWeight="700"
                    fill="#0f172a"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {node.label}
                  </text>
                  <text
                    x="18"
                    y="47"
                    fontSize="11.5"
                    fill="#64748b"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {node.sublabel}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Mobile / tablet clean stacked sync pipeline */}
        <div className="lg:hidden space-y-5">
          <GlowCard className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
            <p className="text-xs font-semibold text-[#1e40af] mb-3 inline-flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              HRMS Sources
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HRMS_NODES.map((node) => (
                <div key={node.label} className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <p className="text-sm font-semibold text-slate-900">{node.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{node.sublabel}</p>
                </div>
              ))}
            </div>
          </GlowCard>

          <div className="flex items-center justify-center gap-2 py-1 text-xs font-mono text-slate-600">
            <ArrowRight className="h-4 w-4 rotate-90 text-[#1e40af]" aria-hidden="true" />
            <span>TalentTrax Sync Engine maps records automatically</span>
          </div>

          <GlowCard
            glowColor="rgba(4, 120, 87, 0.12)"
            className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5"
          >
            <p className="text-xs font-semibold text-emerald-700 mb-3 inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Compliance Targets
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COMPLIANCE_NODES.map((node) => (
                <div key={node.label} className="rounded-xl border border-slate-200 bg-white p-3.5">
                  <p className="text-sm font-semibold text-slate-900">{node.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{node.sublabel}</p>
                </div>
              ))}
            </div>
          </GlowCard>
        </div>

        {/* Supporting proof metrics row with GlowCard */}
        <StaggerGroup className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              value: 'Multi-State',
              label: 'Statutory coverage',
              detail: 'EPF, ESIC, Professional Tax, LWF, CLRA, and minimum wage rules by branch.',
            },
            {
              value: '30 Days',
              label: 'Proactive expiry alerts',
              detail: 'Automated vendor reminders before licenses, registrations, or proofs expire.',
            },
            {
              value: '1-Click',
              label: 'Audit-ready trail',
              detail: 'Pull timestamped verification logs and compliance histories for inspections.',
            },
          ].map((stat) => (
            <StaggerItem key={stat.label}>
              <GlowCard className="h-full rounded-2xl border border-slate-200 bg-white p-6">
                <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{stat.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{stat.detail}</p>
              </GlowCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
