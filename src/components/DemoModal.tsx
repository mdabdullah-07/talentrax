import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2 } from 'lucide-react';
import { EASE_OUT_EXPO, MagneticButton } from '@/src/components/motion/MotionPrimitives';
import { useMotionCapabilities } from '@/src/hooks/useMotionCapabilities';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

export function DemoModal({ open, onClose }: DemoModalProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [hrms, setHrms] = useState('HRMS & Payroll Suite');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setCompany('');
    setError(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <motion.div
            className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.22 }}
            onClick={handleResetAndClose}
          />

          <motion.div
            className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close demo dialog"
              className="absolute right-4 top-4 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {submitted ? (
              <div className="py-4 text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3
                  id="demo-modal-title"
                  className="mt-4 text-xl font-bold text-slate-900"
                >
                  Request received
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Thanks, {name}. Our team will share a TalentTrax walkthrough for{' '}
                  <span className="font-medium text-slate-900">{hrms}</span> at{' '}
                  <span className="font-medium text-slate-900">{email}</span>. For urgent enquiries,
                  reach <span className="font-medium text-slate-900">sales@talenttrax.in</span>.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-6 w-full rounded-lg bg-[#1e40af] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1d4ed8] transition-colors cursor-pointer"
                >
                  Return to homepage
                </button>
              </div>
            ) : (
              <div>
                <h3 id="demo-modal-title" className="text-xl font-bold text-slate-900">
                  Book a TalentTrax demo
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Explore unified HRMS, payroll automation, and Risk Shield vendor compliance.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div>
                    <label htmlFor="demo-name" className="block text-xs font-medium text-slate-700 mb-1">
                      Full name
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1e40af] focus:outline-none focus:ring-2 focus:ring-[#1e40af]/15"
                    />
                  </div>

                  <div>
                    <label htmlFor="demo-email" className="block text-xs font-medium text-slate-700 mb-1">
                      Work email
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1e40af] focus:outline-none focus:ring-2 focus:ring-[#1e40af]/15"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="demo-company" className="block text-xs font-medium text-slate-700 mb-1">
                        Company
                      </label>
                      <input
                        id="demo-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Northstar Labs"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1e40af] focus:outline-none focus:ring-2 focus:ring-[#1e40af]/15"
                      />
                    </div>
                    <div>
                      <label htmlFor="demo-hrms" className="block text-xs font-medium text-slate-700 mb-1">
                        Module interest
                      </label>
                      <select
                        id="demo-hrms"
                        value={hrms}
                        onChange={(e) => setHrms(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1e40af] focus:outline-none focus:ring-2 focus:ring-[#1e40af]/15"
                      >
                        <option>HRMS & Payroll Suite</option>
                        <option>Risk Shield Vendor Compliance</option>
                        <option>Attendance & Trax ESS App</option>
                        <option>Statutory Licensing & Audits</option>
                      </select>
                    </div>
                  </div>

                  {error && (
                    <p className="text-xs font-medium text-amber-700" role="alert">
                      {error}
                    </p>
                  )}

                  <MagneticButton
                    type="submit"
                    strength={0.18}
                    className="mt-2 w-full rounded-lg bg-[#1e40af] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1d4ed8] transition-colors cursor-pointer"
                  >
                    Schedule Demo
                  </MagneticButton>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
