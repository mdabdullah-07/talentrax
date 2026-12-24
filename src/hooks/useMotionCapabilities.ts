import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export interface MotionCapabilities {
  /** True when user prefers reduced motion via OS/browser settings */
  prefersReducedMotion: boolean;
  /** True on desktop-width viewports (>= 1024px) where scroll pinning is enabled */
  canPin: boolean;
  /** True on non-touch desktop/laptop devices (>= 768px with fine pointer) for mouse effects */
  canUseMouseEffects: boolean;
}

export function useMotionCapabilities(): MotionCapabilities {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [viewport, setViewport] = useState<{ isLg: boolean; isMd: boolean; finePointer: boolean }>(() => {
    if (typeof window === 'undefined') {
      return { isLg: true, isMd: true, finePointer: true };
    }
    return {
      isLg: window.matchMedia('(min-width: 1024px)').matches,
      isMd: window.matchMedia('(min-width: 768px)').matches,
      finePointer: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    };
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const lgQuery = window.matchMedia('(min-width: 1024px)');
    const mdQuery = window.matchMedia('(min-width: 768px)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const update = () => {
      setViewport({
        isLg: lgQuery.matches,
        isMd: mdQuery.matches,
        finePointer: pointerQuery.matches,
      });
    };

    update();
    lgQuery.addEventListener('change', update);
    mdQuery.addEventListener('change', update);
    pointerQuery.addEventListener('change', update);

    return () => {
      lgQuery.removeEventListener('change', update);
      mdQuery.removeEventListener('change', update);
      pointerQuery.removeEventListener('change', update);
    };
  }, []);

  return {
    prefersReducedMotion,
    canPin: viewport.isLg && !prefersReducedMotion,
    canUseMouseEffects: viewport.isMd && viewport.finePointer && !prefersReducedMotion,
  };
}
