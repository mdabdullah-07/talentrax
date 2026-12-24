import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from 'framer-motion';
import { useMotionCapabilities } from '@/src/hooks/useMotionCapabilities';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Fixed reading/scroll progress bar pinned to the top edge */
export function ScrollProgressBar() {
  const { prefersReducedMotion } = useMotionCapabilities();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
    >
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-[#1e40af] via-[#2563eb] to-[#047857]"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : scaleX }}
      />
    </div>
  );
}

/** Word-by-word masked reveal for hero headlines */
interface WordRevealProps {
  text: string;
  className?: string;
  delayStart?: number;
  wordDelay?: number;
}

export function WordReveal({
  text,
  className = '',
  delayStart = 0.05,
  wordDelay = 0.06,
}: WordRevealProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delayStart,
            staggerChildren: wordDelay,
          },
        },
      }}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.06em] -mb-[0.06em]"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '108%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: {
                  duration: 0.62,
                  ease: EASE_OUT_EXPO,
                },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Scroll-triggered staggered container */
interface StaggerGroupProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  stagger?: number;
}

export function StaggerGroup({
  children,
  className = '',
  delay = 0.04,
  stagger = 0.09,
  ...rest
}: StaggerGroupProps) {
  const { prefersReducedMotion } = useMotionCapabilities();

  if (prefersReducedMotion) {
    return (
      <div className={className} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Child item for StaggerGroup */
interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  distance?: number;
}

export function StaggerItem({
  children,
  className = '',
  distance = 22,
  ...rest
}: StaggerItemProps) {
  const { prefersReducedMotion } = useMotionCapabilities();

  if (prefersReducedMotion) {
    return (
      <div className={className} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: distance },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.58,
            ease: EASE_OUT_EXPO,
          },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Count-up numeric readout triggered when visible in viewport */
interface CountUpNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function CountUpNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.35,
  className = '',
}: CountUpNumberProps) {
  const { prefersReducedMotion } = useMotionCapabilities();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [displayValue, setDisplayValue] = useState<number>(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) return;

    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT_EXPO,
      onUpdate(latest) {
        setDisplayValue(latest);
      },
    });

    return () => controls.stop();
  }, [isInView, value, duration, prefersReducedMotion]);

  const formatted = displayValue.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/** Magnetic button that pulls gently toward the cursor on desktop */
interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  onClick,
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const { canUseMouseEffects } = useMotionCapabilities();
  const ref = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 20, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 280, damping: 20, mass: 0.45 });

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!canUseMouseEffects || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={canUseMouseEffects ? { scale: 0.97 } : undefined}
      style={canUseMouseEffects ? { x, y } : undefined}
      className={className}
    >
      {children}
    </motion.button>
  );
}

/** Card with subtle compositor-only radial glow that tracks mouse pointer */
interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  onClick?: () => void;
}

export function GlowCard({
  children,
  className = '',
  glowColor = 'rgba(30, 64, 175, 0.14)',
  onClick,
}: GlowCardProps) {
  const { canUseMouseEffects } = useMotionCapabilities();
  const ref = useRef<HTMLDivElement>(null);
  const glowX = useMotionValue(-160);
  const glowY = useMotionValue(-160);
  const glowOpacity = useMotionValue(0);

  const springX = useSpring(glowX, { stiffness: 320, damping: 30, mass: 0.4 });
  const springY = useSpring(glowY, { stiffness: 320, damping: 30, mass: 0.4 });
  const springOpacity = useSpring(glowOpacity, { stiffness: 260, damping: 28 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canUseMouseEffects || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    glowX.set(event.clientX - rect.left - 160);
    glowY.set(event.clientY - rect.top - 160);
  };

  const handleMouseEnter = () => {
    if (!canUseMouseEffects) return;
    glowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    glowOpacity.set(0);
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {canUseMouseEffects && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[320px] w-[320px] rounded-full will-change-transform"
          style={{
            x: springX,
            y: springY,
            opacity: springOpacity,
            background: `radial-gradient(circle, ${glowColor} 0%, rgba(30, 64, 175, 0) 68%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
